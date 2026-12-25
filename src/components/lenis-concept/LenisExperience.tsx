"use client";

import Image from "next/image";
import Link from "next/link";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/MobileMenu";
import { SceneBoundary } from "@/components/immersive/scene/SceneBoundary";
import { projects } from "@/data/immersive-projects";
import { domains } from "@/data/domains";
import { chapterFromProgress } from "@/lib/immersive/animation/chapters";
import { useReducedMotion } from "@/hooks/immersive/useReducedMotion";
import styles from "./lenis-experience.module.css";

const EMAIL = "spoluprace@nachtigal-tomas.cz";

const storyChapters = [
  {
    id: "uvod",
    kicker: "01 · ÚVOD",
    title: (
      <>
        Pár vteřin. Tolik má web na to <em>přesvědčit.</em>
      </>
    ),
    body: "Web musí dobře vypadat, dobře fungovat a nakonec i prodávat - přesvědčit člověka, který na něj přijde, že jste ta správná volba.",
  },
  {
    id: "novy-web",
    kicker: "02 ·NOVÝ WEB",
    title: (
      <>
        Web je způsob, jak váš nápad dostat do <em>reality.</em>
      </>
    ),
    body: "Máte vysněný projekt, ale zatím jen v hlavě nebo na papíře? Web je první krok, jak ho ukázat světu a proměnit v něco, co lidé můžou najít. Pomůžu vám ho tam dostat.",
  },
  {
    id: "redesign",
    kicker: "02 · REDESIGN",
    title: (
      <>
        Zastaralý nebo pomalý web vás <em>stojí víc</em>, než si myslíte.
      </>
    ),
    body: "Zákazník, který na webu nenajde rychle to, co hledá, prostě zavře okno a zkusí to jinde - a to se dřív nebo později projeví na tržbách.",
  },
  {
    id: "reseni",
    kicker: "03 · ŘEŠENÍ",
    title: (
      <>
        Nejdřív rozeberu zadání. Potom poskládám <em>strukturu.</em>
      </>
    ),
    body: "Rozeberu, co má web dělat, najdu souvislosti mezi obsahem, cestou zákazníka a cílem - a z toho poskládám strukturu, která funguje. Nemusí to být běh na dlouhou trať. Čím dřív je web hotový, tím dřív začne dělat svoji práci.",
  },
  {
    id: "postup",
    kicker: "04 · POSTUP",
    title: (
      <>
        Co zahrnuje proces <em>tvorby?</em>
      </>
    ),
    steps: [
      {
        title: "Úvodní rozhovor",
        text: "probereme, co má web pro váš byznys udělat a co dnes nefunguje.",
      },
      {
        title: "Audit a nabídka",
        text: "projdu váš současný web (pokud existuje) a pošlu konkrétní rozsah, termín a cenu.",
      },
      {
        title: "Strategie a struktura",
        text: "najdu souvislosti mezi obsahem, cestou zákazníka a cílem webu a navrhnu, jak budou stránky poskládané.",
      },
      {
        title: "Obsah",
        text: "texty si dodáváte sami, podle mých doporučení, co a jak napsat. Pokud je chcete rychleji nebo bez starostí, propojím vás s prověřeným copywriterem, který to zvládne obratem.",
      },
      {
        title: "Tvorba",
        text: "postavím jednotlivé stránky, naplním je obsahem a provedu všechna technická nastavení.",
      },
      {
        title: "Testování",
        text: "ověřím, že vše funguje a zobrazuje se správně, dřív než to uvidí svět.",
      },
      {
        title: "Spuštění a podpora",
        text: "web jde naostro, a zůstávám k dispozici na úpravy i drobnou podporu potom.",
      },
    ],
  },
];

export function LenisExperience() {
  const storyRef = useRef<HTMLDivElement>(null);
  const projectStageRef = useRef<HTMLDivElement>(null);
  const projectRailRef = useRef<HTMLDivElement>(null);
  const projectProgressRef = useRef<HTMLSpanElement>(null);
  const sceneProgress = useRef(0);
  const processProgress = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.add("has-lenis-concept");
    return () => document.body.classList.remove("has-lenis-concept");
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    async function setupMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !storyRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = reducedMotion
        ? null
        : new Lenis({
            autoRaf: true,
            anchors: true,
            lerp: 0.12,
            smoothWheel: true,
            wheelMultiplier: 1.55,
            touchMultiplier: 1.2,
          });

      const updateScrollTrigger = () => ScrollTrigger.update();
      lenis?.on("scroll", updateScrollTrigger);

      const media = gsap.matchMedia();
      const storyTrigger = ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const rawProgress = self.progress;
          const nextChapter = chapterFromProgress(rawProgress);
          sceneProgress.current = reducedMotion
            ? nextChapter === storyChapters.length - 1
              ? 1
              : 0
            : rawProgress;
          setActiveChapter((current) => (current === nextChapter ? current : nextChapter));
        },
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const kineticHeadings = gsap.utils.toArray<HTMLElement>(
          "[data-kinetic-heading]",
        );

        kineticHeadings.forEach((heading) => {
          const lines = gsap.utils.toArray<HTMLElement>(
            heading.querySelectorAll("[data-heading-line]"),
          );

          lines.forEach((line, index) => {
            gsap.fromTo(
              line,
              {
                xPercent: index % 2 === 0 ? -72 : 72,
                yPercent: 18,
                rotate: index % 2 === 0 ? -2.5 : 2.5,
                scale: 0.78,
              },
              {
                xPercent: 0,
                yPercent: 0,
                rotate: 0,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 92%",
                  end: "top 22%",
                  scrub: 0.32,
                },
              },
            );
          });
        });
      });

      media.add(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = projectStageRef.current;
          const rail = projectRailRef.current;
          if (!stage || !rail) return;

          const travel = () => Math.max(0, rail.scrollWidth - window.innerWidth);
          const horizontal = gsap.to(rail, {
            x: () => -travel(),
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.max(window.innerWidth * 1.55, travel() * 0.68)}`,
              pin: true,
              scrub: 0.32,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (projectProgressRef.current) {
                  projectProgressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          const cards = gsap.utils.toArray<HTMLElement>(
            rail.querySelectorAll("[data-lenis-project]"),
          );
          cards.forEach((card, index) => {
            const mediaElement = card.querySelector<HTMLElement>("[data-project-media]");
            if (!mediaElement) return;

            gsap.fromTo(
              mediaElement,
              { xPercent: index % 2 ? -7 : 7 },
              {
                xPercent: index % 2 ? 7 : -7,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontal,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
        },
      );

      media.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-lenis-project]");
        cards.forEach((card, index) => {
          gsap.from(card, {
            opacity: 0,
            x: index % 2 ? 42 : -42,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          });
        });
      });

      ScrollTrigger.refresh();

      cleanup = () => {
        storyTrigger.kill();
        media.revert();
        lenis?.off("scroll", updateScrollTrigger);
        lenis?.destroy();
      };
    }

    void setupMotion();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reducedMotion]);

  return (
    <div className={styles.site}>
      <a className={styles.skipLink} href="#projekty">
        Přeskočit 3D příběh
      </a>

      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          <span>TN</span>
          <span>
            Tomáš
            <br />
            Nachtigal
          </span>
        </Link>
        <nav aria-label="Hlavní navigace">
          <a href="#uvod">Úvod</a>
          <a href="#projekty">Projekty</a>
          <a href="#kontakt">Kontakt</a>
          <Link href="/cv">CV</Link>
          <a href="#domeny">Ostatní</a>
        </nav>
        <MobileMenu
          items={[
            { label: "Úvod", href: "#uvod", meta: "01" },
            { label: "Postup", href: "#postup", meta: "04" },
            { label: "Projekty", href: "#projekty", meta: "05" },
            { label: "Ostatní", href: "#domeny", meta: "06" },
            { label: "Kontakt", href: "#kontakt", meta: "07" },
            { label: "Profesní CV", href: "/cv", meta: "CV" },
          ]}
        />
      </header>

      <div
        className={styles.scene}
        data-text-guard={activeChapter >= 1 && activeChapter <= 3}
        aria-hidden="true"
      >
        <SceneBoundary
          progress={sceneProgress}
          processProgress={processProgress}
          reducedMotion={reducedMotion}
          quality="full"
        />
      </div>

      <main className={styles.main}>
        <div className={styles.story} ref={storyRef}>
          <div className={styles.storyProgress} aria-hidden="true">
            <span
              style={{ transform: `scaleX(${(activeChapter + 1) / storyChapters.length})` }}
            />
          </div>

          {storyChapters.map((chapter, index) => (
            <section
              className={styles.chapter}
              data-active={index === activeChapter}
              data-layout={chapter.steps ? "process" : "standard"}
              id={chapter.id}
              key={chapter.kicker}
              aria-labelledby={`lenis-chapter-${index + 1}`}
            >
              <div className={styles.chapterCopy}>
                <div className={styles.chapterMeta}>
                  <span>{chapter.kicker}</span>
                </div>
                {index === 0 ? (
                  <h1 id={`lenis-chapter-${index + 1}`}>{chapter.title}</h1>
                ) : (
                  <h2 id={`lenis-chapter-${index + 1}`}>{chapter.title}</h2>
                )}
                {chapter.body ? <p>{chapter.body}</p> : null}
                {chapter.steps ? (
                  <ol className={styles.processList}>
                    {chapter.steps.map((step, stepIndex) => (
                      <li key={step.title}>
                        <span aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {index === 0 ? (
                  <span className={styles.scrollCue} aria-label="Posunout níže">
                    <i aria-hidden="true">↓</i>
                  </span>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <section className={styles.projects} id="projekty" aria-labelledby="lenis-projects-title">
          <header className={styles.projectsIntro}>
            <p className={styles.eyebrow}>05 · DŮKAZ</p>
            <h2 id="lenis-projects-title" data-kinetic-heading>
              <span data-heading-line>Různé obory,</span>
              <span data-heading-line>stejný přístup.</span>
            </h2>
            <p>
              Sauna, e-shop, zdravotnická doprava nebo databáze karet — pokaždé
              šlo o to samé: rozebrat, co má web dělat, a poskládat ho tak, aby
              to fungovalo.
            </p>
            <span>VYBRANÁ PRÁCE · 01—10 ↓</span>
          </header>

          <div className={styles.projectStage} ref={projectStageRef}>
            <div className={styles.projectRail} ref={projectRailRef}>
              {projects.map((project) => (
                <article
                  className={styles.projectCard}
                  data-lenis-project
                  id={`project-${project.slug}`}
                  key={project.slug}
                >
                  <Link href={`/projekty/${project.slug}`}>
                    <div className={styles.projectVisual}>
                      <div className={styles.projectMedia} data-project-media>
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="(max-width: 900px) 92vw, 52vw"
                        />
                      </div>
                      <span>{project.number}</span>
                    </div>
                    <div className={styles.projectCopy}>
                      <h3>{project.name}</h3>
                      <p>{project.eyebrow}</p>
                      <p>{project.tagline}</p>
                      <span>Detail projektu ↗</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <div className={styles.projectProgress} aria-hidden="true">
              <span ref={projectProgressRef} />
            </div>
          </div>
        </section>

        <section className={styles.domains} id="domeny" aria-labelledby="lenis-domains-title">
          <div className={styles.domainsHeading}>
            <p className={styles.eyebrow}>06 · DOMÉNY</p>
            <h2 id="lenis-domains-title" data-kinetic-heading>
              <span data-heading-line>Silné domény</span>
              <span data-heading-line>pro silné projekty</span>
            </h2>
            <p>
              Držím několik krátkých a zapamatovatelných českých domén. Mohou být
              základem značky, e-shopu, služby nebo obsahového projektu.
            </p>
          </div>
          <details className={styles.domainDrawer}>
            <summary>Prohlédnout nabídku</summary>
            <div className={styles.domainList}>
              {domains.map((domain) => (
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(domain.subject)}`}
                  key={domain.name}
                >
                  <span>{domain.idx}</span>
                  <strong>{domain.name}</strong>
                  <p>
                    {domain.description}
                    {domain.aliases ? (
                      <>
                        {" "}
                        <b>{domain.aliases[0]}</b> a <b>{domain.aliases[1]}</b>.
                      </>
                    ) : null}
                  </p>
                  <i aria-hidden="true">↗</i>
                </a>
              ))}
            </div>
          </details>
        </section>

        <section className={styles.contact} id="kontakt" aria-labelledby="lenis-contact-title">
          <p className={styles.eyebrow}>07 · KONTAKT</p>
          <h2 id="lenis-contact-title" data-kinetic-heading>
            <span data-heading-line>Ozvěte</span>
            <span data-heading-line>se.</span>
          </h2>
          <p>Napište mi, co řešíte, a probereme možnosti.</p>
          <div className={styles.contactActions}>
            <a href="mailto:spoluprace@nachtigal-tomas.cz">
              <span>Napsat e-mail ↗</span>
              <small>spoluprace@nachtigal-tomas.cz</small>
            </a>
            <a href="tel:+420721419183">
              <span>Zavolat ↗</span>
              <small>+420 721 419 183</small>
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          Tomáš Nachtigal
          <br />
          Spolupráce napříč ČR.
        </p>
        <Link href="/nuda">Nudíš se?</Link>
      </footer>
    </div>
  );
}
