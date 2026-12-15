import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security",
  description: "Security contact information for Quantrelic Analytics.",
};

export default function SecurityPage() {
  return <article className="corporate-page corporate-legal mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
    <p className="corp-eyebrow">Trust / 03</p>
    <h1 className="corp-display mt-5 max-w-3xl text-5xl leading-[.95] tracking-[-.065em] text-paper sm:text-7xl">Security<br /><span className="text-aqua-300">information.</span></h1>
    <div className="mt-12 max-w-2xl border-l border-aqua-300/60 pl-6 sm:pl-8">
      <p className="text-xl leading-relaxed text-paper-dim/85">We are reviewing the public security information for this site and will publish confirmed details here.</p>
      <p className="mt-5 text-sm leading-7 text-paper-dim/60">We have not published a direct security email address. To report a concern, use the contact form and select the closest available topic.</p>
      <Link href="/contact" className="corp-text-link mt-8">Contact Quantrelic <span aria-hidden="true">↗</span></Link>
    </div>
  </article>;
}
