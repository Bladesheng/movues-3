import {Link} from '@tanstack/react-router';
import {PosterCard} from '@/components/PosterCard.tsx';
import {Pagination} from '@/components/Pagination.tsx';
import {Filters} from '@/components/Filters.tsx';
import type {IMediaType} from '@/utils/types.ts';
import {Card} from "@/components/Card.tsx";
import {SectionHeading} from "@/components/SectionHeading.tsx";

export function MediaGrid({
	media,
	currentPage,
	maxPage,
	mediaType,
}: {
	media: {
		id: number;
		name: string;
		posterPath: string;
		popularity: number;
		voteAverage: number;
		releaseDate: string;
	}[];
	currentPage: number;
	maxPage: number;
	mediaType: IMediaType;
}) {
	return (
		<div className="flex gap-4">
			<Card
				title={<SectionHeading>Filters</SectionHeading>}
				className="hidden self-start lg:flex"
				bodyClass="gap-6"
			>
				<Filters mediaType={mediaType} />
			</Card>

			<button
				className="btn fixed right-2 bottom-2 z-1 btn-circle btn-lg lg:hidden"
				onClick={() => document.querySelector<HTMLDialogElement>('#my_modal_1')?.showModal()}
				aria-label="filters"
			>
				<span className="icon-[heroicons--funnel]"></span>
			</button>

			<dialog id="my_modal_1" className="modal">
				<div className="modal-box flex w-full flex-col gap-4 rounded-none">
					<SectionHeading>Filters</SectionHeading>

					<form method="dialog">
						<button className="btn absolute top-2 right-2 btn-ghost btn-lg">
							<span className="icon-[heroicons--x-mark]"></span>
						</button>
					</form>

					<Filters mediaType={mediaType} />

					<div className="modal-action">
						<form method="dialog">
							<button className="btn">Close</button>
						</form>
					</div>
				</div>
			</dialog>

			<section className="flex grow flex-col gap-6">
				<div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
					{media.map((movieOrTv) => {
						const linkProps =
							mediaType === 'movie'
								? {
										from: '/movie/' as const,
										to: '/movie/$movieId' as const,
										params: {movieId: movieOrTv.id.toString()},
									}
								: {
										from: '/tv/' as const,
										to: '/tv/$tvId' as const,
										params: {tvId: movieOrTv.id.toString()},
									};

						return (
							<Link
								{...linkProps}
								className="visited:text-gray-400 dark:visited:text-gray-600"
								key={movieOrTv.id}
							>
								<PosterCard
									name={movieOrTv.name}
									posterPath={movieOrTv.posterPath}
									popularity={movieOrTv.popularity}
									voteAverage={movieOrTv.voteAverage}
									releaseDate={new Date(movieOrTv.releaseDate)}
								/>
							</Link>
						);
					})}
				</div>

				<Pagination
					currentPage={currentPage}
					maxPage={maxPage}
					linkTo={mediaType === 'movie' ? '/movie' : '/tv'}
				/>
			</section>
		</div>
	);
}
