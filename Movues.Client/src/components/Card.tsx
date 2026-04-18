import type {ReactNode} from 'react';

export function Card({
	children,
	title,
	actions,
	bodyClass,
	titleClass,
	actionsClass,
}: {
	children?: ReactNode;
	title?: ReactNode;
	actions?: ReactNode;
	bodyClass?: string;
	titleClass?: string;
	actionsClass?: string;
}) {
	return (
		<article className="card bg-base-200 shadow">
			<div className={`card-body ${bodyClass}`}>
				{title && <header className={`card-title ${titleClass}`}>{title}</header>}

				{children}

				{actions && <footer className={`card-actions ${actionsClass}`}>{actions}</footer>}
			</div>
		</article>
	);
}
