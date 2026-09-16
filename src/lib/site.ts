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
