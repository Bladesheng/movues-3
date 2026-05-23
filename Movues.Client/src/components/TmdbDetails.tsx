import type {Cast, Crew, Genre, Images, Keyword, Network, Video} from 'tmdb-ts';
import {Card} from '@/components/Card.tsx';
import {SectionHeading} from '@/components/SectionHeading.tsx';
import {getDaysLeft, getFullDateFormatted} from '@/utils/date.ts';
import {RatingRow} from '@/components/RatingRow.tsx';
import {TmdbLogoPrimaryShort} from '@/components/svg/TmdbLogoPrimaryShort.tsx';
import {ImdbRating} from '@/components/ImdbRating.tsx';
import type {IMediaType} from '@/utils/types.ts';
import {CsfdRating} from '@/components/CsfdRating.tsx';
import {ImagesCard} from '@/components/ImagesCard.tsx';
import {useNavigate, useRouterState} from '@tanstack/react-router';
import {ImagesGallery} from '@/components/ImagesGallery.tsx';
import {VideosCard} from '@/components/VideosCard.tsx';
import {VideosGallery} from '@/components/VideosGallery.tsx';
import {useLocale} from "@/components/LocaleContext.tsx";
import {srcset} from "@/utils/utils.ts";

export function TmdbDetails({
	cast,
	createdBy,
	genres,
	images,
	imdbId,
	keywords,
	name,
	networks,
	overview,
	posterPath,
	voteAverage,
	voteCount,
	releaseDate,
	runtimeText,
	tagline,
	tmdbLink,
	videos,
	mediaType,
	mediaId,
}: {
	cast: Cast[];
	createdBy?: Crew;
	genres: Genre[];
	images: Omit<Images, 'id'>;
	imdbId: string | null;
	keywords: Keyword[];
	name: string;
	networks?: Network[];
	overview: string;
	posterPath: string | null | undefined;
	voteAverage: number;
	voteCount: number;
	releaseDate: Date;
	runtimeText?: string;
	tagline: string;
	tmdbLink: string;
	videos: Video[];
	mediaType: IMediaType;
	mediaId: string;
}) {
	const {locale} = useLocale();
	const navigate = useNavigate();
	const routerState = useRouterState();

	const hash = routerState.location.hash.replace('#', '');
	const activeTab = hash === 'images' || hash === 'videos' ? hash : 'overview';

	const imagesCount = Object.values(images).reduce((acc, group) => acc + group.length, 0);

	async function changeTab(tab: 'overview' | 'images' | 'videos') {
		await navigate({
			hash: tab === 'overview' ? '' : tab,
			replace: true,
			resetScroll: false,
		});
	}

	return (
		<div className="flex min-w-0 flex-col gap-4 md:flex-row">
			<section className="flex min-w-0 flex-col gap-4">
				<Card bodyClass="@container">
					<div className="grid grid-cols-[auto_auto] gap-4 @2xl:grid-cols-[auto_1fr]">
						{posterPath && (
							<img
								src={`https://image.tmdb.org/t/p/w342${posterPath}`}
								width="400"
								height="600"
								alt="poster"
								className="w-auto self-start overflow-hidden rounded @2xl:row-span-2"
								srcSet={srcset.poster(posterPath)}
								sizes="
									(max-width: 400px) 92px,
									(max-width: 500px) 154px,
									(max-width: 800px) 185px,
									200px
								"
							/>
						)}

						<div className="flex flex-col gap-2">
							<SectionHeading className="text-4xl">{name}</SectionHeading>

							<div className="flex flex-wrap gap-2">
								{genres.map((genre) => (
									<span title="Genre" className="badge badge-primary" key={genre.id}>
										{genre.name}
									</span>
								))}
							</div>

							<div title="Release date">
								{getFullDateFormatted(releaseDate, locale)} ({getDaysLeft(releaseDate)})
							</div>

							<div className="h-6 w-50">{runtimeText}</div>

							{createdBy && (
								<div v-if="createdBy !== undefined">
									<strong>{createdBy.department}: </strong>
									<span>{createdBy.name}</span>
								</div>
							)}
						</div>

						<div className="col-span-2 flex flex-col gap-0.5 @2xl:col-start-2">
							<strong className="block">Overview</strong>
							<em className="block text-gray-500">{tagline}</em>
							<p className="max-w-[670px]">{overview}</p>
						</div>
					</div>
				</Card>

				<Card title={<SectionHeading>Cast</SectionHeading>} bodyClass="gap-6">
					<ol className="dark flex gap-2 overflow-x-auto">
						{cast
							.filter((actor) => actor.profile_path !== null)
							.map((actor) => (
								<li
									key={actor.id}
									className="max-w-32 shrink-0 overflow-hidden rounded-xl border border-gray-300 sm:max-w-44 dark:border-gray-600"
								>
									<img
										loading="lazy"
										src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
										width={185}
										height={185 * 1.5}
										alt={actor.name}
									/>

									<div className="p-2 text-center">
										<div className="font-semibold">{actor.name}</div>
										<div className="mt-0.5 text-sm">{actor.character}</div>
									</div>
								</li>
							))}
					</ol>
				</Card>

				<div role="tablist" className="tabs-border tabs">
					<button
						role="tab"
						className={`tab ${activeTab === 'overview' ? 'tab-active' : ''}`}
						onClick={() => changeTab('overview')}
					>
						Overview
					</button>

					{videos.length && (
						<button
							role="tab"
							className={`tab ${activeTab === 'videos' ? 'tab-active' : ''}`}
							onClick={() => changeTab('videos')}
						>
							Videos ({videos.length})
						</button>
					)}

					{imagesCount && (
						<button
							role="tab"
							className={`tab ${activeTab === 'images' ? 'tab-active' : ''}`}
							onClick={() => changeTab('images')}
						>
							Images ({imagesCount})
						</button>
					)}
				</div>

				{activeTab === 'overview' && (
					<>
						<VideosCard videos={videos} onClickMore={() => changeTab('videos')} />
						<ImagesCard images={images} onClickMore={() => changeTab('images')} />
					</>
				)}

				{activeTab === 'images' && <ImagesGallery images={images} />}

				{activeTab === 'videos' && <VideosGallery videos={videos} />}
			</section>

			<section className="flex shrink-0 flex-col items-stretch gap-4 md:w-1/3 xl:w-1/5">
				<Card title={<SectionHeading>Rating</SectionHeading>} bodyClass="gap-8">
					<div className="flex flex-col gap-6">
						<RatingRow href={tmdbLink} rating={Math.round(voteAverage * 10)} count={voteCount}>
							<TmdbLogoPrimaryShort className="h-12" />
						</RatingRow>

						{imdbId && <ImdbRating imdbId={imdbId} />}

						<CsfdRating mediaType={mediaType} mediaId={mediaId} />
					</div>
				</Card>

				{keywords.length && (
					<Card title={<SectionHeading>Keywords</SectionHeading>} bodyClass="gap-6">
						<div className="flex flex-wrap gap-2">
							{keywords.map((keyword) => (
								<span key={keyword.id} className="badge badge-secondary">
									{keyword.name}
								</span>
							))}
						</div>
					</Card>
				)}

				{networks?.length && (
					<Card
						title={<SectionHeading>Network{networks.length > 1 && <span>s</span>}</SectionHeading>}
						bodyClass="gap-6"
					>
						<div className="flex flex-col items-center gap-2">
							{networks.map((network) => (
								<img
									key={network.id}
									loading="lazy"
									src={`https://image.tmdb.org/t/p/w200${network.logo_path}`}
									width="200"
									height="100"
									alt={network.name}
									title={network.name}
								/>
							))}
						</div>
					</Card>
				)}
			</section>
		</div>
	);
}
