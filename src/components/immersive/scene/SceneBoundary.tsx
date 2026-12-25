"use client";

import dynamic from "next/dynamic";
import type { RefObject } from "react";
import type { QualityMode } from "@/hooks/immersive/useQualityMode";

const PortfolioCanvas = dynamic(
  () => import("./PortfolioCanvas").then((module) => module.PortfolioCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="scene-loading" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    ),
  },
);

type SceneBoundaryProps = {
  progress: RefObject<number>;
  processProgress: RefObject<number>;
  reducedMotion: boolean;
  quality: QualityMode;
};

export function SceneBoundary(props: SceneBoundaryProps) {
  return <PortfolioCanvas {...props} />;
}
