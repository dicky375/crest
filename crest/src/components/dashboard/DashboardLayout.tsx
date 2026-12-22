import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import mark from "../../assets/crest-mark.png";

export interface SideItem {
  href: string;
  label: string;
  count?: number;
  active?: boolean;
}

interface Props {
  label: string;
  items: SideItem[];
  userName: string;
  userMeta: string;
  children: ReactNode;
}

export function DashboardLayout({ label, items, userName, userMeta, children }: Props) {
  return (
    <div className="dash">
      <aside className="dash__side" aria-label={label}>
        <Link to="/" className="dash__brand" aria-label="Crest home">
          <img src={mark} alt="" height={36} />
          <span>Crest</span>
        </Link>
        {items.map((i) => (
          <a key={i.href} href={i.href} className={i.active ? "dash__nav dash__nav--on" : "dash__nav"}>
            {i.label}
            {i.count !== undefined && <span className="badge">{i.count}</span>}
          </a>
        ))}
        <div className="dash__user">
          <strong>{userName}</strong>
          <span>{userMeta}</span>
          <Link to="/">Back to site</Link>
        </div>
      </aside>
      <main className="dash__main">{children}</main>
    </div>
  );
}
