// The texts of the app's pieces, in the language of the page, which the app itself takes from the browser.
import en from '../app/texts/en.json';
import pt from '../app/texts/pt.json';

const texts = document.documentElement.lang.startsWith('pt') ? pt : en;
const fill = (text, params) => text.replace(/\{(\w+)\}/g, (whole, name) => (Object.hasOwn(params, name) ? String(params[name]) : whole));

export const t = (key, params = {}) => fill(texts[key] ?? key, params);
export const said = ({ key, params, text }) => (texts[key] ? fill(texts[key], params) : text);
