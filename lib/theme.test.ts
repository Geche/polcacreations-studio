import { describe, it, expect, beforeEach, vi } from "vitest";
import { resolveInitialTheme, applyTheme, THEME_STORAGE_KEY } from "@/lib/theme";

function mockMatchMedia(prefersDark: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: prefersDark && query.includes("dark"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

describe("resolveInitialTheme", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("returns the stored theme when present", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    mockMatchMedia(true);
    expect(resolveInitialTheme()).toBe("light");
  });

  it("falls back to prefers-color-scheme when nothing is stored", () => {
    mockMatchMedia(false); // prefers light
    expect(resolveInitialTheme()).toBe("light");
  });

  it("defaults to dark when prefers dark and nothing stored", () => {
    mockMatchMedia(true);
    expect(resolveInitialTheme()).toBe("dark");
  });

  it("ignores a garbage stored value", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "banana");
    mockMatchMedia(true);
    expect(resolveInitialTheme()).toBe("dark");
  });

  it("defaults to dark when matchMedia is absent", () => {
    // vi.unstubAllGlobals() in beforeEach leaves matchMedia undefined
    expect(resolveInitialTheme()).toBe("dark");
  });
});

describe("applyTheme", () => {
  it("sets the data-theme attribute and persists", () => {
    applyTheme("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
