import Link from "next/link";

import { signOutAdministrator } from "@/app/_lib/supabase/auth-actions";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/projects", label: "Case Studies" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

export function AdminNavigation() {
  return (
    <header className="border-b bg-surface">
      <nav className="mx-auto flex min-h-16 w-full max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 tablet:px-8 desktop:px-12" aria-label="Admin navigation">
        <Link href="/admin" className="mr-auto font-serif text-2xl font-bold tracking-[-0.02em] text-brand-900">
          Collcat <span className="font-sans text-sm font-semibold tracking-normal text-secondary">Admin</span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
          {adminLinks.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-primary hover:bg-brand-100 hover:text-brand-900">
              {item.label}
            </Link>
          ))}
          <form action={signOutAdministrator}>
            <button type="submit" className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-primary hover:bg-brand-100 hover:text-brand-900">
              Sign out
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}
