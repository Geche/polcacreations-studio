import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes and essays on design, fintech, and building for East Africa. Coming soon.",
};

export default function WritingPage() {
  return (
    <ComingSoon
      eyebrow="Writing"
      title="Notes are coming."
      body="Occasional writing on design, fintech, and building products for East African users. The first pieces are in progress."
    />
  );
}
