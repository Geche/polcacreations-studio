import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border-theme bg-aubergine-950 py-16 text-fg">
      <Container>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6">
            <Image
              src="/brand/full-logo-alt-white.svg"
              alt={site.name}
              width={200}
              height={48}
              className="h-12 w-auto"
            />
            <p className="max-w-xs text-muted-theme">{site.description}</p>
          </div>

          <nav aria-label="Footer" className="space-y-3">
            <h2 className="text-h6 uppercase tracking-wider text-gold-500">Explore</h2>
            <ul className="space-y-2">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="text-h6 uppercase tracking-wider text-gold-500">Contact</h2>
            <a href={`mailto:${site.email}`} className="block hover:text-accent">
              {site.email}
            </a>
            <ul className="flex gap-4 pt-2">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-border-theme pt-6 text-tertiary text-muted-theme">
          © {year} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
