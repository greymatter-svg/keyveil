import {
  shuffleLower,
  shufflePin,
  shuffleSymbols,
  shuffleUpper,
} from './scrambler';

export type HudMode = 'pin' | 'pass';
export type PassMode = 'click' | 'chaff';
type CharSet = 'lower' | 'upper' | 'sym';

export interface HudCallbacks {
  onChar: (char: string) => void;
  onBackspace: () => void;
  onRequestOpen: () => void;
  onRequestClose: () => void;
}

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
  .dot { width: 7px; height: 7px; border-radius: 50%; background: #38bdf8; }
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
  .bar { cursor: grab; touch-action: none; }
  .bar.dragging { cursor: grabbing; }
  .subbar { display: flex; align-items: center; gap: 4px; }
  .subbar .btn { flex: 1; text-align: center; font-size: 10px; padding: 4px 6px; }
  .group { display: flex; align-items: center; gap: 4px; }
  .btn { padding: 4px 7px; font-size: 11px; background: #1e293b; }
  .btn:hover { border-color: #64748b; }
  .btn.active { background: #0c4a6e; border-color: #38bdf8; color: #e0f2fe; }
  .grid-pin {
    display: grid;
    grid-template-columns: repeat(5, 44px);
    gap: 5px;
  }
  .grid-pass {
    display: grid;
    grid-template-columns: repeat(9, 32px);
    gap: 4px;
  }
  .key {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 34px;
    font-size: 14px;
    font-weight: 600;
    background: #1e293b;
    border-color: #334155;
  }
  .grid-pin .key { height: 42px; font-size: 16px; }
  .key:hover { border-color: #38bdf8; }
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
  .chaff-pill.real { border-color: #38bdf8; color: #e0f2fe; background: #0c4a6e; }
  .chaff-count { font-size: 10px; color: #94a3b8; }
  .chaff-hint { font-size: 10px; color: #cbd5e1; letter-spacing: 0.02em; }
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
  .panel.corneal button:hover { background: #090202; border-color: #450a0a; }
  .panel.corneal .btn.active {
    background: #140303;
    border-color: #7f1d1d;
    color: #991b1b;
  }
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
  private root: HTMLDivElement | null = null;
  private mode: HudMode = 'pass';
  private passMode: PassMode = 'click';
  private charSet: CharSet = 'lower';
  private antiCorneal = false;
  private active = false;
  private gateHeld = false;
  private realCount = 0;
  private decoyCount = 0;
  private chaffGateEl: HTMLSpanElement | null = null;
  private chaffCountEl: HTMLSpanElement | null = null;
  private tiles: string[] = [];
  private pos: { x: number; y: number } | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  private dragging = false;

  constructor(private readonly callbacks: HudCallbacks) {}

  isActive(): boolean {
    return this.active;
  }

  isChaffActive(): boolean {
    return this.active && this.mode === 'pass' && this.passMode === 'chaff';
  }

  setChaffGate(held: boolean): void {
    this.gateHeld = held;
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
    this.gateHeld = false;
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
    this.wipeTiles();
    this.ensureMounted();
    this.render();
  }

  open(mode?: HudMode): void {
    if (mode) this.mode = mode;
    this.active = true;
    this.resetChaff();
    this.ensureMounted();
    this.generateTiles();
    this.render();
  }

  close(): void {
    this.active = false;
    this.resetChaff();
    this.wipeTiles();
    if (this.root) this.render();
  }

  hide(): void {
    this.stopDrag();
    this.active = false;
    this.resetChaff();
    this.wipeTiles();
    this.chaffGateEl = null;
    this.chaffCountEl = null;
    this.host?.remove();
    this.host = null;
    this.root = null;
  }

  destroy(): void {
    this.pos = null;
    this.hide();
  }

  reshuffle(): void {
    if (!this.active) return;
    this.generateTiles();
    this.render();
  }

  private wipeTiles(): void {
    this.tiles.fill('');
    this.tiles.length = 0;
  }

  private generateTiles(): void {
    this.wipeTiles();
    if (this.mode === 'pin') {
      this.tiles = shufflePin();
    } else if (this.passMode === 'click') {
      this.tiles =
        this.charSet === 'upper'
          ? shuffleUpper()
          : this.charSet === 'sym'
            ? shuffleSymbols()
            : shuffleLower();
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
    } else if (action === 'charset') {
      const next = target.dataset.charset as CharSet | undefined;
      if (next && next !== this.charSet) {
        this.charSet = next;
        this.reshuffle();
      }
    } else if (action === 'space') {
      this.callbacks.onChar(' ');
      this.reshuffle();
    } else if (action === 'backspace') {
      this.callbacks.onBackspace();
    } else if (action === 'shuffle') {
      this.reshuffle();
    } else if (action === 'char') {
      const ch = target.dataset.char;
      if (ch !== undefined) {
        this.callbacks.onChar(ch);
        this.reshuffle();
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
      const pill = makeButton(this.antiCorneal ? 'pill corneal' : 'pill', '', 'open');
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
        makeButton(`btn${this.passMode === 'click' ? ' active' : ''}`, 'CLICK', 'passmode', {
          passmode: 'click',
        }),
        makeButton(`btn${this.passMode === 'chaff' ? ' active' : ''}`, 'CHAFF', 'passmode', {
          passmode: 'chaff',
        }),
      );
      panel.appendChild(subbar);
    }

    if (this.isChaffActive()) {
      const box = document.createElement('div');
      box.className = 'chaff';
      const top = document.createElement('div');
      top.className = 'chaff-top';
      const gate = document.createElement('span');
      gate.className = this.gateHeld ? 'chaff-pill real' : 'chaff-pill';
      gate.textContent = this.gateHeld ? 'REAL' : 'DECOY';
      const count = document.createElement('span');
      count.className = 'chaff-count';
      count.textContent = `R:${this.realCount} · D:${this.decoyCount}`;
      top.append(gate, count);
      const hint = document.createElement('div');
      hint.className = 'chaff-hint';
      hint.textContent = 'HOLD ` (under Esc) = REAL · RELEASE = DECOY';
      box.append(top, hint);
      panel.appendChild(box);
      this.chaffGateEl = gate;
      this.chaffCountEl = count;
    } else {
      const grid = document.createElement('div');
      grid.className = this.mode === 'pin' ? 'grid-pin' : 'grid-pass';
      for (const ch of this.tiles) {
        grid.appendChild(makeButton('key', ch, 'char', { char: ch }));
      }
      panel.appendChild(grid);
    }

    const actions = document.createElement('div');
    actions.className = 'actions';
    const leftActions = document.createElement('div');
    leftActions.className = 'group';
    if (this.mode === 'pass' && this.passMode === 'click') {
      leftActions.append(
        makeButton(`btn${this.charSet === 'lower' ? ' active' : ''}`, 'abc', 'charset', {
          charset: 'lower',
        }),
        makeButton(`btn${this.charSet === 'upper' ? ' active' : ''}`, 'ABC', 'charset', {
          charset: 'upper',
        }),
        makeButton(`btn${this.charSet === 'sym' ? ' active' : ''}`, '!@#', 'charset', {
          charset: 'sym',
        }),
        makeButton('btn', 'Space', 'space'),
      );
    }
    const rightActions = document.createElement('div');
    rightActions.className = 'group';
    if (!this.isChaffActive()) {
      rightActions.appendChild(makeButton('btn', 'Shuffle', 'shuffle'));
    }
    rightActions.appendChild(makeButton('btn', '⌫', 'backspace'));
    actions.append(leftActions, rightActions);
    panel.appendChild(actions);

    this.root.appendChild(panel);
    this.applyPosition();
  }
}
