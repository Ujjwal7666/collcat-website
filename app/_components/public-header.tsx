"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Container } from "@/app/_components/container";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Case Studies" },
  { href: "/team", label: "Team" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-30 border-b bg-surface">
      <a
        href="#main-content"
        className="sr-only absolute left-4 top-4 z-50 rounded-md bg-brand-900 px-4 py-3 text-sm font-semibold text-inverse shadow-raised focus:not-sr-only"
      >
        Skip to content
      </a>
      <Container className="relative flex min-h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 min-w-0 shrink-0 items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <span aria-hidden="true" className="font-serif text-3xl font-bold tracking-[-0.02em] text-brand-900">
            Collcat
          </span>
          <Image
            src="/brand/collcat-logo.png"
            alt="Collcat logo"
            width={363}
            height={363}
            sizes="48px"
            className="h-11 w-11 object-contain tablet:h-12 tablet:w-12"
          />
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface px-3 text-sm font-semibold text-brand-900 desktop:hidden"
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
          className={`${isOpen ? "absolute inset-x-0 top-full z-40 rounded-b-lg border border-t-0 bg-surface shadow-raised" : "hidden"} desktop:static desktop:z-auto desktop:block desktop:rounded-none desktop:border-0 desktop:shadow-none`}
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
