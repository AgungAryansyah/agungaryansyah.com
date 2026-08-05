import { describe, expect, test } from 'bun:test';

const pages = [
	['index.html', 'Agung Aryansyah'],
	['experience.html', 'Experience | Agung Aryansyah'],
	['writings.html', 'Writings | Agung Aryansyah'],
	['connect.html', 'Connect | Agung Aryansyah'],
	[
		'writings/algorithm-and-data-structures-teaching-assistant.html',
		'Algorithms &amp; Data Structures Teaching Assistant | Agung Aryansyah'
	],
	['writings/intern-at-a-laboratory.html', 'Intern at a Laboratory | Agung Aryansyah']
] as const;

describe('static build', () => {
	for (const [path, title] of pages) {
		test(path, async () => {
			const file = Bun.file(`build/${path}`);
			expect(await file.exists()).toBe(true);

			const html = await file.text();
			expect(html).toContain(`<title>${title}</title>`);
			expect(html).toContain('name="description"');
			expect(html).toContain('http-equiv="content-security-policy"');
			expect(html).not.toContain('import type');
		});
	}

	test('does not emit the misspelled article route', async () => {
		expect(await Bun.file('build/writings/intern-at-a-labolatory.html').exists()).toBe(false);
	});
});
