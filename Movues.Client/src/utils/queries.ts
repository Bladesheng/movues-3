import {queryOptions} from '@tanstack/react-query';
import type {ISearchSchema} from '@/utils/schema.ts';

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

function toSearchParams(searchParams: ISearchSchema): URLSearchParams {
	const params = new URLSearchParams();

	params.set('page', searchParams.page.toString());
	params.set('order', searchParams.order);
	params.set('popularity', searchParams.popularity.toString());
	params.set('age', searchParams.age.toString());
	searchParams.genres.forEach((genreId) => params.append('genres', genreId.toString()));

	return params;
}
