# ritmelli.com

Static website for Ritmelli, the free Windows app that plays music, voice effects, and quick sounds through your microphone in VRChat, Discord, and other games and calls.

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

- `src/components/Pagina.astro`: the whole page. Each section has a track (`data-faixa`), and the cover of that track lights the page.
- `src/components/SessaoPrivacidade.astro`: the privacy page of the session service, at `/sessao/privacidade/` and `/en/session/privacy/`, with its copy in `src/i18n/sessao-privacidade.ts`.
- `src/i18n/`: page copy per language.
- `src/styles/site.css`: all styles of the page.
- `src/app/`: the interface of the app, copied unchanged. The page runs its pieces: the window, and the hero that mixes one song into the next.
- `src/demo/`: what stands in for the app. `player.ts` is the simulated player that leads the window, the waveforms and the light of the page; `lane.ts` draws the lanes of sound; `page.ts` puts it all on the page; `mirror.js`, `send.js` and `texts.js` connect the pieces of `src/app/` to it.
- `src/pages/demo/window.astro`: the window of the app, in a frame of the home page. It opens from 900 px wide, in browsers with `moveBefore`; elsewhere the page keeps the picture of the window.
- `src/assets/app/`: pictures of the app per language (`name_pt.webp`, `name_en.webp`).
- `public/demo/`: the invented tracks: their covers, the waveforms and the blurred light of each cover.
- `public/`: fonts, icons, Open Graph images, `robots.txt`, and `_headers` (cache on Cloudflare Pages).

The sitemap (`sitemap-index.xml`) is generated at build time.

## Updating the interface of the app

```sh
node scripts/copy-app-ui.mjs ../ritmelli   # a checkout of ritmelli/ritmelli at the release tag
```

It copies the pieces the page runs, with their texts. Then take the pictures of `src/assets/app/` again, from the app in `--mock`. Every song, artist and cover on the page is invented: `src/demo/tracks.json` holds them, with the transitions that the planner of the app made for them.

## Deploy

Every push to `main` builds the site and publishes `dist/` to the Cloudflare Pages project `ritmelli` (`.github/workflows/deploy.yml`). The workflow needs the repository secrets `CLOUDFLARE_API_TOKEN` (Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.

## License

`src/app/` is the interface of [Ritmelli](https://github.com/ritmelli/ritmelli), under the GNU General Public License v3.0 (`src/app/LICENSE`), and so are the scripts of the page, which include it. Commissioner and Inter are under the SIL Open Font License 1.1.
