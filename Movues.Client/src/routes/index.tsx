import {createFileRoute, redirect} from '@tanstack/react-router';

export const Route = createFileRoute('/')({
	beforeLoad: () => {
		throw redirect({
			to: '/movie',
			search: {page: 1},
		});
	},
});
