import type {ReactNode} from 'react';

export function RatingRow({
	href,
	rating,
	count,
	isLoading,
	children,
}: {
	href: string;
	rating?: string | number | null;
	count?: string | number | null;
	isLoading?: boolean;
	children?: ReactNode;
}) {
	return (
		<div className="grid grid-cols-3 items-center justify-items-center gap-4 rounded text-nowrap">
			<a href={href} target="_blank">
				{children}
			</a>

			<strong className="text-4xl">
				{isLoading ? <div className="skeleton text-transparent">69%</div> : rating && `${rating}%`}
			</strong>

			<span className="text-xl">
				{isLoading ? (
					<div className="skeleton text-transparent">(12.3K)</div>
				) : (
					count && `(${count})`
				)}
			</span>
		</div>
	);
}
