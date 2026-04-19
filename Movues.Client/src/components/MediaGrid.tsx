import {Link} from '@tanstack/react-router';
import {PosterCard} from '@/components/PosterCard.tsx';
import {Pagination} from '@/components/Pagination.tsx';
import {Filters} from '@/components/Filters.tsx';
import type {IMediaType} from '@/utils/types.ts';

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
		<div>
			<Filters mediaType={mediaType} />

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
