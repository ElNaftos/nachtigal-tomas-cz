import Link from "next/link";
import { Loop } from "@/components/seo/Loop";
import { DEMO_URL } from "@/lib/demo";

/** Pozvánka do interaktivní ukázky a hned vedle cesta k vlastní poptávce. */
export function DemoStrip() {
  return (
    <section className="demo-strip" id="ukazka" aria-labelledby="demo-title">
      <Loop src="/demo/clovek.mp4" poster="/demo/clovek.webp" label="Částice se v prohlížeči skládají do postavy člověka" />
      <div className="demo-strip__copy">
        <h2 id="demo-title">
          Web může být i <em>zážitek.</em>
        </h2>
        <p>
          Tohle není video z grafického programu. Je to stránka, kterou projedete prstem. Otevřete si ji a pak mi řekněte,
          co by měla ukazovat ta vaše.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href={DEMO_URL} target="_blank" rel="noopener" data-misto="pas">
            Otevřít ukázku <span aria-hidden="true">↗</span>
          </a>
          <Link className="button-quiet" href="/poptavka?typ=web&z=ukazka" data-misto="pas_ukazka">
            Chci něco podobného
          </Link>
        </div>
        <Link className="demo-strip__more" href="/projekty/interaktivni-ukazka">
          Jak to vzniklo
        </Link>
      </div>
    </section>
  );
}
