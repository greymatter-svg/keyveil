import { KeyveilHud, type HudMode } from './core/hud';
import { deleteChar, injectChar, isSensitiveInput } from './core/injector';

let activeInput: HTMLInputElement | null = null;
let intercepting = false;
let spaceHeld = false;
let blurTimer: number | null = null;

function detectMode(el: HTMLInputElement): HudMode {
  const ac = (el.getAttribute('autocomplete') ?? '').toLowerCase();
  if (el.inputMode.toLowerCase() === 'numeric' || ac.split(/\s+/).includes('one-time-code')) {
    return 'pin';
  }
  return 'pass';
}

const hud = new KeyveilHud({
  onChar: (char) => {
    if (activeInput) injectChar(activeInput, char);
  },
  onBackspace: () => {
    if (activeInput) deleteChar(activeInput);
  },
  onRequestOpen: () => openHud(),
  onRequestClose: () => closeHud(),
});

function setIntercepting(enabled: boolean): void {
  if (enabled === intercepting) return;
  intercepting = enabled;
  if (enabled) {
    window.addEventListener('keydown', handleInterceptKey, true);
    window.addEventListener('keypress', handleInterceptKey, true);
    window.addEventListener('keyup', handleInterceptKey, true);
  } else {
    window.removeEventListener('keydown', handleInterceptKey, true);
    window.removeEventListener('keypress', handleInterceptKey, true);
    window.removeEventListener('keyup', handleInterceptKey, true);
  }
}

function openHud(): void {
  if (!activeInput) return;
  hud.open(detectMode(activeInput));
  setIntercepting(true);
}

function closeHud(): void {
  spaceHeld = false;
  setIntercepting(false);
  if (activeInput) {
    hud.close();
  } else {
    hud.hide();
  }
}

function clearBlurTimer(): void {
  if (blurTimer !== null) {
    window.clearTimeout(blurTimer);
    blurTimer = null;
  }
}

function hideAll(): void {
  clearBlurTimer();
  spaceHeld = false;
  setIntercepting(false);
  activeInput = null;
  hud.hide();
}

function isAltK(e: KeyboardEvent): boolean {
  return e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyK';
}

function handleIdleShortcut(e: KeyboardEvent): void {
  if (!activeInput || hud.isActive() || !isAltK(e)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  openHud();
}

function handleInterceptKey(e: KeyboardEvent): void {
  if (!hud.isActive() || !activeInput) return;

  if (e.type === 'keydown' && isAltK(e)) {
    e.preventDefault();
    e.stopImmediatePropagation();
    closeHud();
    return;
  }

  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'keydown') closeHud();
    return;
  }

  if (e.key === 'Enter' || e.key === 'Tab') {
    if (e.type === 'keydown') closeHud();
    return;
  }

  if (e.key === 'Backspace') {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'keydown') deleteChar(activeInput);
    return;
  }

  if (!hud.isChaffActive()) spaceHeld = false;

  if (hud.isChaffActive()) {
    if (e.code === 'Space') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === 'keydown' && !spaceHeld) {
        spaceHeld = true;
        hud.setChaffGate(true);
      } else if (e.type === 'keyup') {
        spaceHeld = false;
        hud.setChaffGate(false);
      }
      return;
    }

    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === 'keydown' && !e.repeat) {
        if (spaceHeld) {
          injectChar(activeInput, e.key);
          hud.recordChaff(true);
        } else {
          hud.recordChaff(false);
        }
      }
      return;
    }
    return;
  }

  if (!e.ctrlKey && !e.metaKey && !e.altKey) {
    const mapped = hud.lookupCode(e.code);
    if (mapped !== undefined) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === 'keydown' && !e.repeat) {
        injectChar(activeInput, mapped);
        hud.onInputCode(e.code);
      }
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }
}

function resolveTarget(e: Event): Element | null {
  const path = e.composedPath?.();
  return ((path && path.length > 0 ? path[0] : e.target) as Element | null) ?? null;
}

function getDeepActiveElement(): Element | null {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) {
    el = el.shadowRoot.activeElement;
  }
  return el;
}

document.addEventListener(
  'focusin',
  (e) => {
    const target = resolveTarget(e);
    if (isSensitiveInput(target)) {
      clearBlurTimer();
      if (activeInput !== target) {
        activeInput = target;
        if (!hud.isActive()) {
          hud.showIdle();
        }
      }
      return;
    }
    if (activeInput && target !== activeInput) {
      hideAll();
    }
  },
  true,
);

document.addEventListener(
  'focusout',
  (e) => {
    if (!activeInput || resolveTarget(e) !== activeInput) return;
    clearBlurTimer();
    blurTimer = window.setTimeout(() => {
      blurTimer = null;
      const current = getDeepActiveElement();
      if (isSensitiveInput(current)) {
        activeInput = current;
        if (!hud.isActive()) {
          hud.showIdle();
        }
        return;
      }
      hideAll();
    }, 30);
  },
  true,
);

document.addEventListener('visibilitychange', () => {
  if (document.hidden && activeInput) {
    hideAll();
  }
});

window.addEventListener('blur', () => {
  if (spaceHeld) {
    spaceHeld = false;
    hud.setChaffGate(false);
  }
});

window.addEventListener('keydown', handleIdleShortcut, true);

if (isSensitiveInput(document.activeElement)) {
  activeInput = document.activeElement;
  hud.showIdle();
}
