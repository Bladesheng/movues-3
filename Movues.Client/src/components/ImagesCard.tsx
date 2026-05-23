import type {Images} from 'tmdb-ts';
import {Card} from '@/components/Card.tsx';
import {SectionHeading} from '@/components/SectionHeading.tsx';
import {srcset} from "@/utils/utils.ts";

export function ImagesCard({
	images,
	onClickMore,
}: {
	images: Omit<Images, 'id'>;
	onClickMore: () => void;
}) {
	const imagesCount = Object.values(images).reduce((acc, group) => acc + group.length, 0);

	if (!imagesCount) {
		return null;
	}

	let availableImages = images.backdrops;
	if (availableImages.length === 0) {
		availableImages = images.posters;
	}
	if (availableImages.length === 0) {
		availableImages = images.logos;
	}
	availableImages = availableImages.slice(0, 3);

	return (
		<Card
			titleClass="justify-between"
			bodyClass="gap-6"
			title={
				<>
					<div className="flex items-center gap-2">
						<SectionHeading>Images</SectionHeading>
						<small className="text-gray-400">({imagesCount})</small>
					</div>

					<button className="btn btn-outline btn-secondary" onClick={onClickMore}>
						More
					</button>
				</>
			}
		>
			<div className="flex flex-col items-start gap-4">
				{availableImages.map((image) => (
					<img
						src={`https://image.tmdb.org/t/p/w1280${image.file_path}`}
						key={image.file_path}
						loading="lazy"
						width="1280"
						height={1280 / image.aspect_ratio}
						alt=""
						className="overflow-hidden rounded"
						srcSet={srcset.backdrop(image.file_path)}
						sizes="
							(max-width: 380px) 300px,
							(max-width: 1160px) 780px,
							1280px
						"
					/>
				))}
			</div>
		</Card>
	);
}
