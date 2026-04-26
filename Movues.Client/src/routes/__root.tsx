import '../styles.css';
import {createRootRouteWithContext, HeadContent, Link, Outlet} from '@tanstack/react-router';
import {TanStackRouterDevtoolsPanel} from '@tanstack/react-router-devtools';
import {TanStackDevtools} from '@tanstack/react-devtools';
import {ReactQueryDevtoolsPanel} from '@tanstack/react-query-devtools';
import type {QueryClient} from '@tanstack/react-query';

export const Route = createRootRouteWithContext<{
	queryClient: QueryClient;
}>()({
	component: RootComponent,
});

function RootComponent() {
	return (
		<>
			<HeadContent />

			<nav>
				<Link to="/movie" className="btn btn-primary">
					Movies
				</Link>

				<Link to="/tv" className="btn btn-primary">
					TV Shows
				</Link>

				<Link to="/settings" className="btn btn-primary">
					<span className="icon-[heroicons--cog-6-tooth]"></span>
				</Link>
			</nav>

			<Outlet />

			<TanStackDevtools
				config={{
					position: 'bottom-right',
				}}
				plugins={[
					{
						name: 'TanStack Router',
						render: <TanStackRouterDevtoolsPanel />,
					},
					{
						name: 'TanStack Query',
						render: <ReactQueryDevtoolsPanel />,
					},
				]}
			/>
		</>
	);
}
