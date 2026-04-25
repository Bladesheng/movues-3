import type {Video} from 'tmdb-ts';
import {LazyYoutubeVideo} from '@/components/LazyYoutubeVideo';
import {Fragment} from 'react';

export function VideosGallery({videos}: {videos: Video[]}) {
	const videoGroups = Object.groupBy(videos, (video) => video.type);

	return (
		<div className="tabs-lift tabs">
			{Object.entries(videoGroups).map(([groupName, group], i) => (
				<Fragment key={groupName}>
					<input
						type="radio"
						className="tab capitalize"
						name="videoGallery"
						aria-label={`${groupName} (${group?.length})`}
						defaultChecked={i === 0}
					/>

					<div className="tab-content border-base-300 p-6">
						<div className="flex flex-col gap-4">
							{group?.map((video) => (
								<LazyYoutubeVideo key={video.id} videoKey={video.key} name={video.name} />
							))}
						</div>
					</div>
				</Fragment>
			))}
		</div>
	);
}
