import type { Metadata } from "next";

import { ContactChannels } from "@/app/_components/contact-channels";
import { ContactForm } from "@/app/_components/contact-form";
import { Hero } from "@/app/_components/hero";
import { Section } from "@/app/_components/section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Collcat about your organisation’s questions and priorities.",
};

export default function ContactPage() {
  return (
    <>
      <Hero eyebrow="Contact" title="Start with the question in front of you." description="Share a little context about your organisation and the question you are considering." compact />
      <Section>
        <div className="grid gap-8 desktop:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] desktop:gap-12">
          <ContactChannels />
          <div>
            <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Contact Us</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-[-0.02em] text-primary">Tell us what you’re considering.</h2>
            <p className="mt-4 max-w-[720px] leading-relaxed text-secondary">Complete the required details below and Collcat can review your enquiry privately.</p>
            <div className="mt-6"><ContactForm /></div>
          </div>
        </div>
      </Section>
    </>
  );
}
