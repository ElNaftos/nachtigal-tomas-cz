"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

type Step = readonly [title: string, text: string];
type Variant = "extract" | "path" | "cut";

export function LiveProcessDemo({ variant, steps }: { variant: Variant; steps: readonly Step[] }) {
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !sceneRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const scene = sceneRef.current;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        if (variant === "extract") {
          const cubes = Array.from(scene.querySelectorAll<HTMLElement>("[data-live-cube]"));
          const cards = Array.from(scene.querySelectorAll<HTMLElement>("[data-live-card]"));
          gsap.set(cards, { autoAlpha: 0, x: -24 });

          steps.forEach((_, index) => {
            const at = index;
            timeline
              .set(cards, { autoAlpha: 0, x: -24 }, at)
              .to(cards[index], { autoAlpha: 1, x: 0, duration: 0.18 }, at + 0.04)
              .to(
                cubes[index],
                {
                  x: () => (window.innerWidth < 800 ? -115 : -330),
                  y: () => (window.innerWidth < 800 ? 160 : (index % 3 - 1) * 48),
                  rotation: index % 2 ? 18 : -16,
                  scale: 1.14,
                  backgroundColor: "#b84a36",
                  duration: 0.24,
                },
                at + 0.02,
              )
              .to(cubes[index], { x: 0, y: 0, rotation: 0, scale: 1, backgroundColor: "#18372e", duration: 0.2 }, at + 0.76)
              .to(cards[index], { autoAlpha: 0, x: 18, duration: 0.14 }, at + 0.82);
          });
        }

        if (variant === "path") {
          const marker = scene.querySelector<HTMLElement>("[data-path-marker]");
          const cards = Array.from(scene.querySelectorAll<HTMLElement>("[data-path-card]"));
          if (!marker) return;
          gsap.set(cards, { opacity: 0.22, x: 18 });

          steps.forEach((_, index) => {
            const at = index;
            timeline
              .to(marker, { y: `${index * 12.4}svh`, rotation: 45 + index * 90, duration: 0.45 }, at)
              .to(cards, { opacity: 0.22, x: 18, duration: 0.12 }, at)
              .to(cards[index], { opacity: 1, x: 0, duration: 0.22 }, at + 0.08);
          });
        }

        if (variant === "cut") {
          const cube = scene.querySelector<HTMLElement>("[data-cut-cube]");
          const cards = Array.from(scene.querySelectorAll<HTMLElement>("[data-cut-card]"));
          if (!cube) return;
          gsap.set(cards, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" });

          steps.forEach((_, index) => {
            const at = index;
            timeline
              .set(cube, { x: "-18vw", y: `${(index % 3 - 1) * 14}vh`, rotation: -35 }, at)
              .set(cards, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" }, at)
              .to(cube, { x: "105vw", rotation: 225, duration: 0.42, ease: "power3.inOut" }, at + 0.04)
              .to(cards[index], { autoAlpha: 1, clipPath: "inset(0 0% 0 0)", duration: 0.3 }, at + 0.16)
              .to(cards[index], { autoAlpha: 0.2, duration: 0.16 }, at + 0.78);
          });
        }

        return () => timeline.kill();
      });

      cleanup = () => media.revert();
    }

    setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [steps, variant]);

  if (variant === "extract") {
    return (
      <section className={styles.liveScene} ref={sceneRef} aria-label="Živá ukázka vysouvání kostek">
        <div className={`${styles.liveStage} ${styles.extractStage}`}>
          <div className={styles.liveAssembly} aria-hidden="true">
            {steps.map(([title]) => <i data-live-cube key={title} />)}
          </div>
          <div className={styles.liveCards}>
            {steps.map(([title, text]) => (
              <article data-live-card key={title}>
                <span />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <ScrollHint />
        </div>
      </section>
    );
  }

  if (variant === "path") {
    return (
      <section className={styles.liveScene} ref={sceneRef} aria-label="Živá ukázka dráhy jedné kostky">
        <div className={`${styles.liveStage} ${styles.pathStage}`}>
          <div className={styles.livePath} aria-hidden="true"><i data-path-marker /></div>
          <div className={styles.livePathCards}>
            {steps.map(([title, text]) => (
              <article data-path-card key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <ScrollHint />
        </div>
      </section>
    );
  }

  return (
    <section className={styles.liveScene} ref={sceneRef} aria-label="Živá ukázka režijního střihu">
      <div className={`${styles.liveStage} ${styles.cutStage}`}>
        <div className={styles.liveCutCube} data-cut-cube aria-hidden="true" />
        <div className={styles.liveCutCards}>
          {steps.map(([title, text]) => (
            <article data-cut-card key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className={styles.cutBackdrop} aria-hidden="true">PROCES TVORBY</div>
        <ScrollHint />
      </div>
    </section>
  );
}

function ScrollHint() {
  return <p className={styles.scrollHint}>Scrolluj pro přehrání</p>;
}
