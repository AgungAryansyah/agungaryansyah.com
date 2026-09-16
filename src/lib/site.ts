import portrait from '$lib/assets/agung1.webp';

export const site = {
	url: 'https://agungaryansyah.com',
	name: 'Agung Aryansyah',
	description:
		'Personal website of Agung Aryansyah, a Computer Science student and backend and AI engineer from Indonesia.',
	image: portrait,
	imageAlt: 'Portrait of Agung Aryansyah',
	imageWidth: 1800,
	imageHeight: 1806,
	sameAs: ['https://github.com/AgungAryansyah', 'https://linkedin.com/in/agungaryansyah']
} as const;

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
