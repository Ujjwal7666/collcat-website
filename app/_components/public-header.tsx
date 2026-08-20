"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Container } from "@/app/_components/container";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Case Studies" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b bg-surface">
      <a
        href="#main-content"
        className="sr-only absolute left-4 top-4 z-50 rounded-md bg-brand-900 px-4 py-3 text-sm font-semibold text-inverse shadow-raised focus:not-sr-only"
      >
        Skip to content
      </a>
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-3xl font-bold tracking-[-0.02em] text-brand-900" onClick={() => setIsOpen(false)}>
          Collcat
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border text-sm font-semibold text-brand-900 desktop:hidden"
          aria-expanded={isOpen}
          aria-controls="public-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">{isOpen ? "Close" : "Open"} navigation</span>
          <span aria-hidden="true">{isOpen ? "×" : "Menu"}</span>
        </button>
        <nav
          id="public-navigation"
          aria-label="Primary navigation"
          className={`${isOpen ? "absolute inset-x-0 top-20 border-b bg-surface shadow-raised" : "hidden"} desktop:static desktop:block desktop:border-0 desktop:shadow-none`}
        >
          <ul className="mx-auto flex max-w-[1200px] flex-col px-5 py-4 desktop:flex-row desktop:items-center desktop:gap-1 desktop:px-0 desktop:py-0">
            {navigation.map((item) => {
              const current = isCurrent(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex min-h-11 items-center rounded-md px-3 text-sm font-semibold transition-colors duration-200 ${
                      current
                        ? "bg-brand-100 text-brand-900 underline decoration-brand-700 decoration-2 underline-offset-8"
                        : "text-primary hover:bg-surface-subtle hover:text-brand-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 desktop:mt-0 desktop:ml-3">
              <Link
                href="/contact"
                aria-current={isCurrent("/contact") ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-brand-700 px-5 text-sm font-semibold text-inverse transition-colors duration-200 hover:bg-brand-900 desktop:w-auto"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
