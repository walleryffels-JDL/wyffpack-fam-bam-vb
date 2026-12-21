// Plays real recordings (MP3s etc.) from the sign/music folder, shuffled,
// with a short pause between them.
//
// The list of files comes from GitHub, so new uploads to sign/music are picked
// up without editing anything else. A "songs" list in messages.json can be
// used instead.

const AUDIO_FILE = /\.(mp3|m4a|aac|wav|ogg|oga)$/i;
const GAP_BETWEEN_SONGS = 3;          // seconds of quiet between recordings

/**
 * Ask GitHub which audio files are in sign/music. Works out the repository
 * from the Pages address (owner.github.io/repo/...). Returns [] if it can't.
 */
export async function findRecordings() {
  const owner = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : null;
  const repo = location.pathname.split('/').filter(Boolean)[0];
  if (!owner || !repo) return [];
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/sign/music`, { cache: 'no-store' });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
  const items = await res.json();
  return items
    .filter(item => item.type === 'file' && AUDIO_FILE.test(item.name))
    // Relative to this file, so pages in other folders find sign/music too
    .map(item => new URL(`music/${encodeURIComponent(item.name)}`, import.meta.url).href);
}

export class RecordingPlayer {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.tracks = [];
    this.order = [];
    this.enabled = false;
    this.blocked = false;
    this.gapTimer = null;
    this.onNeedsGesture = () => {};

    this.audio.addEventListener('ended', () => this._queueNext());
    // Skip files that won't play instead of stopping the music
    this.audio.addEventListener('error', () => this._queueNext(1));
  }

  /** Turn playback on or off, set volume (0–1) and the list of files. */
  set(enabled, volume = 0.5, tracks = this.tracks) {
    const v = Math.max(0, Math.min(1, Number(volume) || 0));
    // Ears hear loudness roughly logarithmically; squaring makes 0.5 sound "half"
    this.audio.volume = v * v;

    if (tracks.join('\n') !== this.tracks.join('\n')) {
      this.tracks = tracks.slice();
      this.order = [];
    }
    const wasEnabled = this.enabled;
    this.enabled = !!enabled && this.tracks.length > 0;

    if (!this.enabled) {
      clearTimeout(this.gapTimer);
      this.audio.pause();
    } else if (!wasEnabled || !this.audio.src) {
      this._next();
    }
    this._report();
  }

  /** Call from a key press or click so the browser allows sound. */
  unlock() {
    if (this.enabled && this.blocked) this._play();
  }

  get waitingForGesture() {
    return this.enabled && this.blocked;
  }

  _report() {
    this.onNeedsGesture(this.waitingForGesture);
  }

  _queueNext(seconds = GAP_BETWEEN_SONGS) {
    clearTimeout(this.gapTimer);
    if (this.enabled) this.gapTimer = setTimeout(() => this._next(), seconds * 1000);
  }

  _next() {
    if (!this.enabled) return;
    if (!this.order.length) {
      this.order = this.tracks.slice().sort(() => Math.random() - 0.5);
      // Don't play the same recording twice in a row across rounds
      if (this.order.length > 1 && this.order[0] === this.current) this.order.push(this.order.shift());
    }
    this.current = this.order.shift();
    this.audio.src = this.current;
    this._play();
  }

  _play() {
    const p = this.audio.play();
    if (p && p.then) {
      p.then(() => { this.blocked = false; this._report(); })
        .catch((e) => {
          if (e && e.name === 'NotAllowedError') { this.blocked = true; this._report(); }
        });
    }
  }
}
