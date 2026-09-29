import type { IncomingMessage, ServerResponse } from 'node:http';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

function localSubdomainPlugin(): Plugin {
	const redirectExperience = (req: IncomingMessage, res: ServerResponse) => {
		const hostHeader = req.headers.host ?? '';
		const [hostname, port] = hostHeader.split(':');
		const url = new URL(req.url ?? '/', `http://${hostHeader || 'localhost'}`);
		const portSuffix = port ? `:${port}` : '';

		if (
			hostname === 'localhost' &&
			(url.pathname === '/experience' || url.pathname === '/experience/')
		) {
			res.writeHead(308, { Location: `http://experience.localhost${portSuffix}/${url.search}` });
			res.end();
			return true;
		}

		if (
			hostname === 'experience.localhost' &&
			(url.pathname === '/experience' || url.pathname === '/experience/')
		) {
			res.writeHead(308, { Location: `/${url.search}` });
			res.end();
			return true;
		}

		return false;
	};

	return {
		name: 'local-experience-subdomain',
		configureServer(server) {
			server.middlewares.use((req, res, next) => {
				if (redirectExperience(req, res)) return;
				next();
			});
		},
		configurePreviewServer(server) {
			server.middlewares.use((req, res, next) => {
				if (redirectExperience(req, res)) return;

				const hostHeader = req.headers.host ?? '';
				const [hostname] = hostHeader.split(':');
				const url = new URL(req.url ?? '/', `http://${hostHeader || 'localhost'}`);

				if (hostname === 'experience.localhost') {
					if (url.pathname === '/') {
						req.url = `/experience.html${url.search}`;
						return next();
					}
					if (url.pathname.startsWith('/_app/') || url.pathname === '/robots.txt') {
						return next();
					}
					req.url = '/404.html';
					res.statusCode = 404;
					return next();
				}

				next();
			});
		}
	};
}

export default defineConfig({
	build: {
		assetsInlineLimit: (filePath) => (filePath.endsWith('.woff2') ? false : undefined)
	},
	plugins: [localSubdomainPlugin(), tailwindcss(), sveltekit()]
});
