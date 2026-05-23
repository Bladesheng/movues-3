import {createContext, type ReactNode, useContext, useState} from 'react';

type ILocaleContextType = {
	locale: string;
	setLocale: (locale: string) => void;
};

const LocaleContext = createContext<ILocaleContextType | undefined>(undefined);

export function LocaleProvider({children}: {children: ReactNode}) {
	const [locale, setLocaleState] = useState(
		() => localStorage.getItem('locale') ?? navigator.language
	);

	function setLocale(value: string) {
		setLocaleState(value);
		localStorage.setItem('locale', value);
	}

	return <LocaleContext value={{locale, setLocale}}>{children}</LocaleContext>;
}

export function useLocale() {
	const ctx = useContext(LocaleContext);
	if (!ctx) {
		throw new Error('useLocale must be used within a LocaleProvider.');
	}
	return ctx;
}
