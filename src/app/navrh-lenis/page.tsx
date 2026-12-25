import type { Metadata } from "next";
import { LenisExperience } from "@/components/lenis-concept/LenisExperience";

export const metadata: Metadata = {
  title: "Návrh homepage — smooth scroll koncept",
  description: "Alternativní návrh homepage s plynulým scrollováním a horizontální galerií projektů.",
  robots: { index: false, follow: false },
};

export default function LenisProposalPage() {
  return <LenisExperience />;
}
