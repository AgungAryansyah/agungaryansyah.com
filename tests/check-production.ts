import assert from 'node:assert/strict';

const origin = new URL(process.env.SITE_URL ?? 'https://agungaryansyah.com');
const expectedPages = [
	['/', 'Agung Aryansyah | Backend &amp; AI Engineer'],
	['/experience', 'Experience | Agung Aryansyah'],
	['/writings', 'Writings | Agung Aryansyah'],
	['/connect', 'Connect | Agung Aryansyah'],
	[
		'/writings/algorithm-and-data-structures-teaching-assistant',
		'Teaching Algorithms &amp; Data Structures at Universitas Brawijaya | Agung Aryansyah'
	],
	[
		'/writings/intern-at-a-laboratory',
		'Building NLP Systems During an Intelligent Systems Lab Internship | Agung Aryansyah'
	]
] as const;

function url(path: string) {
	return new URL(path, origin).href;
}

async function response(path: string, redirect: RequestRedirect = 'follow') {
	return fetch(url(path), { redirect });
}

async function assertRedirect(source: string, destination: string) {
	const result = await fetch(source, { redirect: 'manual' });
	assert.equal(result.status, 308, `Expected permanent redirect from ${source}`);
	assert.equal(
		result.headers.get('location'),
		destination,
		`Incorrect redirect destination for ${source}`
	);
}

assert.equal(origin.protocol, 'https:', 'SITE_URL must use HTTPS');
await assertRedirect(`http://${origin.host}/experience`, url('/experience'));
await assertRedirect(`https://www.${origin.hostname}/experience`, url('/experience'));
await assertRedirect(url('/experience/'), url('/experience'));

for (const [path, title] of expectedPages) {
	const result = await response(path);
	const html = await result.text();

	assert.equal(result.status, 200, `Expected ${path} to return 200`);
	assert.match(
		result.headers.get('content-type') ?? '',
		/^text\/html/,
		`Incorrect content type for ${path}`
	);
	assert(html.includes(`<title>${title}</title>`), `Incorrect content at ${path}`);
	assert(
		html.includes(`<link rel="canonical" href="${url(path)}"`),
		`Incorrect canonical at ${path}`
	);
}

const sitemapResponse = await response('/sitemap.xml');
const sitemap = await sitemapResponse.text();
assert.equal(sitemapResponse.status, 200, 'Sitemap did not return 200');
assert.match(
	sitemapResponse.headers.get('content-type') ?? '',
	/^application\/xml/,
	'Incorrect sitemap content type'
);

for (const [path] of expectedPages) {
	assert(sitemap.includes(`<loc>${url(path)}</loc>`), `Sitemap is missing ${path}`);
}

const missingResponse = await response('/this-page-does-not-exist');
const missingPage = await missingResponse.text();
assert.equal(missingResponse.status, 404, 'Unknown route did not return 404');
assert(missingPage.includes('name="robots" content="noindex"'), '404 page can be indexed');
