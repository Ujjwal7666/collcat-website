type PreviewVisualProps = {
  label: string;
  tone?: "plum" | "light";
  ratio?: "service" | "case-study" | "hero";
};

export function PreviewVisual({ label, tone = "light", ratio = "service" }: PreviewVisualProps) {
  const ratioClass = {
    service: "aspect-[4/3]",
    "case-study": "aspect-[16/10]",
    hero: "aspect-[3/2] desktop:aspect-[16/9]",
  }[ratio];
  const palette = tone === "plum" ? "bg-brand-800" : "bg-surface-subtle";

  return (
    <div className={`relative isolate overflow-hidden rounded-xl border border-brand-200 ${ratioClass} ${palette}`} aria-hidden="true">
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[24px] border-brand-600/35" />
      <div className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-tr-[5rem] bg-brand-700/15" />
      <div className="absolute bottom-8 left-8 right-8 border-l-2 border-accent-700 pl-4">
        <span className={`block text-xs font-semibold tracking-[0.06em] uppercase ${tone === "plum" ? "text-brand-100" : "text-brand-700"}`}>Preview visual</span>
        <span className={`mt-2 block font-serif text-2xl font-bold leading-tight ${tone === "plum" ? "text-inverse" : "text-primary"}`}>{label}</span>
      </div>
    </div>
  );
}
