# Mahdyar Shekari Portfolio

Static portfolio built with Astro and TypeScript. Project content lives in `src/data/projects.json`; the shared project route generates six case studies and the homepage showcase. Site styling and interaction code live in `src/styles` and `src/scripts`.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run check` and `npm run build` before previewing with `npm run preview`.

## Deployment

GitHub Actions checks and builds pushes to `main`. It deploys to GitHub Pages when the repository variable `SITE_PUBLICATION_APPROVED` is set to `true`.

The production build includes a privacy check for public output and verifies the approved résumé checksum.
