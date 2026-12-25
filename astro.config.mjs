// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** The pieces of the app load their sheets by new URL(). As ?url imports, Vite also bundles what a sheet imports. */
const appSheets = {
  name: 'app-sheets',
  /** @type {'pre'} */
  enforce: 'pre',
  /**
   * @param {string} code
   * @param {string} id
   */
  transform(code, id) {
    if (!/\/src\/app\/.*\.js$/.test(id)) return;
    /** @type {string[]} */
    const sheets = [];
    const body = code.replace(/new URL\("([^"]+\.css)", import\.meta\.url\)\.href/g, (_, file) => {
      sheets.push(`import sheet${sheets.length} from "./${file}?url";`);
      return `sheet${sheets.length - 1}`;
    });
    if (sheets.length) return { code: `${sheets.join('\n')}\n${body}`, map: null };
  },
};

export default defineConfig({
  site: 'https://ritmelli.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // the window of the demo is a frame of the home page, not a page to find
      filter: (page) => !page.includes('/demo/'),
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en' },
      },
    }),
  ],
  vite: { plugins: [appSheets] },
});
