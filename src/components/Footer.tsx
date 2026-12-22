import mark from "../assets/crest-mark.png";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <img src={mark} alt="" width={28} height={30} />
        <span>Crest · Rentals in Kano</span>
      </div>
      <span>© {new Date().getFullYear()} Crest</span>
    </footer>
  );
}
