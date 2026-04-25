import type {Images} from 'tmdb-ts';
import {Fragment} from 'react';

export function ImagesGallery({images}: {images: Omit<Images, 'id'>}) {
	const groupsWithImages = Object.entries(images).filter(([_groupName, group]) => group.length);

	return (
		<div className="tabs-lift tabs">
			{groupsWithImages.map(([groupName, group], i) => (
				<Fragment key={groupName}>
					<input
						type="radio"
						className="tab capitalize"
						name="imageGallery"
						aria-label={`${groupName} (${group.length})`}
						defaultChecked={i === 0}
					/>

					<div className="tab-content border-base-300 p-6">
						<div className="flex flex-col gap-4">
							{group.map((image) => (
								<img
									key={image.file_path}
									loading="lazy"
									src={`https://image.tmdb.org/t/p/w1280${image.file_path}`}
									width="1280"
									height={1280 / image.aspect_ratio}
									alt=""
									className="rounded"
								/>
							))}
						</div>
					</div>
				</Fragment>
			))}
		</div>
	);
}
