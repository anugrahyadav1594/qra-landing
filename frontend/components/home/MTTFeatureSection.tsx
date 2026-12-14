import Link from "next/link";

import type { TournamentConfig } from "@/lib/tournament";
import { Reveal } from "@/components/Reveal";

export function MTTFeatureSection({ config }: { config: TournamentConfig }) {
  return (
    <section id="mtt" className="mtt-feature relative isolate overflow-hidden">
      <div className="mtt-feature-light" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-24">
          <Reveal><div className="relative z-10">
            <p className="corp-eyebrow text-flare-300">01 / Flagship initiative</p>
            <h2 className="corp-display mt-6 max-w-2xl text-5xl leading-[.96] tracking-[-.055em] text-paper sm:text-7xl">
              The market is your arena.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper-dim/75 sm:text-lg">
              Mumbai Trading Tournament is a competitive experience for college students to engage with market decisions, test their thinking, and compete through a structured tournament journey.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper-dim/55">
              Organised by Quantrelic Analytics, MTT brings together market learning and competition in its own dedicated tournament environment.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/tournament" className="corp-button corp-button-warm">
                Enter the MTT experience <span aria-hidden="true">↗</span>
              </Link>
              <span className="text-xs uppercase tracking-[.17em] text-paper-dim/45">Mumbai · {config.participation_type} participation</span>
            </div>
          </div></Reveal>
          <Reveal delay={100}><div className="mtt-editorial relative min-h-[360px] overflow-hidden sm:min-h-[460px]">
            <div className="mtt-editorial-frame" aria-hidden="true" />
            <div className="mtt-editorial-orbit orbit-one" aria-hidden="true" />
            <div className="mtt-editorial-orbit orbit-two" aria-hidden="true" />
            <div className="mtt-editorial-path" aria-hidden="true">
              <svg viewBox="0 0 700 460" preserveAspectRatio="none" fill="none">
                <path d="M-20 311C104 269 104 132 226 163s108 187 225 133c87-40 123-174 272-145" stroke="url(#mtt-line)" strokeWidth="2" />
                <path d="M-20 347C117 313 157 213 246 230s111 111 204 80 142-115 273-89" stroke="url(#mtt-line)" strokeOpacity=".35" />
                <defs><linearGradient id="mtt-line" x1="0" y1="230" x2="700" y2="230" gradientUnits="userSpaceOnUse"><stop stopColor="#FF974E" stopOpacity="0"/><stop offset=".35" stopColor="#FF974E"/><stop offset="1" stopColor="#6FE3F0" stopOpacity=".28"/></linearGradient></defs>
              </svg>
            </div>
            <div className="mtt-editorial-label absolute left-6 top-6 sm:left-10 sm:top-10"><span>MTT</span><span className="mt-2 block text-paper-dim/40">An initiative by Quantrelic Analytics</span></div>
            <div className="mtt-editorial-stamp absolute bottom-6 right-6 sm:bottom-10 sm:right-10">
              <span className="text-[clamp(4rem,11vw,8rem)] font-medium leading-none tracking-[-.08em] text-flare-300/90">01</span>
              <span className="mt-3 block text-right">Mumbai<br />Trading Tournament</span>
            </div>
          </div></Reveal>
        </div>
        <Reveal delay={140}><div className="mtt-facts mt-14 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-3 sm:gap-8">
          <Fact label="Format" value={config.qualifying_format} />
          <Fact label="Participation" value={config.participation_type} />
          <Fact label="Experience" value="Competitive market simulation" />
        </div></Reveal>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return <div><p className="corp-eyebrow text-paper-dim/40">{label}</p><p className="mt-2 text-sm text-paper-dim/80">{value}</p></div>;
}
