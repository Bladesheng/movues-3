import {useNavigate, useSearch} from '@tanstack/react-router';
import type {ChangeEvent} from 'react';
import {useSuspenseQuery} from '@tanstack/react-query';
import {genresQueryOptions} from '@/utils/queries.ts';
import {SliderWithInput} from '@/components/SliderWithInput.tsx';
import type {IMediaType} from '@/utils/types.ts';

export function Filters({mediaType}: {mediaType: IMediaType}) {
	const from = mediaType === 'movie' ? '/movie/' : '/tv/';

	const navigate = useNavigate({from});

	const {order, popularity, age, genres} = useSearch({from});

	const genresQuery = useSuspenseQuery({
		...genresQueryOptions,
		select: (data) => data.filter((genre) => (mediaType === 'movie' ? genre.movie : genre.tv)),
	});

	async function onOrderChange(e: ChangeEvent<HTMLInputElement>) {
		await navigate({
			search: (prev) => ({
				...prev,
				order: e.currentTarget.value as 'popularity' | 'release_date',
			}),
		});
	}

	async function onGenresChange(e: ChangeEvent<HTMLInputElement>) {
		const genreId = parseInt(e.currentTarget.value);

		if (e.currentTarget.checked) {
			await navigate({
				search: (prev) => ({
					...prev,
					genres: [...prev.genres, genreId],
				}),
			});
		} else {
			await navigate({
				search: (prev) => ({
					...prev,
					genres: prev.genres.filter((id) => id !== genreId),
				}),
			});
		}
	}

	return (
		<div className="flex min-w-64 flex-col gap-4">
			Sort by
			<div className="flex items-center gap-2">
				<input
					value="release_date"
					id="order-release_date"
					type="radio"
					className="radio"
					name="sort"
					onChange={onOrderChange}
					checked={order === 'release_date'}
				/>
				<label htmlFor="order-release_date">Release date</label>
			</div>
			<div className="flex items-center gap-2">
				<input
					value="popularity"
					id="order-popularity"
					type="radio"
					className="radio"
					name="sort"
					onChange={onOrderChange}
					checked={order === 'popularity'}
				/>
				<label htmlFor="order-popularity">Popularity</label>
			</div>
			Genres
			<div className="flex flex-col gap-2">
				{genresQuery.data.map((genre) => (
					<div key={genre.id} className="flex items-center gap-2">
						<input
							value={genre.id}
							id={`genre-${genre.id}`}
							type="checkbox"
							className="checkbox"
							checked={genres.includes(genre.id)}
							onChange={onGenresChange}
						/>

						<label htmlFor={`genre-${genre.id}`}>{genre.name}</label>
					</div>
				))}
			</div>
			<SliderWithInput
				id="popularity"
				label="Minimum popularity"
				max={200}
				step={5}
				value={popularity}
				onChange={async (v) => {
					await navigate({
						search: (prev) => ({
							...prev,
							popularity: v,
						}),
					});
				}}
			/>
			<SliderWithInput
				id="age"
				label={`Max. ${mediaType} age (days)`}
				max={90}
				value={age}
				onChange={async (v) => {
					await navigate({
						search: (prev) => ({
							...prev,
							age: v,
						}),
					});
				}}
			/>
		</div>
	);
}
