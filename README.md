# Mahdyar Shekari — Portfolio

Astro static portfolio for `https://mahdyarshk.github.io/`, with English at `/` and Persian RTL at `/fa/`. It uses TypeScript, Tailwind CSS 4 through the Vite plugin, shared Astro components, Lucide Astro icons, MDX, and generated sitemaps. There is no client framework, analytics, tracking, or external runtime dependency.

## Local development

Requires Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Use the local URL printed by Astro. `npm run check` runs Astro and TypeScript diagnostics plus static privacy, language route, and sitemap checks. `npm run build` makes a production site in `dist/`; `npm run preview` serves that exact build locally.

## Architecture and content

- `src/data/portfolio.ts` holds the typed English and Persian copy and résumé-derived experience/education data. Use this file when editing translations; the two pages share one component tree.
- `src/components/` contains the responsive site header, accessible navigation, interactive terminal, and shared portfolio renderer. `src/layouts/` provides common metadata and case-study shells.
- `src/content.config.ts` defines the MDX project collection. Each project needs matching English/Persian entries with the same `translationKey`, `slug`, and `published: true`. Build routes are generated only for a published pair; drafts are excluded from generated HTML and the sitemap. Do not commit confidential project details even in an unpublished source file.
- `src/styles/global.css` contains the custom visual system plus Tailwind CSS 4 utilities. Fonts are self-hosted under `public/assets/fonts/` with their OFL licenses. The supplied portrait is in `public/assets/portrait.jpg`.
- The terminal is an English-only command registry in `src/scripts/site.ts`. Command responses render with `textContent`; input is never evaluated or sent to a service. Session history uses `sessionStorage`.

## Release controls

The résumé is withheld from `public/` and from generated output because it contains an unapproved phone number. The workflow fails its privacy check if a PDF or a mobile phone pattern appears in `dist/`. The source repository was made public after the initial PR commit already added the résumé; that historical commit remains reachable. Git history has not been rewritten. Treat public removal of that historical blob as unresolved until the repository owner decides how to handle the already-public exposure.

The Pages workflow builds and validates pushes to `main` and pull requests. Its deployment job runs only when `SITE_PUBLICATION_APPROVED=true` is set as a repository Actions variable and the GitHub Pages source is configured to GitHub Actions. Keep that variable unset until the owner has reviewed the public asset set and resolved the historical résumé exposure. Then every successful `main` build deploys automatically. The deployment job and Pages source are currently gated/disabled.

Before enabling public deployment:

- [ ] Resolve the already-public résumé commit without force-rewriting history; confirm no public refs expose the PDF.
- [ ] Obtain explicit approval before adding the résumé or phone number to the public site.
- [ ] Review the supplied portrait and fonts, and verify all asset licenses.
- [ ] Inspect English/Persian routes in light/dark themes on desktop/tablet/mobile, including terminal and mobile navigation.
- [ ] Review generated sitemap and page metadata; keep project case studies unpublished until release is explicitly approved.
- [ ] Configure Pages source to GitHub Actions and set `SITE_PUBLICATION_APPROVED=true` only after release review.
