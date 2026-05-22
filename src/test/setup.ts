import '@testing-library/jest-dom/vitest';

// Polyfill localStorage for test environment
let store: Record<string, string> = {};
const storage: Storage = {
  getItem: (key: string) => Object.hasOwn(store, key) ? store[key] : null,
  setItem: (key: string, value: string) => { store[key] = String(value); },
  removeItem: (key: string) => { delete store[key]; },
  clear: () => { store = {}; },
  get length() { return Object.keys(store).length; },
  key: (index: number) => Object.keys(store)[index] ?? null,
};

// Force-set on all possible targets
for (const target of [globalThis, typeof window !== 'undefined' ? window : null]) {
  if (!target) continue;
  try {
    Object.defineProperty(target, 'localStorage', {
      value: storage, writable: true, configurable: true,
    });
  } catch {}
}
