import { URLS } from "@/lib/constants";
import DemoButton from "@/components/DemoButton";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/JsonLd";
import IntentAttribution from "@/components/tracking/IntentAttribution";
import {
  COMPARE_CONTENT as c,
  COMPARE_ROWS,
  COMPARE_SLUG,
  COMPETITORS,
  type CellKind,
} from "@/data/comparePage";

const MARK: Record<CellKind, { sign: string; label: string }> = {
  yes: { sign: "✓", label: "Oui" },
  no: { sign: "✕", label: "Non" },
  info: { sign: "", label: "" },
  unknown: { sign: "?", label: "" },
};

function faqPageJsonLd(faq: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/**
 * /fr/comparatif : Unboared face aux outils que citent les moteurs de recherche
 * et les assistants IA. Tableau factuel daté, puis « choisissez-nous si / un autre
 * outil si », ce qui a changé, FAQ, tarif.
 */
export default function ComparePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(c.faq)} />
      <IntentAttribution slug={COMPARE_SLUG} />

      <section className="intent-hero vs-hero">
        <div className="wrap">
          <p className="hero-kicker">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="lead">{c.lead}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={URLS.signup}>
              {c.cta}
            </a>
            <DemoButton className="btn btn-ghost" />
          </div>
          <p className="intent-trust">{c.trust}</p>
        </div>
      </section>

      <section className="section vs-section" aria-labelledby="vs-table-title">
        <div className="wrap">
          <h2 id="vs-table-title" data-reveal>
            {c.tableTitle}
          </h2>
          <p className="vs-swipe" aria-hidden="true">
            Faites glisser le tableau vers la gauche pour voir les autres outils →
          </p>
          <div className="vs-scroll" data-reveal tabIndex={0} role="region" aria-labelledby="vs-table-title">
            <table className="vs-table">
              <colgroup>
                <col className="vs-col-label" />
                {COMPETITORS.map((comp) => (
                  <col key={comp.key} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Critère</span>
                  </th>
                  {COMPETITORS.map((comp) => (
                    <th scope="col" key={comp.key} className={comp.key === "unboared" ? "is-us" : undefined}>
                      {comp.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {COMPETITORS.map((comp) => {
                      const cell = row.cells[comp.key];
                      const mark = MARK[cell.kind];
                      return (
                        <td key={comp.key} className={`is-${cell.kind}${comp.key === "unboared" ? " is-us" : ""}`}>
                          {mark.sign && (
                            <span className="vs-mark" aria-hidden="true">
                              {mark.sign}
                            </span>
                          )}
                          {mark.label && !/^(Oui|Non)\b/.test(cell.text) && (
                            <span className="sr-only">{mark.label} : </span>
                          )}
                          {cell.text}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="vs-note" data-reveal>
            {c.tableNote} Sources :{" "}
            {COMPETITORS.filter((comp) => comp.sources.length > 0).map((comp, i, list) => (
              <span key={comp.key}>
                {comp.name} (
                {comp.sources.map((url, j) => (
                  <span key={url}>
                    <a href={url} target="_blank" rel="nofollow noopener noreferrer">
                      {url.replace(/^https:\/\//, "").replace(/\/$/, "")}
                    </a>
                    {j < comp.sources.length - 1 ? ", " : ""}
                  </span>
                ))}
                ){i < list.length - 1 ? " ; " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="section intent-blocks">
        <div className="wrap">
          {[c.chooseUs, c.chooseOther].map((block) => (
            <div className="intent-block" data-reveal key={block.title}>
              <h2>{block.title}</h2>
              <div>
                <ul>
                  {block.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div className="intent-block" data-reveal>
            <h2>{c.changes.title}</h2>
            <div>
              <p>{c.changes.body}</p>
              <ul>
                {c.changes.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <PricingSection />

      <section className="section" id="faq">
        <div className="wrap">
          <h2 data-reveal>{c.faqTitle}</h2>
          <div className="faq-list" data-reveal>
            {c.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
