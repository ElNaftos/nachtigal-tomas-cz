"use client";

import { useEffect, useState } from "react";

export type QualityMode = "full" | "lite";

const storageKey = "nachtigal-portfolio-quality";

export function useQualityMode() {
  const [quality, setQuality] = useState<QualityMode>("full");

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    const narrow = window.matchMedia("(max-width: 720px)").matches;
    const saveData =
      "connection" in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

    const preferred =
      stored === "full" || stored === "lite"
        ? stored
        : narrow || saveData
          ? "lite"
          : "full";
    const frame = window.requestAnimationFrame(() => setQuality(preferred));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    setQuality((current) => {
      const next = current === "full" ? "lite" : "full";
      window.localStorage.setItem(storageKey, next);
      return next;
    });
  };

  return { quality, toggle };
}
