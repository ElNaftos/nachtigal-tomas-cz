import { domains } from "@/data/domains";

const EMAIL = "spoluprace@nachtigal-tomas.cz";

export function DomainOffer() {
  return (
    <section className="domain-offer" id="domeny" aria-labelledby="domains-title">
      <div className="domain-offer__heading">
        <div>
          <h2 id="domains-title" data-kinetic-heading>
            <span data-heading-line>Silné domény</span>
            <span data-heading-line>pro silné projekty</span>
          </h2>
          <p>
            Držím několik krátkých a zapamatovatelných českých domén. Mohou být
            základem značky, e-shopu, služby nebo obsahového projektu.
          </p>
        </div>
      </div>

      <details className="domain-offer__drawer">
        <summary>
          <span>Prohlédnout nabídku</span>
        </summary>
        <div className="domain-offer__list">
          {domains.map((domain) => (
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(domain.subject)}`}
              key={domain.name}
            >
              <div>
                <strong>{domain.name}</strong>
                {domain.project ? (
                  <small className="domain-offer__project">
                    <b>Aktivní projekt: {domain.project}</b>
                    Na prodej s projektem i bez něj
                  </small>
                ) : null}
              </div>
              <p>
                {domain.description}
                {domain.aliases ? (
                  <>
                    {" "}
                    <b>{domain.aliases[0]}</b> a <b>{domain.aliases[1]}</b>.
                  </>
                ) : null}
              </p>
            </a>
          ))}
        </div>
      </details>
    </section>
  );
}
