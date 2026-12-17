const DIGITS = [...'0123456789'];
const LOWER = [...'abcdefghijklmnopqrstuvwxyz', ...DIGITS];
const UPPER = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ...DIGITS];
const SYMBOLS = [...'!@#$%^&*()_+-=[]{}|;:\'",.<>?/~`'];

function randomIndex(maxExclusive: number, buf: Uint32Array<ArrayBuffer>): number {
  const limit = 0x1_0000_0000 - (0x1_0000_0000 % maxExclusive);
  let r: number;
  do {
    crypto.getRandomValues(buf);
    r = buf[0]!;
  } while (r >= limit);
  return r % maxExclusive;
}

function shuffle(items: readonly string[]): string[] {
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

export function shufflePin(): string[] {
  return shuffle(DIGITS);
}

export function shuffleLower(): string[] {
  return shuffle(LOWER);
}

export function shuffleUpper(): string[] {
  return shuffle(UPPER);
}

export function shuffleSymbols(): string[] {
  return shuffle(SYMBOLS);
}
