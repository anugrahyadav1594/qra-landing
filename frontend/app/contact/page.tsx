import type { Metadata } from "next";

import { FeedbackForm } from "@/components/FeedbackForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Quantrelic Analytics team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Talk to us"
          description="Business enquiries, partnerships, institutional collaborations, careers, or a general note to our team."
        />
      </Reveal>
      <div className="corp-contact-layout mx-auto max-w-[1120px]">
        <Reveal delay={100}>
          <div className="corp-contact-note">
            <p className="corp-eyebrow">Start a conversation</p>
            <h2 className="mt-5 font-display text-3xl tracking-[-.045em] text-paper">The right conversation can change the shape of an idea.</h2>
            <p className="mt-5 text-sm leading-7 text-paper-dim/65">For business enquiries, partnerships, institutional collaborations, careers or a general note, use the contact form. We have not published a direct email address.</p>
            <div className="mt-10 border-t border-white/10 pt-5 text-xs leading-6 text-paper-dim/45">Quantrelic Analytics Private Limited</div>
          </div>
        </Reveal>
        <Reveal delay={180}>
          <div className="corp-contact-form"><FeedbackForm mode="contact" defaultPageSlug="/contact" /></div>
        </Reveal>
      </div>
    </div>
  );
}
