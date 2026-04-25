import {type MouseEvent as ReactMouseEvent, type ReactNode, useRef} from 'react';

export function VideoResizer({children}: {children: ReactNode}) {
	const containerRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	function startDrag(e: ReactMouseEvent) {
		const container = containerRef.current;
		const content = contentRef.current;

		if (!container || !content) {
			return;
		}

		const initialWidth = container.getBoundingClientRect().width;
		const initialHeight = container.getBoundingClientRect().height;
		const initialX = e.pageX;
		const initialY = e.pageY;
		const aspectRatio = initialWidth / initialHeight;

		// otherwise content would capture the mouseup events and you couldn't stop dragging
		content.classList.add('pointer-events-none');

		// to keep the width after cancelling max width
		container.style.width = initialWidth + 'px';
		container.style.maxWidth = 'none';

		document.addEventListener('mousemove', resize);
		document.addEventListener(
			'mouseup',
			() => {
				document.removeEventListener('mousemove', resize);
				content.classList.remove('pointer-events-none');
			},
			{once: true}
		);

		function resize(e: MouseEvent) {
			const diffX = e.pageX - initialX;
			const diffY = e.pageY - initialY;

			// new width based only on movement in X axis
			const xMovementNewWidth = initialWidth + diffX;
			// container.style.width = xMovementNewWidth + 'px'; // (this is fine, but moving in Y axis wouldn't do anything)

			const yMovementNewHeight = initialHeight + diffY;
			// new width based only on movement in Y axis
			const yMovementNewWidth = yMovementNewHeight * aspectRatio;
			// container.style.width = yMovementNewWidth + 'px'; // (this is fine, but moving in X axis wouldn't do anything)

			// now we put both new widths together - basically a weighted average
			const newWidth =
				(xMovementNewWidth * initialWidth + yMovementNewWidth * initialHeight) /
				(initialWidth + initialHeight);

			if (newWidth < 200) {
				return;
			}

			requestAnimationFrame(() => {
				container!.style.width = newWidth + 'px';
			});
		}
	}

	return (
		<div ref={containerRef}>
			<div ref={contentRef}>{children}</div>

			<div className="hidden lg:flex">
				<button
					onMouseDown={startDrag}
					className="btn mt-1 ml-auto cursor-nwse-resize btn-ghost btn-sm"
					title="drag to resize"
				>
					<span className="icon-[heroicons--arrow-down-right]" />
				</button>
			</div>
		</div>
	);
}
