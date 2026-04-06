import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions, moviesQueryOptions} from '@/utils/utils.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {z} from 'zod';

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
	const navigate = Route.useNavigate();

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
				<div>
					{moviesQuery.data.movies.map((genre) => (
						<div key={genre.id}>{genre.name}</div>
					))}
				</div>
			</div>
			<hr />
			<div>
				<button
					disabled={page === 1}
					onClick={() => navigate({search: (prev) => ({...prev, page: prev.page - 1})})}
					className="btn"
				>
					« Previous
				</button>
				<span>Page {page}</span>
				<button
					disabled={moviesQuery.data.currentPage >= moviesQuery.data.pageCount}
					onClick={() => navigate({search: (prev) => ({...prev, page: prev.page + 1})})}
					className="btn"
				>
					Next »
				</button>
			</div>
		</main>
	);
}
