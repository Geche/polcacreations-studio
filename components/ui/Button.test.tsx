import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "@/components/ui/Button";

describe("Button", () => {
  it("renders a link when href is provided", () => {
    render(<Button href="/contact">Contact</Button>);
    const el = screen.getByRole("link", { name: "Contact" });
    expect(el).toHaveAttribute("href", "/contact");
  });

  it("renders an external link with rel/target for http hrefs", () => {
    render(<Button href="https://example.com">Out</Button>);
    const el = screen.getByRole("link", { name: "Out" });
    expect(el).toHaveAttribute("target", "_blank");
    expect(el).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("renders a plain anchor for mailto without target=_blank", () => {
    render(<Button href="mailto:hi@example.com">Email</Button>);
    const el = screen.getByRole("link", { name: "Email" });
    expect(el).toHaveAttribute("href", "mailto:hi@example.com");
    expect(el).not.toHaveAttribute("target");
  });

  it("renders a button and fires onClick when no href", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies the variant class", () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole("button", { name: "Ghost" }).className).toContain("btn-ghost");
  });
});
