import { steps } from "../data";

export function HowItWorks() {
  return (
    <section id="how" className="how">
      <h2>How Crest works</h2>
      <div className="grid grid--steps">
        {steps.map((s) => (
          <div key={s.id} className="step">
            <div className="step__title">{s.title}</div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
