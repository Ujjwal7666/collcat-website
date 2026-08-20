export function ContactChannels() {
  return (
    <section aria-labelledby="contact-channels-title" className="rounded-xl border border-border bg-surface p-6 tablet:p-8">
      <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Contact pathways</p>
      <h2 id="contact-channels-title" className="mt-3 font-serif text-3xl font-bold tracking-[-0.02em] text-primary">
        Let’s start with the right conversation.
      </h2>
      <p className="mt-4 leading-relaxed text-secondary">
        Collcat’s approved direct contact details are being confirmed. Use this preview form to explore the intended enquiry experience.
      </p>
      <dl className="mt-8 space-y-4 border-t pt-6 text-sm">
        <div>
          <dt className="font-semibold text-primary">Email</dt>
          <dd className="mt-1 text-secondary">To be confirmed before launch</dd>
        </div>
        <div>
          <dt className="font-semibold text-primary">Telephone</dt>
          <dd className="mt-1 text-secondary">To be confirmed before launch</dd>
        </div>
        <div>
          <dt className="font-semibold text-primary">Location</dt>
          <dd className="mt-1 text-secondary">To be confirmed before launch</dd>
        </div>
      </dl>
    </section>
  );
}
