import type { ReactNode } from "react";

import { PublicFooter } from "@/app/_components/public-footer";
import { PublicHeader } from "@/app/_components/public-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
