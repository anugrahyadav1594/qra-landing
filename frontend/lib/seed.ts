/** Safe, build-time fallback copy. No product-specific capabilities are
 * surfaced when the API is unavailable. */

export const FALLBACK_PRODUCT = {
  id: "fallback-company-updates",
  slug: "company-updates",
  name: "Company updates",
  tagline: "Occasional news from Quantrelic Analytics.",
  description_md: "Subscribe to occasional company updates from Quantrelic Analytics.",
  domain: null,
  status: "waitlist_only",
  accepts_waitlist: true,
};

export const FALLBACK_UPDATES = [
  {
    id: "u1",
    slug: "company-news",
    title: "Updates from Quantrelic Analytics",
    body_md: "Occasional notes on the company, its initiatives, and the work we are ready to share.",
    published_at: "",
  },
];

export const FALLBACK_POSTINGS = [
  {
    id: "j1",
    slug: "founding-engineer",
    title: "Founding Engineer",
    department: "Engineering",
    location_type: "remote",
    location: "India (remote)",
    employment_type: "full_time",
    description_md: "Help build reliable digital experiences and the systems that support them, working closely with the team from early design through delivery.",
    requirements_md: "- Experience building production web applications or data systems\n- Comfortable owning work across the stack\n- Bias for clear, well-tested engineering\n- Based in India",
    compensation_range: null,
    status: "open",
  },
];
