import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";

describe("Footer", () => {
  it("is a contentinfo landmark", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("links the studio email", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: new RegExp(site.email, "i") })).toHaveAttribute(
      "href",
      `mailto:${site.email}`,
    );
  });

  it("has no newsletter signup", () => {
    render(<Footer />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByText(/subscribe/i)).not.toBeInTheDocument();
  });
});
