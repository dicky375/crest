import type { InquiryStatus, ListingStatus } from "../../dashboardData";

const listingClass: Record<ListingStatus, string> = {
  PUBLISHED: "chip--pub",
  PENDING_REVIEW: "chip--pen",
  DRAFT: "chip--dra",
  RENTED: "chip--ren",
  REJECTED: "chip--rej",
  EXPIRED: "chip--dra",
};

const inquiryClass: Record<InquiryStatus, string> = {
  NEW: "chip--new",
  CONTACTED: "chip--pen",
  CLOSED: "chip--dra",
};

interface Props {
  kind: "listing" | "inquiry";
  status: ListingStatus | InquiryStatus;
  label: string;
}

export function StatusChip({ kind, status, label }: Props) {
  const cls =
    kind === "listing"
      ? listingClass[status as ListingStatus]
      : inquiryClass[status as InquiryStatus];
  return <span className={`chip ${cls}`}>{label}</span>;
}
