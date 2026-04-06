import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/tv/$tvId')({
	component: TvDetail,
});

function TvDetail() {
	const params = Route.useParams();

	return <main>movie detail {params.tvId}</main>;
}
