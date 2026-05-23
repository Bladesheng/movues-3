import {Link} from "@tanstack/react-router";
import {MovuesLogo} from "@/components/svg/MovuesLogo.tsx";
import {ThemeToggle} from "@/components/ThemeToggle.tsx";

export function Header() {
	return (
		<>
			<header className="flex items-center gap-4 p-2 shadow">
				<nav className="navbar grid grid-cols-3">
					<div className="flex items-center gap-2 text-xl font-bold text-nowrap text-primary">
						<MovuesLogo className="h-10 w-10 text-primary sm:h-14 sm:w-14" />
						<span className="hidden sm:inline">MoVues 3</span>
					</div>

					<div className="flex justify-center gap-1 sm:gap-2">
						<Link
							to="/movie"
							className="btn px-2 text-xl btn-ghost sm:px-4"
							activeProps={{className: 'btn-active'}}
						>
							Movies
						</Link>
						<Link
							to="/tv"
							className="btn px-2 text-xl btn-ghost sm:px-4"
							activeProps={{className: 'btn-active'}}
						>
							TV Shows
						</Link>
					</div>

					<div className="flex justify-end gap-1 sm:gap-2">
						<ThemeToggle />

						<Link
							to="/settings"
							className="btn btn-circle text-xl btn-ghost"
							activeProps={{className: 'btn-active'}}
							aria-label="settings"
						>
							<span className="icon-[heroicons--cog-6-tooth]"></span>
						</Link>
					</div>
				</nav>
			</header>
		</>
	);
}
