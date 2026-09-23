import portrait from '$lib/assets/agung1.webp';

export const site = {
	url: 'https://agungaryansyah.com',
	experienceUrl: 'https://experience.agungaryansyah.com',
	devUrl: 'https://dev.agungaryansyah.com',
	devExperienceUrl: 'https://experience.dev.agungaryansyah.com',
	name: 'Agung Aryansyah',
	description:
		'Personal website of Agung Aryansyah, a Computer Science student and backend and AI engineer from Indonesia.',
	image: portrait,
	imageAlt: 'Portrait of Agung Aryansyah',
	imageWidth: 1800,
	imageHeight: 1806,
	sameAs: ['https://github.com/AgungAryansyah', 'https://linkedin.com/in/agungaryansyah']
} as const;

const EXPERIENCE_HOSTS = new Set([
	new URL(site.experienceUrl).hostname,
	new URL(site.devExperienceUrl).hostname,
	'experience.localhost'
]);

const DEV_HOSTS = new Set([new URL(site.devUrl).hostname, new URL(site.devExperienceUrl).hostname]);

const LOCAL_SUBDOMAIN_HOSTS = new Set(['localhost', 'experience.localhost']);
const LOCAL_IP_HOSTS = new Set(['127.0.0.1', '[::1]']);

const SITE_HOSTS = new Set([
	new URL(site.url).hostname,
	new URL(site.experienceUrl).hostname,
	new URL(site.devUrl).hostname,
	new URL(site.devExperienceUrl).hostname,
	'localhost',
	'experience.localhost'
]);

export function isExperienceHost(hostname: string) {
	return EXPERIENCE_HOSTS.has(hostname);
}

export function isSiteHost(hostname: string) {
	return SITE_HOSTS.has(hostname) || LOCAL_IP_HOSTS.has(hostname);
}

export function cookieDomain(hostname: string) {
	if (hostname === 'dev.agungaryansyah.com' || hostname.endsWith('.dev.agungaryansyah.com')) {
		return '.dev.agungaryansyah.com';
	}
	if (hostname === 'agungaryansyah.com' || hostname.endsWith('.agungaryansyah.com')) {
		return '.agungaryansyah.com';
	}
	return '';
}

export function routeUrl(path: string, currentUrl?: Pick<URL, 'protocol' | 'hostname' | 'port'>) {
	const hostname = currentUrl?.hostname;

	if (hostname && LOCAL_IP_HOSTS.has(hostname)) {
		return path;
	}

	let mainOrigin: string = site.url;
	let experienceOrigin: string = site.experienceUrl;

	if (hostname && LOCAL_SUBDOMAIN_HOSTS.has(hostname)) {
		const protocol = currentUrl?.protocol || 'http:';
		const port = currentUrl?.port ? `:${currentUrl.port}` : '';
		mainOrigin = `${protocol}//localhost${port}`;
		experienceOrigin = `${protocol}//experience.localhost${port}`;
	} else if (hostname && DEV_HOSTS.has(hostname)) {
		mainOrigin = site.devUrl;
		experienceOrigin = site.devExperienceUrl;
	}

	if (path === '/experience' || path === '/experience/') {
		return `${experienceOrigin}/`;
	}

	return new URL(path, mainOrigin).href;
}

export function absoluteUrl(path: string) {
	return new URL(path, site.url).href;
}

export function websiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${site.url}/#website`,
		url: site.url,
		name: site.name,
		description: site.description
	};
}

export function personSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': `${site.url}/#person`,
		name: site.name,
		url: site.url,
		image: absoluteUrl(site.image),
		jobTitle: 'Computer Science Student',
		affiliation: {
			'@type': 'CollegeOrUniversity',
			name: 'Universitas Brawijaya'
		},
		sameAs: site.sameAs,
		knowsAbout: [
			'Backend Engineering',
			'Artificial Intelligence',
			'Machine Learning',
			'Software Development'
		]
	};
}

export function blogPostingSchema({
	title,
	description,
	path,
	datePublished
}: {
	title: string;
	description: string;
	path: string;
	datePublished: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: title,
		description,
		datePublished,
		mainEntityOfPage: absoluteUrl(path),
		image: absoluteUrl(site.image),
		author: { '@id': `${site.url}/#person` }
	};
}
