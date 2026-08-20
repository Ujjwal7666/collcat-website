import type { ReactNode } from "react";

type FeedbackTone = "success" | "warning" | "error" | "info";

type FeedbackMessageProps = {
  tone: FeedbackTone;
  title: string;
  children: ReactNode;
};

const toneClasses: Record<FeedbackTone, string> = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  error: "border-error/30 bg-error/10 text-error",
  info: "border-info/30 bg-info/10 text-info",
};

export function FeedbackMessage({ tone, title, children }: FeedbackMessageProps) {
  return (
    <div className={`rounded-md border p-4 ${toneClasses[tone]}`} role={tone === "error" ? "alert" : "status"}>
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
