import deepUiChimeSrc from '../../assets/sfx/deep-ui-chime.mp3';
import synthAmbientSrc from '../../assets/sfx/Synth-Ambient.mp3';
import uiSound1Src from '../../assets/sfx/ui-sound-1.mp3';
import uiSound2Src from '../../assets/sfx/ui-sound-2.mp3';

const CARD_HOVER_COOLDOWN_MS = 90;
const CLICK_DEDUPE_MS = 40;
const DEFAULT_AMBIENT_VOLUME = 0.07;

const parseVolume = (raw: string | undefined, fallback: number) => {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(1, Math.max(0, parsed));
};

let ambientAudio: HTMLAudioElement | null = null;
let cardHoverAudio: HTMLAudioElement | null = null;
let cardClickAudio: HTMLAudioElement | null = null;
let buttonClickAudio: HTMLAudioElement | null = null;

let ambientActive = false;
let lastCardHoverAt = 0;
let lastClickSfxAt = 0;

const ensureAudio = (current: HTMLAudioElement | null, src: string, volume: number, loop = false) => {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (current) return current;
  const audio = new Audio(src);
  audio.preload = 'auto';
  audio.volume = volume;
  audio.loop = loop;
  return audio;
};

const getAmbientAudio = () => {
  ambientAudio = ensureAudio(
    ambientAudio,
    synthAmbientSrc,
    parseVolume(import.meta.env.VITE_SFX_AMBIENT_VOLUME, DEFAULT_AMBIENT_VOLUME),
    true
  );
  return ambientAudio;
};

const playOneShot = (audio: HTMLAudioElement | null) => {
  if (!audio) return;
  try {
    audio.currentTime = 0;
    const promise = audio.play();
    if (promise) promise.catch(() => {});
  } catch {
    // Ignore playback errors before user interaction
  }
};

export const ensureAmbientStarted = () => {
  if (typeof document === 'undefined' || document.hidden) return;
  const ambient = getAmbientAudio();
  if (!ambient) return;
  if (ambientActive && !ambient.paused) return;
  try {
    const promise = ambient.play();
    if (promise) {
      promise
        .then(() => {
          ambientActive = true;
        })
        .catch(() => {});
    } else {
      ambientActive = true;
    }
  } catch {
    // Autoplay blocked until next user gesture
  }
};

export const playCardHover = () => {
  const now = performance.now();
  if (now - lastCardHoverAt < CARD_HOVER_COOLDOWN_MS) return;
  lastCardHoverAt = now;
  cardHoverAudio = ensureAudio(cardHoverAudio, deepUiChimeSrc, 0.32);
  playOneShot(cardHoverAudio);
};

export const playCardClick = () => {
  const now = performance.now();
  if (now - lastClickSfxAt < CLICK_DEDUPE_MS) return;
  lastClickSfxAt = now;
  ensureAmbientStarted();
  cardClickAudio = ensureAudio(cardClickAudio, uiSound1Src, 0.45);
  playOneShot(cardClickAudio);
};

export const playButtonClick = () => {
  const now = performance.now();
  if (now - lastClickSfxAt < CLICK_DEDUPE_MS) return;
  lastClickSfxAt = now;
  ensureAmbientStarted();
  buttonClickAudio = ensureAudio(buttonClickAudio, uiSound2Src, 0.42);
  playOneShot(buttonClickAudio);
};

export const initAudioSystem = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  // Preload SFX clips cleanly
  cardHoverAudio = ensureAudio(cardHoverAudio, deepUiChimeSrc, 0.32);
  cardClickAudio = ensureAudio(cardClickAudio, uiSound1Src, 0.45);
  buttonClickAudio = ensureAudio(buttonClickAudio, uiSound2Src, 0.42);
  getAmbientAudio();

  ensureAmbientStarted();

  const onFirstGesture = () => {
    ensureAmbientStarted();
  };

  const onVisibilityChange = () => {
    const ambient = getAmbientAudio();
    if (!ambient) return;
    if (document.hidden) {
      ambient.pause();
    } else if (ambientActive) {
      ensureAmbientStarted();
    }
  };

  const onDocumentClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const interactive = target.closest('button, a[href], [role="button"]');
    if (!interactive) return;
    if (interactive instanceof HTMLButtonElement && interactive.disabled) return;
    if (interactive.closest('[data-sfx="reflective-card"]')) {
      playCardClick();
    } else {
      playButtonClick();
    }
  };

  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  document.addEventListener('click', onDocumentClick, { capture: true });

  return () => {
    window.removeEventListener('pointerdown', onFirstGesture, { capture: true });
    window.removeEventListener('keydown', onFirstGesture, { capture: true });
    window.removeEventListener('touchstart', onFirstGesture, { capture: true });
    document.removeEventListener('visibilitychange', onVisibilityChange);
    document.removeEventListener('click', onDocumentClick, { capture: true });
    ambientAudio?.pause();
    ambientActive = false;
  };
};
