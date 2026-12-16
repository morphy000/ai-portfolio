import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Дмитрий — AI-инженер & Python-разработчик",
  description:
    "Портфолио AI-инженера: доказательные RAG-системы, автономные пайплайны Wildberries API, B2B AI-агенты и кроссплатформенные продукты.",
  openGraph: {
    title: "Дмитрий — AI-инженер & Python-разработчик",
    description:
      "Ономастикон, WB LeakGuard, ARGUS, HemoDay — реальные AI-системы и автоматизация в продакшене.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#09090b] text-[#f4f4f6] antialiased">
        {children}
      </body>
    </html>
  );
}
