# kine-serenite.ca

Website of Virginie Dang, massage therapist in Charlevoix (Québec). A static Nuxt 4 site deployed to GitHub Pages.

## Requirements

- Node 24 (`nvm use` reads `.nvmrc`)
- pnpm (version pinned in `package.json`, `corepack enable` installs it)

## Commands

```bash
pnpm install     # install dependencies
pnpm dev         # dev server on http://localhost:3001
pnpm generate    # build the static site into .output/public
pnpm preview     # serve .output/public like GitHub Pages, on http://localhost:3001
pnpm lint        # ESLint
pnpm typecheck   # vue-tsc through nuxt typecheck
pnpm test        # tests against .output/public (run pnpm generate first)
```

## Adding a page

1. Create the page under `app/pages/`.
2. Call `usePageSeo({ title, description, path, schema })` with a trailing-slash `path`. `schema` is optional JSON-LD, rendered as an `application/ld+json` script. The page title comes from `title`.
3. Add its route, with a trailing slash, to `PRERENDER_ROUTES` in `shared/utils/routes.ts`. Unlinked pages are prerendered only because they're listed there. The list also drives every per-page test (content, images, schema, head, links, sitemap).
4. Add an entry for that route to `test/fixtures/seo-baseline.json`: its title, description, canonical URL, h1 and expected page text.
5. Add its URL and priority (0.8 by default) to `EXPECTED` in `test/sitemap.test.ts`. For a page that stays out of the sitemap, add its path to `sitemap.exclude` in `nuxt.config.ts` instead.
6. For a page with images, add each one's alt text to `IMAGE_ALT` in `app/utils/image-alt.ts`, keyed by file name; a wrong key fails typecheck.

A removed page goes into `LEGACY_REDIRECTS` in the same file. `nuxt generate` writes each entry as a page that redirects with a meta refresh. GitHub Pages can't send a 301, so visitors get that page; the route rule's 301 only takes effect where Nitro serves the site, as in `pnpm dev`.

## Request form

`/demande-de-massage/` posts to a Google Apps Script web app and protects the form with Cloudflare Turnstile. Both are set in `shared/utils/site.ts`: `APPS_SCRIPT_URL` (the script's `/exec` URL) and `TURNSTILE_SITE_KEY`. In `pnpm dev` the page uses Cloudflare's always-pass test key instead of `TURNSTILE_SITE_KEY`.

Both values are placeholders for now (a test echo script and Cloudflare's always-pass key). Replace them with the real Apps Script URL and Turnstile site key before merging to `main`; the steps are in `form-backend/README.md`. On `main`, a test in `test/content.test.ts` fails while either placeholder is still in place, so the deploy can't go out with them.

The script and the Turnstile widget are set up following [`form-backend/README.md`](form-backend/README.md) (in French). The Turnstile script loads on this page only.

## Deployment

Every push runs lint, typecheck, generate and tests. A push to `main` then deploys `.output/public` to GitHub Pages. The custom domain `kine-serenite.ca` is set in the repository's Pages settings; the `CNAME` file in `public/` is kept for reference only.

## Preview deploy

```bash
pnpm deploy:preview
```

Builds the site and publishes it to the Cloudflare Pages project `kine-serenite-apercu`, at https://kine-serenite-apercu.pages.dev/. It adds an `X-Robots-Tag: noindex` header, so search engines skip it. It needs a Cloudflare login (`wrangler` runs through `pnpm dlx`). The widget's hostnames must include `kine-serenite-apercu.pages.dev` for the form to work there.

## Notes

- The tests compare each page's text with `test/fixtures/seo-baseline.json`, reviewed against the client's copy. After a copy edit, regenerate the route's `text` from the build, check it line by line against the new copy, then commit it; after a price change, also update the rate literals in `test/content.test.ts`.
- French typography uses non-breaking spaces (U+00A0), and the fixtures keep them. Check them in the diff of a fixture.
- `test/fixtures/static-files.json` pins the hash of every file in `public/` except `sw.js`. Replacing an image or icon means updating its hash there.
- TypeScript stays on 6.0.x: typescript-eslint supports `typescript <6.1.0`, and TypeScript 7 ships no JavaScript compiler API for vue-tsc. Renovate is configured to respect this.
- `public/sw.js` unregisters the service worker that the previous version of the site installed. Keep it.
- Design tokens (colours, fonts, breakpoints) and the shared classes live in `app/assets/css/main.css`.
