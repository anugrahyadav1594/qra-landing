import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms for the Quantrelic Analytics website.",
};

export default function TermsPage() {
  return <article className="corporate-page corporate-legal mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
    <p className="corp-eyebrow">Legal / 02</p>
    <h1 className="corp-display mt-5 max-w-3xl text-5xl leading-[.95] tracking-[-.065em] text-paper sm:text-7xl">Terms of<br /><span className="text-aqua-300">service.</span></h1>
    <div className="mt-12 max-w-2xl border-l border-aqua-300/60 pl-6 sm:pl-8">
      <p className="text-xl leading-relaxed text-paper-dim/85">The website terms are under review and are not yet ready for publication.</p>
      <p className="mt-5 text-sm leading-7 text-paper-dim/60">Participation in the Mumbai Trading Tournament is governed by the rules published in the standalone tournament experience. This page will be updated when the company&apos;s website terms have been finalized.</p>
      <div className="mt-8 flex flex-wrap gap-6"><Link href="/tournament/rules" className="corp-text-link">Tournament rules <span aria-hidden="true">↗</span></Link><Link href="/contact" className="corp-text-link">Contact Quantrelic <span aria-hidden="true">↗</span></Link></div>
    </div>
  </article>;
}
