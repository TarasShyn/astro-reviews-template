# Astro reviews page template

A single static page that shows customer reviews of your product, quoted in full, each linked to the original. Built with Astro and Tailwind CSS v4. It ships as plain HTML, so you can host it anywhere. A Cloudflare Workers config is included.

What you get:

- A three-column review wall that drops to one column on small screens
- Star ratings with partial fills, plus an average rating in the header
- Light and dark mode, following the OS setting until the visitor picks one
- `SoftwareApplication` JSON-LD with a `Review` entry for each card
- A generated `robots.txt` and `sitemap.xml`

## Getting started

```bash
git clone https://github.com/TarasShyn/astro-reviews-template.git my-reviews
cd my-reviews
pnpm install
pnpm dev
```

## Make it yours

1. Edit `src/site.config.ts`. It holds the product name, links, page title, description, headline and button label. `url` is the domain the page will live on.
2. Replace the sample entries in `src/data/reviews.ts` with real reviews. Put each paragraph in its own `body` entry. Leave out `rating` for write-ups that have no score. Cards with no `avatar` show the author's initials.
3. Swap `public/logo.svg` and `public/favicon.svg` for your own. To show a social preview image, add it to `public/` and set `ogImage` in the config.
4. Change the colors at the top of `src/styles/global.css`. The `:root` block sets light mode and `html[data-mode="dark"]` sets dark mode.

Only publish reviews you have permission to republish. Keep them word for word. Google's review snippet rules expect every rating in the structured data to also appear on the page.

## Commands

```bash
pnpm dev         # local dev server
pnpm build       # static build to dist/
pnpm preview     # serve the built site
pnpm run deploy  # build, then deploy to Cloudflare Workers
```

## Deploying

The build output in `dist/` is static, so any static host works: Netlify, Vercel, GitHub Pages or an S3 bucket.

For Cloudflare, set `name` in `wrangler.jsonc` and run `pnpm run deploy`. To serve it on your own domain, add a route:

```jsonc
"routes": [{ "pattern": "reviews.example.com", "custom_domain": true }]
```

## License

MIT
