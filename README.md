# Mahdyar Shekari — Portfolio

Static, bilingual portfolio at [mahdyarshk.github.io](https://mahdyarshk.github.io/). English is `/`; the fully translated Persian RTL version is `/fa/`. The project intentionally uses HTML, CSS, and vanilla JavaScript: no build step, framework, tracking, or runtime service is needed. The public project list stays empty until a project is explicitly approved for release.

## Preview locally

From the repository root, run `npx --yes serve .` (or any static HTTP server) and open its local URL. A static server is needed because the site uses root-relative paths. `index.html` is the English homepage; `fa/index.html` is the Persian homepage. The theme button cycles Light → Dark → System and stores the choice in local storage. Language links go directly to the equivalent homepage and preserve the theme. The English terminal keeps its history in session storage.

## Content maintenance

- Edit `index.html` and `fa/index.html` together. Keep work dates and experience descriptions consistent; English dates are Gregorian, Persian dates are shown in the Persian calendar.
- Keep project content unpublished by default. A future project should have both localized case-study pages and metadata. Before release, check the project status in source control and build artifacts; do not check private case-study source or assets into the public branch before publication approval.
- The terminal is informational only. Commands are mapped in `script.js`; outputs use `textContent`. Do not add evaluation, shell execution, or remote services.
- The English approved résumé is kept verbatim at `assets/Mahdyar_Shekari_Resume.pdf`. Confirm its contact details are approved for public download before enabling its public link.
- The provided image is used as a 72px circular portrait. Company artwork from the prior website was removed to give the page a consistent, restrained visual language.

## Fonts and assets

`assets/fonts/` holds locally hosted, variable WOFF2 subsets of DM Sans, Vazirmatn, and JetBrains Mono. See `assets/fonts/OFL.txt` for license and source links. `assets/portrait.jpg` and the résumé PDF were supplied for this project. The unchanged original employer logo assets are retained in the repository but are no longer referenced by the site.

## Deployment and publication gate

`.github/workflows/pages.yml` builds and uploads a Pages artifact on pushes and pull requests but has no Pages deployment job and no deploy token. It cannot publish a website. Configure GitHub Pages with **Deploy from a branch: Disabled / GitHub Actions only after explicit approval**; do not add a deployment job until publication is approved. A workflow dispatch builds a preview artifact only. The site source, including the résumé, is public once merged into this public GitHub Pages repository; do not merge until the résumé PDF and all content/assets are approved for public availability.

## Quality checks

Run `npm install` once, then `npm run check` to check HTML semantics, localized metadata, links, fonts, and accidental exposure of unpublished project details. `npm run build` makes a local static build in `dist/`. Check both routes in light, dark, and system themes at wide and narrow viewport widths; exercise terminal commands, history, completion, keyboard focus, and directionality. CI runs both checks on branch pushes, pull requests, and a manual dispatch. The workflow uploads the `dist` artifact for review; it does not deploy it.

## Publication checklist

- [ ] Confirm the résumé’s phone/contact details are approved for public download and read the PDF to verify certificate and credential claims.
- [ ] Review the built site in English and Persian, light and dark themes, at desktop, tablet, and mobile widths; capture and inspect screenshots.
- [ ] Verify keyboard-only flows, reduced motion, terminal commands/history/autocomplete, and external links.
- [ ] Approve the project-release state and public use of supplied portrait, fonts, and other assets.
- [ ] Configure Pages deployment only after the above checks are complete; the current workflow is intentionally build-only.
- [ ] Review and merge the pull request only after publication approval.
