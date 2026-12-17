import mark from "../assets/crest-mark.png";
import { Skyline } from "./Skyline";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__top">
        <div className="hero__copy">
          <div className="eyebrow">Rentals across Kano</div>
          <h1 className="hero__title">Find your place in a city that never stops building.</h1>
          <p className="hero__lead">
            Browse houses and apartments for rent across Kano's major areas, including homes for
            students living beyond the campus gates. Free for tenants.
          </p>
          <div className="hero__actions">
            <a href="#areas" className="btn btn--indigo">
              Browse rentals
            </a>
            <a href="#list" className="btn btn--outline">
              I'm a landlord
            </a>
          </div>
        </div>
        <img className="hero__mark" src={mark} alt="Crest leaf logo" width={186} height={200} />
      </div>
      <Skyline />
    </section>
  );
}
