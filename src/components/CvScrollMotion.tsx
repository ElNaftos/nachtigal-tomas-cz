"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-cv-reveal]";

export function CvScrollMotion() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.documentElement.dataset.cvMotion = "ready";

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.dataset.cvRevealVisible = "true";
      });
      return;
    }

    const reveal = (element: HTMLElement) => {
      element.dataset.cvRevealVisible = "true";
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          reveal(entry.target as HTMLElement);
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.04,
      },
    );

    elements.forEach((element) => observer.observe(element));

    let frame = 0;
    const revealReachedElements = () => {
      frame = 0;
      const revealLine = window.innerHeight * 0.94;

      elements.forEach((element) => {
        if (element.dataset.cvRevealVisible === "true") return;
        if (element.getBoundingClientRect().top <= revealLine) reveal(element);
      });
    };
    const schedulePositionCheck = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(revealReachedElements);
    };

    window.addEventListener("scroll", schedulePositionCheck, { passive: true });
    window.addEventListener("resize", schedulePositionCheck);
    schedulePositionCheck();

    return () => {
      window.removeEventListener("scroll", schedulePositionCheck);
      window.removeEventListener("resize", schedulePositionCheck);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      delete document.documentElement.dataset.cvMotion;
    };
  }, []);

  return null;
}
