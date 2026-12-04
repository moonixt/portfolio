import { Pill, Wrap } from "@/app/components/ui";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { profile } from "@/lib/work";

export function Contact({ locale }: { locale: Locale }) {
  const t = messages[locale].contact;
  return (
    <footer id="contato" className="scroll-mt-20 pt-24 pb-10">
      <Wrap>
        <div className="relative border-t border-white/8 pt-6">
          <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
          <div>
            <p className="text-[15px] font-semibold tracking-tight">Derek Willian</p>
            <p className="mt-3 text-[13px] leading-5 text-muted">
              {t.line(profile.city)}
            </p>
            <div className="mt-5 flex gap-2">
              <Pill href={`mailto:${profile.email}`} solid>
                {t.cta}
              </Pill>
              <Pill href={profile.linkedin}>LinkedIn</Pill>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-5 text-[12px] text-muted sm:flex-row sm:justify-between">
          <span>© {profile.name}</span>
          <span>{profile.email}</span>
        </div>
      </Wrap>
    </footer>
  );
}
