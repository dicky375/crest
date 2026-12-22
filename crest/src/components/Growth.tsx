import { eras } from "../data";

export function Growth() {
  return (
    <section className="growth">
      <div className="section-head">
        <div className="eyebrow">A city that keeps growing</div>
        <h2 className="section-title section-title--dark">
          Growth means more people looking for a home.
        </h2>
      </div>
      <div className="timeline">
        {eras.map((e) => (
          <div key={e.id} className="timeline__item">
            <div className={e.highlight ? "timeline__title timeline__title--crest" : "timeline__title"}>
              {e.title}
            </div>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
