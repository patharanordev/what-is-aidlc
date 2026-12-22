import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-DLC flow · every stage, end to end",
  description: "Interactive explorer of AI-DLC phases, stages, documents, roles and rework paths.",
};

/** Root HTML shell; I18nProvider updates the lang attribute after the locale is known. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
