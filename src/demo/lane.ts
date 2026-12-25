// A lane of sound drawn as the visor of the app draws it: a column of three bands for each thirtieth of a second, over
// an axis, sliding under a fixed needle. Here the needle is the microphone: what is on its way in lies at its right,
// and what everyone already heard at its left.
import { bandsOf } from '../app/pieces/visor/colors.js';
import { cover, type Player } from './player';

type Color = readonly [number, number, number];
type Wave = { bytes: Uint8Array; count: number; height: number[] };
export type Sound = { wave: Wave; from: number };

export const STEP_S = 1 / 30;
const COLUMN_PX = 2;
const BAR_PX = 1.7;
const ROOM_PX = 6;
const DARK: Color = [10, 14, 24];
const WHITE: Color[] = [[122, 132, 160], [196, 206, 230], [255, 255, 255]];
const GOLD: Color[] = [[156, 104, 20], [255, 190, 74], [255, 238, 196]];

/** The bytes the app sends, with the height of each level as its visor measures it: `loud` of the columns reach the top. */
export function shaped(columns: string, loud = 0.05): Wave {
  const bytes = Uint8Array.from(atob(columns), (letter) => letter.charCodeAt(0));
  const count = Math.floor(bytes.length / 3);
  const loudest = new Uint32Array(256);
  for (let i = 0; i < count; i++) loudest[Math.max(bytes[3 * i], bytes[3 * i + 1], bytes[3 * i + 2])]++;
  let top = 255;
  for (let sum = 0; top > 0 && sum < count * loud; top--) sum += loudest[top];
  const loudness = (byte: number) => (byte ? 10 ** (byte / 85 - 3) : 0);
  const ceiling = Math.max(loudness(top), 1e-3);
  return { bytes, count, height: Array.from({ length: 256 }, (_, byte) => Math.min(1, loudness(byte) / ceiling) ** 0.8) };
}

/** A quick sound as a waveform: its hits, each with its time, its fall and how much of each band it has. */
export function struck(hits: [number, number, number, number, number][], seconds: number): Wave {
  const count = Math.ceil(seconds / STEP_S);
  const bytes = new Uint8Array(count * 3);
  for (let i = 0; i < count; i++) {
    const at = i * STEP_S;
    for (let band = 0; band < 3; band++) {
      const level = Math.max(...hits.map(([start, fall, ...bands]) => (at < start ? 0 : bands[band] * Math.exp((start - at) / fall))));
      bytes[3 * i + band] = Math.round(255 * Math.min(1, level));
    }
  }
  return { bytes, count, height: Array.from({ length: 256 }, (_, byte) => byte / 255) };
}

const blend = (from: Color, to: Color, share: number) => from.map((each, i) => Math.round(each + (to[i] - each) * share)) as unknown as Color;
/** On a glass the low band of a cover is lost, so a lane with no marks takes its lighter tones. */
const lit = (tones: readonly Color[]): Color[] => [tones[1], blend(tones[1], tones[2], 0.55), tones[2]];
const css = (color: Color) => `rgb(${color.join(' ')})`;

export type Look = {
  /** Where the needle stands, from 0 at the left to 1 at the right. */
  needle: number;
  /** Music above the axis and voice under it on the way in, or the voice alone on both sides. */
  music: boolean;
  /** Draws the needle and its marks on the beats. */
  marks: boolean;
};

export class Lane {
  /** The voice after the microphone, with its effect. The voice on its way in stays as it is. */
  voice: Wave | null = null;
  raw: Wave | null = null;
  readonly sounds: Sound[] = [];
  shown = false;
  /** The seconds the lane has run, which a pause holds. */
  clock = 0;
  private song: Wave | null = null;
  private songOf = '';
  private last = 0;
  private drawing = 0;
  private readonly pen: CanvasRenderingContext2D;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly player: Player, private readonly look: Look) {
    this.pen = canvas.getContext('2d')!;
    new IntersectionObserver(([entry]) => {
      this.shown = entry.isIntersecting;
      this.wake();
    }).observe(canvas);
    new ResizeObserver(() => this.wake()).observe(canvas);
    player.subscribe(() => this.wake());
    document.addEventListener('visibilitychange', () => this.wake());
  }

  wake() {
    if (!this.drawing) this.drawing = requestAnimationFrame((moment) => this.frame(moment));
  }

  play(wave: Wave) {
    this.sounds.push({ wave, from: this.clock });
    if (this.sounds.length > 12) this.sounds.shift();
    this.wake();
  }

  private frame(moment: number) {
    this.drawing = 0;
    const moving = this.player.playing && this.shown && !document.hidden;
    if (moving && this.last) this.clock += Math.min(0.25, (moment - this.last) / 1000);
    this.last = moving ? moment : 0;
    if (this.look.music) this.follow();
    if (this.shown) this.draw();
    if (moving) this.wake();
  }

  private follow() {
    const { track } = this.player;
    if (track === this.songOf) return;
    this.songOf = track;
    this.player.wave(track).then((columns) => {
      if (this.songOf !== track) return;
      this.song = shaped(columns);
      this.wake();
    }, () => {});
  }

  private draw() {
    const { canvas, pen, look } = this;
    const { clientWidth: width, clientHeight: height } = canvas;
    const [across, down] = [Math.round(width * devicePixelRatio), Math.round(height * devicePixelRatio)];
    if (canvas.width !== across || canvas.height !== down) Object.assign(canvas, { width: across, height: down });
    pen.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    pen.clearRect(0, 0, width, height);
    const track = this.player.track;
    const { deck: tones } = bandsOf({ deck: { ref: track, title: '', thumb: cover(track) }, gone: null }, () => this.wake());
    const deck = look.marks ? [...tones] : lit(tones);
    const axis = Math.round(height / 2);
    const tall = axis - (look.marks ? ROOM_PX : 1);
    const needle = Math.round((width * look.needle) / COLUMN_PX);
    const cursor = this.clock / STEP_S;
    const at = Math.floor(cursor);
    const song = Math.floor(this.player.second() / STEP_S);

    const levels = (wave: Wave | null, i: number, loop: boolean) => {
      const n = wave && loop ? ((i % wave.count) + wave.count) % wave.count : i;
      return wave && n >= 0 && n < wave.count ? [0, 1, 2].map((band) => wave.height[wave.bytes[3 * n + band]]) : null;
    };
    const paint = (bands: number[] | null, colors: Color[], x: number, up: boolean, down: boolean, share: number, light: number) => {
      if (!bands) return;
      const sizes = [Math.max(...bands), bands[1], bands[2]].map((level) => Math.round(level * tall * share));
      sizes.forEach((size, band) => {
        pen.fillStyle = css(light === 1 ? colors[band] : blend(DARK, colors[band], light));
        if (up) pen.fillRect(x, axis - size, BAR_PX, size);
        if (down) pen.fillRect(x, axis + 1, BAR_PX, size);
      });
    };

    const period = 60 / this.player.state.playback.track.tempo.start / STEP_S;
    pen.save();
    pen.translate(-(cursor - at) * COLUMN_PX, 0);
    for (let column = 0; column <= width / COLUMN_PX + 1; column++) {
      const x = column * COLUMN_PX;
      const away = column - needle;
      const heard = away < 0;
      if (look.marks && look.music && Math.floor((song + away) / period) !== Math.floor((song + away - 1) / period)) {
        pen.fillStyle = `rgb(${deck[2].join(' ')} / ${heard ? 0.22 : 0.34})`;
        pen.fillRect(x, 0, 1, heard ? height : axis);
        pen.fillStyle = css(deck[2]);
        pen.fillRect(x - 1, 0, 3, 3.5);
        if (heard) pen.fillRect(x - 1, height - 3.5, 3, 3.5);
      }
      if (heard) {
        if (look.music) paint(levels(this.song, song + away, false), deck, x, true, true, 1, 1);
        paint(levels(this.voice, at + away, true), look.music ? WHITE : deck, x, true, true, look.music ? 0.62 : 1, 1);
        for (const { wave, from } of this.sounds) paint(levels(wave, at + away - Math.floor(from / STEP_S), false), GOLD, x, true, true, 0.95, 1);
      } else {
        if (look.music) paint(levels(this.song, song + away, false), deck, x, true, false, 1, 0.72);
        paint(levels(this.raw, at + away, true), WHITE, x, !look.music, true, look.music ? 0.8 : 0.9, look.music ? 0.8 : 0.72);
      }
    }
    pen.restore();
    pen.fillStyle = 'rgb(255 255 255 / .22)';
    pen.fillRect(0, axis, width, 1);
    if (!look.marks) return;
    pen.save();
    Object.assign(pen, { shadowColor: 'rgb(255 255 255 / .92)', shadowBlur: 10, fillStyle: '#fff' });
    pen.fillRect(needle * COLUMN_PX - 1, 0, 2, height);
    for (const y of [0, height - 2.5]) pen.fillRect(needle * COLUMN_PX - 4, y, 8, 2.5);
    pen.restore();
  }
}
