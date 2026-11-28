import {imdbDetailQueryOptions} from '@/utils/queries.ts';
import {useQuery} from '@tanstack/react-query';
import {RatingRow} from '@/components/RatingRow.tsx';
import {ImdbLogo} from '@/components/svg/ImdbLogo.tsx';

export function ImdbRating({imdbId}: {imdbId: string}) {
	const {data: imdb, isLoading} = useQuery(imdbDetailQueryOptions({imdbId}));

	return (
		<RatingRow
			href={`https://www.imdb.com/title/${imdbId}`}
			rating={imdb?.rating ? Math.round(imdb.rating * 10) : '? '}
			count={imdb?.voteCount ? imdb.voteCount : '?'}
			isLoading={isLoading}
		>
			<ImdbLogo className="h-12" />
		</RatingRow>
	);
}
