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
