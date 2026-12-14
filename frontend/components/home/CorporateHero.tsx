import Link from "next/link";

/** Phase-one corporate hero: the company stays primary, MTT is the campaign. */
export function CorporateHero() {
  return (
    <section id="top" className="corporate-hero relative isolate overflow-hidden">
      <div className="corporate-hero-orbit" aria-hidden="true">
        <svg viewBox="0 0 640 640" fill="none" className="h-full w-full">
          <circle cx="320" cy="320" r="222" stroke="url(#hero-ring)" strokeWidth="1" />
          <circle cx="320" cy="320" r="174" stroke="url(#hero-ring)" strokeOpacity=".32" />
          <path d="M111 343c88-121 158-191 227-183 62 8 86 89 191 103" stroke="url(#hero-flow)" strokeWidth="2" strokeLinecap="round" />
          <path d="M130 405c93-62 156-102 225-94 72 8 108 60 163 52" stroke="url(#hero-flow)" strokeOpacity=".42" strokeWidth="1" strokeLinecap="round" />
          <circle cx="338" cy="160" r="4" fill="#8FA3FF" />
          <circle cx="528" cy="264" r="3" fill="#6FE3F0" />
          <defs>
            <linearGradient id="hero-ring" x1="94" y1="98" x2="568" y2="548" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6E87FF" stopOpacity=".34" />
              <stop offset=".55" stopColor="#3ED0E0" stopOpacity=".48" />
              <stop offset="1" stopColor="#FF974E" stopOpacity=".25" />
            </linearGradient>
            <linearGradient id="hero-flow" x1="115" y1="320" x2="530" y2="320" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4C6FFF" stopOpacity="0" />
              <stop offset=".52" stopColor="#6FE3F0" />
              <stop offset="1" stopColor="#FF974E" stopOpacity=".72" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="corporate-hero-wash" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-6 pb-20 pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-24">
        <div className="hero-copy relative z-10 max-w-3xl">
          <p className="corp-eyebrow hero-stagger">Independent thinking. Intentional engineering.</p>
          <h1 className="corp-display mt-7 max-w-3xl text-[clamp(3.2rem,8vw,7.6rem)] leading-[.91] tracking-[-.065em] text-paper">
            Quantrelic
            <span className="block text-paper/70">Analytics</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper-dim/80 sm:text-xl">
            A financial technology company shaping thoughtful, immersive experiences around markets and decision-making.
          </p>
          <div className="mt-12 border-l border-flare-400/65 pl-5 sm:pl-7">
            <p className="corp-eyebrow text-flare-300">Current flagship initiative</p>
            <h2 className="mt-3 font-display text-2xl font-medium leading-tight text-paper sm:text-3xl">
              Mumbai Trading Tournament
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper-dim/65 sm:text-base">
              A competitive market simulation experience, organised by Quantrelic Analytics.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tournament" className="corp-button corp-button-warm">
                Explore the tournament <span aria-hidden="true">↗</span>
              </Link>
              <a href="#about" className="corp-button corp-button-quiet">
                About Quantrelic <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
        <div className="relative hidden min-h-[520px] lg:block" aria-hidden="true">
          <div className="hero-field-grid absolute inset-0" />
          <div className="hero-constellation absolute inset-0">
            <span className="constellation-node node-a" />
            <span className="constellation-node node-b" />
            <span className="constellation-node node-c" />
            <span className="constellation-node node-d" />
            <span className="constellation-node node-e" />
            <span className="constellation-core" />
            <span className="constellation-line line-a" />
            <span className="constellation-line line-b" />
            <span className="constellation-line line-c" />
            <span className="constellation-line line-d" />
          </div>
          <div className="hero-coordinate absolute bottom-10 right-1 text-right">
            <span>Q / A</span>
            <span className="mt-2 block text-paper-dim/35">Ideas, engineered with intent</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-b from-transparent to-ink-950/40" aria-hidden="true" />
    </section>
  );
}
