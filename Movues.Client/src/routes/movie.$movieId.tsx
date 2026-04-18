import {createFileRoute} from '@tanstack/react-router';
import {csfdDetailQueryOptions, tmdbDetailQueryOptions} from '@/utils/queries.ts';
import {TmdbDetails} from '@/components/TmdbDetails.tsx';
import {useSuspenseQuery} from '@tanstack/react-query';

export const Route = createFileRoute('/movie/$movieId')({
	component: MovieDetail,

	loader: ({context, params}) =>
		Promise.all([
			context.queryClient.ensureQueryData(
				tmdbDetailQueryOptions({
					mediaType: 'movie',
					id: params.movieId,
				})
			),
			context.queryClient.ensureQueryData(
				csfdDetailQueryOptions({
					mediaType: 'movie',
					id: params.movieId,
				})
			),
		]),
});

function MovieDetail() {
	const {movieId} = Route.useParams();

	const tmdbDetailQuery = useSuspenseQuery(
		tmdbDetailQueryOptions({
			mediaType: 'movie',
			id: movieId,
		})
	);

	const csfdDetailQuery = useSuspenseQuery(
		csfdDetailQueryOptions({
			mediaType: 'movie',
			id: movieId,
		})
	);

	const hours = Math.floor(tmdbDetailQuery.data.runtime / 60);
	const minutes = Math.floor(tmdbDetailQuery.data.runtime % 60);
	const runtimeText = `${hours} h ${minutes} min`;

	return (
		<main>
			movie detail {movieId}
			<TmdbDetails
				cast={tmdbDetailQuery.data.credits.cast.slice(0, 10)}
				createdBy={tmdbDetailQuery.data.credits.crew[0]}
				genres={tmdbDetailQuery.data.genres}
				// images={}
				// imdbId={}
				// keywords={}
				name={tmdbDetailQuery.data.title}
				overview={tmdbDetailQuery.data.overview}
				posterPath={tmdbDetailQuery.data.poster_path}
				// voteAverage={}
				// voteCount={}
				releaseDate={new Date(tmdbDetailQuery.data.release_date)}
				runtimeText={runtimeText}
				tagline={tmdbDetailQuery.data.tagline}
				// tmdbLink={}
				// videos={}
			/>
		</main>
	);
}
