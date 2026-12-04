import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Derek Willian — Full stack e infraestrutura de agentes",
  description:
    "Portfólio de Derek Willian, engenheiro de software full stack em São Paulo: React, Next.js, FastAPI, C#/.NET e infraestrutura de agentes de IA. Hermina Cloud, Hermina, Deimos e Nova.",
};

export const viewport: Viewport = {
  themeColor: "#131211",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink">{children}</body>
    </html>
  );
}
