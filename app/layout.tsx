import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Collcat",
    template: "%s | Collcat",
  },
  description: "Collcat consultancy website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="min-h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full bg-canvas font-sans text-primary">
        {children}
      </body>
    </html>
  );
}
