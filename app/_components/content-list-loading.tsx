import { Section } from "@/app/_components/section";

export function ContentListLoading({ label }: { label: string }) {
  return (
    <Section>
      <div role="status" aria-live="polite">
        <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Loading {label}</p>
        <div className="mt-6 grid gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-3 desktop:gap-8" aria-hidden="true">
          {[0, 1, 2].map((item) => <div key={item} className="aspect-[4/3] animate-pulse rounded-xl bg-surface-subtle" />)}
        </div>
      </div>
    </Section>
  );
}
