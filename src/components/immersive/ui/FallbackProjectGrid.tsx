"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/immersive-projects";

export function FallbackProjectGrid() {
  useEffect(() => {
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
          requestAnimationFrame(() => {
            requestAnimationFrame(scrollBack);
          });
        }, 0);

        settleTimer = window.setTimeout(scrollBack, 220);
      } catch {
        // Nativní historie prohlížeče zůstává jako bezpečný fallback.
      }
    };

    restoreProjectPosition();
    window.addEventListener("popstate", restoreProjectPosition);

    return () => {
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
    <section className="project-archive" id="projekty" aria-labelledby="projects-title">
      <div className="project-archive__heading">
        <h2 id="projects-title" data-kinetic-heading>
          <span data-heading-line>Různé obory,</span>
          <span data-heading-line>stejný přístup.</span>
        </h2>
        <p>
          Sauna, e-shop, zdravotnická doprava nebo databáze karet - pokaždé šlo o to samé: rozebrat, co má web dělat, a poskládat ho tak, aby to fungovalo.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            data-project-card
            data-wide-image={project.wideImage ? "true" : undefined}
            id={`project-${project.slug}`}
            key={project.slug}
          >
            <Link
              href={`/projekty/${project.slug}`}
              onClick={() => rememberProjectPosition(project.slug)}
            >
              <div className="project-card__image">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 92vw, 42vw"
                />
              </div>
              <div className="project-card__topline">
                <span>{project.eyebrow}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.tagline}</p>
              <span className="project-card__link">Detail projektu</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
