import type { ComponentPropsWithoutRef } from "react";

export function Card({ className = "", ...props }: ComponentPropsWithoutRef<"article">) {
  return (
    <article
      className={`overflow-hidden rounded-xl border border-border bg-surface ${className}`}
      {...props}
    />
  );
}
