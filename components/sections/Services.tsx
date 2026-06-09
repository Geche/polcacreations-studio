import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const services = [
  { n: "01", title: "Product Design", body: "End-to-end flows for fintech and regulated products." },
  { n: "02", title: "Design Systems", body: "Tokens, components, and governance that scale." },
  { n: "03", title: "UX Research", body: "Field-grounded research for East African users." },
];

export default function Services() {
  return (
    // data-theme="light" flips the CSS vars locally → light section on a dark site
    <div data-theme="light" className="bg-bg text-fg">
      <Section aria-label="Services">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-1">
              <span className="text-h6 uppercase tracking-wider text-muted-theme">
                What I do
              </span>
              <h2 className="text-h3 font-semibold lg:text-h2">Three ways I help teams ship.</h2>
              <Button href="/about" variant="secondary" size="sm">
                More about me
              </Button>
            </div>
            <ul className="space-y-px lg:col-span-2">
              {services.map((s) => (
                <li
                  key={s.n}
                  className="flex gap-6 border-t border-border-theme py-8 last:border-b"
                >
                  <span className="text-h5 font-bold text-gold-700">{s.n}</span>
                  <div className="space-y-2">
                    <h3 className="text-h4 font-semibold">{s.title}</h3>
                    <p className="text-muted-theme">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </div>
  );
}
