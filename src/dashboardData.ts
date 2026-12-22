export type ListingStatus = "PUBLISHED" | "PENDING_REVIEW" | "DRAFT" | "RENTED" | "REJECTED" | "EXPIRED";
export type InquiryStatus = "NEW" | "CONTACTED" | "CLOSED";

export interface SavedHome {
  id: string;
  title: string;
  note: string;
  priceNaira: number;
  tags: string[];
  tone: string;
}

export interface TenantInquiry {
  id: string;
  home: string;
  landlord: string;
  sent: string;
  status: InquiryStatus;
  statusLabel: string;
}

export interface ListingRow {
  id: string;
  title: string;
  area: string;
  priceNaira: number;
  status: ListingStatus;
  inquiries: number | null;
  expires: string | null;
  action: "Edit" | "View" | "Submit";
}

export interface LandlordInquiry {
  id: string;
  tenant: string;
  property: string;
  message: string;
  status: InquiryStatus;
}

export const formatNaira = (n: number): string => `₦${n.toLocaleString("en-NG")}`;

export const statusLabels: Record<ListingStatus, string> = {
  PUBLISHED: "Published",
  PENDING_REVIEW: "Pending review",
  DRAFT: "Draft",
  RENTED: "Rented",
  REJECTED: "Rejected",
  EXPIRED: "Expired",
};

export const inquiryLabels: Record<InquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  CLOSED: "Closed",
};

// Sample data until the API exists.
export const savedHomes: SavedHome[] = [
  { id: "s1", title: "Self-contain, Nasarawa", note: "Near the BUK old site road", priceNaira: 450000, tags: ["Student-friendly", "Negotiable"], tone: "sand" },
  { id: "s2", title: "2-bedroom flat, Sabon Gari", note: "Close to the main market", priceNaira: 800000, tags: ["Flexible move-in"], tone: "blue" },
  { id: "s3", title: "Room, Gwale", note: "Shared compound, water and power", priceNaira: 180000, tags: ["Student-friendly"], tone: "clay" },
];

export const tenantInquiries: TenantInquiry[] = [
  { id: "t1", home: "Self-contain, Nasarawa", landlord: "Mr. Danladi", sent: "2 days ago", status: "CONTACTED", statusLabel: "Contacted" },
  { id: "t2", home: "2-bedroom flat, Sabon Gari", landlord: "Hajiya Zainab", sent: "4 days ago", status: "CONTACTED", statusLabel: "Contacted" },
  { id: "t3", home: "Room, Gwale", landlord: "Mr. Sani", sent: "Yesterday", status: "NEW", statusLabel: "Waiting for reply" },
  { id: "t4", home: "Room, Fagge", landlord: "Mrs. Ladi", sent: "1 week ago", status: "CLOSED", statusLabel: "Closed" },
];

export const listingRows: ListingRow[] = [
  { id: "l1", title: "Self-contain, near campus", area: "Nasarawa", priceNaira: 450000, status: "PUBLISHED", inquiries: 3, expires: "14 Jan 2027", action: "Edit" },
  { id: "l2", title: "2-bedroom flat", area: "Sabon Gari", priceNaira: 800000, status: "PUBLISHED", inquiries: 2, expires: "20 Jan 2027", action: "Edit" },
  { id: "l3", title: "Single room, shared compound", area: "Gwale", priceNaira: 180000, status: "PUBLISHED", inquiries: 0, expires: "02 Feb 2027", action: "Edit" },
  { id: "l4", title: "3-bedroom house", area: "Tarauni", priceNaira: 1500000, status: "PENDING_REVIEW", inquiries: null, expires: null, action: "View" },
  { id: "l5", title: "Mini flat", area: "Fagge", priceNaira: 600000, status: "DRAFT", inquiries: null, expires: null, action: "Submit" },
  { id: "l6", title: "Room with kitchen", area: "Dala", priceNaira: 220000, status: "RENTED", inquiries: 4, expires: null, action: "View" },
];

export const landlordInquiries: LandlordInquiry[] = [
  { id: "i1", tenant: "Amina Bello", property: "Self-contain, Nasarawa", message: "Is the rent negotiable, and can I see it this weekend?", status: "NEW" },
  { id: "i2", tenant: "Musa Ibrahim", property: "2-bedroom flat, Sabon Gari", message: "Is water supply constant? I'd like to move in next month.", status: "NEW" },
  { id: "i3", tenant: "Fatima Sani", property: "Self-contain, Nasarawa", message: "Thank you for the call. I will confirm by Friday.", status: "CONTACTED" },
];
