import type { ReactNode } from "react";

import { AdminNavigation } from "@/app/_components/admin-navigation";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-subtle text-primary">
      <a
        href="#admin-content"
        className="sr-only absolute left-4 top-4 z-50 rounded-md bg-surface px-4 py-3 text-sm font-semibold text-brand-900 shadow-raised focus:not-sr-only"
      >
        Skip to content
      </a>
      <AdminNavigation />
      <main id="admin-content" className="mx-auto w-full max-w-[1200px] px-5 py-8 tablet:px-8 desktop:px-12">
        {children}
      </main>
    </div>
  );
}
