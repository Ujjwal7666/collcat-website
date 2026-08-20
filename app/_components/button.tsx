import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "destructive";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-700 text-inverse hover:bg-brand-900",
  secondary: "border border-border-strong bg-surface text-brand-700 hover:bg-brand-100",
  tertiary: "bg-transparent text-brand-700 underline underline-offset-4 hover:text-brand-900",
  destructive: "bg-error text-inverse hover:bg-[#8f1c13]",
};

const baseClassName =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ease-in-out";

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const classNames = `${baseClassName} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classNames}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classNames} {...props}>
      {children}
    </button>
  );
}
