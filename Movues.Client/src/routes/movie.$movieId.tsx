import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/movie/$movieId')({
	component: MovieDetail,
});

function MovieDetail() {
	const params = Route.useParams();

	return <main>movie detail {params.movieId}</main>;
}
