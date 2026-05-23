export function pageTitle(page: string) {
	return `${page} | MoVues 3`;
}

const baseUrl = 'https://image.tmdb.org/t/p';

function createSizeSet(sizes: number[]) {
	return (path: string) => sizes.map((size) => `${baseUrl}/w${size}${path} ${size}w`).join(', ');
}

export const srcset = {
	backdrop: createSizeSet([300, 780, 1280]),
	poster: createSizeSet([92, 154, 185, 342, 500, 780]),
	logo: createSizeSet([45, 92, 154, 185, 300, 500]),
} as const;
