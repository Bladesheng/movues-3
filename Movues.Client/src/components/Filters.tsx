import {useNavigate, useSearch} from '@tanstack/react-router';
import {type ChangeEvent, startTransition, useOptimistic} from 'react';
import {useSuspenseQuery} from '@tanstack/react-query';
import {genresQueryOptions} from '@/utils/queries.ts';
import {SliderWithInput} from '@/components/SliderWithInput.tsx';
import type {IMediaType} from '@/utils/types.ts';
import {useAsyncDebouncer} from "@tanstack/react-pacer";

export function Filters({mediaType}: {mediaType: IMediaType}) {
	const from = mediaType === 'movie' ? '/movie/' : '/tv/';

	const navigate = useNavigate({from});

	const {order, popularity, age, genres} = useSearch({from});

	const [optimisticOrder, setOptimisticOrder] = useOptimistic(order);
	const [optimisticPopularity, setOptimisticPopularity] = useOptimistic(popularity);
	const [optimisticAge, setOptimisticAge] = useOptimistic(age);
	const [optimisticGenres, setOptimisticGenres] = useOptimistic(genres);

	const genresQuery = useSuspenseQuery({
		...genresQueryOptions,
		select: (data) => data.filter((genre) => (mediaType === 'movie' ? genre.movie : genre.tv)),
	});

	async function onOrderChange(e: ChangeEvent<HTMLInputElement>) {
		startTransition(async () => {
			const value = e.currentTarget.value as 'popularity' | 'release_date';
			setOptimisticOrder(value);
			await navigate({
				search: (prev) => ({
					...prev,
					order: value,
				}),
			});
		});
	}

	async function onGenresChange(e: ChangeEvent<HTMLInputElement>) {
		startTransition(async () => {
			const genreId = parseInt(e.currentTarget.value);
			if (e.currentTarget.checked) {
				setOptimisticGenres((prev) => [...prev, genreId]);
				await navigate({
					search: (prev) => ({
						...prev,
						genres: [...prev.genres, genreId],
					}),
				});
			} else {
				setOptimisticGenres((prev) => prev.filter((id) => id !== genreId));
				await navigate({
					search: (prev) => ({
						...prev,
						genres: prev.genres.filter((id) => id !== genreId),
					}),
				});
			}
		});
	}

	function onPopularityChange(v: number) {
		startTransition(async () => {
			setOptimisticPopularity(v);
			await debouncedPopularityNavigate.maybeExecute(v);
		});
	}

	function onAgeChange(v: number) {
		startTransition(async () => {
			setOptimisticAge(v);
			await debouncedAgeNavigate.maybeExecute(v);
		});
	}

	const debouncedPopularityNavigate = useAsyncDebouncer(
		(v: number) =>
			navigate({
				search: (prev) => ({
					...prev,
					popularity: v,
				}),
			}),
		{wait: 200}
	);

	const debouncedAgeNavigate = useAsyncDebouncer(
		(v: number) =>
			navigate({
				search: (prev) => ({
					...prev,
					age: v,
				}),
			}),
		{wait: 200}
	);

	return (
		<div className="flex min-w-64 flex-col gap-4">
			Sort by
			<div className="flex items-center gap-2">
				<input
					value="release_date"
					id="order-release_date"
					type="radio"
					className="radio"
					onChange={onOrderChange}
					checked={optimisticOrder === 'release_date'}
				/>
				<label htmlFor="order-release_date">Release date</label>
			</div>
			<div className="flex items-center gap-2">
				<input
					value="popularity"
					id="order-popularity"
					type="radio"
					className="radio"
					onChange={onOrderChange}
					checked={optimisticOrder === 'popularity'}
				/>
				<label htmlFor="order-popularity">Popularity</label>
			</div>
			<SliderWithInput
				id="popularity"
				label="Minimum popularity"
				max={200}
				step={5}
				value={optimisticPopularity}
				onChange={onPopularityChange}
			/>
			<SliderWithInput
				id="age"
				label={`Max. ${mediaType} age (days)`}
				max={90}
				value={optimisticAge}
				onChange={onAgeChange}
			/>
			Genres
			<div className="flex flex-col gap-2">
				{genresQuery.data.map((genre) => (
					<div key={genre.id} className="flex items-center gap-2">
						<input
							value={genre.id}
							id={`genre-${genre.id}`}
							type="checkbox"
							className="checkbox"
							checked={optimisticGenres.includes(genre.id)}
							onChange={onGenresChange}
						/>

						<label htmlFor={`genre-${genre.id}`}>{genre.name}</label>
					</div>
				))}
			</div>

		</div>
	);
}
