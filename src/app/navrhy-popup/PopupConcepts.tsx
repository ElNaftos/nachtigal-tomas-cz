"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

type Variant = "morph" | "hinge" | "scatter";

const concepts: Array<{
  id: Variant;
  number: string;
  name: string;
  note: string;
  instruction: string;
}> = [
  {
    id: "morph",
    number: "01",
    name: "Roztažení kostky",
    note: "Nejpřirozenější napojení",
    instruction: "Kostka se roztáhne do jednoho kompaktního panelu.",
  },
  {
    id: "hinge",
    number: "02",
    name: "Vyklopení křídla",
    note: "Nejvíc prostorové",
    instruction: "Z hrany kostky se jako dveře vyklopí tmavý panel.",
  },
  {
    id: "scatter",
    number: "03",
    name: "Rozpad do voleb",
    note: "Nejživější a nejvýraznější",
    instruction: "Kostka se rozpadne a její části sestaví tři volby.",
  },
];

export function PopupConcepts() {
  const [openVariant, setOpenVariant] = useState<Variant | null>(null);

  const toggleVariant = (variant: Variant, open: boolean) => {
    setOpenVariant(open ? null : variant);

    if (!open && window.matchMedia("(max-width: 760px)").matches) {
      window.requestAnimationFrame(() => {
        document
          .querySelector(`#${variant} [data-popup-stage]`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenVariant(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      {concepts.map((concept) => {
        const open = openVariant === concept.id;
        return (
          <section className={styles.concept} id={concept.id} key={concept.id}>
            <header className={styles.conceptLabel}>
              <span>{concept.number}</span>
              <strong>{concept.name}</strong>
              <p>{concept.note}</p>
            </header>
            <div className={styles.stage} data-open={open} data-popup-stage data-variant={concept.id}>
              <div className={styles.sceneModules} aria-hidden="true">
                {Array.from({ length: 8 }, (_, index) => (
                  <i key={index} />
                ))}
              </div>

              <div className={styles.stageNote}>
                <span>{concept.instruction}</span>
                <small>{open ? "ESC nebo zavřít" : "Klikněte na cihlovou kostku"}</small>
              </div>

              <button
                type="button"
                className={styles.cubeTrigger}
                aria-expanded={open}
                aria-label={open ? `Zavřít variantu ${concept.name}` : `Přehrát variantu ${concept.name}`}
                onClick={() => toggleVariant(concept.id, open)}
              >
                <span className={styles.cube} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <small>{open ? "Zavřít" : "Otevřít"}</small>
              </button>

              <PopupPanel variant={concept.id} open={open} onClose={() => setOpenVariant(null)} />
            </div>
          </section>
        );
      })}
    </>
  );
}

function PopupPanel({ variant, open, onClose }: { variant: Variant; open: boolean; onClose: () => void }) {
  return (
    <section
      className={styles.popup}
      aria-hidden={!open}
      aria-label="Rychlý rozcestník"
      data-variant={variant}
    >
      <button type="button" className={styles.close} onClick={onClose} tabIndex={open ? 0 : -1}>
        Zavřít <span aria-hidden>×</span>
      </button>
      <div className={styles.popupIntro}>
        <span>Rychlý rozcestník</span>
        <h2>Pojďme rovnou k věci.</h2>
        <p>Vyberte, co právě řešíte. Ukážu vám rovnou to podstatné.</p>
      </div>
      <div className={styles.choices}>
        <Choice
          title="Mám web, který potřebuje změnu"
          text="Ať zase dává smysl a funguje."
          tabIndex={open ? 0 : -1}
        />
        <Choice
          title="Chci postavit něco nového"
          text="Od nápadu k funkčnímu projektu."
          tabIndex={open ? 0 : -1}
        />
        <Choice
          title="Nejdřív se chci podívat na projekty"
          text="Tady jsou důkazy."
          tabIndex={open ? 0 : -1}
        />
      </div>
    </section>
  );
}

function Choice({ title, text, tabIndex }: { title: string; text: string; tabIndex: number }) {
  return (
    <button type="button" className={styles.choice} tabIndex={tabIndex}>
      <span>
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
      <i aria-hidden>→</i>
    </button>
  );
}
