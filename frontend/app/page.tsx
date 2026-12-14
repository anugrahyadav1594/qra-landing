import type { Metadata } from "next";

import { CorporateAwakening } from "@/components/CorporateAwakening";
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

  return (
    <div className="corporate-home">
      <div className="fluid-environment" aria-hidden="true">
        <svg viewBox="0 0 1440 2600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="journey-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4C6FFF" stopOpacity=".45" />
              <stop offset=".23" stopColor="#6FE3F0" stopOpacity=".55" />
              <stop offset=".38" stopColor="#FF974E" stopOpacity=".4" />
              <stop offset=".51" stopColor="#FF974E" stopOpacity=".16" />
              <stop offset=".66" stopColor="#6FE3F0" stopOpacity=".35" />
              <stop offset="1" stopColor="#4C6FFF" stopOpacity=".25" />
            </linearGradient>
          </defs>
          <path d="M-100 125C370 5 648 355 1070 258s388-42 520 42" stroke="url(#journey-gradient)" strokeWidth="2" fill="none" />
          <path d="M-110 1015C290 896 666 1040 953 930s418 13 585 124" stroke="url(#journey-gradient)" strokeOpacity=".38" fill="none" />
          <path d="M-100 1755C310 1680 635 1828 956 1730s400 48 580 112" stroke="url(#journey-gradient)" strokeOpacity=".3" fill="none" />
        </svg>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }} />
      {sections.map((key) => <div key={key} data-home-section={key}>{SECTION_COMPONENTS[key](config)}</div>)}
      <CorporateAwakening />
    </div>
  );
}
