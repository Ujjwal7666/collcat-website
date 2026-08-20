import type { ReactNode } from "react";

import { Button } from "@/app/_components/button";

type AdminPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: { href: string; label: string };
  children?: ReactNode;
};

export function AdminPageHeader({ eyebrow, title, description, action, children }: AdminPageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 border-b border-border pb-7 tablet:flex-row tablet:items-end tablet:justify-between">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-[-0.02em] text-primary">{title}</h1>
        <p className="mt-3 leading-relaxed text-secondary">{description}</p>
      </div>
      {action ? <Button href={action.href}>{action.label}</Button> : children}
    </header>
  );
}
