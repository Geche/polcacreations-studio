"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the offcanvas is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Offcanvas keyboard a11y: move focus into the panel on open, close on
  // Escape (returning focus to the trigger). The panel covers the full
  // viewport, so without this keyboard users get stranded behind it.
  useEffect(() => {
    if (!menuOpen) return;
    panelRef.current?.focus();
    // Keep keyboard focus inside the overlay by marking the rest of the page
    // inert while it's open, so Tab can't reach content hidden behind it.
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [menuOpen]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="absolute top-0 h-px w-full" />
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled ? "border-b border-border-theme bg-bg/95 backdrop-blur" : "bg-transparent"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between py-4">
            <Link href="/" aria-label={`${site.name} — home`}>
              <Image
                src="/brand/full-logo-alt-white.svg"
                alt={site.name}
                width={180}
                height={44}
                priority
                className="hidden h-11 w-auto sm:block"
              />
              <Image
                src="/brand/logomark-white.svg"
                alt={site.name}
                width={44}
                height={44}
                priority
                className="h-11 w-auto sm:hidden"
              />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
              {site.nav.map((link) => (
                <Link key={link.href} href={link.href} className="text-link hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <div className="hidden lg:block">
                <Button href="/contact" size="sm" variant="secondary">
                  Let&apos;s talk
                </Button>
              </div>
              <button
                ref={triggerRef}
                type="button"
                className="lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Offcanvas */}
      <div
        id="mobile-menu"
        ref={panelRef}
        tabIndex={-1}
        hidden={!menuOpen}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-bg outline-none lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col items-center gap-6">
          {site.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-h4 hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button href="/contact" variant="secondary">
          Let&apos;s talk
        </Button>
      </div>
    </>
  );
}
