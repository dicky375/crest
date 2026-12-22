import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="nav">
      <Logo />
      <nav className="nav__links" aria-label="Main">
        <a href="#landmarks">Landmarks</a>
        <a href="#areas">Areas</a>
        <a href="#how">How it works</a>
        <Link to="/tenant">Find a home</Link>
        <Link to="/landlord" className="btn btn--dark">
          List a property
        </Link>
      </nav>
    </header>
  );
}
