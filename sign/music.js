// Soft background carols for the sign, played on a gentle music-box voice
// with a quiet pad underneath. Everything is synthesized in the browser
// (no audio files); the tunes are traditional, public-domain carols.
//
// Browsers only let a page make sound after someone presses a button, so the
// music starts on the first remote/keyboard press or click.

// Each song: beats per minute, melody as [note, beats] ('-' is a rest), and
// chords as [chord, beats] running alongside it.
const SONGS = [
  {
    name: 'Jingle Bells',
    bpm: 112,
    melody: [
      ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5], ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['G4', 1], ['G4', 1], ['F4', 1], ['D4', 1], ['C4', 4]
    ],
    chords: [
      ['C', 16], ['F', 4], ['C', 4], ['D7', 4], ['G', 4],
      ['C', 16], ['F', 4], ['C', 4], ['G7', 4], ['C', 4]
    ]
  },
  {
    name: 'Silent Night',
    bpm: 84,
    melody: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
      ['C5', 1.5], ['G4', 0.5], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 6]
    ],
    chords: [
      ['C', 12], ['G', 6], ['C', 6], ['F', 6], ['C', 6], ['F', 6], ['C', 6],
      ['G7', 6], ['C', 6], ['C', 3], ['G7', 3], ['C', 6]
    ]
  },
  {
    name: 'Deck the Halls',
    bpm: 108,
    melody: [
      ['G4', 1.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1],
      ['D4', 0.5], ['E4', 0.5], ['F4', 0.5], ['D4', 0.5], ['E4', 1.5], ['D4', 0.5], ['C4', 1], ['B3', 1], ['C4', 2],
      ['G4', 1.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1],
      ['D4', 0.5], ['E4', 0.5], ['F4', 0.5], ['D4', 0.5], ['E4', 1.5], ['D4', 0.5], ['C4', 1], ['B3', 1], ['C4', 2],
      ['D4', 1.5], ['E4', 0.5], ['F4', 1], ['D4', 1], ['E4', 1.5], ['F4', 0.5], ['G4', 1], ['D4', 1],
      ['E4', 0.5], ['F#4', 0.5], ['G4', 1], ['A4', 0.5], ['B4', 0.5], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 2],
      ['G4', 1.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1],
      ['A4', 0.5], ['A4', 0.5], ['A4', 0.5], ['A4', 0.5], ['G4', 1.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 2]
    ],
    chords: [
      ['C', 4], ['C', 4], ['G', 4], ['G7', 2], ['C', 2],
      ['C', 4], ['C', 4], ['G', 4], ['G7', 2], ['C', 2],
      ['G', 4], ['C', 2], ['G', 2], ['D7', 4], ['G', 4],
      ['C', 4], ['C', 4], ['F', 2], ['C', 2], ['G7', 2], ['C', 2]
    ]
  },
  {
    name: 'We Wish You a Merry Christmas',
    bpm: 132,
    melody: [
      ['G4', 1],
      ['C5', 1], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
      ['A4', 1], ['A4', 1], ['A4', 1],
      ['D5', 1], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
      ['B4', 1], ['G4', 1], ['G4', 1],
      ['E5', 1], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5],
      ['C5', 1], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
      ['A4', 1], ['D5', 1], ['B4', 1],
      ['C5', 3]
    ],
    chords: [
      ['-', 1], ['C', 3], ['F', 3], ['D7', 3], ['G', 3], ['E7', 3], ['Am', 3],
      ['F', 1], ['G7', 2], ['C', 3]
    ]
  }
];

const CHORDS = {
  C: ['C3', 'E3', 'G3'],
  F: ['F3', 'A3', 'C4'],
  G: ['G2', 'B2', 'D3'],
  G7: ['G2', 'B2', 'F3'],
  D7: ['D3', 'F#3', 'C4'],
  E7: ['E3', 'G#3', 'D4'],
  Am: ['A2', 'C3', 'E3']
};

const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function freq(note) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(note);
  const midi = 12 * (Number(m[3]) + 1) + SEMITONES[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const LOOKAHEAD = 0.6;          // seconds of music scheduled ahead of time
const GAP_BETWEEN_SONGS = 4;    // seconds of quiet between carols
const BASE_LEVEL = 0.6;         // overall loudness at volume 1 (kept soft)

export class SignMusic {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.volume = 0.5;
    this.queue = [];
    this.timer = null;
    this.onNeedsGesture = () => {};
  }

  /** Turn the music on or off and set its volume (0–1). */
  set(enabled, volume = 0.5) {
    this.volume = Math.max(0, Math.min(1, Number(volume) || 0));
    this.enabled = !!enabled;
    if (this.master) this.master.gain.setTargetAtTime(this._level(), this.ctx.currentTime, 0.5);
    if (this.enabled) this._start();
    else this._stop();
  }

  /** Call from a key press or click so the browser allows sound. */
  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) this._start();
    if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().then(() => this._checkGesture());
  }

  get waitingForGesture() {
    return this.enabled && (!this.ctx || this.ctx.state !== 'running');
  }

  _level() {
    return this.enabled ? BASE_LEVEL * this.volume : 0;
  }

  _checkGesture() {
    this.onNeedsGesture(this.waitingForGesture);
  }

  _start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      this.ctx = new AC();
      this._buildChain();
      this.ctx.onstatechange = () => this._checkGesture();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (!this.timer) {
      this.nextTime = this.ctx.currentTime + 1;
      this.timer = setInterval(() => this._schedule(), 150);
    }
    this._checkGesture();
  }

  _stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.events = null;
    this.queue = [];
    if (this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
    this._checkGesture();
  }

  _buildChain() {
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this._level();

    // Take the edge off everything
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3200;
    tone.Q.value = 0.5;

    // A soft room: decaying noise as a reverb impulse
    const reverb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2.8);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    const dry = ctx.createGain();
    dry.gain.value = 0.75;

    this.bus = ctx.createGain();
    this.bus.connect(dry).connect(tone);
    this.bus.connect(reverb).connect(wet).connect(tone);
    tone.connect(this.master).connect(ctx.destination);
  }

  /** Put the next song's notes into the queue, in a fresh order each round. */
  _refill() {
    if (!this.order || !this.order.length) {
      this.order = SONGS.slice().sort(() => Math.random() - 0.5);
      if (this.lastSong && this.order[0] === this.lastSong) this.order.push(this.order.shift());
    }
    const song = this.order.shift();
    this.lastSong = song;
    const beat = 60 / song.bpm;
    let t = this.nextTime;

    for (const [note, beats] of song.melody) {
      if (note !== '-') this.queue.push({ type: 'bell', time: t, note, dur: beats * beat });
      t += beats * beat;
    }
    let c = this.nextTime;
    for (const [chord, beats] of song.chords) {
      if (chord !== '-') this.queue.push({ type: 'pad', time: c, chord, dur: beats * beat });
      c += beats * beat;
    }
    this.queue.sort((a, b) => a.time - b.time);
    this.nextTime = Math.max(t, c) + GAP_BETWEEN_SONGS;
  }

  _schedule() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    // If the page was asleep, don't try to catch up on missed notes
    if (this.nextTime < ctx.currentTime - 1 && !this.queue.length) this.nextTime = ctx.currentTime + 0.5;
    if (this.queue.length && this.queue[0].time < ctx.currentTime - 1) {
      this.queue = [];
      this.nextTime = ctx.currentTime + 1;
    }
    const until = ctx.currentTime + LOOKAHEAD;
    if (!this.queue.length && this.nextTime < until + 2) this._refill();
    while (this.queue.length && this.queue[0].time < until) {
      const ev = this.queue.shift();
      if (ev.type === 'bell') this._bell(ev.time, freq(ev.note), ev.dur);
      else this._pad(ev.time, CHORDS[ev.chord], ev.dur);
    }
  }

  /** A music-box / celesta note: a sine with a faint bright partial, ringing out. */
  _bell(time, f, dur) {
    const ctx = this.ctx;
    const ring = Math.min(2.4, Math.max(0.9, dur * 1.6));
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, time);
    out.gain.linearRampToValueAtTime(0.32, time + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0008, time + ring);
    out.connect(this.bus);

    const partials = [[1, 1], [2, 0.22], [4.2, 0.05]];
    for (const [mult, amp] of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(amp, time);
      // Higher partials die away faster, like a real bell
      if (mult > 1) g.gain.exponentialRampToValueAtTime(amp * 0.01, time + ring / (mult * 0.8));
      osc.connect(g).connect(out);
      osc.start(time);
      osc.stop(time + ring + 0.05);
    }
  }

  /** A soft, warm chord that swells in and fades, with a low root note. */
  _pad(time, notes, dur) {
    const ctx = this.ctx;
    const end = time + dur;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, time);
    out.gain.linearRampToValueAtTime(0.05, time + Math.min(0.5, dur / 3));
    out.gain.setValueAtTime(0.05, Math.max(time + 0.5, end - 0.35));
    out.gain.linearRampToValueAtTime(0, end + 0.25);
    out.connect(this.bus);

    notes.forEach((n, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq(n);
      osc.detune.value = (i - 1) * 4;
      osc.connect(out);
      osc.start(time);
      osc.stop(end + 0.3);
    });

    // Plucked low root on the start of each chord
    const root = notes[0];
    const bass = ctx.createOscillator();
    bass.type = 'sine';
    bass.frequency.value = freq(root);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0, time);
    bg.gain.linearRampToValueAtTime(0.16, time + 0.02);
    bg.gain.exponentialRampToValueAtTime(0.001, time + Math.min(2, dur + 0.3));
    bass.connect(bg).connect(this.bus);
    bass.start(time);
    bass.stop(time + Math.min(2, dur + 0.3) + 0.05);
  }
}
