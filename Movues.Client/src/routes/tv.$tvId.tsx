import {createFileRoute} from '@tanstack/react-router';
import {csfdDetailQueryOptions, tmdbDetailQueryOptions} from '@/utils/queries.ts';

export const Route = createFileRoute('/tv/$tvId')({
	component: TvDetail,

	loader: ({context, params}) =>
		Promise.all([
			context.queryClient.ensureQueryData(
				tmdbDetailQueryOptions({
					mediaType: 'tv',
					id: params.tvId,
				})
			),
			context.queryClient.ensureQueryData(
				csfdDetailQueryOptions({
					mediaType: 'tv',
					id: params.tvId,
				})
			),
		]),
});

function TvDetail() {
	const params = Route.useParams();

	return <main>tv detail {params.tvId}</main>;
}
