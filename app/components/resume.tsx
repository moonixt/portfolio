import type React from "react";
import { JobCards } from "@/app/components/job-cards";
import { StackPanels } from "@/app/components/stack-panels";
import { Wrap } from "@/app/components/ui";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { resumeFor, studyYears } from "@/lib/resume";
import { readable, techIcons } from "@/lib/tech-icons";

// Ícones próprios (traço simples), um por tipo de trabalho. Não são logos das empresas.
function Label({ children }: { children: string }) {
  return (
    <div className="relative border-t border-white/8 pt-4">
      <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
      <p className="text-[12px] text-muted">{children}</p>
    </div>
  );
}

// aparece em sequência quando o painel entra na tela (group/p recebe data-in)
const RV = "translate-y-5 opacity-0 transition-all duration-700 ease-out group-data-[in]/p:translate-y-0 group-data-[in]/p:opacity-100";
const PALETTE = ["#00c972", "#60a5fa", "#f472b6", "#fb923c", "#a78bfa", "#38bdf8", "#facc15"];
const PROVIDER: Record<string, string> = { "Red Hat": "#ee3b3b", "AWS Academy": "#ff9900" };

function FormacaoPanel({ locale }: { locale: Locale }) {
  const { education } = resumeFor(locale);
  const { from, to } = studyYears;
  const completed = messages[locale].resume.completed;
  return (
    <div className="grid h-full grid-cols-1">
      <div className="flex min-w-0 flex-col justify-between gap-6">
        <div className={RV} style={{ transitionDelay: "200ms" }}>
          <p className="flex items-baseline gap-2 text-[44px] leading-none font-light tracking-[-0.05em] tabular-nums sm:gap-4 sm:text-[72px] md:text-[104px]">
            <span className="text-ink/35">{from}</span>
            <span aria-hidden className="text-[24px] text-ink/30 sm:text-[36px]">→</span>
            <span>{to}</span>
          </p>
          <div className="mt-5 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-0 rounded-full bg-[#a78bfa] transition-[width] delay-500 duration-[1600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[in]/p:w-full" />
            </div>
            <span className="rounded-full border border-[#a78bfa66] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#a78bfa]">{completed}</span>
          </div>
        </div>
        <div className={RV} style={{ transitionDelay: "320ms" }}>
          <p className="text-[26px] leading-[1.15] font-medium tracking-[-0.02em] md:text-[32px]">{education.degree}</p>
          <p className="mt-2 text-[16px] text-ink/70">{education.school}</p>
        </div>
      </div>
    </div>
  );
}

function TechMark({ name }: { name: string }) {
  const ic = techIcons[name.toLowerCase()];
  if (!ic) return <span aria-hidden className="h-1 w-1 flex-none rounded-full bg-white/30" />;
  if ("src" in ic) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={ic.src} alt="" aria-hidden className="h-3.5 w-3.5 flex-none" draggable={false} />;
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-3.5 w-3.5 flex-none" fill={readable(ic.color)}>
      <path d={ic.path} />
    </svg>
  );
}

function StackGrid({ locale }: { locale: Locale }) {
  const { skills } = resumeFor(locale);
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:h-full lg:grid-cols-4 lg:grid-rows-2">
      {skills.map((g, i) => {
        const c = PALETTE[i % PALETTE.length];
        return (
          <li
            key={g.group}
            style={{ transitionDelay: `${200 + i * 80}ms`, "--c": c } as React.CSSProperties}
            className={`${RV} group/s relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[color:var(--c)] ${skills.length % 4 === 3 && i === skills.length - 1 ? "lg:col-span-2" : ""}`}
          >
            <span aria-hidden className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover/s:opacity-50" style={{ background: c }} />
            <p className="relative flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
              {g.group.toUpperCase()}
            </p>
            <ul className="relative mt-3 flex flex-wrap content-start gap-1.5">
              {g.items.split(", ").map((t) => (
                <li key={t} className="flex items-center gap-1.5 rounded-full border border-white/12 py-0.5 pr-2.5 pl-2 text-[12.5px] text-ink/90">
                  <TechMark name={t} />
                  {t}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

function CertsPanel({ locale }: { locale: Locale }) {
  const { certs, languages } = resumeFor(locale);
  const heading = messages[locale].resume.languages;
  return (
    <div className="flex h-full flex-col gap-6">
      <ul className="grid gap-3 md:grid-cols-3">
        {certs.map((c, i) => {
          const col = PROVIDER[c.by] ?? "#60a5fa";
          return (
            <li key={c.items} style={{ transitionDelay: `${200 + i * 100}ms` }} className={`${RV} relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5`}>
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: col }} />
              <span aria-hidden className="pointer-events-none absolute -right-8 -bottom-10 h-28 w-28 rounded-full opacity-20 blur-2xl" style={{ background: col }} />
              <p className="text-[12px] text-muted">{c.when}</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] [&_img]:h-7 [&_img]:w-7 [&_svg]:h-6 [&_svg]:w-6">
                  <TechMark name={c.by} />
                </span>
                <p className="text-[22px] leading-tight font-medium tracking-[-0.02em]">{c.by}</p>
              </div>
              <p className="mt-4 text-[14px] leading-[1.5] text-ink/75">{c.items}</p>
            </li>
          );
        })}
      </ul>
      <div className={`${RV} mt-auto`} style={{ transitionDelay: "560ms" }}>
        <p className="text-[12px] font-semibold tracking-[0.08em] text-muted">{heading}</p>
        <ul className="mt-3 grid gap-4 md:grid-cols-3">
          {languages.map((l, i) => (
            <li key={l.name}>
              <div className="flex items-baseline justify-between text-[15px]">
                <span>{l.name}</span>
                <span className="text-[12px] text-muted">{l.level}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full w-0 rounded-full bg-[#f472b6] transition-[width] duration-[1400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[in]/p:w-[var(--w)]"
                  style={{ "--w": `${l.score}%`, transitionDelay: `${700 + i * 150}ms` } as React.CSSProperties}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Resume({ locale }: { locale: Locale }) {
  const copy = resumeFor(locale);
  const t = messages[locale].resume;
  return (
    <section id="curriculo" className="scroll-mt-20 pt-20 pb-6">
      {/* cargos: carrossel horizontal de cards, igual ao dos projetos */}
      <JobCards
        locale={locale}
        top={<Wrap className="w-full lg:mb-8">
            <Label>{t.label}</Label>
            <div className="mt-8 mb-10 grid gap-6 lg:mb-0 lg:grid-cols-[1fr_560px] lg:gap-14">
              <h2 className="display text-[2.4rem] sm:text-[3.4rem]">{t.headline}</h2>
              <p className="text-[18px] leading-[1.6] text-ink/70 lg:pt-2 lg:text-[19px]">{copy.intro}</p>
            </div>
          </Wrap>
        }
      />

      <div className="pt-16 lg:pt-24">
        <StackPanels
          panels={[
            { id: "formacao", icon: "stripes", kicker: t.panels.education.kicker, accent: "#a78bfa", title: t.panels.education.title, children: <FormacaoPanel locale={locale} /> },
            { id: "stack", icon: "grid", kicker: t.panels.stack.kicker, accent: "#60a5fa", title: t.panels.stack.title, children: <StackGrid locale={locale} /> },
            { id: "certificacoes", icon: "rings", kicker: t.panels.certs.kicker, accent: "#f472b6", title: t.panels.certs.title, children: <CertsPanel locale={locale} /> },
          ]}
        />
      </div>
    </section>
  );
}
