import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="nav">
      <Logo />
      <nav className="nav__links" aria-label="Main">
        <a href="#landmarks">Landmarks</a>
        <a href="#areas">Areas</a>
        <a href="#how">How it works</a>
        <a href="#list" className="btn btn--dark">
          List a property
        </a>
      </nav>
    </header>
  );
}
