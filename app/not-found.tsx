import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container>
        <div className="max-w-xl space-y-6">
          <p className="text-h6 uppercase tracking-wider text-accent-text">404</p>
          <h1 className="text-h2 font-bold">This page wandered off.</h1>
          <p className="text-primary text-muted-theme">
            The link may be old or the page may have moved. Let&apos;s get you back on track.
          </p>
          <Button href="/" variant="primary">
            Back home
          </Button>
        </div>
      </Container>
    </section>
  );
}
