import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

type Props = { eyebrow: string; title: string; body: ReactNode };

export default function ComingSoon({ eyebrow, title, body }: Props) {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container>
        <div className="max-w-2xl space-y-6">
          <p className="text-h6 uppercase tracking-wider text-accent-text">{eyebrow}</p>
          <h1 className="text-h2 font-bold">{title}</h1>
          <p className="text-primary text-muted-theme">{body}</p>
          <Button href="/contact" variant="ghost">
            Get in touch in the meantime
          </Button>
        </div>
      </Container>
    </section>
  );
}
