import type {Images} from 'tmdb-ts';
import {Fragment} from 'react';
import {srcset} from "@/utils/utils.ts";

const sizes = {
	backdrops: '(max-width: 380px) 300px, (max-width: 1160px) 780px, 1280px',
	posters: '(max-width: 420px) 342px, (max-width: 785px) 500px, 780px',
	logos: '(max-width: 380px) 300px, 500px',
};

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
									srcSet={srcset[groupName as keyof typeof srcset]?.(image.file_path)}
									sizes={sizes[groupName as keyof typeof sizes]}
								/>
							))}
						</div>
					</div>
				</Fragment>
			))}
		</div>
	);
}
