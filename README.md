# ritmelli.com

Static website for Ritmelli, the free Windows app that plays music, voice effects, and a soundboard through your microphone in VRChat, Discord, and other games and calls.

Built with [Astro](https://astro.build). Portuguese (Brazil) lives at `/`, English at `/en/`. Both routes render the same page component (`src/components/Pagina.astro`) with copy from `src/i18n/pt.ts` and `src/i18n/en.ts`.

## Requirements

Node.js 22.23.4 or newer (Astro 7 refuses older versions).

## Commands

```sh
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the built dist/ locally
```

## Layout

- `src/components/Pagina.astro`: the whole page (head, sections, page script).
- `src/i18n/`: page copy per language.
- `src/styles/site.css`: all styles.
- `src/assets/app/`: app screenshots per language (`name_pt.png`, `name_en.png`). Pixel art is served as is; only the full app window (`app_*.png`) is resized into a responsive WebP `srcset`.
- `src/assets/tex/`: room and texture pixel art.
- `public/`: fonts, favicons, Open Graph images, `robots.txt`, and `_headers` (long cache for `/_astro/*` and `/fonts/*` on Cloudflare Pages).

The sitemap (`sitemap-index.xml`) is generated at build time.

## Deploy

Every push to `main` builds the site and publishes `dist/` to the Cloudflare Pages project `ritmelli` (`.github/workflows/deploy.yml`). The workflow needs the repository secrets `CLOUDFLARE_API_TOKEN` (Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.
