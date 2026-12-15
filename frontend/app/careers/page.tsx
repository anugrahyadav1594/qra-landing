import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui";
import { apiGet } from "@/lib/api";
import { FALLBACK_POSTINGS } from "@/lib/seed";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore open roles and build thoughtful technology with Quantrelic Analytics.",
};

export const dynamic = "force-dynamic";

type Posting = {
  id: string;
  slug: string;
  title: string;
  department: string;
  location_type: string;
  location: string;
  employment_type: string;
  compensation_range: string | null;
};

export default async function CareersPage() {
  const data = await apiGet<{ postings: Posting[] }>("/api/v1/careers", {
    postings: FALLBACK_POSTINGS,
  });

  return (
    <div className="corporate-home min-h-[70vh]">
      <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="corp-eyebrow">Quantrelic Analytics / Careers</p>
          <h1 className="corp-display mt-5 max-w-4xl text-5xl leading-[.95] tracking-[-.065em] text-paper sm:text-7xl">
            Build thoughtful<br />
            <span className="text-aqua-300">technology.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-paper-dim/68">
            Explore current roles at Quantrelic Analytics. Applications are handled through the
            existing careers form.
          </p>
        </Reveal>

        <div className="corp-role-list mx-auto mt-16 max-w-4xl">
          {data.postings.length === 0 && (
            <p className="border-t border-white/10 py-8 text-paper-dim/60">
              No open roles right now — check back soon, or say hi via the{" "}
              <Link href="/contact" className="underline underline-offset-4">contact page</Link>.
            </p>
          )}
          {data.postings.map((posting) => (
            <Link
              key={posting.id}
              href={`/careers/${posting.slug}`}
              className="corp-role-row flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight text-paper">
                  {posting.title}
                </h2>
                <p className="mt-1 text-sm text-paper-dim/60">
                  {posting.department} · {posting.location} · {posting.employment_type.replace("_", " ")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {posting.compensation_range && <Badge tone="muted">{posting.compensation_range}</Badge>}
                <span className="text-sm font-medium text-signal-300">Apply →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
