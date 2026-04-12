import {queryOptions} from '@tanstack/react-query';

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

export function moviesQueryOptions({page}: {page: number}) {
	return queryOptions({
		queryKey: ['movies', page],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/movie?page=${page}`);
			const data: IMoviesResponse = await res.json();
			return data;
		},
	});
}

export function tvQueryOptions({page}: {page: number}) {
	return queryOptions({
		queryKey: ['tv', page],
		queryFn: async () => {
			const res = await fetch(`${baseUrl}/tvSeries?page=${page}`);
			const data: ITvResponse = await res.json();
			return data;
		},
	});
}
