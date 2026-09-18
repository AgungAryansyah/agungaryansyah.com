import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark';

const getCookieDomain = (hostname: string): string => {
	if (hostname === 'dev.agungaryansyah.com' || hostname.endsWith('.dev.agungaryansyah.com')) {
		return '.dev.agungaryansyah.com';
	}
	if (hostname === 'agungaryansyah.com' || hostname.endsWith('.agungaryansyah.com')) {
		return '.agungaryansyah.com';
	}
	return '';
};

const readCookieTheme = (): Theme | null => {
	const match = document.cookie.match(/(?:^|;\s*)theme=(dark|light)(?:;|$)/);
	return match ? (match[1] as Theme) : null;
};

const writeCookieTheme = (value: Theme) => {
	const domain = getCookieDomain(window.location.hostname);
	const parts = [`theme=${value}`, 'path=/', 'max-age=31536000', 'SameSite=Lax'];
	if (domain) parts.push(`domain=${domain}`);
	if (window.location.protocol === 'https:') parts.push('Secure');
	document.cookie = parts.join('; ');
};

const getInitialTheme = (): Theme => {
	if (!browser) return 'light';

	try {
		const cookieTheme = readCookieTheme();
		if (cookieTheme) return cookieTheme;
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
			writeCookieTheme(value);
			localStorage.setItem('theme', value);
		} catch {
			return;
		}
	}
});
