// The click sound is served from public/ so it travels with the site itself:
// it works in the preview, on the published site and in the Cloudflare Worker build.
const CLICK_SOUND_URL = "/som-de-clique.mp3";

let audio: HTMLAudioElement | undefined;

/**
 * Plays the short mouse-click sound heard when a link opens an external site.
 * Safe to call from a click handler only: browsers block audio outside a gesture.
 */
export function playClickSound() {
  if (typeof window === "undefined") return Promise.resolve();
  if (!audio) {
    audio = new Audio(CLICK_SOUND_URL);
    audio.preload = "auto";
  }
  audio.volume = 1;
  audio.currentTime = 0;
  return audio.play().catch(() => {});
}

const cache = new Map<string, HTMLAudioElement>();

/** Fetch ahead of a gesture without playing or bypassing browser audio permissions. */
export function prepareSound(url: string) {
  if (typeof window === "undefined" || cache.has(url)) return;
  const sound = new Audio(url);
  sound.preload = "auto";
  cache.set(url, sound);
  sound.load();
}

/** Plays a short sound from public/ (book opening, page turning); call only from a user gesture. */
export function playSound(url: string, volume = 0.64) {
  if (typeof window === "undefined") return;
  let a = cache.get(url);
  if (!a) {
    a = new Audio(url);
    a.preload = "auto";
    cache.set(url, a);
  }
  a.volume = volume;
  a.currentTime = 0;
  a.play().catch(() => {});
}

export const BOOK_OPEN_SOUND = "/som-abrir-livro.mp3?v=2";
export const PAGE_TURN_SOUND = "/som-folio.mp3?v=2";
