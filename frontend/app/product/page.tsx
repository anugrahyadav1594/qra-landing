import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Product development",
  description: "Quantrelic Analytics is developing its financial technology work. Public product details are not available yet.",
  robots: { index: false, follow: true },
};

export default function ProductPage() {
  return <div className="corporate-home min-h-[70vh]">
    <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32 lg:px-10">
      <p className="corp-eyebrow">In development</p>
      <h1 className="corp-display mt-6 max-w-3xl text-5xl leading-[.98] tracking-[-.06em] text-paper sm:text-7xl">Our next chapter<br /><span className="text-aqua-300">is taking shape.</span></h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper-dim/70">Quantrelic Analytics is developing new financial technology experiences. They are not ready for public presentation, so we are keeping the focus on our company and current initiative for now.</p>
      <Link href="/contact" className="corp-text-link mt-9">Discuss a collaboration <span aria-hidden="true">↗</span></Link>
    </section>
  </div>;
}
