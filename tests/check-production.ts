import assert from 'node:assert/strict';

const origin = new URL(process.env.SITE_URL ?? 'https://agungaryansyah.com');
const experienceOrigin = new URL(
	process.env.EXPERIENCE_URL ?? `${origin.protocol}//experience.${origin.host}`
);

const expectedPages = [
	[origin, '/', 'Agung Aryansyah | Backend &amp; AI Engineer'],
	[experienceOrigin, '/', 'Experience | Agung Aryansyah'],
	[origin, '/connect', 'Connect | Agung Aryansyah']
] as const;

function url(base: URL, path: string) {
	return new URL(path, base).href;
}

async function response(base: URL, path: string, redirect: RequestRedirect = 'follow') {
	return fetch(url(base, path), { redirect });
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
assert.equal(experienceOrigin.protocol, 'https:', 'EXPERIENCE_URL must use HTTPS');
await assertRedirect(`http://${origin.host}/connect`, url(origin, '/connect'));
await assertRedirect(`https://www.${origin.hostname}/connect`, url(origin, '/connect'));
await assertRedirect(url(origin, '/connect/'), url(origin, '/connect'));
await assertRedirect(url(origin, '/experience'), url(experienceOrigin, '/'));
await assertRedirect(url(origin, '/experience/'), url(experienceOrigin, '/'));
await assertRedirect(url(experienceOrigin, '/experience'), url(experienceOrigin, '/'));
await assertRedirect(url(experienceOrigin, '/experience/'), url(experienceOrigin, '/'));

for (const [base, path, title] of expectedPages) {
	const result = await response(base, path);
	const html = await result.text();
	const canonical = url(base, path);

	assert.equal(result.status, 200, `Expected ${canonical} to return 200`);
	assert.match(
		result.headers.get('content-type') ?? '',
		/^text\/html/,
		`Incorrect content type for ${canonical}`
	);
	assert(html.includes(`<title>${title}</title>`), `Incorrect content at ${canonical}`);
	assert(
		html.includes(`<link rel="canonical" href="${canonical}"`),
		`Incorrect canonical at ${canonical}`
	);

	if (path === '/') {
		const stylesheetMatch = html.match(/href="(\/_app\/immutable\/assets\/[^"]+\.css)"/);
		assert(stylesheetMatch, `Missing immutable stylesheet link at ${canonical}`);
		const assetResponse = await response(base, stylesheetMatch[1]);
		assert.equal(assetResponse.status, 200, `Failed to fetch ${stylesheetMatch[1]} on ${base}`);
		const cacheControl = assetResponse.headers.get('cache-control') ?? '';
		assert(
			cacheControl.includes('immutable') && cacheControl.includes('max-age=31536000'),
			`Missing immutable Cache-Control on ${base}${stylesheetMatch[1]}: ${cacheControl}`
		);
	}
}

const sitemapResponse = await response(origin, '/sitemap.xml');
const sitemap = await sitemapResponse.text();
assert.equal(sitemapResponse.status, 200, 'Sitemap did not return 200');
assert.match(
	sitemapResponse.headers.get('content-type') ?? '',
	/^application\/xml/,
	'Incorrect sitemap content type'
);

for (const [base, path] of expectedPages) {
	assert(sitemap.includes(`<loc>${url(base, path)}</loc>`), `Sitemap is missing ${path}`);
}

const experienceRobots = await response(experienceOrigin, '/robots.txt');
assert.equal(experienceRobots.status, 200, 'Experience robots.txt did not return 200');
assert(
	(await experienceRobots.text()).includes(`Sitemap: ${url(origin, '/sitemap.xml')}`),
	'Experience robots.txt does not point to the central sitemap'
);

const missingResponse = await response(origin, '/this-page-does-not-exist');
const missingPage = await missingResponse.text();
assert.equal(missingResponse.status, 404, 'Unknown route did not return 404');
assert(missingPage.includes('name="robots" content="noindex"'), '404 page can be indexed');

const missingWritingsResponse = await response(origin, '/writings');
assert.equal(missingWritingsResponse.status, 404, 'Removed writings route did not return 404');

const missingExperienceResponse = await response(experienceOrigin, '/connect');
const missingExperiencePage = await missingExperienceResponse.text();
assert.equal(missingExperienceResponse.status, 404, 'Apex route did not return 404 on experience');
assert(
	missingExperiencePage.includes('name="robots" content="noindex"'),
	'Experience 404 page can be indexed'
);
