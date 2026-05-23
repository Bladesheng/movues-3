import {useEffect, useState} from 'react';

type ITheme = 'light' | 'dark';

const THEME_KEY = 'theme';

export function ThemeToggle() {
	const [theme, setTheme] = useState<ITheme>((localStorage.getItem(THEME_KEY) ?? 'dark') as ITheme);

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem(THEME_KEY, theme);
	}, [theme]);

	return (
		<label className="swap swap-rotate text-2xl">
			<input
				type="checkbox"
				checked={theme === 'dark'}
				onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
				aria-label="Toggle dark mode"
			/>
			<span className="swap-on icon-[heroicons--moon]" />
			<span className="swap-off icon-[heroicons--sun]" />
		</label>
	);
}
