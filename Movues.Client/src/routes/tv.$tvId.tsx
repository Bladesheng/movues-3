import {createFileRoute} from '@tanstack/react-router';
import {csfdDetailQueryOptions, tmdbTvDetailQueryOptions} from '@/utils/queries.ts';
import {TmdbDetails} from '@/components/TmdbDetails.tsx';
import {useSuspenseQuery} from '@tanstack/react-query';
import {pageTitle} from "@/utils/utils.ts";

export const Route = createFileRoute('/tv/$tvId')({
	component: TvDetail,

	loader: ({context, params}) =>
		Promise.all([
			context.queryClient.ensureQueryData(tmdbTvDetailQueryOptions({id: params.tvId})),
			context.queryClient.ensureQueryData(
				csfdDetailQueryOptions({
					mediaType: 'tv',
					id: params.tvId,
				})
			),
		]),

	head: ({loaderData}) => ({
		meta: [{title: pageTitle(loaderData?.[0]?.name ?? 'TV')}],
	}),
});

function TvDetail() {
	const {tvId} = Route.useParams();

	const {data: tmdb} = useSuspenseQuery(tmdbTvDetailQueryOptions({id: tvId}));

	const {data: csfd} = useSuspenseQuery(
		csfdDetailQueryOptions({
			mediaType: 'tv',
			id: tvId,
		})
	);

	const runtimeText = (() => {
		if (csfd?.duration === undefined) {
			// csfd is still loading
			return undefined;
		} else if (csfd?.duration === null) {
			// csfd is loaded but duration is unknown
			return '';
		}

		const runtimeTotal = parseDuration(csfd.duration);
		const episodesCount = tmdb.number_of_episodes;

		const episodeRuntime = Math.round(runtimeTotal / episodesCount);

		const hours = Math.floor(runtimeTotal / 60);
		const minutes = Math.floor(runtimeTotal % 60);

		return `${hours} h ${minutes} min (${episodesCount} x ${episodeRuntime} min)`;
	})();

	function parseDuration(input: string) {
		const hoursMatch = input.match(/^(\d+)\s*h/);
		const minutesMatch = input.match(/(\d+)\s*min/);

		const hours = hoursMatch ? parseInt(hoursMatch[1]) : 0;
		const minutes = minutesMatch ? parseInt(minutesMatch[1]) : 0;

		return hours * 60 + minutes;
	}

	return (
		<main className="m-4">
			<TmdbDetails
				cast={tmdb.credits.cast.slice(0, 10)}
				createdBy={tmdb.credits.crew[0]}
				genres={tmdb.genres}
				keywords={tmdb.keywords.keywords ?? tmdb.keywords.results}
				name={tmdb.name}
				networks={tmdb.networks}
				overview={tmdb.overview}
				posterPath={tmdb.poster_path}
				voteAverage={tmdb.vote_average}
				voteCount={tmdb.vote_count}
				releaseDate={new Date(tmdb.first_air_date)}
				runtimeText={runtimeText}
				tagline={tmdb.tagline}
				tmdbLink={`https://www.themoviedb.org/tv/${tmdb.id}`}
				imdbId={tmdb.external_ids.imdb_id}
				mediaType="tv"
				mediaId={tvId}
				images={tmdb.images}
				videos={tmdb.videos.results.filter((video) => video.site === 'YouTube')}
			/>
		</main>
	);
}
