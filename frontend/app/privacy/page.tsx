import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Privacy information for Quantrelic Analytics.",
};

export default function PrivacyPage() {
  return <article className="corporate-page corporate-legal mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
    <p className="corp-eyebrow">Legal / 01</p>
    <h1 className="corp-display mt-5 max-w-3xl text-5xl leading-[.95] tracking-[-.065em] text-paper sm:text-7xl">Privacy<br /><span className="text-aqua-300">policy.</span></h1>
    <div className="mt-12 max-w-2xl border-l border-aqua-300/60 pl-6 sm:pl-8">
      <p className="text-xl leading-relaxed text-paper-dim/85">This policy is being finalized and is not yet a complete statement of Quantrelic Analytics&apos; data practices.</p>
      <p className="mt-5 text-sm leading-7 text-paper-dim/60">For a privacy-related question about a form you have submitted, please use the contact page. We will publish the final policy here once it has been reviewed.</p>
      <Link href="/contact" className="corp-text-link mt-8">Contact Quantrelic <span aria-hidden="true">↗</span></Link>
    </div>
  </article>;
}
