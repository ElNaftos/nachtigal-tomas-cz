import type { Metadata } from "next";
import { Experience } from "@/components/immersive/Experience";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="immersive-home">
      <Experience />
    </div>
  );
}
