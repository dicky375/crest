import mark from "../assets/crest-mark.png";

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Crest home">
      <img className="logo__mark" src={mark} alt="" width={37} height={40} />
      <span className="logo__text">Crest</span>
    </a>
  );
}
