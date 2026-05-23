import {createFileRoute} from '@tanstack/react-router';
import {csfdDetailQueryOptions, tmdbMovieDetailQueryOptions} from '@/utils/queries.ts';
import {TmdbDetails} from '@/components/TmdbDetails.tsx';
import {useSuspenseQuery} from '@tanstack/react-query';
import {pageTitle} from '@/utils/utils.ts';

export const Route = createFileRoute('/movie/$movieId')({
	component: MovieDetail,

	loader: ({context, params}) =>
		Promise.all([
			context.queryClient.ensureQueryData(tmdbMovieDetailQueryOptions({id: params.movieId})),
			context.queryClient.ensureQueryData(
				csfdDetailQueryOptions({
					mediaType: 'movie',
					id: params.movieId,
				})
			),
		]),

	head: ({loaderData}) => ({
		meta: [{title: pageTitle(loaderData?.[0]?.title ?? 'Movie')}],
	}),
});

function MovieDetail() {
	const {movieId} = Route.useParams();

	const {data: tmdb} = useSuspenseQuery(tmdbMovieDetailQueryOptions({id: movieId}));

	const hours = Math.floor(tmdb.runtime / 60);
	const minutes = Math.floor(tmdb.runtime % 60);
	const runtimeText = `${hours} h ${minutes} min`;

	return (
		<main className="m-4">
			<TmdbDetails
				cast={tmdb.credits.cast.slice(0, 10)}
				createdBy={tmdb.credits.crew[0]}
				genres={tmdb.genres}
				keywords={tmdb.keywords.keywords}
				name={tmdb.title}
				overview={tmdb.overview}
				posterPath={tmdb.poster_path}
				voteAverage={tmdb.vote_average}
				voteCount={tmdb.vote_count}
				releaseDate={new Date(tmdb.release_date)}
				runtimeText={runtimeText}
				tagline={tmdb.tagline}
				tmdbLink={`https://www.themoviedb.org/movie/${tmdb.id}`}
				imdbId={tmdb.imdb_id}
				mediaType="movie"
				mediaId={movieId}
				images={tmdb.images}
				videos={tmdb.videos.results.filter((video) => video.site === 'YouTube')}
			/>
		</main>
	);
}
