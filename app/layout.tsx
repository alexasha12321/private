import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinScope — Investor Dashboard",
  description:
    "Track stocks, ETFs and market metrics powered by Yahoo Finance. A portfolio project showcasing real-time financial data.",
  keywords: ["stocks", "investor dashboard", "yahoo finance", "ETF", "portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-zinc-950 text-zinc-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
