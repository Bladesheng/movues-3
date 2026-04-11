import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions, moviesQueryOptions} from '@/utils/utils.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {z} from 'zod';
import {MediaGrid} from '@/components/MediaGrid.tsx';

const searchSchema = z.object({
	page: z.number().min(1).catch(1),
});

export const Route = createFileRoute('/movie/')({
	component: MovieIndex,

	validateSearch: searchSchema,

	loaderDeps: ({search}) => ({page: search.page}),

	loader: ({context, deps}) =>
		Promise.all([
			context.queryClient.ensureQueryData(genresQueryOptions),
			context.queryClient.ensureQueryData(moviesQueryOptions({page: deps.page})),
		]),
});

function MovieIndex() {
	const {page} = Route.useSearch();

	const genresQuery = useSuspenseQuery(genresQueryOptions);
	const moviesQuery = useSuspenseQuery(
		moviesQueryOptions({
			page,
		})
	);

	return (
		<main>
			movie index
			<div>
				{genresQuery.data
					.filter((g) => g.movie)
					.map((genre) => (
						<div key={genre.id}>{genre.name}</div>
					))}
			</div>
			<hr />
			<div>
				<MediaGrid
					mediaType="movie"
					media={moviesQuery.data.movies}
					currentPage={moviesQuery.data.currentPage}
					maxPage={moviesQuery.data.pageCount}
				/>
			</div>
		</main>
	);
}
