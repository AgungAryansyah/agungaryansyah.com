import { site } from '$lib/site';

const staticUrls = [`${site.url}/`, `${site.experienceUrl}/`, `${site.url}/connect`];

function escapeXml(value: string) {
	return value.replace(/[<>&'"]/g, (character) => {
		return {
			'<': '&lt;',
			'>': '&gt;',
			'&': '&amp;',
			"'": '&apos;',
			'"': '&quot;'
		}[character]!;
	});
}

function urlEntry(url: string, lastmod?: string) {
	return `\n  <url>\n    <loc>${escapeXml(url)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`;
}

export const prerender = true;

export function GET() {
	const body = staticUrls.map((url) => urlEntry(url)).join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}\n</urlset>`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
