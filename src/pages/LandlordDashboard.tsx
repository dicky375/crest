import { useState } from "react";
import { DashboardLayout, type SideItem } from "../components/dashboard/DashboardLayout";
import { StatusChip } from "../components/dashboard/StatusChip";
import {
  formatNaira,
  inquiryLabels,
  landlordInquiries,
  listingRows,
  statusLabels,
  type InquiryStatus,
} from "../dashboardData";

const PLAN_USED = 3;
const PLAN_TOTAL = 5;

export default function LandlordDashboard() {
  const [inquiries, setInquiries] = useState(landlordInquiries);

  const setStatus = (id: string, status: InquiryStatus) =>
    setInquiries((list) => list.map((i) => (i.id === id ? { ...i, status } : i)));

  const count = (s: string) => listingRows.filter((l) => l.status === s).length;
  const newInquiries = inquiries.filter((i) => i.status === "NEW").length;

  const sideItems: SideItem[] = [
    { href: "#overview", label: "Overview", active: true },
    { href: "#listings", label: "My listings", count: listingRows.length },
    { href: "#inquiries", label: "Inquiries", count: newInquiries },
    { href: "#billing", label: "Billing" },
    { href: "#verify", label: "Verification" },
  ];

  return (
    <DashboardLayout label="Landlord menu" items={sideItems} userName="Mr. Danladi Yusuf" userMeta="Landlord · Not yet verified">
      <header id="overview" className="dash__head">
        <div>
          <h1>Your listings</h1>
          <p>Manage your properties, reply to tenants and track your plan.</p>
        </div>
        <a className="btn btn--indigo" href="#listings">+ Add new listing</a>
      </header>

      <section id="verify" className="banner" aria-label="Verification">
        <div>
          <h2>Get your verified badge</h2>
          <p>Verified landlords build trust with tenants. Upload your documents and an admin will review them.</p>
        </div>
        <a className="btn btn--outline" href="#verify">Submit documents</a>
      </section>

      <section className="stats stats--4" aria-label="Summary">
        <div className="panel"><div className="stat__label">Published</div><div className="stat__value">{count("PUBLISHED")}</div></div>
        <div className="panel"><div className="stat__label">Pending review</div><div className="stat__value">{count("PENDING_REVIEW")}</div></div>
        <div className="panel"><div className="stat__label">New inquiries</div><div className="stat__value">{newInquiries}</div></div>
        <div id="billing" className="panel">
          <div className="stat__label">Your plan</div>
          <div className="stat__plan">{PLAN_USED} of {PLAN_TOTAL} listings used</div>
          <div className="bar" role="img" aria-label={`${PLAN_USED} of ${PLAN_TOTAL} listings used`}>
            <i style={{ width: `${(PLAN_USED / PLAN_TOTAL) * 100}%` }} />
          </div>
          <p className="muted small">Active until 14 Jan 2027</p>
        </div>
      </section>

      <section id="listings" className="panel stack" aria-label="My listings">
        <h2 className="big">My listings</h2>
        <div className="table-wrap">
          <table className="wide">
            <thead>
              <tr>
                <th scope="col">Property</th><th scope="col">Area</th><th scope="col">Price</th>
                <th scope="col">Status</th><th scope="col">Inquiries</th><th scope="col">Expires</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {listingRows.map((l) => (
                <tr key={l.id}>
                  <td><strong>{l.title}</strong></td>
                  <td>{l.area}</td>
                  <td>{formatNaira(l.priceNaira)} / yr</td>
                  <td><StatusChip kind="listing" status={l.status} label={statusLabels[l.status]} /></td>
                  <td>{l.inquiries ?? "–"}</td>
                  <td>{l.expires ?? "–"}</td>
                  <td>
                    <button type="button" className={l.action === "Submit" ? "btn btn--indigo btn--sm" : "btn btn--outline btn--sm"}>
                      {l.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="inquiries" className="panel stack" aria-label="Recent inquiries">
        <div className="row-between">
          <h2 className="big">Recent inquiries</h2>
          <a className="link" href="#inquiries">See all</a>
        </div>
        <div>
          {inquiries.map((i) => (
            <div key={i.id} className="inq">
              <div className="inq__text">
                <strong>{i.tenant} <span className="muted">· {i.property}</span></strong>
                <p className="muted">{i.message}</p>
              </div>
              <div className="inq__actions">
                <StatusChip kind="inquiry" status={i.status} label={inquiryLabels[i.status]} />
                {i.status === "NEW" && (
                  <button type="button" className="btn btn--indigo btn--sm" onClick={() => setStatus(i.id, "CONTACTED")}>
                    Mark contacted
                  </button>
                )}
                {i.status === "CONTACTED" && (
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => setStatus(i.id, "CLOSED")}>
                    Close
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
