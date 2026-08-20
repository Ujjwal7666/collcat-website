import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const controlClassName =
  "w-full rounded-md border bg-surface px-3 py-2.5 text-base text-primary shadow-quiet transition-colors duration-200 placeholder:text-secondary/75 hover:border-border-strong focus:border-brand-700 focus:outline-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-secondary";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${controlClassName} min-h-11 ${className}`} {...props} />;
}

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${controlClassName} min-h-32 resize-y ${className}`} {...props} />;
}

export function Select({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`${controlClassName} min-h-11 ${className}`} {...props} />;
}
