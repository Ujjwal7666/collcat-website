import type { ReactNode } from "react";

import { Button } from "@/app/_components/button";
import { Container } from "@/app/_components/container";

type HeroAction = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

type HeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  visual?: ReactNode;
  compact?: boolean;
};

export function Hero({ eyebrow, title, description, actions, visual, compact = false }: HeroProps) {
  return (
    <section className="overflow-hidden bg-brand-900 py-16 text-inverse tablet:py-20 desktop:py-24">
      <Container>
        <div className={`grid items-center gap-10 ${visual ? "desktop:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.8fr)] desktop:gap-16" : "max-w-[720px]"}`}>
          <div>
            {eyebrow ? <p className="text-sm font-semibold tracking-[0.06em] text-brand-200 uppercase">{eyebrow}</p> : null}
            <h1 className={`mt-4 font-serif font-bold leading-[1.08] tracking-[-0.02em] ${compact ? "text-[clamp(2.5rem,5vw,3.5rem)]" : "text-[clamp(2.75rem,5vw,4rem)]"}`}>
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-100 tablet:text-xl">{description}</p>
            {actions?.length ? (
              <div className="mt-8 flex flex-col gap-3 tablet:flex-row">
                {actions.map((action) => (
                  <Button key={action.href} href={action.href} variant={action.variant ?? "primary"} className={action.variant === "secondary" ? "border-brand-200 bg-transparent text-inverse hover:bg-brand-800 hover:text-inverse" : ""}>
                    {action.label}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
          {visual ? <div className="order-first desktop:order-none">{visual}</div> : null}
        </div>
      </Container>
    </section>
  );
}
