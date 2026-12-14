export type HomeSectionKey =
  | "corporateHero"
  | "mttFeature"
  | "about"
  | "ecosystem"
  | "contact"
  // Future launch slots. They intentionally render nothing until approved
  // public product content is ready; campaign mode does not reference them.
  | "productHero"
  | "productIntroduction"
  | "technology";

export type HomepagePhase = "campaign" | "product";
export const HOMEPAGE_PHASE: HomepagePhase = "campaign";

/** Ordering is the phase switch. Build the product-led chapter into these
 * slots when public content is approved; the shared company/MTT/contact
 * sections remain reusable and no homepage needs to be duplicated. */
export const HOMEPAGE_SECTIONS: Record<HomepagePhase, readonly HomeSectionKey[]> = {
  campaign: ["corporateHero", "mttFeature", "about", "ecosystem", "contact"],
  product: ["productHero", "productIntroduction", "technology", "mttFeature", "about", "contact"],
};
