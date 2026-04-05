import {createFileRoute, Link} from '@tanstack/react-router';

export const Route = createFileRoute('/')({
	component: App,
});

function App() {
	return (
		<main className="px-4 pt-14 pb-8">
			<Link to="/about" className="btn btn-primary">
				About This Starter
			</Link>

			<span className="icon-[heroicons--cog-6-tooth]"></span>
		</main>
	);
}
