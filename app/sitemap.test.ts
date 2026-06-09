import { describe, it, expect } from "vitest";
import sitemap from "@/app/sitemap";

describe("sitemap", () => {
  it("lists exactly the five live routes", () => {
    const paths = sitemap().map((e) => new URL(e.url).pathname);
    expect(paths.sort()).toEqual(["/", "/about", "/contact", "/work", "/writing"].sort());
  });

  it("uses absolute urls", () => {
    for (const e of sitemap()) {
      expect(e.url).toMatch(/^https?:\/\//);
    }
  });
});
