import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <Section aria-label="Contact call to action" className="text-center">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8">
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(40px, 6vw, 75px)", lineHeight: 1.05 }}
          >
            Have a product worth getting right?
          </h2>
          <p className="text-primary text-muted-theme">
            I take on a small number of engagements at a time. Tell me what you&apos;re building.
          </p>
          <div className="flex justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Start a conversation
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
