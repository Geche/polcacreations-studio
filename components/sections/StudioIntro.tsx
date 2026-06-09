"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { useInView } from "@/hooks/useInView";

const stats = [
  { value: "8+", label: "years in product & UX" },
  { value: "Fintech", label: "primary focus" },
  { value: "Nairobi", label: "based in East Africa" },
];

export default function StudioIntro() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Section aria-label="About the studio">
      <Container>
        <div
          ref={ref}
          className={`reveal ${inView ? "is-visible" : ""} grid gap-12 lg:grid-cols-2 lg:items-center`}
        >
          <div className="space-y-6">
            <span className="text-h6 uppercase tracking-wider text-accent-text">The studio</span>
            <h2 className="text-h3 font-semibold lg:text-h2">
              Research-led design for products that move money.
            </h2>
            <p className="text-primary text-muted-theme">
              Polca Creations is the independent practice of Lawrence Chege. I work on onboarding,
              KYC, payments, and design systems — the unglamorous flows where trust is won or lost.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-6 border-t border-border-theme pt-8">
            {stats.map((s) => (
              <li key={s.label} className="space-y-2">
                <p className="text-h3 font-bold text-accent-text">{s.value}</p>
                <p className="text-tertiary text-muted-theme">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
