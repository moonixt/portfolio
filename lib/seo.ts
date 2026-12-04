import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";

const SITE = "https://derekw.artificialmanufactory.com";

const copy = {
  pt: {
    title: "Derek Willian — Full stack e infraestrutura de agentes",
    description:
      "Portfólio de Derek Willian, engenheiro de software full stack em São Paulo: React, Next.js, FastAPI, C#/.NET e infraestrutura de agentes de IA. Hermina Cloud, Hermina, Deimos e Nova.",
  },
  en: {
    title: "Derek Willian — Full stack and agent infrastructure",
    description:
      "Portfolio of Derek Willian, a full-stack software engineer in São Paulo: React, Next.js, FastAPI, C#/.NET, and AI agent infrastructure. Hermina Cloud, Hermina, Deimos, and Nova.",
  },
} as const;

export function pageMetadata(locale: Locale): Metadata {
  const t = copy[locale];
  const url = locale === "en" ? `${SITE}/en` : `${SITE}/`;
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE}/`,
        en: `${SITE}/en`,
        "x-default": `${SITE}/`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url,
      siteName: "Derek Willian",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      type: "website",
    },
  };
}
