import Link from "next/link";

import { Logo } from "@/components/Logo";

/** Company-led masthead, with the current MTT campaign given equal visual weight. */
export function CorporateHero() {
  return (
    <section id="top" className="corporate-hero relative isolate overflow-hidden">
      <div className="corp-hero-lines" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(900px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[.94fr_1.06fr] lg:gap-4 lg:px-12 lg:py-16">
        <div className="relative z-10 max-w-2xl py-6 lg:py-16">
          <div className="flex items-center gap-3 text-cyan-200">
            <Logo className="h-9 w-9" />
            <span className="corp-eyebrow">Independent thinking. Intentional engineering.</span>
          </div>
          <h1 className="corp-display mt-9 text-[clamp(3.3rem,8.4vw,7.5rem)] leading-[.84] tracking-[-.085em] text-white">
            Quantrelic<br /><span className="text-white/55">Analytics</span>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-slate-200/75 sm:text-lg">
            An independent financial technology company building thoughtful experiences around markets, simulation and decision-making.
          </p>
          <div className="mt-12 flex items-center gap-3 border-t border-white/15 pt-5">
            <span className="corp-index">01</span>
            <span className="corp-eyebrow text-slate-200/55">Current flagship initiative</span>
            <span className="ml-auto h-px flex-1 max-w-14 bg-cyan-300/60" />
          </div>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-2xl leading-tight tracking-[-.04em] text-white sm:text-3xl">Mumbai Trading<br className="hidden sm:block" /> Tournament</p>
              <p className="mt-2 text-sm text-slate-200/55">A Quantrelic Analytics initiative</p>
            </div>
            <Link href="/tournament" className="corp-button corp-button-warm w-fit">
              Enter MTT <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <Link href="/tournament" className="corp-campaign-art group relative block min-h-[420px] overflow-hidden sm:min-h-[560px] lg:min-h-[680px]" aria-label="Explore the Mumbai Trading Tournament">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mtt-campaign-art.webp" alt="A sculptural championship stage in graphite, lit by amber light" width={1264} height={848} loading="eager" decoding="async" className="corp-campaign-img transition-transform duration-700 group-hover:scale-[1.025]" />
          <div className="corp-campaign-wash" aria-hidden="true" />
          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <span className="corp-art-label">Q / A <i /> PRESENTS</span>
              <span className="corp-art-label text-white/55">MUMBAI · MTT</span>
            </div>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="corp-eyebrow text-orange-200">Strategy · Markets · Competition</p>
                <p className="mt-3 font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[.76] tracking-[-.095em] text-white">MTT<span className="text-orange-300">.</span></p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">The market is your arena.</p>
              </div>
              <span className="corp-art-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </Link>
      </div>
      <div className="corp-hero-baseline mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <span className="corp-eyebrow">Financial technology, thoughtfully engineered</span>
        <a href="#mtt" className="corp-eyebrow inline-flex items-center gap-2 hover:text-cyan-200">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
