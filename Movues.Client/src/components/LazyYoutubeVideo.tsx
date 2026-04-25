import {useState} from 'react';
import {YoutubePlay} from '@/components/svg/YoutubePlay.tsx';
import {YoutubeIframe} from '@/components/YoutubeIframe.tsx';
import {VideoResizer} from '@/components/VideoResizer.tsx';

export function LazyYoutubeVideo({videoKey, name}: {videoKey: string; name?: string}) {
	const [isOpen, setIsOpen] = useState(false);

	if (!isOpen) {
		return (
			<button className="relative cursor-pointer" onClick={() => setIsOpen(true)}>
				<img
					loading="lazy"
					src={`https://img.youtube.com/vi_webp/${videoKey}/maxresdefault.webp`}
					width="1280"
					height="720"
					alt="video thumbnail"
					className="w-full cursor-pointer rounded"
					srcSet={`
                        https://img.youtube.com/vi_webp/${videoKey}/mqdefault.webp 320w,
                        https://img.youtube.com/vi_webp/${videoKey}/hqdefault.webp 480w,
                        https://img.youtube.com/vi_webp/${videoKey}/sddefault.webp 640w,
                        https://img.youtube.com/vi_webp/${videoKey}/maxresdefault.webp 1280w
                    `}
					sizes="
                        (max-width: 400px) 320px,
                        (max-width: 560px) 480px,
                        (max-width: 970px) 640px,
                        1280px
                    "
				/>

				<span className="flex h-9 items-center justify-center">{name}</span>

				<span className="absolute inset-0 flex items-center justify-center hover:brightness-75">
					<YoutubePlay className="h-12" />
				</span>
			</button>
		);
	}

	return (
		<VideoResizer>
			<YoutubeIframe videoKey={videoKey} />
		</VideoResizer>
	);
}
