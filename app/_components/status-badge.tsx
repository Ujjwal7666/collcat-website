type Status = "success" | "warning" | "error" | "info" | "neutral";

type StatusBadgeProps = {
  label: string;
  status?: Status;
};

const statusClasses: Record<Status, string> = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  error: "border-error/30 bg-error/10 text-error",
  info: "border-info/30 bg-info/10 text-info",
  neutral: "border-border-strong bg-surface-subtle text-secondary",
};

export function StatusBadge({ label, status = "neutral" }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
      {label}
    </span>
  );
}
