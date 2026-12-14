import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technology & engineering",
  description: "How Quantrelic Analytics approaches thoughtful engineering and financial technology experiences.",
};

const THEMES = [
  ["Human context", "We begin with the people, questions, and settings an experience is meant to serve."],
  ["Sound foundations", "Reliable technology depends on deliberate systems, useful constraints, and attention to detail."],
  ["Meaningful interaction", "The interface is part of the idea: the way people explore a system shapes what they understand."],
];

export default function ResearchPage() {
  return <div className="corporate-home min-h-screen">
    <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
      <p className="corp-eyebrow">How we think</p>
      <h1 className="corp-display mt-6 max-w-4xl text-5xl leading-[.98] tracking-[-.06em] text-paper sm:text-7xl">Technology should<br /><span className="text-aqua-300">invite understanding.</span></h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper-dim/70">Our approach to financial technology is grounded in thoughtful engineering, clear communication, and experiences that respect the complexity of markets.</p>
      <div className="mt-16 grid gap-4 md:grid-cols-3">{THEMES.map(([title, body], index) => <article key={title} className="border-t border-white/15 bg-white/[.025] p-6"><p className="corp-eyebrow text-aqua-300/75">0{index + 1}</p><h2 className="mt-6 font-display text-xl font-medium text-paper">{title}</h2><p className="mt-3 text-sm leading-relaxed text-paper-dim/65">{body}</p></article>)}</div>
      <div className="mt-14"><Link href="/about" className="corp-text-link">About Quantrelic <span aria-hidden="true">↗</span></Link></div>
    </section>
  </div>;
}
