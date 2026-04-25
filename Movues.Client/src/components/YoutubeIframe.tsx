export function YoutubeIframe({videoKey}: {videoKey: string}) {
	return (
		<iframe
			src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
			className="aspect-video w-full rounded bg-black"
			title="YouTube video player"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerPolicy="strict-origin-when-cross-origin"
			allowFullScreen
		/>
	);
}
