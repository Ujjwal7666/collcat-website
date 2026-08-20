import Image from "next/image";
import type { ReactNode } from "react";

type MediaFrameProps = {
  alt: string;
  src?: string;
  ratio?: "service" | "case-study" | "hero";
  priority?: boolean;
  children?: ReactNode;
  className?: string;
};

const ratios = {
  service: "aspect-[4/3]",
  "case-study": "aspect-[16/10]",
  hero: "aspect-[3/2] desktop:aspect-[16/9]",
};

export function MediaFrame({
  alt,
  src,
  ratio = "service",
  priority = false,
  children,
  className = "",
}: MediaFrameProps) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-surface-subtle ${ratios[ratio]} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
      ) : children ? (
        children
      ) : (
        <div className="flex h-full items-center justify-center px-6 text-center text-sm text-secondary">
          Media will be added when approved assets are available.
        </div>
      )}
    </div>
  );
}
