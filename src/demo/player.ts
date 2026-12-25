// The player behind the page: one clock that plays the invented tracks and moves the app's own pieces.
// It keeps the state in the shape the app sends to its screens, and answers their commands. Nothing here makes sound.
import data from './tracks.json';
import { inverse, outputAt, untilSilent } from '../app/pieces/deck/air.js';

export type Lang = 'pt' | 'en';
type Grid = { bpm: number; period: number; phase: number; start: number; end: number };
type Times = Record<'at' | 'start' | 'cross' | 'speed' | 'held' | 'ramp' | 'lift' | 'fade_out' | 'fade_in' | 'hold_out' | 'in_level' | 'full_at' | 'speed_out' | 'ramp_out' | 'ramp_out_at', number>;
type Plan = Times & { beat: boolean; bass: number[] | null; grid_out: Grid | null; grid_in: Grid | null; reason: string | null };
type Track = { id: string; title: string; artist: string; duration: number; bpm: number; plan: Plan };
type Listener = () => void;
type Reply = { ok: true; rev: number; data: unknown } | { ok: false; rev: number; error: { key: string; params: object; text: string } };

const tracks = data as Track[];
const RATE = 48000;
const METER_MS = 100;
/** The hero of the app shows the two covers this long before the outgoing track falls silent, and its wave this long after. */
const LIVE_S = 15;
const TAIL_S = 12.5;
/** What a visitor sees of a track alone, before and after a transition. */
const CALM_S = 5;
const QUICK_SOUNDS = {
  pt: ['Corneta', 'Palmas', 'Tambor', 'Sino', 'Vitória', 'Risada'],
  en: ['Fanfare', 'Applause', 'Drum roll', 'Bell', 'Victory', 'Laughter'],
};
const QUICK_LOOKS: [string, number][] = [['trumpet', 4], ['clap', 8], ['drum', 3], ['bell', 2], ['trophy', 6], ['smile', 5]];
const EFFECTS: [string, string, string, number][] = [
  ['radio-policia', 'radio', 'radio-set', 1], ['megafone', 'radio', 'megaphone', 1], ['locutor', 'radio', 'microphone', 0],
  ['eco', 'ambiente', 'spiral', 0], ['banheiro', 'ambiente', 'toilet', 0], ['catedral', 'ambiente', 'cathedral', 0],
  ['robo', 'personagem', 'robot', 0], ['voz-grossa', 'personagem', 'head', 24], ['esquilo', 'personagem', 'squirrel', 16],
  ['demonio', 'personagem', 'demon', 32], ['alien', 'personagem', 'alien', 16], ['estourado', 'personagem', 'blown-speaker', 1],
];

export const cover = (id: string) => `/demo/covers/${id}.svg`;
const refOf = (id: string) => `shelf:${id}`;
const idOf = (ref: string) => ref.slice(ref.indexOf(':') + 1);
const found = (id: string) => tracks.find((track) => track.id === id);
const after = (id: string) => tracks[(tracks.findIndex((track) => track.id === id) + 1) % tracks.length];

/** The track as the deck and the queue hold it. */
function carried(track: Track) {
  const bpm = track.plan.grid_out?.bpm ?? track.bpm;
  return {
    ref: refOf(track.id), title: track.title, duration: track.duration, channel: track.artist, thumb: cover(track.id),
    tempo: { start: bpm, end: bpm }, video: null, similar: false, seed_title: null,
  };
}
type Carried = ReturnType<typeof carried>;

/** The seconds the next track played, `u` seconds of output after it came in, as the plan bends its speed. */
function reach({ speed, held, ramp, lift }: Plan, u: number) {
  if (u <= held) return u > 0 ? speed * u : u;
  const r = Math.min(u - held, ramp);
  return speed * held + (u - held) + (r ? lift * (r / 2 + (ramp / (2 * Math.PI)) * Math.sin((Math.PI * r) / ramp)) : 0);
}

/** The plan between two tracks: the one the app's planner made for them, or a volume crossfade for any other pair. */
function planOf(out: string, into: string): Plan {
  const { plan, duration } = found(out)!;
  if (after(out).id === into) return plan;
  const at = duration - 5.3;
  return {
    ...tracks.find((track) => !track.plan.beat)!.plan,
    at, cross: at, start: 0.12, fade_out: 3, fade_in: 3, full_at: 3, reason: 'far_tempos',
  };
}

export class Player {
  readonly lang: Lang;
  rev = 0;
  state: any;
  meter: any = null;
  /** Loops from one transition to the next, instead of playing whole tracks. */
  touring = true;
  private readonly listeners = new Set<Listener>();
  private readonly hearers = new Set<Listener>();
  private begun = performance.now();
  private from = 0;
  private bent: Plan | null = null;
  private aired = 0;
  private nextQid = 0;
  private nextPlay = 0;
  /** The order of the whole queue without Shuffle, by qid, kept while it is on. */
  private built: string[] = [];
  private timer = 0;
  private waves = new Map<string, Promise<string>>();
  private refusal: string;

  constructor(lang: Lang, refusal: string, playing: boolean) {
    this.lang = lang;
    this.refusal = refusal;
    const none = { youtube_id: null, lufs: null, album_title: null, album_artist: null, video_thumb: null, short_title: null, played_at: null };
    const added = (n: number) => new Date(Date.UTC(2026, 0, 1, 0, 0, n)).toISOString();
    const shelf = [
      ...tracks.map((track, n) => ({
        ...none, id: track.id, title: track.title, duration: track.duration, thumb: cover(track.id), channel: track.artist,
        added: added(n), plays: tracks.length + 6 - n, last_position: 0, quick: false, tempo: carried(track).tempo, icon: null,
      })),
      ...QUICK_LOOKS.map(([icon, duration], n) => ({
        ...none, id: `q${n}`, title: QUICK_SOUNDS[lang][n], duration, thumb: null, channel: null, added: added(60 + n), plays: 0,
        last_position: 0, quick: true, tempo: null, icon,
      })),
    ];
    const [mic, headphones] = lang === 'pt' ? ['Microfone do headset', 'Fones de ouvido'] : ['Headset microphone', 'Headphones'];
    this.state = {
      autoplay: { on: true, seed_title: null },
      devices: {
        chosen_mic: 'default', chosen_headphones: 'default', active_mic: mic, active_headphones: headphones, filter: null,
        inputs: [mic], outputs: [headphones], default_input: mic, default_output: headphones,
      },
      library: { shelf, downloads: [], unread: [], youtube_down: false },
      mix: { volume: 0.42, monitor_volume: 0.18, monitor: true, auto_level: true, ducked: null },
      new_version: { version: null, notes: null, size: null, status: 'idle', progress: null, error: null, automatic: false },
      pairing: { phones: [], code: null, burned: false, home_url: null, pc_name: null, online: [] },
      playback: { track: null, status: playing ? 'playing' : 'paused', error: null, repeat: false, anchor: null, on_top: [], gain_db: null, starting: false },
      queue: { items: [], history: [], shuffle: false },
      telemetry: { choice: 'off', text_version: '2' },
      transition: { coming: null, done: null, stage: 'idle', qid: null },
      voice: {
        mic_volume: 0.84, muted: false, monitor: false, monitor_volume: 0.8, effect: 'none', used: '',
        effects: EFFECTS.map(([id, group, icon, latency_ms]) => ({ id, name: id, group, look: { icon }, latency_ms })),
        pedal: { voices: ['mina', 'lira'], step: null, progress: null, error: null }, pedal_voice: null,
      },
      window: { welcome_seen: true, closing: false, chromeless: true, maximized: false },
    };
    const [first] = tracks;
    this.state.playback.track = carried(first);
    this.start(first.id);
    this.setTouring(true);
    // a page opened in a hidden tab waits too
    let left: number | null = document.hidden ? this.second() : null;
    document.addEventListener('visibilitychange', () => {
      // the tracks wait while the page is hidden
      if (document.hidden) left = this.second();
      else if (left !== null && this.playing) this.change({ playback: { anchor: this.anchor(left, this.bent) } });
      this.schedule();
    });
  }

  subscribe(fn: Listener) { this.listeners.add(fn); }
  hear(fn: Listener) { this.hearers.add(fn); }
  get playing() { return this.state.playback.status === 'playing'; }
  get track(): string { return idOf(this.state.playback.track.ref); }

  /** The second of the track on the deck. */
  second(moment = performance.now()) {
    const run = this.playing ? (moment - this.begun) / 1000 : 0;
    if (!this.bent) return Math.min(this.from + run, this.state.playback.track.duration);
    const u = this.sinceEntry(this.bent, this.from);
    return this.bent.start + reach(this.bent, u + run);
  }

  private sinceEntry(plan: Plan, second: number) {
    const own = second - plan.start;
    return own <= 0 ? own : inverse((u: number) => reach(plan, u), own, 0, own / 0.9 + 1);
  }

  private frame(moment = performance.now()) { return Math.round((moment * RATE) / 1000); }

  private change(parts: Record<string, object>) {
    const next = { ...this.state };
    for (const [name, part] of Object.entries(parts)) next[name] = { ...next[name], ...part };
    this.state = next;
    this.rev += 1;
    for (const fn of this.listeners) fn();
    this.schedule();
  }

  /** Puts the deck at a second. A new anchor also restarts the count of the app's pieces. */
  private anchor(second: number, bent: Plan | null) {
    [this.begun, this.from, this.bent] = [performance.now(), second, bent];
    this.aired = this.frame(this.begun);
    return { frame: this.aired, seconds: second };
  }

  /** An entry of the queue. The ones the visitor put there are `mine`, and stay when another cover is clicked. */
  private entry(track: Carried, similar: boolean, mine = false) {
    return { ...track, mine, qid: `q${this.nextQid++}`, similar, kind: null, pinned: false, job: null, album_title: null, album_artist: null };
  }

  /** The queue, filled by Autoplay with the tracks after the last one it holds. */
  private filled(items: any[], last: string) {
    const queue = [...items];
    while (this.state.autoplay.on && queue.length < 4) queue.push(this.entry(carried(after(queue.length ? idOf(queue.at(-1).ref) : last)), queue.length > 0));
    return queue;
  }

  /** The queue with an entry first, or else after the ones chosen before it. With Shuffle on, that place is drawn. */
  private placed(items: any[], entry: any, first: boolean) {
    const similar = new Set(items.filter((each) => each.similar).map((each) => each.qid));
    const chosen = (qids: string[]) => {
      const at = qids.findIndex((qid) => similar.has(qid));
      return at < 0 ? qids.length : at;
    };
    let at = first ? 0 : chosen(items.map((each) => each.qid));
    if (this.state.queue.shuffle) {
      if (!first) at = Math.floor(Math.random() * (at + 1));
      this.built = this.built.toSpliced(first ? 0 : chosen(this.built), 0, entry.qid);
    }
    return items.toSpliced(at, 0, entry);
  }

  private armed(items: any[], playing: string) {
    if (!items.length || this.state.playback.repeat) return { coming: null, stage: 'idle', qid: null };
    return { coming: planOf(playing, idOf(items[0].ref)), stage: 'armed', qid: items[0].qid };
  }

  /** The history with the track on the deck at its end, as it leaves. */
  private left() { return [...this.state.queue.history, this.entry(this.state.playback.track, false)].slice(-20); }

  /** Puts a track on the deck. Another track than the one there turns Repeat off, as in the app. */
  private load(id: string, second: number, items: any[], history: any[], status: string) {
    const repeat = this.state.playback.repeat && this.track === id;
    this.change({ playback: { track: carried(found(id)!), repeat, status, anchor: this.anchor(second, null) } });
    const queue = this.filled(items, id);
    this.change({ queue: { items: queue, history }, transition: { ...this.armed(queue, id), done: null } });
  }

  /** The track of a section of the page: a pause stays a pause, and the history is the visitor's alone. */
  start(id: string, second = 0) {
    const { playback, queue } = this.state;
    this.load(id, second, queue.items.filter((each: any) => each.mine), queue.history, playback.status === 'paused' ? 'paused' : 'playing');
  }

  /** Plays a track the visitor asked for, over what is left of the queue. */
  private play(id: string, items: any[], history = this.left()) {
    this.touring = false;
    this.load(id, 0, items, history, 'playing');
  }

  /** Shows a transition now. What keeps one from coming gives way: Repeat, an empty queue, or the overlap of the last. */
  showNext() {
    const items = this.state.queue.items.length ? this.state.queue.items : [this.entry(carried(after(this.track)), false)];
    this.touring = true;
    this.setPlaying(true);
    this.change({ playback: { repeat: false }, queue: { items } });
    this.change({ transition: { ...this.armed(items, this.track), done: null } });
    this.toTransition(0.5);
  }

  /** The second from which the next transition is `calm` seconds away from showing. */
  private before(plan: Plan, calm: number) { return Math.max(0, plan.at - Math.max(4, LIVE_S - untilSilent(plan)) - calm); }

  /** Goes near the end of the track, to show its transition. */
  toTransition(calm = CALM_S) {
    const { coming } = this.state.transition;
    if (coming) this.seek(this.before(coming, calm));
  }

  /** Stands where both tracks show, for who asked for less motion. */
  toMix() {
    const { coming } = this.state.transition;
    if (coming) this.seek(coming.at - 1);
  }

  /** Seconds of output until the next track comes in, or null with none planned. */
  untilNext() {
    const { coming } = this.state.transition;
    return coming ? -outputAt(coming, this.second()) : null;
  }

  setTouring(on: boolean) {
    this.touring = on;
    if (on && (this.untilNext() ?? 0) > LIVE_S + CALM_S) this.toTransition();
  }

  /** Moves the deck. As in the app, that ends the transition the track came in with, and a track that ended plays again. */
  seek(second: number) {
    const { playback, queue } = this.state;
    this.change({
      playback: { anchor: this.anchor(second, null), status: playback.status === 'ended' ? 'playing' : playback.status },
      transition: { ...this.armed(queue.items, this.track), done: null },
    });
  }

  /** A pause also silences the quick sounds, and a track that ended plays again from its start. */
  setPlaying(on: boolean) {
    if (!on && this.state.playback.on_top.length) this.change({ playback: { on_top: [] } });
    if (on === this.playing) return;
    const second = this.state.playback.status === 'ended' ? 0 : this.second();
    const bent = this.bent;
    this.change({ playback: { status: on ? 'playing' : 'paused', anchor: this.anchor(second, bent) } });
  }

  /** The next track takes the deck at the second it came in, plus how late this ran. */
  private handOver(plan: Plan, late: number) {
    const [next, ...rest] = this.state.queue.items;
    const track = { ref: next.ref, title: next.title, duration: next.duration, channel: next.channel, thumb: next.thumb, tempo: next.tempo, video: null, similar: next.similar, seed_title: null };
    this.change({
      playback: { track, anchor: this.anchor(plan.start + reach(plan, late), plan) },
      queue: { items: this.filled(rest, idOf(next.ref)), history: this.left() },
      transition: { coming: null, done: plan, stage: 'overlap', qid: null },
    });
  }

  private schedule() {
    clearTimeout(this.timer);
    if (this.playing && !document.hidden) this.timer = window.setTimeout(() => this.tick(), Math.max(4, Math.min(METER_MS, (this.untilNext() ?? 1) * 1000)));
  }

  private tick() {
    const now = performance.now();
    const second = this.second(now);
    const { coming, done, stage } = this.state.transition;
    const late = coming ? outputAt(coming, second) : -1;
    if (coming && late >= 0) return this.handOver(coming, late);
    const since = done ? this.sinceEntry(done, second) - untilSilent(done) : 0;
    if (stage === 'overlap' && since >= 0) {
      this.change({ transition: this.armed(this.state.queue.items, this.track) });
      return;
    }
    if (this.touring && done && since > TAIL_S + CALM_S && (this.untilNext() ?? 0) > LIVE_S + CALM_S) return this.toTransition(1);
    if (second >= this.state.playback.track.duration) {
      if (this.state.playback.repeat) return this.seek(0);
      return this.change({ playback: { status: 'ended', anchor: this.anchor(second, null) } });
    }
    this.meter = { frame: this.frame(now), seconds: second, aired: this.aired, out_seconds: 0, track: 0, mic: 0, out: 0, ring: true, readers: 1 };
    for (const fn of this.hearers) fn();
    this.schedule();
  }

  /** The columns of the waveform of a track, as the app sends them: three bands, 30 columns a second. */
  wave(id: string) {
    let wave = this.waves.get(id);
    if (!wave) {
      wave = fetch(`/demo/waves/${id}.txt`).then((reply) => (reply.ok ? reply.text() : Promise.reject(new Error(String(reply.status)))));
      wave.catch(() => this.waves.delete(id));
      this.waves.set(id, wave);
    }
    return wave;
  }

  private playOnTop(id: string) {
    const record = this.state.library.shelf.find((each: any) => each.id === id);
    const sound = { ref: refOf(id), title: record.title, play: this.nextPlay++ };
    this.change({ playback: { on_top: [...this.state.playback.on_top, sound] } });
    setTimeout(() => this.change({ playback: { on_top: this.state.playback.on_top.filter((each: any) => each !== sound) } }), record.duration * 1000);
  }

  /** Answers a command of the app's pieces. What needs the real app is refused, and the notice of the app says so. */
  async send(name: string, args: any = {}): Promise<Reply> {
    const { queue, voice } = this.state;
    const items: any[] = queue.items;
    const done = (data: unknown = null): Reply => ({ ok: true, rev: this.rev, data });
    const queued = (next: any[]) => this.change({ queue: { items: next }, transition: this.state.transition.stage === 'overlap' ? {} : this.armed(next, this.track) });
    const quit = () => { this.touring = false; };
    switch (name) {
      case 'waveform':
        return this.wave(idOf(args.ref)).then((columns) => done({ columns }), () => ({ ok: false, rev: this.rev, error: { key: '', params: {}, text: '' } }));
      case 'play':
        // the shelf holds the quick sounds too, and the app plays anything that short over the music
        if (args.on_top || !found(args.id)) this.playOnTop(args.id);
        else this.play(args.id, items.filter((each) => each.mine));
        return done();
      case 'play_queued': {
        const asked = items.find((each) => each.qid === args.qid);
        if (asked) this.play(idOf(asked.ref), items.filter((each) => each !== asked));
        return done();
      }
      case 'skip': if (items.length) this.play(idOf(items[0].ref), items.slice(1)); return done();
      case 'previous': {
        const last = queue.history.at(-1);
        quit();
        if (this.second() > 3 || !last) this.seek(0);
        else this.play(idOf(last.ref), this.placed(items, this.entry(this.state.playback.track, false), true), queue.history.slice(0, -1));
        return done();
      }
      case 'toggle': this.setPlaying(!this.playing); return done();
      case 'pause': case 'stop': this.setPlaying(false); return done();
      case 'seek': quit(); this.seek(args.seconds); return done();
      case 'repeat': this.change({ playback: { repeat: args.on } }); queued(items); return done();
      case 'shuffle': {
        if (args.on === queue.shuffle) return done();
        let next: any[];
        if (args.on) {
          const mine = items.filter((each) => !each.similar);
          for (let last = mine.length - 1; last > 0; last--) {
            const at = Math.floor(Math.random() * (last + 1));
            [mine[last], mine[at]] = [mine[at], mine[last]];
          }
          next = [...mine, ...items.filter((each) => each.similar)];
          this.built = items.map((each) => each.qid);
        } else {
          const built = this.built.flatMap((qid) => items.filter((each) => each.qid === qid));
          next = [...built, ...items.filter((each) => !built.includes(each))];
        }
        this.change({ queue: { shuffle: args.on } });
        queued(next);
        return done();
      }
      case 'enqueue': {
        const track = found(args.id);
        if (!track) break;
        if (this.state.playback.status === 'ended') {
          this.play(args.id, items);
          return done({ playing: true });
        }
        queued(this.placed(items, this.entry(carried(track), false, true), Boolean(args.next)));
        return done({ playing: false });
      }
      case 'remove': queued(this.filled(items.filter((each) => each.qid !== args.qid), this.track)); return done();
      case 'move': {
        const moved = items.find((each) => each.qid === args.qid);
        if (moved) queued(items.filter((each) => each !== moved).toSpliced(args.to, 0, moved));
        return done();
      }
      case 'clear': queued(items.filter((each) => each.similar)); return done();
      case 'autoplay':
        this.change({ autoplay: { on: args.on } });
        queued(args.on ? this.filled(items, this.track) : items.filter((each) => !each.similar));
        return done();
      case 'volume': this.change({ mix: { volume: args.level } }); return done();
      case 'monitor_volume': this.change({ mix: { monitor_volume: args.level } }); return done();
      case 'monitor': this.change({ mix: { monitor: args.on } }); return done();
      case 'auto_level': this.change({ mix: { auto_level: args.on } }); return done();
      case 'mic_volume': this.change({ voice: { mic_volume: args.level } }); return done();
      case 'mute': this.change({ voice: { muted: args.on } }); return done();
      case 'voice_effect': this.change({ voice: { effect: args.id } }); return done();
      case 'pedal_voice': this.change({ voice: { pedal_voice: args.voice, pedal: { ...voice.pedal, step: 'ready' } } }); return done();
      case 'voice_monitor': this.change({ voice: { monitor: args.on } }); return done();
      case 'voice_monitor_volume': this.change({ voice: { monitor_volume: args.level } }); return done();
    }
    return { ok: false, rev: this.rev, error: { key: 'demo.refused', params: {}, text: this.refusal } };
  }

  /**
   * What one screen of the app reads: the state as it is while the screen shows, and paused while it does not, so a
   * piece out of sight draws no frame.
   */
  view() {
    const player = this;
    let shown = true;
    let held: any = null;
    const listeners = new Set<Listener>();
    const hearers = new Set<Listener>();
    const patched = () => {
      const anchor = held ?? { frame: player.frame(), seconds: player.second() };
      return { ...player.state, playback: { ...player.state.playback, status: 'paused', anchor } };
    };
    let resumed: any = null;
    this.subscribe(() => { resumed = null; if (shown) for (const fn of listeners) fn(); });
    this.hear(() => { if (shown) for (const fn of hearers) fn(); });
    const mirror = {
      role: 'pc' as const,
      caps: [] as string[],
      online: true,
      get state() {
        if (!shown) return patched();
        return resumed ? { ...player.state, playback: { ...player.state.playback, anchor: resumed } } : player.state;
      },
      get rev() { return player.rev; },
      get meter() { return player.meter; },
      subscribe(fn: Listener) { listeners.add(fn); },
      hear(fn: Listener) { hearers.add(fn); },
    };
    return {
      mirror,
      show(on: boolean) {
        if (on === shown) return;
        const now = { frame: player.frame(), seconds: player.second() };
        shown = on;
        held = on ? null : now;
        resumed = on ? now : null;
        for (const fn of listeners) fn();
      },
    };
  }
}
