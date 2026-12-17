export interface PinMap {
  visualOrder: string[];
  codeToChar: Record<string, string>;
}

export interface PasswordMap {
  rows: string[][];
  charToCode: Record<string, string>;
  codeToChar: Record<string, string>;
}

const PIN_CODES = [
  'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5',
  'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0',
] as const;

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

const ALL_CODES = [
  ...PIN_CODES,
  ...Array.from({ length: 26 }, (_, i) => `Key${String.fromCharCode(65 + i)}`),
];

const LOWER_ROWS: readonly (readonly string[])[] = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const SHIFTED_ROWS: readonly (readonly string[])[] = [
  ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

const SYMBOL_ROWS: readonly (readonly string[])[] = [
  ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'],
  ['-', '_', '+', '=', '.', '?', '/', ',', ':', ';'],
  ['~', '[', ']', '{', '}', '<', '>', '|', "'", '"'],
];

function randomIndex(maxExclusive: number, buf: Uint32Array<ArrayBuffer>): number {
  const limit = 0x1_0000_0000 - (0x1_0000_0000 % maxExclusive);
  let r: number;
  do {
    crypto.getRandomValues(buf);
    r = buf[0]!;
  } while (r >= limit);
  return r % maxExclusive;
}

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  const buf = new Uint32Array(1);
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1, buf);
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

export function createPinMap(): PinMap {
  const visualOrder = shuffle(DIGITS);
  const codeToChar: Record<string, string> = {};
  for (let i = 0; i < PIN_CODES.length; i++) {
    codeToChar[PIN_CODES[i]!] = visualOrder[i]!;
  }
  return { visualOrder, codeToChar };
}

export function createPasswordMap(shifted: boolean, symbols = false): PasswordMap {
  const layout = symbols ? SYMBOL_ROWS : shifted ? SHIFTED_ROWS : LOWER_ROWS;
  const codes = shuffle(ALL_CODES);
  const charToCode: Record<string, string> = {};
  const codeToChar: Record<string, string> = {};
  let idx = 0;
  for (const row of layout) {
    for (const char of row) {
      const code = codes[idx++]!;
      charToCode[char] = code;
      codeToChar[code] = char;
    }
  }
  return { rows: layout.map((r) => [...r]), charToCode, codeToChar };
}

export function swapSubset(map: PasswordMap, usedCode: string, count = 3): void {
  if (count < 2 || !(usedCode in map.codeToChar)) return;
  const others = Object.keys(map.codeToChar).filter((c) => c !== usedCode);
  if (others.length === 0) return;

  const buf = new Uint32Array(1);
  const picks = [usedCode];
  const total = Math.min(count - 1, others.length);
  for (let i = 0; i < total; i++) {
    const j = i + randomIndex(others.length - i, buf);
    const tmp = others[i]!;
    others[i] = others[j]!;
    others[j] = tmp;
    picks.push(others[i]!);
  }

  const firstChar = map.codeToChar[picks[0]!]!;
  for (let i = 0; i < picks.length - 1; i++) {
    const code = picks[i]!;
    const nextChar = map.codeToChar[picks[i + 1]!]!;
    map.codeToChar[code] = nextChar;
    map.charToCode[nextChar] = code;
  }
  const lastCode = picks[picks.length - 1]!;
  map.codeToChar[lastCode] = firstChar;
  map.charToCode[firstChar] = lastCode;
}

export function wipeMap(map: Record<string, string>): void {
  for (const key of Object.keys(map)) {
    map[key] = '';
    delete map[key];
  }
}
