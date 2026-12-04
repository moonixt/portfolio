import { ArticlesSection } from "@/app/components/articles-section";
import { Activity } from "@/app/components/activity";
import { Contact } from "@/app/components/contact";
import { Hero } from "@/app/components/hero";
import { Resume } from "@/app/components/resume";
import { SiteHeader } from "@/app/components/site-header";
import { ToolsSection } from "@/app/components/tools-section";
import { WorkSection } from "@/app/components/work-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WorkSection />
        <Activity />
        <Resume />
        <ArticlesSection />
        <ToolsSection />
      </main>
      <Contact />
    </>
  );
}
