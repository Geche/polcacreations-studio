import "@testing-library/jest-dom/vitest";

// Node.js 25 ships a native `localStorage` stub that lacks the standard
// Storage interface (no getItem/setItem/removeItem/clear). When vitest's
// jsdom environment sets up a proper window, it cannot overwrite the Node.js
// global because `localStorage` is not in vitest's LIVING_KEYS / OTHER_KEYS
// copy-list. We replace it with a minimal, spec-compliant implementation so
// that tests that rely on localStorage work in jsdom.
(function patchNodeStorage() {
  if (
    typeof localStorage !== "undefined" &&
    typeof localStorage.getItem !== "function"
  ) {
    const store = new Map<string, string>();
    const impl = {
      get length() {
        return store.size;
      },
      getItem(key: string) {
        return store.has(key) ? store.get(key)! : null;
      },
      setItem(key: string, value: string) {
        store.set(key, String(value));
      },
      removeItem(key: string) {
        store.delete(key);
      },
      clear() {
        store.clear();
      },
      key(index: number) {
        return [...store.keys()][index] ?? null;
      },
    };
    Object.defineProperty(globalThis, "localStorage", {
      value: impl,
      writable: true,
      configurable: true,
    });
  }
})();
