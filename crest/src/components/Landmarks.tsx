import { landmarks } from "../data";
import { LandmarkIcon } from "./LandmarkIcon";

export function Landmarks() {
  return (
    <section id="landmarks" className="landmarks">
      <div className="section-head">
        <div className="eyebrow eyebrow--light">Kano's core landmarks</div>
        <h2 className="section-title">Centuries of trade, built into the skyline.</h2>
        <p className="section-lead">
          From ancient walls to modern campuses, Kano has grown layer by layer. These are the places
          that shaped it, and the neighbourhoods around them are where you'll find your next home.
        </p>
      </div>
      <div className="grid grid--cards">
        {landmarks.map((l) => (
          <article key={l.id} className="landmark-card">
            <LandmarkIcon name={l.icon} />
            <h3>{l.name}</h3>
            <p>{l.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
