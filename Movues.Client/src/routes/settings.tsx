import {createFileRoute} from '@tanstack/react-router';
import {useLocale} from '@/components/LocaleContext.tsx';
import {pageTitle} from '@/utils/utils.ts';
import {TmdbLogoAltShort} from '@/components/svg/TmdbLogoAltShort.tsx';
import {GithubMark} from '@/components/svg/GithubMark.tsx';

export const Route = createFileRoute('/settings')({
	component: Settings,

	head: () => ({
		meta: [{title: pageTitle('Settings')}],
	}),
});

export function Settings() {
	const {locale, setLocale} = useLocale();

	return (
		<>
			<main className="m-4">
				<label className="input">
					<span className="label">Date locale</span>
					<input
						value={locale}
						onChange={(e) => setLocale(e.target.value)}
						type="text"
						placeholder="en"
					/>
				</label>

				<div className="mt-2 flex items-center gap-2">
					<span>Pick from your browser's languages:</span>

					{navigator.languages.map((language) => (
						<button
							key={language}
							className="btn btn-soft btn-sm btn-primary"
							onClick={() => setLocale(language)}
						>
							{language}
						</button>
					))}
				</div>
			</main>

			<footer className="mt-30 flex flex-col items-center gap-6 text-center">
				<small>
					Icons from{' '}
					<a
						className="underline"
						href="https://www.onlinewebfonts.com/icon"
						target="_blank"
						rel="noreferrer"
					>
						svg icons
					</a>{' '}
					are licensed by CC BY 4.0
				</small>

				<div className="flex flex-col gap-1">
					<small>
						This product uses the{' '}
						<a
							href="https://www.themoviedb.org/"
							target="_blank"
							rel="noreferrer"
							className="underline"
						>
							TMDB
						</a>{' '}
						API but is not endorsed or certified by TMDB
					</small>

					<TmdbLogoAltShort className="h-3" />
				</div>

				<small>
					Information courtesy of IMDb (
					<a href="https://www.imdb.com" target="_blank" rel="noreferrer" className="underline">
						https://www.imdb.com
					</a>
					). Used with permission.
				</small>

				<small>
					<a
						href="https://github.com/Bladesheng/movues-3"
						target="_blank"
						rel="noreferrer"
						className="flex items-center gap-2"
					>
						<GithubMark className="h-5" />
						Source code
					</a>
				</small>
			</footer>
		</>
	);
}
