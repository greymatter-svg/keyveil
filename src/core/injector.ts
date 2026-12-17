const SENSITIVE_AUTOCOMPLETE = new Set([
  'one-time-code',
  'current-password',
  'new-password',
]);

const valueSetter = Object.getOwnPropertyDescriptor(
  HTMLInputElement.prototype,
  'value',
)?.set;

function commitValue(
  el: HTMLInputElement,
  nextValue: string,
  caret: number,
  hasSelection: boolean,
  inputType: string,
  data: string | null,
): void {
  if (valueSetter) {
    valueSetter.call(el, nextValue);
  } else {
    el.value = nextValue;
  }
  if (hasSelection) {
    el.setSelectionRange(caret, caret);
  }
  el.dispatchEvent(
    new InputEvent('input', { bubbles: true, composed: true, inputType, data }),
  );
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

export function injectChar(el: HTMLInputElement, char: string): void {
  const value = el.value;
  const hasSelection = el.selectionStart !== null && el.selectionEnd !== null;
  const start = el.selectionStart ?? value.length;
  const end = el.selectionEnd ?? value.length;
  commitValue(
    el,
    value.slice(0, start) + char + value.slice(end),
    start + char.length,
    hasSelection,
    'insertText',
    char,
  );
}

export function deleteChar(el: HTMLInputElement): void {
  const value = el.value;
  if (!value) return;
  const hasSelection = el.selectionStart !== null && el.selectionEnd !== null;
  const start = el.selectionStart ?? value.length;
  const end = el.selectionEnd ?? value.length;
  if (start === end && start === 0) return;
  const deleteFrom = start === end ? start - 1 : start;
  commitValue(
    el,
    value.slice(0, deleteFrom) + value.slice(end),
    deleteFrom,
    hasSelection,
    'deleteContentBackward',
    null,
  );
}

export function isSensitiveInput(el: Element | null): el is HTMLInputElement {
  if (!(el instanceof HTMLInputElement)) return false;
  if (el.type === 'password') return true;
  const ac = el.getAttribute('autocomplete');
  if (ac && ac.toLowerCase().split(/\s+/).some((t) => SENSITIVE_AUTOCOMPLETE.has(t))) {
    return true;
  }
  return el.inputMode.toLowerCase() === 'numeric' && el.maxLength > 0 && el.maxLength <= 8;
}
