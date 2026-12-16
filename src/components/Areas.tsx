import { areas } from "../data";

export function Areas() {
  return (
    <section id="areas" className="areas">
      <div className="areas__panel">
        <h2>Explore by area</h2>
        <p>
          Houses and apartments across Kano's major neighbourhoods, with student-friendly homes near
          the campuses.
        </p>
        <div className="chips">
          {areas.map((a) => (
            <a key={a} href="#areas" className="chip">
              {a}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
