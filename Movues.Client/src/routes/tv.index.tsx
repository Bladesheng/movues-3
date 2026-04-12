import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions, tvQueryOptions} from '@/utils/queries.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {searchSchema} from '@/utils/schema.ts';
import {MediaGrid} from '@/components/MediaGrid.tsx';

export const Route = createFileRoute('/tv/')({
	component: TvIndex,

	validateSearch: searchSchema,

	loaderDeps: ({search}) => ({page: search.page}),

	loader: ({context, deps}) =>
		Promise.all([
			context.queryClient.ensureQueryData(genresQueryOptions),
			context.queryClient.ensureQueryData(tvQueryOptions({page: deps.page})),
		]),
});

function TvIndex() {
	const {page} = Route.useSearch();

	const genresQuery = useSuspenseQuery(genresQueryOptions);
	const tvQuery = useSuspenseQuery(
		tvQueryOptions({
			page,
		})
	);

	return (
		<main>
			tv index
			<div>
				{genresQuery.data
					.filter((g) => g.tv)
					.map((genre) => (
						<div key={genre.id}>{genre.name}</div>
					))}
			</div>
			<hr />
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
