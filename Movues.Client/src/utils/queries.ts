import {queryOptions} from '@tanstack/react-query';
import type {ISearchSchema} from '@/utils/schema.ts';
import type {AppendToResponse, Keyword, MovieDetails, TvShowDetails} from 'tmdb-ts';
import type {IMediaType} from '@/utils/types.ts';

type IGenre = {
	id: number;
	movie: boolean;
	tv: boolean;
	name: string;
};

type IMedia = {
	id: number;
	name: string;
	posterPath: string;
	popularity: number;
	voteAverage: number;
	releaseDate: string;
};

type IMoviesResponse = {
	movies: IMedia[];
	currentPage: number;
	pageSize: number;
	totalCount: number;
	pageCount: number;
};

type ITvResponse = {
	tvSeries: IMedia[];
	currentPage: number;
	pageSize: number;
	totalCount: number;
	pageCount: number;
};

type ICsfdDetailResponse = {
	detailUrl: string;
	rating: string;
	ratingCount: string;
	colorRating: string;
	title: string;
	duration: string;
	plot: string;
};

type IImdbDetailResponse = {
	rating: string;
	voteCount: string;
};

type ITmdbMovieDetailResponse = AppendToResponse<
	MovieDetails,
	('videos' | 'credits' | 'keywords' | 'images' | 'external_ids')[],
	'movie'
>;

type ITmdbTvDetailResponse = AppendToResponse<
	TvShowDetails,
	('videos' | 'credits' | 'keywords' | 'images' | 'external_ids')[],
	'tvShow'
> & {
	// tmdb-ts is wrong here - the keywords are under results
	keywords: {results: Keyword[]};
};

const baseUrl = import.meta.env.DEV ? 'http://localhost:5017' : 'https://movues.api.bladesheng.com';

export const genresQueryOptions = queryOptions({
	queryKey: ['genres'],
	staleTime: Infinity,
	queryFn: async () => {
		const res = await fetch(`${baseUrl}/genre`);
		const data: IGenre[] = await res.json();
		return data;
	},
});

export function moviesQueryOptions({searchParams}: {searchParams: ISearchSchema}) {
	return queryOptions({
		queryKey: ['movies', searchParams],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/movie?${toSearchParams(searchParams)}`);
			const data: IMoviesResponse = await res.json();
			return data;
		},
	});
}

export function tvQueryOptions({searchParams}: {searchParams: ISearchSchema}) {
	return queryOptions({
		queryKey: ['tv', searchParams],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/tvSeries?${toSearchParams(searchParams)}`);
			const data: ITvResponse = await res.json();
			return data;
		},
	});
}

export function tmdbMovieDetailQueryOptions({id}: {id: string}) {
	return queryOptions({
		queryKey: ['tmdb movie detail', id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/tmdb/movie/${id}`);
			const data: ITmdbMovieDetailResponse = await res.json();
			return data;
		},
	});
}

export function tmdbTvDetailQueryOptions({id}: {id: string}) {
	return queryOptions({
		queryKey: ['tmdb tv detail', id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/tmdb/tv/${id}`);
			const data: ITmdbTvDetailResponse = await res.json();
			return data;
		},
	});
}

export function csfdDetailQueryOptions({mediaType, id}: {mediaType: IMediaType; id: string}) {
	return queryOptions({
		queryKey: ['csfd', 'detail', mediaType, id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/csfd/${mediaType}/${id}`);
			const data: ICsfdDetailResponse = await res.json();
			return data;
		},
	});
}

export function imdbDetailQueryOptions({imdbId}: {imdbId: string}) {
	return queryOptions({
		queryKey: ['imdb', 'detail', imdbId],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/imdb/${imdbId}`);
			const data: IImdbDetailResponse = await res.json();

			await new Promise((r) => setTimeout(r, 1000));

			return data;
		},
	});
}

function toSearchParams(searchParams: ISearchSchema): URLSearchParams {
	const params = new URLSearchParams();

	params.set('page', searchParams.page.toString());
	params.set('order', searchParams.order);
	params.set('popularity', searchParams.popularity.toString());
	params.set('age', searchParams.age.toString());
	searchParams.genres.forEach((genreId) => params.append('genres', genreId.toString()));

	return params;
}
