import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/Reveal";
import { COMPANY_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Quantrelic Analytics",
  description: "The vision, engineering principles, and financial technology focus of Quantrelic Analytics.",
};

const PRINCIPLES = [
  { index: "01", title: "Clarity before complexity", body: "Technology should make a difficult subject easier to engage with, not harder to understand." },
  { index: "02", title: "Engineering with intent", body: "We value dependable foundations, careful details, and experiences shaped around real people." },
  { index: "03", title: "Learning through participation", body: "We create opportunities to explore ideas actively, with room for curiosity, practice, and sound judgement." },
];

export default function AboutPage() {
  return <div className="corporate-home min-h-screen">
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28 lg:px-10">
      <Reveal><p className="corp-eyebrow">The company</p><h1 className="corp-display mt-6 max-w-4xl text-5xl leading-[.98] tracking-[-.06em] text-paper sm:text-7xl">A technology company<br /><span className="text-aqua-300">for financial experiences.</span></h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper-dim/75">{COMPANY_NAME} is an independent financial technology company working at the intersection of engineering, markets, and human decision-making.</p></Reveal>
      <div className="mt-20 grid gap-14 border-t border-white/10 pt-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
        <Reveal><p className="corp-eyebrow">Our vision</p></Reveal>
        <Reveal><p className="max-w-3xl text-xl leading-relaxed text-paper-dim/80 sm:text-2xl">We believe technology can make financial ideas more tangible. Our work is guided by curiosity, responsible design, and an ambition to build experiences that help people engage with markets thoughtfully.</p></Reveal>
      </div>
      <div className="mt-20 grid gap-4 md:grid-cols-3">{PRINCIPLES.map((item) => <Reveal key={item.index}><article className="h-full border-t border-aqua-300/30 bg-white/[.025] p-6 sm:p-7"><p className="corp-eyebrow text-aqua-300/70">{item.index}</p><h2 className="mt-6 font-display text-xl font-medium text-paper">{item.title}</h2><p className="mt-3 text-sm leading-relaxed text-paper-dim/65">{item.body}</p></article></Reveal>)}</div>
      <div className="mt-20 flex flex-wrap gap-3"><Link href="/tournament" className="corp-button corp-button-warm">Explore MTT <span aria-hidden="true">↗</span></Link><Link href="/contact" className="corp-button corp-button-quiet">Work with us <span aria-hidden="true">↗</span></Link></div>
    </section>
  </div>;
}
