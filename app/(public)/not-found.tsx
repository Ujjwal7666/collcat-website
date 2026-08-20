import Link from "next/link";

import { Container } from "@/app/_components/container";

export default function PublicNotFound() {
  return (
    <section className="bg-surface-subtle py-20 tablet:py-24 desktop:py-32">
      <Container>
        <div className="max-w-[720px]">
          <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Not found</p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-primary">This page is not available.</h1>
          <p className="mt-6 text-lg leading-relaxed text-secondary">The requested service or case study may not be published in this preview.</p>
          <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-md bg-brand-700 px-5 py-2.5 text-sm font-semibold text-inverse transition-colors hover:bg-brand-900">Return home</Link>
        </div>
      </Container>
    </section>
  );
}
