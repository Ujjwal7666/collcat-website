import type { ComponentPropsWithoutRef } from "react";

import { Container } from "@/app/_components/container";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  contained?: boolean;
  tone?: "default" | "subtle" | "plum";
};

export function Section({
  children,
  className = "",
  contained = true,
  tone = "default",
  ...props
}: SectionProps) {
  const toneClass = {
    default: "bg-canvas",
    subtle: "bg-surface-subtle",
    plum: "bg-brand-900 text-inverse",
  }[tone];

  const content = contained ? <Container>{children}</Container> : children;

  return (
    <section className={`py-16 tablet:py-20 desktop:py-24 ${toneClass} ${className}`} {...props}>
      {content}
    </section>
  );
}
