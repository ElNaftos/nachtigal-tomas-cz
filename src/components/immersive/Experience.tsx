"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SceneBoundary } from "@/components/immersive/scene/SceneBoundary";
import { FallbackProjectGrid } from "@/components/immersive/ui/FallbackProjectGrid";
import { DomainOffer } from "@/components/immersive/ui/DomainOffer";
import { PortfolioChat } from "@/components/immersive/ui/PortfolioChat";
import { MobileMenu } from "@/components/MobileMenu";
import { useReducedMotion } from "@/hooks/immersive/useReducedMotion";
import { useSteadyViewport } from "@/hooks/immersive/useSteadyViewport";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { DemoPopup } from "@/components/immersive/ui/DemoPopup";
import { DEMO_LABEL, DEMO_URL } from "@/lib/demo";

const storyChapters = [
  {
    id: "uvod",
    title: (
      <>
        Pár vteřin. Tolik má web na to <em>přesvědčit.</em>
      </>
    ),
    body: "Web musí dobře vypadat, dobře fungovat a nakonec i prodávat - přesvědčit člověka, který na něj přijde, že jste ta správná volba.",
  },
  {
    id: "novy-web",
    title: (
      <>
        Web je způsob, jak váš nápad dostat do <em>reality.</em>
      </>
    ),
    body: "Máte vysněný projekt, ale zatím jen v hlavě nebo na papíře? Web je první krok, jak ho ukázat světu a proměnit v něco, co lidé můžou najít. Pomůžu vám ho tam dostat.",
  },
  {
    id: "redesign",
    title: (
      <>
        Zastaralý nebo pomalý web vás <em>stojí víc</em>, než si myslíte.
      </>
    ),
    body: "Zákazník, který na webu nenajde rychle to, co hledá, prostě zavře okno a zkusí to jinde - a to se dřív nebo později projeví na tržbách.",
  },
  {
    id: "reseni",
    title: (
      <>
        Nejdřív rozeberu zadání. Potom poskládám <em>strukturu.</em>
      </>
    ),
    body: "Rozeberu, co má web dělat, najdu souvislosti mezi obsahem, cestou zákazníka a cílem - a z toho poskládám strukturu, která funguje. Nemusí to být běh na dlouhou trať. Čím dřív je web hotový, tím dřív začne dělat svoji práci.",
  },
  {
    id: "postup",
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

export function Experience() {
  const showPortfolioChat = process.env.NODE_ENV !== "production";
  const storyRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const processProgress = useRef(0);
  const activeChapterRef = useRef(0);
  const activeProcessStepRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [previewProcessStep, setPreviewProcessStep] = useState<number | null>(null);
  const [selectedProcessStep, setSelectedProcessStep] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  useSteadyViewport();
  const visibleProcessStep =
    previewProcessStep ?? selectedProcessStep ?? activeProcessStep;

  useEffect(() => {
    document.body.classList.add("has-immersive-home");
    return () => document.body.classList.remove("has-immersive-home");
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !storyRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const chapterElements = Array.from(
        storyRef.current.querySelectorAll<HTMLElement>(".chapter"),
      );
      const processElement = storyRef.current.querySelector<HTMLElement>("#postup");
      let chapterTops: number[] = [];
      let processTop = 1;
      const measureStory = () => {
        const scrollTop = window.scrollY;
        chapterTops = chapterElements.map(
          (chapter) => chapter.getBoundingClientRect().top + scrollTop,
        );
        processTop = processElement
          ? processElement.getBoundingClientRect().top + scrollTop
          : 1;
      };

      measureStory();
      ScrollTrigger.addEventListener("refreshInit", measureStory);

      const trigger = ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const scrollMarker = self.scroll() + window.innerHeight * 0.78;
          let nextChapter = 0;
          for (let index = chapterTops.length - 1; index >= 0; index -= 1) {
            if (scrollMarker >= chapterTops[index]) {
              nextChapter = index;
              break;
            }
          }
          const sceneProgress = Math.min(1, Math.max(0, self.scroll() / processTop));
          progress.current = reducedMotion
            ? nextChapter === storyChapters.length - 1
              ? 1
              : 0
            : sceneProgress;
          if (activeChapterRef.current !== nextChapter) {
            activeChapterRef.current = nextChapter;
            setActiveChapter(nextChapter);
          }
        },
      });

      const processTrigger = processElement
        ? ScrollTrigger.create({
            trigger: processElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              processProgress.current = reducedMotion ? 0 : self.progress;
              const trackProgress = Math.min(0.999, self.progress);
              const nextStep = Math.min(6, Math.floor(trackProgress * 7));
              if (activeProcessStepRef.current !== nextStep) {
                activeProcessStepRef.current = nextStep;
                setActiveProcessStep(nextStep);
              }
            },
          })
        : null;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const compactViewport = window.matchMedia("(max-width: 820px)").matches;
        const headings = gsap.utils.toArray<HTMLElement>("[data-kinetic-heading]");

        headings.forEach((heading) => {
          const lines = gsap.utils.toArray<HTMLElement>(
            heading.querySelectorAll("[data-heading-line]"),
          );

          lines.forEach((line, index) => {
            gsap.fromTo(
              line,
              {
                xPercent: index % 2 === 0
                  ? compactViewport ? -12 : -32
                  : compactViewport ? 12 : 32,
                yPercent: compactViewport ? 6 : 12,
                rotate: index % 2 === 0
                  ? compactViewport ? -0.5 : -1.4
                  : compactViewport ? 0.5 : 1.4,
                scale: compactViewport ? 0.96 : 0.9,
              },
              {
                xPercent: 0,
                yPercent: 0,
                rotate: 0,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 94%",
                  end: compactViewport ? "top 76%" : "top 62%",
                  scrub: 0.35,
                },
              },
            );
          });
        });

        const projectCards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
        projectCards.forEach((card, index) => {
          const horizontalOffset = window.innerWidth < 760 ? 44 : 96;
          gsap.fromTo(
            card,
            {
              autoAlpha: 0.14,
              x: index % 2 === 0 ? -horizontalOffset : horizontalOffset,
              y: 68,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 96%",
                end: "top 64%",
                scrub: 0.3,
              },
            },
          );
        });
      });

      cleanup = () => {
        ScrollTrigger.removeEventListener("refreshInit", measureStory);
        trigger.kill();
        processTrigger?.kill();
        media.revert();
      };
    }

    setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reducedMotion]);

  return (
    <>
      <a className="skip-link" href="#projekty">
        Přeskočit 3D příběh
      </a>

      <header className="site-header">
        <Link className="brand" href="/">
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
          <a className="nav-demo" href={DEMO_URL} target="_blank" rel="noopener">
            {DEMO_LABEL} <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <MobileMenu
          items={[
            { label: "Úvod", href: "#uvod" },
            { label: "Postup", href: "#postup" },
            { label: "Projekty", href: "#projekty" },
            { label: "Ostatní", href: "#domeny" },
            { label: "Kontakt", href: "#kontakt" },
            { label: "Profesní CV", href: "/cv" },
            { label: DEMO_LABEL, href: DEMO_URL, external: true },
          ]}
        />
      </header>

      <div
        className="scene-layer"
        data-text-guard={activeChapter >= 1 && activeChapter <= 4}
        aria-hidden="true"
      >
        <SceneBoundary
          progress={progress}
          processProgress={processProgress}
          reducedMotion={reducedMotion}
          quality="full"
        />
      </div>

      <main>
        <div className="story" ref={storyRef}>
          {storyChapters.map((chapter, index) => (
            <section
              className="chapter"
              data-layout={chapter.steps ? "process" : "standard"}
              data-active={index === activeChapter}
              key={chapter.id}
              id={chapter.id}
              aria-labelledby={`chapter-${index + 1}`}
            >
              {chapter.steps ? (
                <div className="process-layout">
                  <div className="process-layout__intro">
                    <h2 id={`chapter-${index + 1}`} data-kinetic-heading>
                      <span data-heading-line>{chapter.title}</span>
                    </h2>
                  </div>
                  <ol className="process-list">
                    {chapter.steps.map((step, stepIndex) => (
                      <li
                        data-current={stepIndex === visibleProcessStep}
                        data-complete={stepIndex < visibleProcessStep}
                        key={step.title}
                        onMouseEnter={() => {
                          setPreviewProcessStep(stepIndex);
                          processProgress.current = (stepIndex + 0.5) / 7;
                        }}
                        onMouseLeave={() => setPreviewProcessStep(null)}
                      >
                        <button
                          type="button"
                          className="process-step__trigger"
                          aria-pressed={stepIndex === visibleProcessStep}
                          onFocus={() => {
                            setPreviewProcessStep(stepIndex);
                            processProgress.current = (stepIndex + 0.5) / 7;
                          }}
                          onBlur={() => setPreviewProcessStep(null)}
                          onClick={(event) => {
                            setSelectedProcessStep((current) =>
                              current === stepIndex ? null : stepIndex,
                            );
                            processProgress.current = (stepIndex + 0.5) / 7;
                            const trigger = event.currentTarget;
                            window.setTimeout(() => {
                              trigger.scrollIntoView({
                                block: "nearest",
                                behavior: reducedMotion ? "auto" : "smooth",
                              });
                            }, 80);
                          }}
                        >
                          <span className="process-step__copy">
                            <span className="process-step__title">{step.title}</span>
                            <span className="process-step__description">{step.text}</span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="chapter__copy">
                  {index === 0 ? (
                    <h1 id={`chapter-${index + 1}`}>{chapter.title}</h1>
                  ) : (
                    <h2 id={`chapter-${index + 1}`}>{chapter.title}</h2>
                  )}
                  {chapter.body && <p>{chapter.body}</p>}
                </div>
              )}
            </section>
          ))}
        </div>

        <FallbackProjectGrid />
        <DomainOffer />
        {showPortfolioChat && <PortfolioChat />}

        <section
          className="chapter chapter--contact"
          data-active="true"
          id="kontakt"
          aria-labelledby="chapter-contact"
        >
          <div className="chapter__copy">
            <div className="contact-heading">
              <h2 id="chapter-contact" data-kinetic-heading>
                <span data-heading-line>Ozvěte se.</span>
              </h2>
              <p>Napište mi, co řešíte, a probereme možnosti.</p>
            </div>
            <div className="contact-actions">
              <a href="mailto:spoluprace@nachtigal-tomas.cz">
                <small>Napsat e-mail</small>
                <strong>spoluprace@nachtigal-tomas.cz</strong>
                <i aria-hidden>↗</i>
              </a>
              <a href="tel:+420721419183">
                <small>Zavolat</small>
                <strong>+420 721 419 183</strong>
                <i aria-hidden>↗</i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__identity">
          <strong>Tomáš Nachtigal</strong>
          <small>IČO 17739675 · © 2026</small>
        </div>
        <nav className="site-footer__social" aria-label="Sociální sítě">
          <a href="https://www.instagram.com/naftos/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://www.linkedin.com/in/tomasnachtigal/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
        <nav className="site-footer__legal" aria-label="Služby a právní informace">
          <Link href="/sluzby">Služby</Link>
          <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>
          <Link href="/cookies">Cookies</Link>
          <CookieSettingsButton />
        </nav>
      </footer>

      <DemoPopup />
    </>
  );
}
