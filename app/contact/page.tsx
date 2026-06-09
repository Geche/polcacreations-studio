import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.owner} at Polca Creations Studio.`,
};

export default function ContactPage() {
  return (
    <Section aria-label="Contact" className="pt-32">
      <Container>
        <div className="max-w-2xl space-y-8">
          <p className="text-h6 uppercase tracking-wider text-accent-text">Contact</p>
          <h1
            className="font-bold"
            style={{ fontSize: "clamp(40px, 7vw, 75px)", lineHeight: 1.05 }}
          >
            Let&apos;s talk about your product.
          </h1>
          <p className="text-primary text-muted-theme">
            The fastest way to reach me is email. Tell me what you&apos;re building, your timeline,
            and where you&apos;re stuck — I read everything and reply personally.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={`mailto:${site.email}`} variant="primary" size="lg">
              Email {site.owner.split(" ")[0]}
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="text-link text-muted-theme hover:text-accent"
            >
              {site.email}
            </a>
          </div>
          <ul className="space-y-2 border-t border-border-theme pt-8 text-muted-theme">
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
      </Container>
    </Section>
  );
}
