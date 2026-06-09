import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies in fintech and product design. Coming soon.",
};

export default function WorkPage() {
  return (
    <ComingSoon
      eyebrow="Work"
      title="Case studies are on the way."
      body="I'm writing up recent fintech and product work with the depth it deserves — context, constraints, trade-offs, and outcomes. Check back soon."
    />
  );
}
