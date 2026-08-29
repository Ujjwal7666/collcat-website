import Link from "next/link";

import { Container } from "@/app/_components/container";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Case Studies" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export function PublicFooter() {
  return (
    <footer className="bg-brand-900 py-12 text-inverse">
      <Container>
        <div className="grid gap-10 tablet:grid-cols-[minmax(0,1fr)_auto] tablet:items-end">
          <div>
            <Link href="/" className="font-serif text-3xl font-bold tracking-[-0.02em]">
              Collcat
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-100">
              Professional consultancy. Contact and legal details will be published once approved.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm tablet:flex tablet:flex-wrap tablet:justify-end">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link className="underline-offset-4 hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-brand-200/30 pt-6 text-sm text-brand-100">
          © {new Date().getFullYear()} Collcat. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
