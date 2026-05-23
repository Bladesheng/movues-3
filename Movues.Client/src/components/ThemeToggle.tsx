import {useEffect, useState} from 'react';

type ITheme = 'light' | 'night';

const THEME_KEY = 'theme';

export function ThemeToggle() {
	const [theme, setTheme] = useState<ITheme>(
		(localStorage.getItem(THEME_KEY) ?? 'night') as ITheme
	);

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem(THEME_KEY, theme);
	}, [theme]);

	return (
		<label className="swap swap-rotate text-2xl">
			<input
				type="checkbox"
				checked={theme === 'night'}
				onChange={(e) => setTheme(e.target.checked ? 'night' : 'light')}
				aria-label="Toggle dark mode"
			/>
			<span className="swap-on icon-[heroicons--moon]" />
			<span className="swap-off icon-[heroicons--sun]" />
		</label>
	);
}
