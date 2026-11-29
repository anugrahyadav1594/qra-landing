"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import {
  CandleTicker,
  ChampionEmblem,
  LaurelCrest,
  MeasurementRings,
  MerchCrest,
  TickRule,
} from "@/components/tournament/motifs";
import {
  CoordNote,
  SectionIntro,
  StatusTag,
  Surface,
  TechLabel,
} from "@/components/tournament/primitives";
import { loadGsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { ACTIVE_PRIZE_ARTWORK } from "@/lib/prizeArtwork";
import { PRIZE_TBA, PRIZE_TBA_LINE, type TournamentConfig } from "@/lib/tournament";

/* The prize artwork is decorative, supplied manually and permitted to be
   absent at build time. It has to render at its own 3:4 ratio with
   `object-fit: contain`, so it uses a plain image element rather than
   next/image: the optimizer would rewrite the request, needs `sharp` in
   production, and cannot express "show the file exactly as supplied". */
/* eslint-disable @next/next/no-img-element */

/** Champion first on mobile, centre of the podium from sm upwards. */
const ORDER = ["order-first sm:order-2", "sm:order-1", "sm:order-3"];

type Honour = {
  key: string;
  index: string;
  rank: string;
  label: string;
  note: string;
  accent: boolean;
};

/** The three finishing places. No amount is attached to any of them. */
const HONOURS: Honour[] = [
  {
    key: "champion",
    index: "P-01",
    rank: "01",
    label: "Champion",
    note: "The highest honour of the tournament",
    accent: true,
  },
  {
    key: "first",
    index: "P-02",
    rank: "02",
    label: "First Runner-up",
    note: "Second place on the podium",
    accent: false,
  },
  {
    key: "second",
    index: "P-03",
    rank: "03",
    label: "Second Runner-up",
    note: "Third place on the podium",
    accent: false,
  },
];

/** Height of each podium block — the champion's plinth is the tallest. */
const PLINTH: Record<string, string> = {
  "1": "sm:h-24",
  "2": "sm:h-14",
  "3": "sm:h-10",
};

/** What the announcement will cover — states only, never a figure. */
const DISCLOSURE_STATES = [
  { key: "total", label: "Total pool" },
  { key: "distribution", label: "Distribution" },
  { key: "announcement", label: "Announcement" },
];

/**
 * SECTION 02 — THE MTT CHAMPIONSHIP ARENA
 *
 * The pool is withheld, so the section is built around one thing: a single,
 * oversized TBA carrying the same weight the figure used to carry, with the
 * brief's one supporting line beneath it. The podium keeps its three places
 * and its champion-first hierarchy, but every value slot reads "TBA"; the
 * allocation bar, the merit breakdown and the reconciliation line are gone
 * because they were prize-distribution detail.
 *
 * The layered environment is unchanged: designed fallback atmosphere → the
 * portrait artwork in its own proportions → dark readability veil → orange
 * atmospheric lighting → content.
 *
 * Everything renders in its final state. GSAP only adds entrance motion and
 * is bypassed entirely under `prefers-reduced-motion`.
 */
export function PrizePool({ config }: { config: TournamentConfig }) {
  const root = useRef<HTMLElement | null>(null);
  /** Segments whose file is not present yet — they simply do not render. */
  const [missingArtwork, setMissingArtwork] = useState<Record<string, boolean>>({});

  /* ── Motion: four independent, once-only scroll timelines ───────────── */
  useIsomorphicLayoutEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    loadGsap().then((mod) => {
      if (!mod || cancelled || !root.current) return;
      const { gsap } = mod;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        /* Group A — the withheld total */
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const panel = root.current?.querySelector('[data-prize="panel"]');
          if (!panel) return;

          const timeline = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: panel, start: "top 82%", once: true },
            onComplete: () => {
              gsap.set(panel.querySelectorAll("[data-anim-target]"), {
                clearProps: "willChange",
              });
            },
          });

          timeline
            /* 1 — panel frame and corner brackets draw in */
            .fromTo(
              panel.querySelectorAll("[data-prize='frame']"),
              { opacity: 0 },
              { opacity: 1, duration: 0.5 },
              0,
            )
            .fromTo(
              panel.querySelectorAll("[data-prize-corner]"),
              { opacity: 0, scale: 0.5 },
              { opacity: 1, scale: 1, duration: 0.32, stagger: 0.09, ease: "power2.out" },
              0,
            )
            /* 2 — laurel crest strokes itself in, rings settle */
            .fromTo(
              panel.querySelectorAll("[data-prize-draw] path"),
              { strokeDashoffset: 100 },
              { strokeDashoffset: 0, duration: 0.7, stagger: 0.03, ease: "power2.inOut" },
              0.1,
            )
            .fromTo(
              panel.querySelectorAll("[data-prize='rings']"),
              { opacity: 0, scale: 0.94 },
              { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
              0.12,
            )
            /* 3 — the TBA resolves, then the supporting line */
            .fromTo(
              panel.querySelectorAll("[data-prize='number']"),
              { opacity: 0, y: 26, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, duration: 0.72 },
              0.28,
            )
            .fromTo(
              panel.querySelectorAll("[data-prize='line']"),
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.5 },
              0.62,
            )
            /* 4 — the disclosure states */
            .fromTo(
              panel.querySelectorAll("[data-disclosure-state]"),
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
              0.8,
            );

          gsap.set(panel.querySelectorAll("[data-anim-target]"), { willChange: "transform" });
        });

        /* Group B — championship podium */
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const podium = root.current?.querySelector('[data-prize="podium"]');
          if (!podium) return;
          const cards = podium.querySelectorAll("[data-podium-card]");

          const timeline = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: podium, start: "top 80%", once: true },
            onComplete: () => {
              gsap.set(cards, { clearProps: "willChange" });
            },
          });

          timeline
            /* 1 — the plinths rise out of the floor, champion last */
            .fromTo(
              podium.querySelectorAll("[data-podium-block]"),
              { scaleY: 0 },
              {
                scaleY: 1,
                duration: 0.5,
                stagger: 0.08,
                transformOrigin: "bottom center",
                ease: "power2.out",
              },
            )
            .fromTo(
              podium.querySelector('[data-podium="baseline"]'),
              { scaleX: 0 },
              { scaleX: 1, duration: 0.45, transformOrigin: "center center" },
              0.15,
            )
            /* 2 — left, right, then champion */
            .fromTo(
              podium.querySelector('[data-podium-card="2"]'),
              { opacity: 0, y: 42 },
              { opacity: 1, y: 0, duration: 0.6 },
              0.22,
            )
            .fromTo(
              podium.querySelector('[data-podium-card="3"]'),
              { opacity: 0, y: 42 },
              { opacity: 1, y: 0, duration: 0.6 },
              0.34,
            )
            .fromTo(
              podium.querySelector('[data-podium-card="1"]'),
              { opacity: 0, y: 58, scale: 0.985 },
              { opacity: 1, y: 0, scale: 1, duration: 0.75 },
              0.46,
            )
            /* 3 — rank identifiers, then the withheld value slots */
            .fromTo(
              podium.querySelectorAll("[data-podium-rank]"),
              { opacity: 0, scale: 0.82 },
              { opacity: 1, scale: 1, duration: 0.3, stagger: 0.06, ease: "power2.out" },
              1.0,
            )
            .fromTo(
              podium.querySelectorAll("[data-podium-amount]"),
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
              1.1,
            )
            .fromTo(
              podium.querySelector('[data-podium="champion-edge"]'),
              { opacity: 0, scaleX: 0.35 },
              { opacity: 1, scaleX: 1, duration: 0.5, transformOrigin: "left center" },
              1.3,
            );

          gsap.set(cards, { willChange: "transform" });

          /* One restrained light sweep across the champion — desktop only */
          mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
            const sweep = podium.querySelector('[data-podium="sweep"]');
            if (!sweep) return;
            gsap.fromTo(
              sweep,
              { xPercent: -140 },
              {
                xPercent: 140,
                duration: 0.7,
                ease: "power2.inOut",
                delay: 1.5,
                scrollTrigger: { trigger: podium, start: "top 80%", once: true },
              },
            );
          });
        });

        /* Group C — the disclosure panel */
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const seal = root.current?.querySelector('[data-prize="seal"]');
          if (!seal) return;
          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: seal, start: "top 85%", once: true },
            })
            .fromTo(seal, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55 })
            .fromTo(
              seal.querySelectorAll("[data-seal-row]"),
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.42, stagger: 0.1 },
              0.25,
            )
            .fromTo(
              seal.querySelectorAll("[data-goods-draw] path"),
              { strokeDashoffset: 100 },
              { strokeDashoffset: 0, duration: 0.6, stagger: 0.04 },
              0.4,
            );
        });

        /* Group D — prize disclosure strip */
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const recon = root.current?.querySelector('[data-prize="recon"]');
          if (!recon) return;
          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: recon, start: "top 88%", once: true },
            })
            .fromTo(
              recon.querySelector('[data-recon="rule"]'),
              { scaleX: 0 },
              { scaleX: 1, duration: 0.5, transformOrigin: "left center" },
            )
            .fromTo(
              recon.querySelectorAll("[data-recon='line']"),
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.45 },
              0.25,
            );
        });

        // Fonts can shift layout after hydration; recalculate start positions once.
        if (typeof document !== "undefined" && "fonts" in document) {
          void (document as Document & { fonts: FontFaceSet }).fonts.ready.then(() => {
            mod.ScrollTrigger.refresh();
          });
        }
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="prize-pool"
      ref={root}
      className="mtt-prize scroll-mt-20 border-t border-white/[0.06]"
    >
      {/* ── 1 · Fallback atmosphere (graphite + orange lighting) ──────── */}
      <div className="mtt-prize-fallback" aria-hidden="true" />

      {/* ── 2 · The portrait artwork, in its own proportions ──────────── */}
      <div className="mtt-prize-stack" aria-hidden="true">
        <div className="mtt-prize-stack-inner">
          {ACTIVE_PRIZE_ARTWORK.filter((segment) => !missingArtwork[segment.id]).map((segment) => (
            <img
              key={segment.id}
              src={segment.src}
              alt=""
              width={segment.width}
              height={segment.height}
              loading="lazy"
              decoding="async"
              className="mtt-prize-artwork"
              style={{ aspectRatio: `${segment.width} / ${segment.height}` }}
              onError={() =>
                setMissingArtwork((current) => ({ ...current, [segment.id]: true }))
              }
            />
          ))}
        </div>
      </div>

      {/* ── 3 · Dark readability veil ─────────────────────────────────── */}
      <div className="mtt-prize-veil" aria-hidden="true" />

      {/* ── 4 · Orange atmospheric lighting ───────────────────────────── */}
      <div className="mtt-prize-light" aria-hidden="true" />

      {/* ── 5 · Content ───────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
        <span className="mtt-coord absolute left-4 top-8 hidden lg:block">19.0760° N</span>
        <span className="mtt-coord absolute right-4 top-8 hidden lg:block">MTT / Prize pool</span>

        {/* Top region — editorial intro + the withheld total */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <SectionIntro
              index="02"
              eyebrow="Prize pool"
              title={
                <>
                  The stakes
                  <br />
                  are still sealed.
                </>
              }
              description="The prize pool has been withdrawn from public display while the organisers confirm the final figures. There is nothing to read into the silence: no amount, split or reward is being shown, and nothing on this page is an estimate."
              titleClassName="text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem]"
              meta={
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag state="pending">To be announced</StatusTag>
                  <CoordNote>MTT / Prize structure</CoordNote>
                </div>
              }
            />
          </div>

          <div className="lg:col-span-6">
            <PrizeDisplay />
          </div>
        </div>

        {/* Middle region — the podium keeps its three places, not its figures */}
        <div data-prize="podium" className="mt-16 sm:mt-20 lg:mt-24">
          <div className="flex items-end justify-between gap-6">
            <TechLabel>The honours — 03 places</TechLabel>
            <CandleTicker className="hidden h-8 w-32 text-flare-500/70 sm:block" />
          </div>
          <div className="mt-3 h-px w-full bg-white/[0.08]" />

          <ol className="mt-8 grid items-end gap-4 sm:grid-cols-3 sm:gap-5">
            {HONOURS.map((honour, position) => (
              <li
                key={honour.key}
                data-podium-card={String(position + 1)}
                className={ORDER[position]}
              >
                <PodiumCard honour={honour} />
              </li>
            ))}
          </ol>

          {/* Podium plinths: champion tallest, ground line shared */}
          <div className="relative mt-4 hidden h-24 items-end sm:grid sm:grid-cols-3 sm:gap-5">
            {[
              { rank: "2", label: "02" },
              { rank: "1", label: "01" },
              { rank: "3", label: "03" },
            ].map(({ rank, label }) => (
              <div
                key={rank}
                data-podium-block={rank}
                data-rank={rank}
                className={`mtt-podium-block flex items-start justify-center pt-2 ${PLINTH[rank]}`}
              >
                <span className="mtt-podium-plate">{label}</span>
              </div>
            ))}
            <span
              data-podium="baseline"
              aria-hidden="true"
              className="mtt-platform absolute inset-x-0 bottom-0 h-px"
            />
          </div>

          {/* Mobile plinth strips — the stacked podium reads as one base */}
          <div className="mt-3 grid gap-4 sm:hidden">
            <span aria-hidden="true" className="h-px w-full bg-white/10" />
          </div>
        </div>

        {/* Bottom region — what is withheld, and when it appears */}
        <SealPanel />

        {/* Final region — disclosure strip + disclaimer */}
        <div data-prize="recon" className="mtt-recon mt-5 p-5 sm:mt-6 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="mtt-coord">Prize disclosure</span>
            <span className="mtt-coord inline-flex items-center gap-1.5 text-flare-300/80">
              <span className="h-1.5 w-1.5 rounded-full bg-flare-500" aria-hidden="true" />
              Withheld by the organisers
            </span>
          </div>

          <span
            data-recon="rule"
            aria-hidden="true"
            className="mt-4 block h-px w-full bg-gradient-to-r from-flare-500/70 via-flare-500/25 to-transparent"
          />

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p
              data-recon="line"
              className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ash sm:text-xs"
            >
              {PRIZE_TBA} — withheld pending the organisers&rsquo; announcement
            </p>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <p className="max-w-md text-xs leading-relaxed text-muted">
                Payment, tax treatment and distribution timelines are communicated to winners
                directly, by {config.organizer}, after the results.
              </p>
              <Link
                href="/tournament/rules"
                className="arena-focus shrink-0 rounded font-mono text-[10px] uppercase tracking-[0.24em] text-flare-300 underline decoration-flare-500/40 underline-offset-4 transition hover:text-flare-200"
              >
                Tournament rules
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── The withheld total ──────────────────────────────────────────────── */

function PrizeDisplay() {
  return (
    <div data-prize="panel" data-anim-target className="mtt-allocation">
      <span data-prize="frame" className="mtt-allocation-frame" aria-hidden="true" />
      {(
        [
          "left-0 top-0 border-l border-t",
          "right-0 top-0 border-r border-t",
          "left-0 bottom-0 border-l border-b",
          "right-0 bottom-0 border-r border-b",
        ] as const
      ).map((position) => (
        <span
          key={position}
          data-prize-corner
          aria-hidden="true"
          className={`mtt-allocation-corner ${position}`}
        />
      ))}

      <div className="relative p-6 sm:p-8">
        {/* Warm light behind the mark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[42%] h-64 w-[118%] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(255,121,47,0.22), transparent 72%)",
          }}
        />
        <MeasurementRings
          data-prize="rings"
          className="pointer-events-none absolute right-[-6%] top-[-12%] h-64 w-64 text-flare-400 opacity-25"
        />

        <div className="relative flex items-start justify-between gap-4">
          <TechLabel>Total prize pool</TechLabel>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-flare-300/80">
            Withheld
          </span>
        </div>

        <div className="relative mt-5 flex justify-center">
          <LaurelCrest data-prize-draw className="h-14 w-24 text-flare-500/80 sm:h-16 sm:w-28" />
        </div>

        {/* The single largest object in the section. Not a number: no figure
            is being estimated, rounded or implied. */}
        <p
          data-prize="number"
          className="mtt-figure mtt-prize-amount relative mt-2 bg-gradient-to-b from-[#FFE9DA] via-[#FF974E] to-[#FF6A16] bg-clip-text text-center font-display text-[clamp(4.4rem,14vw,8rem)] font-semibold leading-[0.9] tracking-[0.02em] text-transparent"
        >
          <span className="sr-only">Total prize pool: </span>
          {PRIZE_TBA}
        </p>

        <p
          data-prize="line"
          className="relative mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed text-ash sm:text-[15px]"
        >
          {PRIZE_TBA_LINE}
        </p>

        <div className="relative mt-7">
          <TickRule className="text-white/25" ticks={20} />
        </div>

        <dl className="relative mt-5 grid grid-cols-3 gap-3">
          {DISCLOSURE_STATES.map((state) => (
            <div
              key={state.key}
              data-disclosure-state
              className="border-t border-white/12 pt-3"
            >
              <dt className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-muted">
                {state.label}
              </dt>
              <dd className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/65">
                {PRIZE_TBA}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ── Podium cards ────────────────────────────────────────────────────── */

function PodiumCard({ honour }: { honour: Honour }) {
  const champion = honour.accent;
  return (
    <>
      <Surface
        tone={champion ? "flare" : "default"}
        hover
        className={`relative h-full overflow-hidden ${
          champion ? "p-6 sm:-translate-y-5 sm:p-8 sm:pb-9" : "p-5 sm:p-6"
        }`}
      >
        {champion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 opacity-75"
              style={{
                background: "radial-gradient(circle, rgba(255,121,47,0.32), transparent 68%)",
              }}
            />
            <ChampionEmblem className="pointer-events-none absolute -bottom-10 -left-8 h-36 w-36 text-flare-500/25" />
            {/* One restrained light sweep, desktop only */}
            <span
              data-podium="sweep"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent opacity-0 md:opacity-100"
            />
          </>
        )}

        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.22em] ${
                  champion ? "text-flare-300/80" : "text-muted"
                }`}
              >
                {honour.index}
              </span>
              <span className="h-px w-4 bg-white/12" aria-hidden="true" />
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.22em] ${
                  champion ? "text-flare-300/80" : "text-muted"
                }`}
              >
                Rank {honour.rank}
              </span>
            </div>
            <p
              className={`mt-4 font-display font-semibold uppercase tracking-tight ${
                champion ? "text-lg text-flare-200 sm:text-xl" : "text-sm text-ash sm:text-base"
              }`}
            >
              {honour.label}
            </p>

            {/* The value slot keeps its place in the hierarchy; it holds no
                figure, because no figure has been announced. */}
            <div data-podium-amount className="mt-3 flex items-baseline gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                Prize
              </span>
              <span
                className={`mtt-figure font-display font-semibold ${
                  champion
                    ? "bg-gradient-to-b from-[#FFE3CB] to-[#FF7A2E] bg-clip-text text-[2rem] text-transparent sm:text-[2.4rem]"
                    : "text-[1.6rem] text-bone/55 sm:text-[1.8rem]"
                }`}
              >
                {PRIZE_TBA}
              </span>
            </div>
          </div>

          {/* Rank marker */}
          <span
            data-podium-rank
            aria-hidden="true"
            className={`mtt-figure grid shrink-0 place-items-center border font-mono ${
              champion
                ? "h-12 w-12 border-flare-500/60 bg-flare-500/15 text-sm text-flare-300"
                : "h-10 w-10 border-white/12 bg-white/[0.04] text-[13px] text-bone/55"
            }`}
          >
            {honour.rank}
          </span>
        </div>

        <p
          className={`relative mt-5 text-sm leading-relaxed ${
            champion ? "text-bone/75" : "text-muted"
          }`}
        >
          {honour.note}
        </p>

        {champion && (
          <div className="relative mt-6 flex items-center gap-3">
            <span className="mtt-coord text-flare-300/70">Championship place</span>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            <span className="mtt-coord">P-01</span>
          </div>
        )}

        {/* Lower edge — illuminated on the champion */}
        <div
          aria-hidden="true"
          data-podium={champion ? "champion-edge" : undefined}
          className={`relative mt-6 h-1.5 w-full ${
            champion
              ? "bg-gradient-to-r from-flare-500 to-[#FFC18C] shadow-[0_0_24px_-2px_rgba(255,121,47,0.9)]"
              : "bg-white/10"
          }`}
        />
      </Surface>

      {/* Mobile plinth strip */}
      <span
        aria-hidden="true"
        className={`mtt-podium-block mt-0 block h-1.5 w-full sm:hidden ${
          champion ? "opacity-100" : "opacity-70"
        }`}
        data-rank={honour.rank}
      />
    </>
  );
}

/* ── What is withheld ────────────────────────────────────────────────── */

function SealPanel() {
  return (
    <div data-prize="seal" className="mt-6 sm:mt-8">
      <Surface className="relative overflow-hidden p-6 sm:p-8">
        <MerchCrest
          data-goods-draw
          className="mtt-draw pointer-events-none absolute -right-6 -top-8 h-20 w-28 text-flare-500/20 sm:-right-2 sm:h-32 sm:w-44"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TechLabel>Prize status</TechLabel>
            <CoordNote>P-04 — P-06</CoordNote>
          </div>

          <h3 className="mt-4 max-w-xl font-display text-xl font-semibold leading-snug tracking-tight text-bone sm:text-2xl">
            Every figure is under seal.
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">
            The total pool, how it is divided and the prize attached to each finishing place are
            withheld until the organisers publish them. Once a pool is announced it will be shown
            here in full — no estimate, placeholder amount or implied reward is displayed in the
            meantime.
          </p>

          <dl className="mt-7 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3 sm:gap-6">
            {[
              { key: "pool", label: "Prize pool", note: "Announced on this page" },
              { key: "split", label: "Distribution", note: "How the pool is divided" },
              { key: "date", label: "Announcement", note: "Date published by the organisers" },
            ].map((row) => (
              <div key={row.key} data-seal-row>
                <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                  {row.label}
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="mtt-figure font-display text-lg font-semibold text-bone/65">
                    {PRIZE_TBA}
                  </span>
                  <span className="text-xs leading-relaxed text-muted">{row.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Surface>
    </div>
  );
}
