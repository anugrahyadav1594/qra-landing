/** Public-facing company identity and site configuration. */

export const COMPANY_NAME = "Quantrelic Analytics Private Limited";
export const SITE_NAME = "Quantrelic Analytics";
export const SITE_DESCRIPTION =
  "Quantrelic Analytics is an independent financial technology company building thoughtful digital experiences for markets, simulation, and decision-making. Organiser of the Mumbai Trading Tournament.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Kept as an internal identifier for the existing waitlist API contract only. */
export const WAITLIST_PRODUCT_SLUG = "company-updates";

export const NAV_LINKS = [
  { href: "/#mtt", label: "Mumbai Trading Tournament" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/tournament", label: "Mumbai Trading Tournament" },
      { href: "/about", label: "About Quantrelic" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/feedback", label: "Feedback" },
    ],
  },
  {
    title: "Legal & trust",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/security", label: "Security" },
    ],
  },
] as const;

export const FOOTER_TAGLINE =
  "Thoughtful financial technology experiences, shaped by curiosity and intentional engineering.";

export const WAITLIST_INTERESTS = [
  "Company news",
  "Mumbai Trading Tournament",
  "Partnerships and collaboration",
  "General updates",
];

export const FEEDBACK_CATEGORIES = [
  { value: "website", label: "Website" },
  { value: "product", label: "Product" },
  { value: "sales", label: "Sales" },
  { value: "careers", label: "Careers" },
  { value: "security", label: "Security" },
  { value: "other", label: "Other" },
] as const;

export const CONTACT_TOPICS = [
  { value: "website", label: "Website issue", category: "website" },
  { value: "sales", label: "Business / partnership", category: "sales" },
  { value: "careers", label: "Careers question", category: "careers" },
  { value: "other", label: "Something else", category: "other" },
] as const;

export const HONEYPOT_FIELD_NAME =
  process.env.NEXT_PUBLIC_HONEYPOT_FIELD_NAME || "company_website";

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export const MAX_RESUME_SIZE_MB = Number(
  process.env.NEXT_PUBLIC_MAX_RESUME_SIZE_MB || "10",
);
