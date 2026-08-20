import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle p-6 text-center tablet:p-8">
      <h2 className="font-serif text-2xl font-bold text-primary">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-secondary">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
