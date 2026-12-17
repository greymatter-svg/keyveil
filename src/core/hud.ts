import {
  createPasswordMap,
  createPinMap,
  swapSubset,
  wipeMap,
  type PasswordMap,
  type PinMap,
} from './scrambler';

export type HudMode = 'pin' | 'pass';
export type PassMode = 'chaff' | 'swap' | 'full';

export interface HudCallbacks {
  onChar: (char: string) => void;
  onBackspace: () => void;
  onRequestOpen: () => void;
  onRequestClose: () => void;
}

const PIN_CODES = [
  'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5',
  'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0',
] as const;

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E\")";

const STYLES = `
  :host {
    all: initial;
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 2147483647;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    line-height: 1;
    user-select: none;
  }
  *, *::before, *::after { box-sizing: border-box; }
  button {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid #334155;
    border-radius: 5px;
    cursor: pointer;
    padding: 0;
    margin: 0;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 11px;
    background: #0f172a;
    color: #e2e8f0;
    border: 1px solid #334155;
    border-radius: 999px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    font-size: 11px;
    letter-spacing: 0.04em;
  }
  .pill:hover { border-color: #38bdf8; }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #38bdf8;
  }
  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px;
    background: #0f172a;
    color: #e2e8f0;
    border: 1px solid #334155;
    border-radius: 10px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
    min-width: 240px;
  }
  .bar, .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .bar {
    cursor: grab;
    touch-action: none;
  }
  .bar.dragging { cursor: grabbing; }
  .subbar {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .subbar .btn {
    flex: 1;
    text-align: center;
    font-size: 10px;
    padding: 3px 6px;
  }
  .chaff {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 6px;
  }
  .chaff-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .chaff-pill {
    padding: 2px 7px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    border: 1px solid #475569;
    color: #94a3b8;
    background: #0f172a;
  }
  .chaff-pill.real {
    border-color: #38bdf8;
    color: #e0f2fe;
    background: #0c4a6e;
  }
  .chaff-count {
    font-size: 10px;
    color: #94a3b8;
  }
  .chaff-hint {
    font-size: 10px;
    color: #cbd5e1;
    letter-spacing: 0.02em;
  }
  .group { display: flex; align-items: center; gap: 4px; }
  .btn {
    padding: 4px 8px;
    font-size: 11px;
    background: #1e293b;
  }
  .btn:hover { border-color: #64748b; }
  .btn.active {
    background: #0c4a6e;
    border-color: #38bdf8;
    color: #e0f2fe;
  }
  .grid-pin {
    display: grid;
    grid-template-columns: repeat(5, 42px);
    gap: 5px;
  }
  .rows {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .row {
    display: flex;
    justify-content: center;
    gap: 4px;
  }
  .key {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    height: 34px;
    padding: 6px 4px 2px;
    background: #1e293b;
    border-color: #334155;
  }
  .grid-pin .key {
    min-width: 42px;
    height: 40px;
  }
  .key:hover { border-color: #38bdf8; }
  .ch { font-size: 13px; font-weight: 600; }
  .badge {
    position: absolute;
    top: 2px;
    right: 3px;
    font-size: 9px;
    color: #38bdf8;
    opacity: 0.9;
  }
  .panel.corneal, .pill.corneal {
    background-color: #000000;
    background-image: ${NOISE_SVG};
    color: #7f1d1d;
    border-color: #220808;
    box-shadow: none;
  }
  .panel.corneal .dot { background: #7f1d1d; }
  .panel.corneal button {
    background: #000000;
    color: #7f1d1d;
    border-color: #220808;
  }
  .panel.corneal button:hover {
    background: #090202;
    border-color: #450a0a;
  }
  .panel.corneal .btn.active {
    background: #140303;
    border-color: #7f1d1d;
    color: #991b1b;
  }
  .panel.corneal .badge { color: #7f1d1d; }
  .panel.corneal .chaff, .panel.corneal .chaff-pill {
    background: #000000;
    border-color: #220808;
    color: #7f1d1d;
  }
  .panel.corneal .chaff-pill.real {
    background: #140303;
    border-color: #7f1d1d;
    color: #991b1b;
  }
  .panel.corneal .chaff-count, .panel.corneal .chaff-hint { color: #7f1d1d; }
`;

function formatCode(code: string): string {
  return code.replace(/^(Key|Digit)/, '');
}

function makeButton(
  className: string,
  text: string,
  action: string,
  extra?: Record<string, string>,
): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = className;
  btn.textContent = text;
  btn.dataset.action = action;
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      btn.dataset[k] = v;
    }
  }
  return btn;
}

export class KeyveilHud {
  private host: HTMLDivElement | null = null;
  private shadow: ShadowRoot | null = null;
  private root: HTMLDivElement | null = null;
  private mode: HudMode = 'pass';
  private passMode: PassMode = 'chaff';
  private shifted = false;
  private symMode = false;
  private antiCorneal = false;
  private active = false;
  private spaceHeld = false;
  private realCount = 0;
  private decoyCount = 0;
  private chaffGateEl: HTMLSpanElement | null = null;
  private chaffCountEl: HTMLSpanElement | null = null;
  private pos: { x: number; y: number } | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  private dragging = false;
  private pinMap: PinMap | null = null;
  private passwordMap: PasswordMap | null = null;

  constructor(private readonly callbacks: HudCallbacks) {}

  isActive(): boolean {
    return this.active;
  }

  isChaffActive(): boolean {
    return this.active && this.mode === 'pass' && this.passMode === 'chaff';
  }

  setChaffGate(held: boolean): void {
    this.spaceHeld = held;
    if (!this.chaffGateEl) return;
    this.chaffGateEl.textContent = held ? 'REAL' : 'DECOY';
    this.chaffGateEl.className = held ? 'chaff-pill real' : 'chaff-pill';
  }

  recordChaff(real: boolean): void {
    if (real) this.realCount++;
    else this.decoyCount++;
    if (this.chaffCountEl) {
      this.chaffCountEl.textContent = `R:${this.realCount} · D:${this.decoyCount}`;
    }
  }

  resetChaff(): void {
    this.spaceHeld = false;
    this.realCount = 0;
    this.decoyCount = 0;
    this.setChaffGate(false);
    if (this.chaffCountEl) {
      this.chaffCountEl.textContent = 'R:0 · D:0';
    }
  }

  showIdle(): void {
    this.active = false;
    this.resetChaff();
    this.clearMaps();
    this.ensureMounted();
    this.render();
  }

  open(mode?: HudMode): void {
    if (mode) this.mode = mode;
    this.active = true;
    this.resetChaff();
    this.ensureMounted();
    this.generateMap();
    this.render();
  }

  close(): void {
    this.active = false;
    this.resetChaff();
    this.clearMaps();
    if (this.root) this.render();
  }

  hide(): void {
    this.stopDrag();
    this.active = false;
    this.resetChaff();
    this.clearMaps();
    this.chaffGateEl = null;
    this.chaffCountEl = null;
    this.host?.remove();
    this.host = null;
    this.shadow = null;
    this.root = null;
  }

  destroy(): void {
    this.pos = null;
    this.hide();
  }

  reshuffle(): void {
    if (!this.active) return;
    this.generateMap();
    this.render();
  }

  onInputCode(code?: string): void {
    if (!this.active) return;
    if (this.mode === 'pass' && this.passMode === 'swap' && this.passwordMap && code) {
      swapSubset(this.passwordMap, code);
      this.render();
      return;
    }
    this.reshuffle();
  }

  lookupCode(code: string): string | undefined {
    if (!this.active) return undefined;
    if (this.mode === 'pin') return this.pinMap?.codeToChar[code];
    return this.passwordMap?.codeToChar[code];
  }

  private clearMaps(): void {
    if (this.pinMap) {
      wipeMap(this.pinMap.codeToChar);
      this.pinMap.visualOrder.fill('');
      this.pinMap.visualOrder.length = 0;
      this.pinMap = null;
    }
    if (this.passwordMap) {
      wipeMap(this.passwordMap.charToCode);
      wipeMap(this.passwordMap.codeToChar);
      for (const row of this.passwordMap.rows) {
        row.fill('');
        row.length = 0;
      }
      this.passwordMap = null;
    }
  }

  private generateMap(): void {
    this.clearMaps();
    if (this.mode === 'pin') {
      this.pinMap = createPinMap();
    } else if (this.passMode !== 'chaff') {
      this.passwordMap = createPasswordMap(this.shifted, this.symMode);
    }
  }

  private ensureMounted(): void {
    if (this.host && this.host.isConnected) return;
    const host = document.createElement('div');
    host.dataset.keyveilHost = '1';
    const shadow = host.attachShadow({ mode: 'closed' });

    const style = document.createElement('style');
    style.textContent = STYLES;
    const root = document.createElement('div');

    shadow.addEventListener('mousedown', (e) => {
      e.preventDefault();
    });
    shadow.addEventListener('pointerdown', (e) => {
      if (e instanceof PointerEvent) this.handlePointerDown(e);
    });
    shadow.addEventListener('click', (e) => {
      this.handleClick(e);
    });

    shadow.append(style, root);
    document.documentElement.appendChild(host);
    this.host = host;
    this.shadow = shadow;
    this.root = root;
  }

  private handleClick(e: Event): void {
    const target = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('button');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'open') {
      this.callbacks.onRequestOpen();
    } else if (action === 'close') {
      this.callbacks.onRequestClose();
    } else if (action === 'mode') {
      const next = target.dataset.mode as HudMode | undefined;
      if (next && next !== this.mode) {
        this.mode = next;
        this.resetChaff();
        this.reshuffle();
      }
    } else if (action === 'passmode') {
      const next = target.dataset.passmode as PassMode | undefined;
      if (next && next !== this.passMode) {
        this.passMode = next;
        this.resetChaff();
        this.reshuffle();
      }
    } else if (action === 'corneal') {
      this.antiCorneal = !this.antiCorneal;
      this.render();
    } else if (action === 'shift') {
      this.symMode = false;
      this.shifted = !this.shifted;
      this.reshuffle();
    } else if (action === 'sym') {
      this.symMode = !this.symMode;
      this.reshuffle();
    } else if (action === 'backspace') {
      this.callbacks.onBackspace();
    } else if (action === 'shuffle') {
      this.reshuffle();
    } else if (action === 'char') {
      const ch = target.dataset.char;
      if (ch !== undefined) {
        this.callbacks.onChar(ch);
        this.onInputCode(this.mode === 'pass' ? this.passwordMap?.charToCode[ch] : undefined);
      }
    }
  }

  private handlePointerDown(e: PointerEvent): void {
    if (e.button !== 0 || !this.active || !this.host) return;
    const target = e.target as Element | null;
    if (!target?.closest('.bar') || target.closest('button')) return;
    e.preventDefault();
    const rect = this.host.getBoundingClientRect();
    this.dragOffsetX = e.clientX - rect.left;
    this.dragOffsetY = e.clientY - rect.top;
    this.dragging = true;
    this.root?.querySelector('.bar')?.classList.add('dragging');
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerUp);
  }

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging || !this.host) return;
    this.setPosition(e.clientX - this.dragOffsetX, e.clientY - this.dragOffsetY);
  };

  private readonly onPointerUp = (): void => {
    this.stopDrag();
  };

  private stopDrag(): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.root?.querySelector('.bar')?.classList.remove('dragging');
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
  }

  private setPosition(rawX: number, rawY: number): void {
    if (!this.host) return;
    const maxX = Math.max(0, window.innerWidth - this.host.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - this.host.offsetHeight);
    const x = Math.min(Math.max(0, rawX), maxX);
    const y = Math.min(Math.max(0, rawY), maxY);
    this.pos = { x, y };
    this.host.style.left = `${x}px`;
    this.host.style.top = `${y}px`;
    this.host.style.right = 'auto';
    this.host.style.bottom = 'auto';
  }

  private applyPosition(): void {
    if (!this.host) return;
    if (this.active && this.pos) {
      this.setPosition(this.pos.x, this.pos.y);
    } else {
      this.host.style.left = '';
      this.host.style.top = '';
      this.host.style.right = '';
      this.host.style.bottom = '';
    }
  }

  private render(): void {
    if (!this.root) return;
    this.chaffGateEl = null;
    this.chaffCountEl = null;
    this.root.replaceChildren();

    if (!this.active) {
      this.applyPosition();
      const pill = makeButton(
        this.antiCorneal ? 'pill corneal' : 'pill',
        '',
        'open',
      );
      const dot = document.createElement('span');
      dot.className = 'dot';
      const label = document.createElement('span');
      label.textContent = 'KEYVEIL · Alt+K';
      pill.append(dot, label);
      this.root.appendChild(pill);
      return;
    }

    const panel = document.createElement('div');
    panel.className = this.antiCorneal ? 'panel corneal' : 'panel';

    const bar = document.createElement('div');
    bar.className = 'bar';
    const modeGroup = document.createElement('div');
    modeGroup.className = 'group';
    modeGroup.append(
      makeButton(`btn${this.mode === 'pin' ? ' active' : ''}`, 'PIN', 'mode', { mode: 'pin' }),
      makeButton(`btn${this.mode === 'pass' ? ' active' : ''}`, 'PASS', 'mode', { mode: 'pass' }),
    );
    const rightGroup = document.createElement('div');
    rightGroup.className = 'group';
    rightGroup.append(
      makeButton(`btn${this.antiCorneal ? ' active' : ''}`, 'Anti-Corneal', 'corneal'),
      makeButton('btn', '×', 'close'),
    );
    bar.append(modeGroup, rightGroup);
    panel.appendChild(bar);

    if (this.mode === 'pass') {
      const subbar = document.createElement('div');
      subbar.className = 'subbar';
      subbar.append(
        makeButton(`btn${this.passMode === 'chaff' ? ' active' : ''}`, 'CHAFF', 'passmode', {
          passmode: 'chaff',
        }),
        makeButton(`btn${this.passMode === 'swap' ? ' active' : ''}`, 'SWAP', 'passmode', {
          passmode: 'swap',
        }),
        makeButton(`btn${this.passMode === 'full' ? ' active' : ''}`, 'FULL', 'passmode', {
          passmode: 'full',
        }),
      );
      panel.appendChild(subbar);
    }

    if (this.mode === 'pin' && this.pinMap) {
      const grid = document.createElement('div');
      grid.className = 'grid-pin';
      for (const code of PIN_CODES) {
        const ch = this.pinMap.codeToChar[code] ?? '';
        grid.appendChild(this.makeKeyButton(ch, formatCode(code)));
      }
      panel.appendChild(grid);
    } else if (this.mode === 'pass' && this.passMode === 'chaff') {
      const box = document.createElement('div');
      box.className = 'chaff';
      const top = document.createElement('div');
      top.className = 'chaff-top';
      const gate = document.createElement('span');
      gate.className = this.spaceHeld ? 'chaff-pill real' : 'chaff-pill';
      gate.textContent = this.spaceHeld ? 'REAL' : 'DECOY';
      const count = document.createElement('span');
      count.className = 'chaff-count';
      count.textContent = `R:${this.realCount} · D:${this.decoyCount}`;
      top.append(gate, count);
      const hint = document.createElement('div');
      hint.className = 'chaff-hint';
      hint.textContent = 'HOLD SPACE = REAL · RELEASE = DECOY';
      box.append(top, hint);
      panel.appendChild(box);
      this.chaffGateEl = gate;
      this.chaffCountEl = count;
    } else if (this.mode === 'pass' && this.passwordMap) {
      const rows = document.createElement('div');
      rows.className = 'rows';
      for (const rowChars of this.passwordMap.rows) {
        const rowEl = document.createElement('div');
        rowEl.className = 'row';
        for (const ch of rowChars) {
          const code = this.passwordMap.charToCode[ch] ?? '';
          rowEl.appendChild(this.makeKeyButton(ch, formatCode(code)));
        }
        rows.appendChild(rowEl);
      }
      panel.appendChild(rows);
    }

    const actions = document.createElement('div');
    actions.className = 'actions';
    const leftActions = document.createElement('div');
    leftActions.className = 'group';
    if (this.mode === 'pass' && this.passMode !== 'chaff') {
      leftActions.append(
        makeButton(`btn${!this.symMode && this.shifted ? ' active' : ''}`, 'Shift', 'shift'),
        makeButton(`btn${this.symMode ? ' active' : ''}`, 'SYM', 'sym'),
      );
    }
    if (!this.isChaffActive()) {
      leftActions.appendChild(makeButton('btn', 'Shuffle', 'shuffle'));
    }
    actions.append(leftActions, makeButton('btn', '⌫', 'backspace'));
    panel.appendChild(actions);

    this.root.appendChild(panel);
    this.applyPosition();
  }

  private makeKeyButton(char: string, badgeText: string): HTMLButtonElement {
    const btn = makeButton('key', '', 'char', { char });
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = badgeText;
    const ch = document.createElement('span');
    ch.className = 'ch';
    ch.textContent = char;
    btn.append(badge, ch);
    return btn;
  }
}
