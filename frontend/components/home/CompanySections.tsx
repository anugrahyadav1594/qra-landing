import Link from "next/link";

import { FeedbackForm } from "@/components/FeedbackForm";
import { Reveal } from "@/components/Reveal";

export function AboutQuantrelic() {
  return (
    <section id="about" className="corp-section relative scroll-mt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-10">
        <Reveal><div><p className="corp-eyebrow">02 / The company</p><h2 className="corp-display mt-6 text-5xl leading-[.98] tracking-[-.055em] text-paper sm:text-6xl">Built around<br />better questions.</h2></div></Reveal>
        <Reveal delay={90}><div className="max-w-3xl space-y-6 text-base leading-relaxed text-paper-dim/75 sm:text-lg">
          <p>Quantrelic Analytics is an independent financial technology company focused on building considered digital experiences for markets, simulation, and decision-making.</p>
          <p>Our vision is to make complex financial ideas more tangible through thoughtful engineering, clear interaction, and experiences that invite people to learn by engaging.</p>
          <p>We approach technology as both infrastructure and interface: careful systems beneath the surface, and accessible experiences at the point where people meet them.</p>
          <div className="pt-2"><Link href="/about" className="corp-text-link">More about Quantrelic <span aria-hidden="true">↗</span></Link></div>
        </div></Reveal>
      </div>
    </section>
  );
}

export function EcosystemSection() {
  return (
    <section className="corp-ecosystem relative">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:py-24 lg:grid-cols-[.7fr_1.3fr] lg:items-end lg:px-10">
        <Reveal><div><p className="corp-eyebrow">03 / Beyond the tournament</p><h2 className="corp-display mt-5 text-4xl leading-tight tracking-[-.05em] text-paper sm:text-5xl">One initiative.<br />A wider horizon.</h2></div></Reveal>
        <Reveal delay={100}><p className="max-w-2xl text-base leading-relaxed text-paper-dim/65 sm:text-lg">MTT is the current flagship expression of a broader company vision: to build useful financial technology experiences with curiosity, rigor, and care. More will take shape as that work is ready to share.</p></Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="corp-contact relative scroll-mt-24 overflow-hidden">
      <div className="corp-contact-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
          <Reveal><div>
            <p className="corp-eyebrow">04 / Contact & collaboration</p>
            <h2 className="corp-display mt-6 text-5xl leading-[.98] tracking-[-.055em] text-paper sm:text-6xl">Good work<br />starts with<br /><span className="text-aqua-300">a conversation.</span></h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-paper-dim/65">For business enquiries, partnerships, institutional collaborations, or a general note, write to the Quantrelic Analytics team.</p>
            <Link href="/contact" className="corp-text-link mt-7">Contact details <span aria-hidden="true">↗</span></Link>
          </div></Reveal>
          <Reveal delay={100}><div className="corp-contact-form"><FeedbackForm mode="contact" defaultPageSlug="/" /></div></Reveal>
        </div>
      </div>
    </section>
  );
}
