const siteUrl = 'https://agungaryansyah.com';

const staticPaths = ['/', '/experience', '/writings', '/connect'];

type ArticleModule = {
	metadata: {
		date?: string;
	};
};

const articles = import.meta.glob<ArticleModule>('../writings/*/+page.md', { eager: true });

function escapeXml(value: string) {
	return value.replace(/[<>&'\"]/g, (character) => {
		return {
			'<': '&lt;',
			'>': '&gt;',
			'&': '&amp;',
			"'": '&apos;',
			'"': '&quot;'
		}[character]!;
	});
}

function urlEntry(path: string, lastmod?: string) {
	return `\n  <url>\n    <loc>${escapeXml(`${siteUrl}${path}`)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`;
}

export const prerender = true;

export function GET() {
	const articleEntries = Object.entries(articles).map(([path, module]) => {
		const slug = path.split('/')[2];
		return urlEntry(`/writings/${slug}`, module.metadata.date);
	});

	const body = [...staticPaths.map((path) => urlEntry(path)), ...articleEntries].join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}\n</urlset>`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
