import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-DLC flow · ทุก stage ตั้งแต่ต้นจนจบ",
  description: "Interactive explorer of AI-DLC phases, stages, documents, roles and rework paths.",
};

/** Root HTML shell (Thai language, global tokens). */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
