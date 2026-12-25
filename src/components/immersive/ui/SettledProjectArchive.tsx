"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "@/data/immersive-projects";
import styles from "./settled-project-archive.module.css";

export function SettledProjectArchive() {
  const archiveRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    let restoreTimer = 0;
    let settleTimer = 0;

    const restoreProjectPosition = () => {
      if (!window.location.hash.startsWith("#project-")) return;

      try {
        const saved = JSON.parse(
          window.sessionStorage.getItem("tn-project-return") || "null",
        ) as { slug?: string; scrollY?: number; savedAt?: number } | null;
        if (
          !saved?.slug ||
          typeof saved.scrollY !== "number" ||
          window.location.hash !== `#project-${saved.slug}` ||
          Date.now() - (saved.savedAt ?? 0) > 30 * 60 * 1000
        ) {
          return;
        }

        const scrollBack = () => {
          const root = document.documentElement;
          const previousBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, saved.scrollY ?? 0);
          requestAnimationFrame(() => {
            root.style.scrollBehavior = previousBehavior;
          });
        };

        restoreTimer = window.setTimeout(() => {
          requestAnimationFrame(() => requestAnimationFrame(scrollBack));
        }, 0);
        settleTimer = window.setTimeout(scrollBack, 220);
      } catch {
        // Nativní historie prohlížeče zůstává jako bezpečný fallback.
      }
    };

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !archiveRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 821px) and (prefers-reduced-motion: no-preference)",
        () => {
          const archive = archiveRef.current;
          if (!archive) return;
          archive.dataset.motionReady = "true";

          const stage = stageRef.current;
          const rail = railRef.current;
          if (!stage || !rail) return;

          const travel = () => Math.max(0, rail.scrollWidth - window.innerWidth);
          gsap.to(rail, {
            x: () => -travel(),
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.max(window.innerWidth * 1.65, travel() * 0.92)}`,
              pin: true,
              scrub: 0.42,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          const cards = Array.from(
            archive.querySelectorAll<HTMLElement>("[data-settled-card]"),
          );

          cards.forEach((card) => {
            const imageElement = card.querySelector<HTMLImageElement>(
              "[data-settled-image] img",
            );
            let imageReady = false;
            let played = false;

            gsap.set(card, {
              opacity: 0,
              y: 28,
              willChange: "transform, opacity",
            });

            const timeline = gsap.timeline({
              paused: true,
              defaults: { overwrite: "auto" },
            });

            timeline.to(card, {
              opacity: 1,
              y: 0,
              duration: 0.64,
              ease: "power3.out",
              clearProps: "willChange",
            });

            const playWhenReady = () => {
              if (!played && imageReady) {
                played = true;
                timeline.play();
              }
            };

            const waitForImage = async () => {
              if (!imageElement) {
                imageReady = true;
                playWhenReady();
                return;
              }

              if (!imageElement.complete || imageElement.naturalWidth === 0) {
                await new Promise<void>((resolve) => {
                  const finish = () => {
                    imageElement.removeEventListener("load", finish);
                    imageElement.removeEventListener("error", finish);
                    resolve();
                  };
                  imageElement.addEventListener("load", finish, { once: true });
                  imageElement.addEventListener("error", finish, { once: true });
                });
              }

              try {
                await imageElement.decode();
              } catch {
                // Po chybě dekódování necháme prohlížeč použít načtený obraz.
              }

              imageReady = true;
              playWhenReady();
            };

            void waitForImage();
          });

          return () => {
            delete archive.dataset.motionReady;
          };
        },
      );

      cleanup = () => media.revert();
    }

    restoreProjectPosition();
    window.addEventListener("popstate", restoreProjectPosition);
    setup();

    return () => {
      disposed = true;
      cleanup();
      window.clearTimeout(restoreTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener("popstate", restoreProjectPosition);
    };
  }, []);

  const rememberProjectPosition = (slug: string) => {
    const currentUrl = new URL(window.location.href);
    currentUrl.hash = `project-${slug}`;

    try {
      window.sessionStorage.setItem(
        "tn-project-return",
        JSON.stringify({ slug, scrollY: window.scrollY, savedAt: Date.now() }),
      );
    } catch {
      // Kotva v historii stále zajistí návrat ke správné kartě.
    }

    window.history.replaceState(
      {
        ...window.history.state,
        tnProjectSlug: slug,
        tnProjectScrollY: window.scrollY,
      },
      "",
      currentUrl,
    );
  };

  return (
    <section
      className={styles.archive}
      id="projekty"
      aria-labelledby="projects-title"
      ref={archiveRef}
    >
      <header className={styles.heading}>
        <h2 id="projects-title" data-kinetic-heading>
          <span data-heading-line>Různé obory,</span>
          <span data-heading-line>stejný přístup.</span>
        </h2>
        <p>
          Sauna, e-shop, zdravotnická doprava nebo databáze karet — pokaždé
          šlo o to samé: rozebrat, co má web dělat, a poskládat ho tak, aby
          to fungovalo.
        </p>
      </header>

      <div className={styles.stage} ref={stageRef}>
        <div className={styles.grid} ref={railRef}>
          {projects.map((project) => (
            <article
              className={styles.card}
              data-settled-card
              data-wide-image={project.wideImage ? "true" : undefined}
              id={`project-${project.slug}`}
              key={project.slug}
            >
              <Link
                href={`/projekty/${project.slug}`}
                onClick={() => rememberProjectPosition(project.slug)}
              >
                <div className={styles.visual}>
                  <div className={styles.frame} data-settled-frame>
                    <div className={styles.image} data-settled-image>
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 820px) 92vw, 52vw"
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.copy} data-settled-copy>
                  <div>
                    <span>{project.eyebrow}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.tagline}</p>
                  <span className={styles.detail}>Detail projektu</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className={styles.progress} aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
