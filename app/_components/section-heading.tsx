type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-[720px] ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-primary">
        {title}
      </h2>
      {description ? <p className="mt-4 text-lg leading-relaxed text-secondary">{description}</p> : null}
    </div>
  );
}
