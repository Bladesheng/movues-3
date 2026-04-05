//  @ts-check

/** @type {import('prettier').Config} */
const config = {
	printWidth: 100,
	useTabs: true,
	semi: true,
	singleQuote: true,
	trailingComma: 'es5',
	bracketSpacing: false,
	plugins: ['prettier-plugin-tailwindcss'],
};

export default config;
