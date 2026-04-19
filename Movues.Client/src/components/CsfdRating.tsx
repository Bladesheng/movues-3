import {csfdDetailQueryOptions} from '@/utils/queries.ts';
import {useSuspenseQuery} from '@tanstack/react-query';
import {RatingRow} from '@/components/RatingRow.tsx';
import type {IMediaType} from '@/utils/types.ts';
import {CsfdLogo} from '@/components/svg/CsfdLogo.tsx';
import styles from '@/components/CsfdRating.module.css';
import {useState} from 'react';

const MAX_LENGTH = 150;

const colorClass: Record<string, string> = {
	red: styles.colorGood,
	blue: styles.colorAverage,
	grey: styles.colorBad,
	lightgrey: styles.colorUnknown,
};

export function CsfdRating({mediaType, mediaId}: {mediaType: IMediaType; mediaId: string}) {
	const [isExpanded, setIsExpanded] = useState(false);

	const {data: csfd} = useSuspenseQuery(
		csfdDetailQueryOptions({
			mediaType,
			id: mediaId,
		})
	);

	return (
		<section className={styles.csfdDetails}>
			<div className={`rounded text-white ${colorClass[csfd.colorRating] ?? ''}`}>
				<RatingRow href={csfd.detailUrl} rating={csfd.rating} count={csfd.ratingCount}>
					<CsfdLogo className="h-16 w-16" />
				</RatingRow>
			</div>

			<strong className="mt-2 block text-lg">{csfd.title}</strong>

			{csfd.plot?.length && (
				<p>
					{csfd.plot.substring(0, isExpanded ? Infinity : MAX_LENGTH)}

					{!isExpanded && csfd.plot.length > MAX_LENGTH && (
						<>
							<span>... </span>

							<button
								onClick={() => {
									setIsExpanded(true);
								}}
								className="cursor-pointer"
							>
								(<span className={styles.textGood}>více</span>)
							</button>
						</>
					)}
				</p>
			)}
		</section>
	);
}
