import { describe, it, expect } from "vitest";
import { site } from "@/lib/site";

describe("site config", () => {
  it("exposes a mailto-ready email", () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  it("lists the five live nav routes and not the stubs as deep links", () => {
    const hrefs = site.nav.map((n) => n.href);
    expect(hrefs).toEqual(["/", "/work", "/writing", "/about", "/contact"]);
  });

  it("every social link has a label and url", () => {
    for (const s of site.socials) {
      expect(s.label.length).toBeGreaterThan(0);
      expect(s.href).toMatch(/^https?:\/\//);
    }
  });
});
