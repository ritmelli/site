// What moves on the home page. One player leads the window, the transition, the lanes of sound and the light of the page.
import { liveTransition } from '../app/pieces/deck/air.js';
import { icon } from '../app/pieces/icons.js';
import { mount as hero } from '../app/pieces/hero/piece.js';
import { t } from '../app/texts.js';
import { Lane, shaped, struck } from './lane';
import { Player, type Lang } from './player';
import voices from './voice.json';

type Texts = { recusa: string; compartilhar: string; abraNoPc: string };
const texts: Texts = JSON.parse(document.getElementById('textos-js')!.textContent!);
const lang: Lang = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en';
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const one = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

const player = new Player(lang, texts.recusa, !calm.matches);
const windowView = player.view();
Object.assign(window, { ritmelli: { player, window: windowView } });

/* The light of the page: the colors of the cover on the deck. While two tracks cross, those of the next one sweep in
   from the right, as behind the window of the app; any other change of track fades. */
(function light() {
  const root = one('.luz');
  const [under, over] = all('.luz > div');
  const live = liveTransition(player.view().mirror);
  const src = (ref: string) => `/demo/light/${ref.slice(ref.indexOf(':') + 1)}`;
  const show = (layer: HTMLElement, address: string) => {
    if (layer.dataset.src === address) return;
    layer.dataset.src = address;
    layer.style.backgroundImage = `image-set(url(${address}.avif) type("image/avif"), url(${address}.webp) type("image/webp"))`;
  };
  let top = over;
  let warmed = '';

  function paint() {
    const view = live();
    const next = player.state.queue.items[0]?.ref;
    if (next && next !== warmed) new Image().src = `${src(warmed = next)}.avif`;
    if (view?.out && view.into) {
      show(under, src(view.out.ref));
      show(over, src(view.into.ref));
      top = over;
      root.dataset.passando = '';
      root.style.setProperty('--passou', String(view.blend));
      return;
    }
    const address = src(player.state.playback.track.ref);
    const crossed = 'passando' in root.dataset;
    if (crossed) delete root.dataset.passando;
    if (top.dataset.src === address) return;
    // the light that shows now stays on top of the new one and fades away
    const now = top.dataset.src ?? '';
    show(over, now);
    over.style.transition = 'none';
    over.style.opacity = '1';
    show(under, address);
    top = under;
    void over.offsetWidth;
    over.style.removeProperty('transition');
    over.style.opacity = '0';
  }

  player.subscribe(() => {
    if (live()) over.style.removeProperty('opacity');
    paint();
  });
  player.hear(paint);
  show(over, src(player.state.playback.track.ref));
  paint();
})();

/* The app's own window, over its picture, where there is room for it. */
(function appWindow() {
  const place = one('.janela');
  const room = matchMedia('(min-width: 900px)');
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  // the layout of the app moves its pieces with moveBefore, which Safari does not have: there the picture stays
  if (saving || !('moveBefore' in Element.prototype)) return;
  const open = () => {
    if (!room.matches || place.querySelector('iframe')) return;
    const frame = Object.assign(document.createElement('iframe'), { src: '/demo/window/', title: place.dataset.titulo });
    addEventListener('ritmelli:window', () => place.setAttribute('data-viva', ''), { once: true });
    place.append(frame);
  };
  new IntersectionObserver(([entry]) => windowView.show(entry.isIntersecting)).observe(place);
  room.addEventListener('change', open);
  if ('requestIdleCallback' in window) requestIdleCallback(open, { timeout: 1500 });
  else setTimeout(open, 600);
})();

/* The transition, drawn by the hero of the app. */
(function transition() {
  const place = one('#hero');
  const view = player.view();
  new IntersectionObserver(([entry]) => view.show(entry.isIntersecting)).observe(place);
  hero(place, { send: (name: string, args: object) => player.send(name, args), mirror: view.mirror, t } as never);
  one('.de-novo').addEventListener('click', () => {
    player.setPlaying(true);
    player.touring = true;
    player.toTransition(0.5);
  });
})();

/* The lanes of sound. */
const natural = shaped(voices.none, 0.003);
const inCall = new Lane(one('.onda-chamada'), player, { needle: 1, music: true, marks: false });
const mic = new Lane(one('.pista-microfone'), player, { needle: 0.5, music: true, marks: true });
const voice = new Lane(one('.pista-voz'), player, { needle: 0.5, music: false, marks: true });
for (const lane of [inCall, mic]) lane.voice = natural;
for (const lane of [mic, voice]) lane.raw = natural;

const hits = (count: number, every: number, fall: number, low: number, mid: number, high: number) =>
  Array.from({ length: count }, (_, i) => [i * every, fall, low, mid, high] as [number, number, number, number, number]);
const SOUNDS = [
  struck([[0, 0.16, 0.5, 0.8, 0.5], [0.22, 0.16, 0.5, 0.8, 0.5], [0.44, 0.9, 0.6, 1, 0.7]], 1.8),
  struck([...hits(22, 0.075, 0.035, 0.8, 0.5, 0.2), ...hits(12, 0.13, 0.05, 1, 0.6, 0.3), [1.5, 0.5, 0.4, 0.25, 0.1]], 2.4),
  struck([...hits(22, 0.06, 0.05, 0.75, 0.45, 0.3), [1.35, 0.5, 1, 0.8, 0.8]], 2.1),
  struck([[0, 0.8, 0.15, 0.9, 0.55]], 2),
  struck([[0, 0.12, 0.4, 0.8, 0.5], [0.15, 0.12, 0.4, 0.8, 0.5], [0.3, 0.12, 0.4, 0.8, 0.5], [0.45, 1, 0.8, 1, 0.8]], 2.2),
  struck(hits(8, 0.19, 0.09, 0.35, 0.85, 0.4), 1.8),
];
all<HTMLButtonElement>('.som').forEach((button, i) => {
  let out = 0;
  button.addEventListener('click', () => {
    player.setPlaying(true);
    mic.play(SOUNDS[i]);
    inCall.play(SOUNDS[i]);
    button.setAttribute('data-tocando', '');
    clearTimeout(out);
    out = window.setTimeout(() => button.removeAttribute('data-tocando'), SOUNDS[i].count * 33);
  });
});

(function effects() {
  const buttons = all<HTMLButtonElement>('.efeito');
  const pick = (button: HTMLButtonElement) => {
    for (const each of buttons) each.setAttribute('aria-pressed', String(each === button));
    voice.voice = shaped(voices[button.value as keyof typeof voices], 0.003);
    one('.efeito-nome').textContent = button.dataset.nome!;
    one('.efeito-desc').textContent = button.dataset.desc!;
    voice.wake();
  };
  for (const button of buttons) button.addEventListener('click', () => pick(button));
  pick(buttons.find((button) => button.getAttribute('aria-pressed') === 'true') ?? buttons[0]);
})();

/* Each section plays its own track, so the page changes light as it goes. The dock names the next one, as the app does. */
(function program() {
  const sections = all<HTMLElement>('[data-faixa]');
  const dock = one('.doca');
  const [link, cover, song, version] = ['.a-seguir', '.a-seguir img', '.a-seguir strong', '.a-seguir i'].map((each) => one(each));
  let current: HTMLElement | null = null;

  function enter(section: HTMLElement) {
    if (section === current) return;
    current = section;
    const { faixa, modo } = section.dataset;
    if (modo === 'passagem') {
      player.touring = true;
      if (section.id === 'passagem' && !player.playing) player.toMix();
      else if (section.id === 'passagem' && (player.untilNext() ?? 0) > 14 && player.state.transition.stage !== 'overlap') player.toTransition(1.5);
      else player.setTouring(true);
    } else {
      player.touring = false;
      if (player.track !== faixa) player.start(faixa!, 38);
    }
    const next = sections[sections.indexOf(section) + 1];
    link.hidden = !next;
    if (!next) return;
    (link as HTMLAnchorElement).href = `#${next.id}`;
    (cover as HTMLImageElement).src = `/demo/covers/${next.dataset.faixa}.svg`;
    song.textContent = next.dataset.titulo!;
    version.textContent = next.dataset.versao!;
  }

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) enter(entry.target as HTMLElement);
  }, { rootMargin: '-45% 0px -54% 0px' });
  for (const section of sections) seen.observe(section);

  // the dock leaves while a big download button shows, and while the window does, which has a dock of its own
  const showing = new Set<Element>();
  const buttons = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) showing[isIntersecting ? 'add' : 'delete'](target);
    dock.toggleAttribute('data-fora', showing.size > 0);
    dock.inert = showing.size > 0;
  });
  for (const place of all('.baixar-grande, .janela, .rodape')) buttons.observe(place);
})();

(function pause() {
  const buttons = all<HTMLButtonElement>('.pausa');
  let drawn: boolean | null = null;
  const draw = () => {
    if (drawn === player.playing) return;
    drawn = player.playing;
    for (const button of buttons) {
      button.innerHTML = icon(drawn ? 'pause' : 'play');
      button.setAttribute('aria-label', (drawn ? button.dataset.pausar : button.dataset.tocar)!);
    }
  };
  for (const button of buttons) button.addEventListener('click', () => player.setPlaying(!player.playing));
  calm.addEventListener('change', () => player.setPlaying(!calm.matches));
  player.subscribe(draw);
  draw();
})();

/* A question opens before the page scrolls to it. */
(function questions() {
  const open = (id: string) => {
    const place = id && document.getElementById(id);
    if (place instanceof HTMLDetailsElement) place.open = true;
  };
  for (const link of all('a[href^="#"]')) link.addEventListener('click', () => open(link.getAttribute('href')!.slice(1)));
  open(location.hash.slice(1));
})();

/* On a phone the download button shares the link of the page, or copies it, to open on the PC. On a PC it also goes to
   what to click in the warnings. */
(function download() {
  const phone = document.documentElement.classList.contains('cel');
  const address = location.origin + location.pathname;
  for (const link of all<HTMLAnchorElement>('[data-baixar]')) {
    const say = (text: string) => { link.querySelector(phone ? '.rot-cel' : '.rot-pc')!.textContent = text; };
    if (!phone) {
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
        setTimeout(() => one('#instalar').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }), 400);
      });
      continue;
    }
    link.setAttribute('role', 'button');
    link.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      link.click();
    });
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const failed = () => say(texts.abraNoPc.replace('{host}', location.host));
      if (navigator.share) {
        navigator.share({ title: 'Ritmelli', text: texts.compartilhar, url: address })
          .catch((error) => { if (error?.name !== 'AbortError') failed(); });
      } else {
        navigator.clipboard.writeText(address).then(() => say(link.dataset.copiado!), failed);
      }
    });
  }
})();
