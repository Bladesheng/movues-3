import {Link} from '@tanstack/react-router';

export function Pagination({
	currentPage,
	maxPage,
	linkTo,
}: {
	currentPage: number;
	maxPage: number;
	linkTo: '/movie' | '/tv';
}) {
	const pages = getPages(currentPage, maxPage);

	return (
		<div className="join self-center">
			<Link
				to={linkTo}
				from={linkTo === '/movie' ? '/movie/' : '/tv/'}
				search={(prev) => ({...prev, page: currentPage - 1})}
				className={`btn join-item ${currentPage === 1 ? 'btn-disabled' : ''}`}
			>
				« Previous
			</Link>

			{pages.map((page, i) =>
				page === '...' ? (
					<span key={`dots-${i}`} className="btn btn-disabled join-item">
						...
					</span>
				) : (
					<Link
						key={page}
						to={linkTo}
						from={linkTo === '/movie' ? '/movie/' : '/tv/'}
						search={(prev) => ({...prev, page: page})}
						className={`btn join-item ${page === currentPage ? 'btn-active' : ''}`}
					>
						{page}
					</Link>
				)
			)}

			<Link
				to={linkTo}
				from={linkTo === '/movie' ? '/movie/' : '/tv/'}
				search={(prev) => ({...prev, page: currentPage + 1})}
				className={`btn join-item ${currentPage >= maxPage ? 'btn-disabled' : ''}`}
			>
				Next »
			</Link>
		</div>
	);
}

function getPages(current: number, total: number): (number | '...')[] {
	if (total <= 7) {
		return Array.from({length: total}, (_, i) => i + 1);
	}

	const pages: (number | '...')[] = [1];

	if (current > 3) {
		pages.push('...');
	}

	const start = Math.max(2, current - 2);
	const end = Math.min(total - 1, current + 2);

	for (let i = start; i <= end; i++) {
		pages.push(i);
	}

	if (current < total - 2) {
		pages.push('...');
	}

	pages.push(total);

	return pages;
}
