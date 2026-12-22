import { DashboardLayout, type SideItem } from "../components/dashboard/DashboardLayout";
import { StatusChip } from "../components/dashboard/StatusChip";
import { formatNaira, savedHomes, tenantInquiries } from "../dashboardData";

const sideItems: SideItem[] = [
  { href: "#browse", label: "Browse homes", active: true },
  { href: "#saved", label: "Saved homes", count: savedHomes.length },
  { href: "#inquiries", label: "My inquiries", count: tenantInquiries.length },
  { href: "#account", label: "Account" },
];

export default function TenantDashboard() {
  const replied = tenantInquiries.filter((i) => i.status === "CONTACTED").length;

  return (
    <DashboardLayout label="Tenant menu" items={sideItems} userName="Amina Bello" userMeta="Student · BUK area">
      <header className="dash__head">
        <div>
          <h1>Welcome back, Amina</h1>
          <p>Find a home, track your inquiries and keep your favourites in one place.</p>
        </div>
        <a className="btn btn--outline" href="#account">Edit profile</a>
      </header>

      <section id="browse" className="panel" aria-label="Find a home">
        <h2>Find a home</h2>
        <form className="search" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label htmlFor="area">Area</label>
            <select id="area" defaultValue="all">
              <option value="all">All areas</option>
              <option>Nasarawa</option>
              <option>Sabon Gari</option>
              <option>Gwale</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="type">Property type</label>
            <select id="type" defaultValue="any">
              <option value="any">Any type</option>
              <option>Room</option>
              <option>Self-contain</option>
              <option>Apartment</option>
              <option>House</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="price">Max price per year</label>
            <select id="price" defaultValue="any">
              <option value="any">Any budget</option>
              <option>Up to ₦300,000</option>
              <option>Up to ₦600,000</option>
              <option>Up to ₦1,000,000</option>
            </select>
          </div>
          <label className="check">
            <input type="checkbox" defaultChecked /> Student-friendly
          </label>
          <button type="submit" className="btn btn--indigo">Search homes</button>
        </form>
      </section>

      <section className="stats" aria-label="Your activity">
        <div className="panel"><div className="stat__label">Saved homes</div><div className="stat__value">{savedHomes.length}</div></div>
        <div className="panel"><div className="stat__label">Inquiries sent</div><div className="stat__value">{tenantInquiries.length}</div></div>
        <div className="panel"><div className="stat__label">Landlords who replied</div><div className="stat__value">{replied}</div></div>
      </section>

      <section id="saved" aria-label="Saved homes" className="stack">
        <div className="row-between">
          <h2 className="big">Saved homes</h2>
          <a href="#saved" className="link">See all</a>
        </div>
        <div className="cards">
          {savedHomes.map((h) => (
            <article key={h.id} className="home">
              <div className={`home__photo home__photo--${h.tone}`}>Listing photo</div>
              <div className="home__body">
                <h3>{h.title}</h3>
                <p className="muted">{h.note}</p>
                <p className="price">{formatNaira(h.priceNaira)} <span>per year</span></p>
                <div className="tags">
                  {h.tags.map((t) => <span key={t} className="chip chip--tag">{t}</span>)}
                </div>
                <div className="home__actions">
                  <a className="btn btn--indigo" href="#saved">View home</a>
                  <button type="button" className="btn btn--outline">Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="inquiries" className="panel stack" aria-label="My inquiries">
        <h2 className="big">My inquiries</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Home</th><th scope="col">Landlord</th><th scope="col">Sent</th>
                <th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {tenantInquiries.map((i) => (
                <tr key={i.id}>
                  <td><strong>{i.home}</strong></td>
                  <td>{i.landlord}</td>
                  <td>{i.sent}</td>
                  <td><StatusChip kind="inquiry" status={i.status} label={i.statusLabel} /></td>
                  <td><a className="link" href="#inquiries">View</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}
