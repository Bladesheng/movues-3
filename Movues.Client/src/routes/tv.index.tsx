import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions, tvQueryOptions} from '@/utils/queries.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {searchSchema} from '@/utils/schema.ts';
import {MediaGrid} from '@/components/MediaGrid.tsx';
import {pageTitle} from "@/utils/utils.ts";

export const Route = createFileRoute('/tv/')({
	component: TvIndex,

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
				tvQueryOptions({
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
		meta: [{title: pageTitle('TV')}],
	}),
});

function TvIndex() {
	const {page, order, popularity, age, genres} = Route.useSearch();

	const tvQuery = useSuspenseQuery(
		tvQueryOptions({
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
					mediaType="tv"
					media={tvQuery.data.tvSeries}
					currentPage={tvQuery.data.currentPage}
					maxPage={tvQuery.data.pageCount}
				/>
			</div>
		</main>
	);
}
