import { Link } from "react-router-dom";

export function ListCta() {
  return (
    <section id="list" className="cta">
      <h2>Have a property to rent out?</h2>
      <p>List it on Crest and reach tenants and students across Kano.</p>
      <div>
        <Link to="/landlord" className="btn btn--peach">
          List a property
        </Link>
      </div>
    </section>
  );
}
