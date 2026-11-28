import { informationPreservationPathway as path } from "./content/informationPreservationPathway";
import styles from "./styles/InformationPreservationPathway.module.css";
import readerStyles from "./styles/DoctrineFrontDoor.module.css";

// Server-rendered educational content. Native disclosures have no application runtime,
// state persistence, remote computation, or external action beyond voluntary link-out.
export function InformationPreservationPathway() {
  return (
    <section className={`${readerStyles.section} ${styles.pathway}`} data-education-pathway aria-labelledby="reader-reference-pathway">
      <h2 id="reader-reference-pathway" tabIndex={-1} data-reader-section-target>{path.title}</h2>
      <div className={readerStyles.headingMeta} data-reader-heading-meta>
        <p className={readerStyles.eyebrow}>Guided reading</p>
        <p className={readerStyles.sectionIntro}>{path.question}</p>
      </div>
      <p>{path.summary}</p>
      <p className={styles.scope} data-education-scope>{path.scope}</p>
      <details className={styles.pathwayDisclosure} data-education-disclosure>
        <summary>Read the seven stages</summary>
        <ol className={styles.stages} aria-label="Preservation of information reading stages">
          {path.stages.map((stage, index) => (
            <li className={styles.stage} key={stage.id} id={stage.id} data-education-stage={stage.id}>
              <div className={styles.stageHead}>
                <span className={styles.ordinal} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{stage.title}</h3><p className={styles.focus}>{stage.focus}</p></div>
              </div>
              <p>{stage.prompt}</p>
              <div className={styles.exercise}>
                <p className={styles.kicker}>Constructed exercise</p>
                <p>{stage.exercise}</p>
                <details data-education-answer>
                  <summary>Reveal worked answer</summary>
                  <p>{stage.answer}</p>
                  <p className={styles.limit}>{stage.limit}</p>
                </details>
              </div>
              <details className={styles.sources} data-education-sources>
                <summary>Reading sources and evidence boundaries ({stage.works.length})</summary>
                <ul className={styles.sourceList}>
                  {stage.works.map(work => (
                    <li key={work.workId} data-education-source={work.workId} data-evidence-type={work.evidenceType}>
                      <strong>{work.title}</strong>
                      <p className={styles.meta}>{work.authors.join("; ")} · Catalog {work.year}</p>
                      <p className={styles.meta}>{work.edition} · {work.locator}</p>
                      <p>{work.scope}</p>
                      <p className={styles.limit}>{work.limit}</p>
                      <div className={styles.links}>
                        <a href={work.catalogUrl} target="_blank" rel="noopener noreferrer" aria-label={`Catalog record: ${work.title} (opens in a new tab)`}>Catalog record ↗</a>
                        <a href={work.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Reviewed source: ${work.title} (opens in a new tab)`}>Reviewed source ↗</a>
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
              <p className={styles.bridge}><strong>Next question</strong> — {stage.bridge}</p>
            </li>
          ))}
        </ol>
        <div className={styles.checkpoint} data-education-checkpoint>
          <h3>Preservation contract</h3>
          <p>{path.checkpoint.prompt}</p>
          <p>{path.checkpoint.statement}</p>
          <details data-education-proof>
            <summary>Inspect proof and counterexample</summary>
            <p>{path.checkpoint.proof}</p>
            <p>{path.checkpoint.failure}</p>
          </details>
          <p className={styles.limit}>{path.checkpoint.limit}</p>
          <p className={styles.limit}>{path.checkpoint.pathwayLimit}</p>
        </div>
        <div className={styles.supplements} data-education-supplements>
          <h3>Supplementary sources</h3>
          <ul>{path.supplements.map(source => <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>
            <p>{source.locator} — {source.scope}</p>
          </li>)}</ul>
          <p className={styles.limit}>These sources support specific reading questions. They are not additional accessions to the 56-work catalog. No source copies are hosted here.</p>
          <h3>Continue your reading</h3>
          <ul className={styles.continueList}>{path.continuation.map(item => <li key={item.path}>
            <strong>{item.path === "logic-computation" ? "From logic to computation" : "Foundations of proof"}</strong> — {item.reason}
          </li>)}</ul>
          <p className={styles.limit}>The continuation pathways remain under separate editorial review.</p>
        </div>
      </details>
    </section>
  );
}
