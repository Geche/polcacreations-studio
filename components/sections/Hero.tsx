import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center pt-24 pb-16 lg:pt-32">
      <Container>
        <div className="max-w-4xl space-y-8">
          <p className="text-h6 uppercase tracking-[0.2em] text-accent-text">
            Polca Creations Studio
          </p>
          <h1
            className="font-bold tracking-tight"
            style={{ fontSize: "clamp(48px, 8vw, 100px)", lineHeight: 1.05 }}
          >
            I design financial products people actually trust.
          </h1>
          <p className="max-w-xl text-primary text-muted-theme">
            Senior UX designer at Equity Bank Kenya. A solo studio for fintech and product work
            across East Africa.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="/work" variant="primary">
              View work
            </Button>
            <Button href="/contact" variant="ghost">
              Get in touch
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
