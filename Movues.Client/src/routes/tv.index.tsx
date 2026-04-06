import {createFileRoute} from '@tanstack/react-router';
import {genresQueryOptions} from '@/utils/utils.ts';
import {useSuspenseQuery} from '@tanstack/react-query';

export const Route = createFileRoute('/tv/')({
	component: TvIndex,

	loader: ({context}) => context.queryClient.ensureQueryData(genresQueryOptions),
});

function TvIndex() {
	const genresQuery = useSuspenseQuery(genresQueryOptions);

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
		</main>
	);
}
