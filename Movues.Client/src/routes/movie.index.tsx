import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions, moviesQueryOptions} from '@/utils/queries.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {MediaGrid} from '@/components/MediaGrid.tsx';
import {searchSchema} from '@/utils/schema.ts';
import {pageTitle} from "@/utils/utils.ts";

export const Route = createFileRoute('/movie/')({
	component: MovieIndex,

	validateSearch: searchSchema,

	loaderDeps: ({search}) => ({
		page: search.page,
		order: search.order,
		popularity: search.popularity,
		age: search.age,
		genres: search.genres,
	}),

	loader: ({context, deps}) =>
		Promise.all([
			context.queryClient.ensureQueryData(genresQueryOptions),
			context.queryClient.ensureQueryData(
				moviesQueryOptions({
					searchParams: {
						page: deps.page,
						order: deps.order,
						popularity: deps.popularity,
						age: deps.age,
						genres: deps.genres,
					},
				})
			),
		]),

	head: () => ({
		meta: [{title: pageTitle('Movies')}],
	}),
});

function MovieIndex() {
	const {page, order, popularity, age, genres} = Route.useSearch();

	const moviesQuery = useSuspenseQuery(
		moviesQueryOptions({
			searchParams: {
				page,
				order,
				popularity,
				age,
				genres,
			},
		})
	);

	return (
		<main>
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
