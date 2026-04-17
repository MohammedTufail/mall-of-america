export type BusinessType = "all" | "retail" | "event" | "sponsor";

export type SectionId =
  | "why-property"
  | "retail"
  | "luxury"
  | "dining"
  | "entertainment"
  | "events"
  | "partner";

export interface NavSection {
  id: SectionId;
  label: string;
  shortLabel: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "why-property", label: "Why This Property", shortLabel: "Why Us" },
  { id: "retail", label: "Retail", shortLabel: "Retail" },
  { id: "luxury", label: "Luxury Experience", shortLabel: "Luxury" },
  { id: "dining", label: "Dining & Lifestyle", shortLabel: "Dining" },
  {
    id: "entertainment",
    label: "Attractions & Entertainment",
    shortLabel: "Entertainment",
  },
  { id: "events", label: "Events & Platform", shortLabel: "Events" },
  { id: "partner", label: "Partner With Us", shortLabel: "Partner" },
];
