# AGENTS.md

kine-serenite.ca is a static Nuxt 4 site built with Tailwind 4 and Nuxt UI, prerendered and deployed to GitHub Pages. The site content is in French. Everything else is in English: READMEs, this file, code comments and commit messages. Read `README.md` first: it lists the commands, the steps for adding a page and how deployment works.

## Setup and checks

- Node comes from `.nvmrc` (`nvm use`). Use pnpm, not npm or yarn.
- Before every commit, run `pnpm lint && pnpm typecheck && pnpm generate && pnpm test`. The tests read the built site in `.output/public`, so generate before you test.
- After editing Vue or TypeScript files, run `pnpm lint --fix`: ESLint also enforces the formatting.

## Static hosting

- Every page is prerendered and nothing runs on a server in production. Don't add server routes or API endpoints, because GitHub Pages can't serve them.
- The request form posts to a Google Apps Script web app (`APPS_SCRIPT_URL` in `shared/utils/site.ts`). That is still no server route: the endpoint lives outside the site.
- Cloudflare Turnstile is the only third-party script, loaded on `/demande-de-massage/` only. `test/assets.test.ts` fails if Turnstile loads on another page or if anything loads from Google Fonts or jsDelivr.
- Icons are bundled at build time from the installed `@iconify-json/*` collections, and there is no icon API to fall back on. Nuxt Icon finds them by scanning the source and only sees names written out in full, so write `i-mdi-phone` rather than building a name from a variable.
- Every internal URL ends with `/`: links, canonicals, the routes in `shared/utils/routes.ts` and the URLs in the sitemap test.

## Content and layout

- The tests compare each page's text exactly, collapsing only ASCII whitespace. Apostrophe style (`'` or `’`) and `&nbsp;` count, so leave them as they are unless you're asked to change the copy.
- Templates compile with `whitespace: 'preserve'`. A line break between two tags renders as a space, so rewrapping a template can change the page.
- Breakpoints are `sm` 640px, `md` 900px, `lg` 1024px, `xl` 1100px and `2xl` 1200px, set in `app/assets/css/main.css`. Build mobile-first with Tailwind utilities and use no `U*` Nuxt UI components in new code.
- Colour and font tokens (`--color-*`, `--font-serif`, `--font-sans`) and the shared classes (`btn-primary`, `btn-secondary` with `.btn-arrow`, `card`, `eyebrow`, `pill`, `action-link`) live in `main.css`; reuse them. Fonts are Literata 500 with the `opsz` axis for headings and Inter 400/500/600 for text, set in `nuxt.config.ts`. The site is light mode only.
- Write U+00A0 (not a plain space) before `:` `;` `?` `!` `$` and `%`, between a number and its unit, and inside thousands (`1 500`).
- Adjacent blocks with no whitespace between them (`v-for` items, `<br>`-separated lines) glue their words together in the text fixtures. End each `v-for` block with `{{ ' ' }}`.
- Add a page by following README. Change the form config with `form-backend/README.md`.

## Commits

- The subject is a gitmoji followed by a short lowercase sentence (see `git log`).
- Make one logical change per commit and add files by explicit path, not with `git add -A`.

@AGENTS.local.md
