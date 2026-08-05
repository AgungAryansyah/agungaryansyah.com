import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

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

for (const [path, title] of pages) {
	const file = `build/${path}`;
	assert(existsSync(file), `Missing ${file}`);

	const html = readFileSync(file, 'utf8');
	assert(html.includes(`<title>${title}</title>`), `Missing title in ${file}`);
	assert(html.includes('name="description"'), `Missing description in ${file}`);
	assert(html.includes('http-equiv="content-security-policy"'), `Missing CSP in ${file}`);
	assert(!html.includes('import type'), `TypeScript leaked into ${file}`);
}

assert(!existsSync('build/writings/intern-at-a-labolatory.html'), 'Misspelled route was emitted');
