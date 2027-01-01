import Image from "next/image";
import type { DetailPage, Study, StudyMedia } from "@/data/seo/types";
import { Loop } from "./Loop";
import { RelatedLinks } from "./RelatedLinks";
import { ContactCta } from "./ContactCta";
import { JsonLd } from "./JsonLd";

function Media({ item, eager }: { item: StudyMedia; eager?: boolean }) {
  return (
    <figure className={item.kind === "image" && item.phone ? "study-media study-media--phone" : "study-media"}>
      {item.kind === "loop" ? (
        <Loop src={item.src} poster={item.poster} label={item.alt} />
      ) : (
        <Image
          src={item.src}
          alt={item.alt}
          width={item.phone ? 600 : 1280}
          height={item.phone ? 1298 : 800}
          loading={eager ? "eager" : "lazy"}
          sizes={item.phone ? "(max-width: 767px) 70vw, 320px" : "(max-width: 1023px) calc(100vw - 48px), 1100px"}
        />
      )}
      <figcaption>{item.note}</figcaption>
    </figure>
  );
}

/** Podrobná případová studie: problém, nápad, postup, překážky, výsledek a co z toho jde použít dál. */
export function StudyView({
  page,
  study,
  jsonLd,
  live,
}: {
  page: DetailPage;
  study: Study;
  jsonLd: Record<string, unknown>;
  live?: { href: string; label: string };
}) {
  return (
    <article className="study">
      <JsonLd data={jsonLd} />
      <header className="study-head">
        <p className="label">{study.kind}</p>
        <h1>{page.h1}</h1>
        <p className="study-lead">{page.lead[0]}</p>
        {live ? (
          <a className="study-live" href={live.href} target="_blank" rel="noopener noreferrer">
            {live.label} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </header>

      <Media item={study.hero} eager />

      <dl className="study-facts">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="study-rows">
        <section>
          <h2>Problém</h2>
          <div>{study.problem.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
        <section>
          <h2>Nápad</h2>
          <div>{study.idea.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
        <section>
          <h2>Jak to vznikalo</h2>
          <ol className="study-steps">
            {study.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {study.gallery.length > 0 ? (
        <div className="study-gallery">
          {study.gallery.map((item) => <Media key={item.src} item={item} />)}
        </div>
      ) : null}

      <div className="study-rows">
        <section>
          <h2>Co bylo těžké</h2>
          <ul className="study-steps study-steps--plain">
            {study.obstacles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Výsledek</h2>
          <div>
            {study.result.map((text) => <p key={text}>{text}</p>)}
            <p className="study-limits">
              <strong>Aby bylo jasno:</strong> {study.limits}
            </p>
          </div>
        </section>
        <section>
          <h2>Použité technologie</h2>
          <ul className="study-tech">{study.tech.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <ContactCta title={study.offer.title} text={study.offer.text} leadType={study.offer.leadType} source={page.slug} />

      {page.related ? <RelatedLinks heading={page.related.heading} links={page.related.links} /> : null}
      <p className="study-checked">Údaje ověřené na veřejném webu projektu {study.checked}.</p>
    </article>
  );
}
