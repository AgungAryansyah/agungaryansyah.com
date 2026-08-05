# Personal Website

Static personal website built with SvelteKit, Tailwind CSS, and mdsvex.

## Development

Install dependencies and start the development server:

```sh
bun install
bun run dev
```

## Validation

```sh
bun run lint
bun run check
bun run test
bun run build
bun audit
```

The production build is written to `build/` as prerendered HTML.

## Deployment

Copy `.env.example` to `.env` and configure the VPS connection and destination directories. The Make targets build the site, synchronize it with rsync, install the matching Caddy site definition, validate Caddy, and reload it.

```sh
make deploy-dev
make deploy-prod
```
