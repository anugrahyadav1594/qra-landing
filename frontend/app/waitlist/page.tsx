import type { Metadata } from "next";

import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Company updates",
  description: "Occasional updates from Quantrelic Analytics.",
  robots: { index: false, follow: true },
};

export default function WaitlistPage() {
  return <div className="corporate-home min-h-[70vh]">
    <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal><p className="corp-eyebrow">Stay connected</p><h1 className="corp-display mt-5 text-5xl leading-tight tracking-[-.06em] text-paper sm:text-6xl">Company updates.</h1><p className="mt-5 max-w-xl text-base leading-relaxed text-paper-dim/70">Leave your email if you would like occasional news from Quantrelic Analytics. No product preview or launch access is being offered here.</p></Reveal>
      <Reveal delay={100}><div className="mt-10 max-w-xl rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-8"><WaitlistForm /></div></Reveal>
    </section>
  </div>;
}
