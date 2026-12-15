import type { Metadata } from "next";

import { AboutQuantrelic, ContactSection, EcosystemSection } from "@/components/home/CompanySections";
import { CorporateHero } from "@/components/home/CorporateHero";
import { MTTFeatureSection } from "@/components/home/MTTFeatureSection";
import { apiGet } from "@/lib/api";
import { HOMEPAGE_PHASE, HOMEPAGE_SECTIONS, type HomeSectionKey } from "@/lib/homepage";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { DEFAULT_TOURNAMENT_CONFIG, type TournamentConfig } from "@/lib/tournament";

const TITLE = `${SITE_NAME} — Financial Technology, Thoughtfully Engineered`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", title: TITLE, description: SITE_DESCRIPTION, url: SITE_URL },
};

const SECTION_COMPONENTS: Record<HomeSectionKey, (config: TournamentConfig) => React.ReactNode> = {
  corporateHero: () => <CorporateHero />,
  mttFeature: (config) => <MTTFeatureSection config={config} />,
  about: () => <AboutQuantrelic />,
  ecosystem: () => <EcosystemSection />,
  contact: () => <ContactSection />,
  // Reserved for the public launch phase; deliberately no product preview or claims now.
  productHero: () => null,
  productIntroduction: () => null,
  technology: () => null,
};

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/quantrelic-mark.svg`,
  description: SITE_DESCRIPTION,
};

export default async function HomePage() {
  const config = await apiGet<TournamentConfig>("/api/v1/tournament", DEFAULT_TOURNAMENT_CONFIG);
  const sections = HOMEPAGE_SECTIONS[HOMEPAGE_PHASE];

  return <div className="corporate-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }} />
    {sections.map((key) => <div key={key} data-home-section={key}>{SECTION_COMPONENTS[key](config)}</div>)}
  </div>;
}
