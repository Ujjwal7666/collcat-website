import { Button } from "@/app/_components/button";
import { Section } from "@/app/_components/section";

type CTASectionProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

export function CTASection({ title, description, actionLabel, actionHref }: CTASectionProps) {
  return (
    <Section tone="plum">
      <div className="max-w-[720px]">
        <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em]">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-brand-100">{description}</p>
        <Button href={actionHref} variant="secondary" className="mt-8">
          {actionLabel}
        </Button>
      </div>
    </Section>
  );
}
