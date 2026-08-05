import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
	if (!browser) return 'light';

	try {
		return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
	} catch {
		return 'light';
	}
};

export const theme = writable<Theme>(getInitialTheme());

theme.subscribe((value) => {
	if (browser) {
		document.documentElement.classList.toggle('dark', value === 'dark');
		try {
			localStorage.setItem('theme', value);
		} catch {
			return;
		}
	}
});
