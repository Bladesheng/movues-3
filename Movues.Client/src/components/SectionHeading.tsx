import type {ReactNode} from 'react';

export function SectionHeading({children, className}: {children: ReactNode; className?: string}) {
	return <strong className={`block text-2xl font-black ${className}`}>{children}</strong>;
}
