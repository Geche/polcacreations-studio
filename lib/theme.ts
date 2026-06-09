export type Theme = "dark" | "light";
export const THEME_STORAGE_KEY = "polca-theme";

export function resolveInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // localStorage may be unavailable (SSR / privacy mode) — fall through
  }
  if (typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  // Project default is dark, but if the OS explicitly prefers light, honor it.
  return typeof matchMedia === "function" ? "light" : "dark";
}

/** Client-only. Touches `document` and `localStorage`; call only from
 *  'use client' components or the inline no-flash script, never during SSR. */
export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore persistence failure
  }
}
