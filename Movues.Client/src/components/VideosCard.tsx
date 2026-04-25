import type {Video} from 'tmdb-ts';
import {Card} from '@/components/Card.tsx';
import {SectionHeading} from '@/components/SectionHeading.tsx';
import {LazyYoutubeVideo} from '@/components/LazyYoutubeVideo.tsx';

export function VideosCard({videos, onClickMore}: {videos: Video[]; onClickMore: () => void}) {
	let mostRelevantVideos = videos.filter((video) => video.type === 'Trailer');

	// no trailers, try teasers
	if (mostRelevantVideos.length === 0) {
		mostRelevantVideos = videos.filter((video) => video.type === 'Teaser');
	}

	// no teasers either, try whatever is left
	if (mostRelevantVideos.length === 0) {
		mostRelevantVideos = videos;
	}

	const mostRelevantVideo = mostRelevantVideos[0];

	if (!mostRelevantVideo) {
		return null;
	}

	return (
		<Card
			titleClass="justify-between"
			bodyClass="gap-6"
			title={
				<>
					<div className="flex items-center gap-2">
						<SectionHeading>Videos</SectionHeading>
						<small className="text-gray-400">({videos.length})</small>
					</div>

					<button className="btn btn-outline btn-secondary" onClick={onClickMore}>
						More
					</button>
				</>
			}
		>
			<LazyYoutubeVideo videoKey={mostRelevantVideo.key} />
		</Card>
	);
}
