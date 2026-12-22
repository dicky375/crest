import { Link } from "react-router-dom";
import mark from "../assets/crest-mark.png";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Crest home">
      <img className="logo__mark" src={mark} alt="" width={37} height={40} />
      <span className="logo__text">Crest</span>
    </Link>
  );
}
