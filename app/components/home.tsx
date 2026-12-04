import type { Locale } from "@/lib/locale";
import { Activity } from "@/app/components/activity";
import { ArticlesSection } from "@/app/components/articles-section";
import { Contact } from "@/app/components/contact";
import { Hero } from "@/app/components/hero";
import { Resume } from "@/app/components/resume";
import { SiteHeader } from "@/app/components/site-header";
import { ToolsSection } from "@/app/components/tools-section";
import { WorkSection } from "@/app/components/work-section";

export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <Hero locale={locale} />
        <WorkSection locale={locale} />
        <Activity locale={locale} />
        <Resume locale={locale} />
        <ArticlesSection locale={locale} />
        <ToolsSection locale={locale} />
      </main>
      <Contact locale={locale} />
    </>
  );
}
