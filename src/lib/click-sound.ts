import clickSound from "@/assets/som-de-clique.mp3.asset.json";

let audio: HTMLAudioElement | undefined;

/**
 * Plays the short mouse-click sound heard when a link opens an external site.
 * Safe to call from a click handler only: browsers block audio outside a gesture.
 */
export function playClickSound() {
  if (typeof window === "undefined") return;
  if (!audio) audio = new Audio(clickSound.url);
  audio.currentTime = 0;
  audio.play().catch(() => {});
}
