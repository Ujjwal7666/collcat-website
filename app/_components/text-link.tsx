import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`font-semibold text-brand-700 underline decoration-brand-700/60 underline-offset-4 transition-colors duration-200 hover:text-brand-900 ${className}`}
    >
      {children}
    </Link>
  );
}
