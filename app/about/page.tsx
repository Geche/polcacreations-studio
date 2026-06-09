import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lawrence Chege — senior UX designer at Equity Bank Kenya, running Polca Creations Studio from Nairobi.",
};

export default function AboutPage() {
  return (
    <>
      <Section aria-label="About" className="pt-32">
        <Container>
          <div className="max-w-3xl space-y-6">
            <p className="text-h6 uppercase tracking-wider text-accent-text">About</p>
            <h1
              className="font-bold"
              style={{ fontSize: "clamp(40px, 7vw, 75px)", lineHeight: 1.05 }}
            >
              I&apos;m Lawrence — a designer who likes the hard, regulated problems.
            </h1>
            <p className="text-primary text-muted-theme">
              I&apos;m a senior UX/UI designer at Equity Bank Kenya and the person behind Polca
              Creations Studio. My work lives in fintech: onboarding, KYC, payments, and the design
              systems that hold them together.
            </p>
          </div>
        </Container>
      </Section>

      <Section aria-label="Approach" className="pt-0">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold">How I work</h2>
              <p className="text-muted-theme">
                Research first, opinions second. I spend time with real users on real devices —
                often mid-range Android on 3G — because that&apos;s who fintech in this region
                actually serves.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold">What I care about</h2>
              <p className="text-muted-theme">
                Clarity over cleverness, accessible by default, and honest about trade-offs. Good
                design in finance is mostly about reducing fear.
              </p>
            </div>
          </div>
          <div className="pt-12">
            <Button href="/contact" variant="primary">
              Work with me
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
