// Copies the parts of the Ritmelli interface that this site runs, unchanged, from a checkout of the app:
//   node scripts/copy-app-ui.mjs ../ritmelli
// It follows the imports from the entries below into src/app/, and writes the texts of those pieces to src/app/texts/.
// mirror.js, send.js and texts.js are this site's own (src/demo/): they stand in for the connection to the app.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, join, posix } from 'node:path';

const checkout = process.argv[2];
if (!checkout) throw new Error('usage: node scripts/copy-app-ui.mjs <path to a ritmelli checkout>');
const from = join(checkout, 'ui/src');
const to = 'src/app';
const OURS = new Set(['mirror.js', 'send.js', 'texts.js']);
const ENTRIES = ['base.css', 'pieces/ambient/piece.js', 'layouts/desk.js', 'pieces/hero/piece.js'];

const found = new Set();
const queue = [...ENTRIES];
while (queue.length) {
  const file = queue.pop();
  if (found.has(file) || OURS.has(file)) continue;
  found.add(file);
  const code = await readFile(join(from, file), 'utf8');
  const links = file.endsWith('.css')
    ? [...code.matchAll(/@import url\(([^)]+)\)/g), ...code.matchAll(/src: url\((fonts\/[^)]+)\)/g)]
    : [...code.matchAll(/^import (?:[^;'"]* from )?["'](\.\.?\/[^"']+\.js)["']/gm), ...code.matchAll(/new URL\("([^"]+)", import\.meta\.url\)/g)];
  for (const [, link] of links) queue.push(posix.join(posix.dirname(file), link));
}

await rm(to, { recursive: true, force: true });
for (const file of found) {
  await mkdir(dirname(join(to, file)), { recursive: true });
  await cp(join(from, file), join(to, file));
}

// Each text is a table ["key"] with en and pt, in basic strings. Keep those the copied code names, whole or by the start
// of a template such as `visor.reason.${reason}`.
const texts = { en: {}, pt: {} };
const code = (await Promise.all([...found].filter((file) => file.endsWith('.js')).map((file) => readFile(join(from, file), 'utf8')))).join('\n');
const starts = [...new Set([...code.matchAll(/`([a-z_]+\.[a-z_.]*)\$\{/g)].map(([, start]) => start))];
const used = (key) => code.includes(`"${key}"`) || starts.some((start) => key.startsWith(start));
for (const file of await readdir(from, { recursive: true })) {
  if (!file.endsWith('texts.toml')) continue;
  const toml = await readFile(join(from, file), 'utf8');
  for (const [, key, body] of toml.matchAll(/^\["([^"]+)"\]\n((?:(?!\[).*\n?)*)/gm)) {
    if (!used(key)) continue;
    for (const [, lang, text] of body.matchAll(/^(en|pt) = (".*")$/gm)) texts[lang][key] = JSON.parse(text);
  }
}
const missing = [...new Set([...code.matchAll(/\bt\("([^"]+)"/g)].map(([, key]) => key))].filter((key) => !texts.pt[key] || !texts.en[key]);
if (missing.length) throw new Error(`no text for ${missing.join(', ')}`);
const recipes = join(checkout, 'src/ritmelli/features/voice/effects');
for (const file of (await readdir(recipes)).filter((name) => name.endsWith('.toml'))) {
  const toml = await readFile(join(recipes, file), 'utf8');
  for (const field of ['name', 'desc']) {
    const [, pt, en] = toml.match(new RegExp(`^${field} = \\{pt = ("[^\\n]*?"), en = ("[^\\n]*?")\\}`, 'm'));
    texts.pt[`effect.${file.slice(0, -5)}.${field}`] = JSON.parse(pt);
    texts.en[`effect.${file.slice(0, -5)}.${field}`] = JSON.parse(en);
  }
}
for (const file of OURS) await writeFile(join(to, file), `export * from '../demo/${file}';\n`);
await cp(join(from, 'fonts/Inter-OFL.txt'), join(to, 'fonts/Inter-OFL.txt'));
await mkdir(join(to, 'texts'));
for (const lang of ['pt', 'en']) await writeFile(join(to, 'texts', `${lang}.json`), `${JSON.stringify(texts[lang], null, 1)}\n`);
await cp(join(checkout, 'LICENSE'), join(to, 'LICENSE'));
const commit = execFileSync('git', ['-C', checkout, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
await writeFile(join(to, 'README.md'), `# Ritmelli interface

Copied unchanged from \`ui/src\` of [ritmelli/ritmelli](https://github.com/ritmelli/ritmelli/tree/${commit}) by
\`scripts/copy-app-ui.mjs\`, except \`mirror.js\`, \`send.js\` and \`texts.js\`, which point to \`src/demo/\`. Do not edit these
files here. They are under the GNU General Public License v3.0 (\`LICENSE\`), and Inter under the SIL Open Font License 1.1.
`);
console.log(`${found.size} files, ${Object.keys(texts.pt).length} texts, from ${commit}`);
