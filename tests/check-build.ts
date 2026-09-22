import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const origin = 'https://agungaryansyah.com';
const experienceOrigin = 'https://experience.agungaryansyah.com';

type Page = {
	path: string;
	title: string;
	canonical: string;
	type: 'website' | 'article';
	publishedTime?: string;
	schemaTypes?: string[];
};

const pages: Page[] = [
	{
		path: 'index.html',
		title: 'Agung Aryansyah | Backend &amp; AI Engineer',
		canonical: `${origin}/`,
		type: 'website',
		schemaTypes: ['WebSite', 'Person']
	},
	{
		path: 'experience.html',
		title: 'Experience | Agung Aryansyah',
		canonical: `${experienceOrigin}/`,
		type: 'website'
	},
	{
		path: 'writings.html',
		title: 'Writings | Agung Aryansyah',
		canonical: `${origin}/writings`,
		type: 'website'
	},
	{
		path: 'connect.html',
		title: 'Connect | Agung Aryansyah',
		canonical: `${origin}/connect`,
		type: 'website'
	},
	{
		path: 'writings/algorithm-and-data-structures-teaching-assistant.html',
		title: 'Teaching Algorithms &amp; Data Structures at Universitas Brawijaya | Agung Aryansyah',
		canonical: `${origin}/writings/algorithm-and-data-structures-teaching-assistant`,
		type: 'article',
		publishedTime: '2025-09-01',
		schemaTypes: ['BlogPosting']
	},
	{
		path: 'writings/intern-at-a-laboratory.html',
		title: 'Building NLP Systems During an Intelligent Systems Lab Internship | Agung Aryansyah',
		canonical: `${origin}/writings/intern-at-a-laboratory`,
		type: 'article',
		publishedTime: '2025-09-01',
		schemaTypes: ['BlogPosting']
	}
] as const;

function count(html: string, pattern: RegExp) {
	return [...html.matchAll(pattern)].length;
}

function schemas(html: string) {
	return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(
		([, value]) => {
			const parsed = JSON.parse(value);
			return Array.isArray(parsed) ? parsed : [parsed];
		}
	);
}

for (const page of pages) {
	const file = `build/${page.path}`;
	assert(existsSync(file), `Missing ${file}`);

	const html = readFileSync(file, 'utf8');
	assert.equal(count(html, /<title>/g), 1, `Expected one title in ${file}`);
	assert(html.includes(`<title>${page.title}</title>`), `Incorrect title in ${file}`);
	assert.equal(count(html, /<meta name="description"/g), 1, `Expected one description in ${file}`);
	assert.equal(count(html, /<link rel="canonical"/g), 1, `Expected one canonical in ${file}`);
	assert(html.includes(`href="${page.canonical}"`), `Incorrect canonical in ${file}`);
	assert(html.includes(`property="og:type" content="${page.type}"`), `Missing OG type in ${file}`);
	assert(
		html.includes(`property="og:url" content="${page.canonical}"`),
		`Incorrect OG URL in ${file}`
	);
	assert(
		html.includes('name="twitter:card" content="summary_large_image"'),
		`Missing Twitter card in ${file}`
	);
	assert(
		html.includes('name="robots" content="index,follow,max-image-preview:large"'),
		`Missing robots metadata in ${file}`
	);
	assert(html.includes('http-equiv="content-security-policy"'), `Missing CSP in ${file}`);
	const inlineScript = html.match(/<script>([\s\S]*?)<\/script>/);
	assert(inlineScript, `Missing inline bootstrap script in ${file}`);
	const inlineHash = createHash('sha256').update(inlineScript[1]).digest('base64');
	assert(
		html.includes(`'sha256-${inlineHash}'`),
		`CSP in ${file} does not allow inline script hash sha256-${inlineHash}`
	);
	assert(!html.includes('import type'), `TypeScript leaked into ${file}`);

	if (page.publishedTime) {
		assert(
			new RegExp(`property="article:published_time" content="${page.publishedTime}[^"]*"`).test(
				html
			),
			`Missing publication time in ${file}`
		);
	}

	for (const schemaType of page.schemaTypes ?? []) {
		assert(
			schemas(html).some((schema) => schema['@type'] === schemaType),
			`Missing ${schemaType} schema in ${file}`
		);
	}

	if (page.type === 'article') {
		assert(page.publishedTime, `Missing expected publication time for ${file}`);
		const articleSchema = schemas(html).find((schema) => schema['@type'] === 'BlogPosting');
		assert.equal(
			articleSchema?.mainEntityOfPage,
			page.canonical,
			`Incorrect article URL in ${file}`
		);
		assert.equal(
			articleSchema?.author?.['@id'],
			`${origin}/#person`,
			`Incorrect article author in ${file}`
		);
		assert(
			String(articleSchema?.datePublished).startsWith(page.publishedTime),
			`Incorrect article date in ${file}`
		);
	}
}

const sitemap = readFileSync('build/sitemap.xml', 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
const canonicalUrls = pages.map((page) => page.canonical);

assert(
	sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'),
	'Missing sitemap XML declaration'
);
assert.deepEqual(
	new Set(sitemapUrls),
	new Set(canonicalUrls),
	'Sitemap URLs do not match canonical URLs'
);
assert.equal(sitemapUrls.length, canonicalUrls.length, 'Sitemap contains duplicate URLs');

const robots = readFileSync('build/robots.txt', 'utf8');
assert(
	robots.includes(`Sitemap: ${origin}/sitemap.xml`),
	'robots.txt does not declare the sitemap'
);

const notFound = readFileSync('build/404.html', 'utf8');
assert(notFound.includes('name="robots" content="noindex"'), '404 page can be indexed');
assert(!existsSync('build/writings/intern-at-a-labolatory.html'), 'Misspelled route was emitted');

const homeHtml = readFileSync('build/index.html', 'utf8');
assert(
	homeHtml.includes(`href="${experienceOrigin}/"`),
	'Home page does not link to the experience subdomain'
);

const experienceHtml = readFileSync('build/experience.html', 'utf8');
assert(
	experienceHtml.includes(`href="${origin}/"`),
	'Experience page does not link back to the main origin'
);
assert(
	experienceHtml.includes(`href="${origin}/writings/intern-at-a-laboratory"`),
	'Experience page does not link to writing on the main origin'
);
assert(
	experienceHtml.includes(
		`href="${origin}/writings/algorithm-and-data-structures-teaching-assistant"`
	),
	'Experience page does not link to teaching reflections on the main origin'
);
