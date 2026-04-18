import {queryOptions} from '@tanstack/react-query';
import type {ISearchSchema} from '@/utils/schema.ts';
import type {AppendToResponse, MovieDetails} from 'tmdb-ts';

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

type ITmdbDetailResponse = AppendToResponse<
	MovieDetails,
	('videos' | 'credits' | 'keywords' | 'images' | 'external_ids')[],
	'movie'
>;

const baseUrl = 'http://localhost:5017';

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

export function tmdbDetailQueryOptions({mediaType, id}: {mediaType: 'movie' | 'tv'; id: string}) {
	return queryOptions({
		queryKey: ['tmdb', 'detail', mediaType, id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/tmdb/${mediaType}/${id}`);
			const data: ITmdbDetailResponse = await res.json();
			return data;
		},
	});
}

export function csfdDetailQueryOptions({mediaType, id}: {mediaType: 'movie' | 'tv'; id: string}) {
	return queryOptions({
		queryKey: ['csfd', 'detail', mediaType, id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/csfd/${mediaType}/${id}`);
			const data: ICsfdDetailResponse = await res.json();
			return data;
		},
	});
}

export function imdbDetailQueryOptions({id}: {id: string}) {
	return queryOptions({
		queryKey: ['imdb', 'detail', id],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/imdb/${id}`);
			const data: unknown = await res.json();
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
