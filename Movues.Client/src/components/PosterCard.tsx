import {getDaysLeft, getFullDateFormatted} from '@/utils/date.ts';
import {useLocale} from '@/components/LocaleContext.tsx';
import {srcset} from '@/utils/utils.ts';

export function PosterCard({
	name,
	posterPath,
	popularity,
	voteAverage,
	releaseDate,
}: {
	name: string;
	posterPath: string;
	popularity: number;
	voteAverage: number;
	releaseDate: Date;
}) {
	const {locale} = useLocale();

	return (
		<div className="group relative flex h-full flex-col overflow-hidden rounded border border-gray-300 dark:border-gray-600">
			<div className="relative flex grow overflow-hidden">
				<img
					loading="lazy"
					src={`https://image.tmdb.org/t/p/w342${posterPath}`}
					width="400"
					height="600"
					alt="show poster"
					className="object-cover duration-200 group-hover:scale-105"
					srcSet={srcset.poster(posterPath)}
					sizes="
						(max-width: 370px) 300px,
						(max-width: 1180px) 200px,
						185px
					"
				/>

				<div className="bg-opacity-50 absolute bottom-0 left-0 rounded-tr bg-black px-1 py-0.5 text-white">
					<span
						v-if="voteAverage > 0 && voteCount > 5"
						className="group-hover:hidden"
						title="Rating"
					>
						<span className="icon-[heroicons--star-solid] text-yellow-500"></span>

						{Math.round(voteAverage * 10) / 10}
					</span>

					<span className="hidden group-hover:inline" title="Popularity">
						<span className="icon-[heroicons--arrow-trending-up]"></span>

						<i className="pi pi-chart-line"></i>
						{Math.round(popularity)}
					</span>
				</div>
			</div>

			<div className="bg-opacity-50 absolute top-0 left-0 rounded-br bg-black px-1 py-0.5 text-white">
				<span className="group-hover:hidden">{getDaysLeft(releaseDate)}</span>

				<span className="hidden text-sm group-hover:inline">
					{getFullDateFormatted(releaseDate, locale)}
				</span>
			</div>

			<div
				className="flex h-12 items-center justify-center text-center text-sm"
				title={name}
				aria-label="title name"
			>
				{name}
			</div>
		</div>
	);
}
