"use client";

import { useEffect, useRef } from "react";
import data from "@/lib/github-activity.json";
import { CountUp } from "@/app/components/count-up";
import { Wrap } from "@/app/components/ui";
import type { Locale } from "@/lib/locale";
import { intlLocale } from "@/lib/locale";
import { messages } from "@/lib/messages";

const level = (n: number) => (n === 0 ? 0 : n < 4 ? 1 : n < 10 ? 2 : n < 25 ? 3 : 4);
const SHADE = ["bg-white/[0.06]", "bg-success/25", "bg-success/45", "bg-success/70", "bg-success"];

export function Activity({ locale }: { locale: Locale }) {
  const t = messages[locale].activity;
  const nf = new Intl.NumberFormat(intlLocale(locale));
  const root = useRef<HTMLDivElement>(null);
  // as barras e o calendário aparecem quando a seção entra na tela
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.in = "";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "";
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const total = data.years.reduce((a, y) => a + y.total, 0);
  const max = Math.max(...data.years.map((y) => y.total));
  const first = data.years[0];
  const last = data.years[data.years.length - 1];

  // semanas começam no domingo: completa a primeira e a última para a grade ficar alinhada
  const weeks = data.heat.weeks.map((w, i, all) =>
    i === 0 ? [...Array<number | null>(7 - w.length).fill(null), ...w] : i === all.length - 1 ? [...w, ...Array<number | null>(7 - w.length).fill(null)] : w,
  );
  const start = new Date(data.heat.start + "T00:00:00");
  const monthAt: Record<number, string> = {};
  let lastMonth = "";
  weeks.forEach((_, wi) => {
    const d = new Date(start);
    d.setDate(d.getDate() + (wi === 0 ? 0 : wi * 7 - (7 - data.heat.weeks[0].length)));
    const m = t.months[d.getMonth()];
    if ((wi === 0 || d.getDate() <= 7) && m !== lastMonth) {
      monthAt[wi] = m;
      lastMonth = m;
    }
  });

  return (
    <section id="atividade" className="scroll-mt-20 pt-14 pb-6">
      <Wrap>
        <div className="relative border-t border-white/8 pt-4">
          <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
          <p className="text-[12px] text-muted">{t.label}</p>
        </div>
        <div ref={root} className="group/act mt-8">
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
            <div>
              <p className="text-[56px] leading-none font-medium tracking-[-0.04em] sm:text-[72px]"><CountUp to={total} locale={locale} duration={2200} /></p>
              <p className="mt-3 max-w-[30ch] text-[15px] leading-[1.5] text-muted">
                {t.summary(String(first.year), String(last.year), nf.format(first.total), nf.format(last.total), String(last.year))}
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-muted">
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-success" /> {t.publicRepos}
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 overflow-hidden rounded-sm bg-success"><span className="block h-full w-full bg-black/45" /></span> {t.privateRepos}
                </li>
              </ul>
            </div>
            <ul className="flex h-[260px] items-end gap-3 sm:gap-5" role="img" aria-label={t.byYear(data.years.map((y) => `${y.year}: ${nf.format(y.total)}`).join(", "))}>
              {data.years.map((y, i) => {
                const h = Math.max(2, (y.total / max) * 100);
                const priv = y.total ? (y.private / y.total) * 100 : 0;
                return (
                  <li key={y.year} className="flex h-full min-w-0 flex-1 flex-col justify-end">
                    <CountUp to={y.total} locale={locale} duration={1400} delay={i * 120} className="mb-2 text-[13px] font-medium tabular-nums" />
                    <div
                      className="origin-bottom scale-y-0 overflow-hidden rounded-t-md bg-success transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[in]/act:scale-y-100"
                      style={{ height: `${h}%`, transitionDelay: `${i * 90}ms` }}
                    >
                      <div className="w-full bg-black/45" style={{ height: `${priv}%` }} />
                    </div>
                    <span className="mt-2 text-[12px] text-muted tabular-nums">{y.year}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-12">
            <p className="text-[12px] text-muted">{t.daily(String(last.year))}</p>
            <div className="mt-3 overflow-x-auto pb-2">
              <div className="w-max">
                <div className="mb-1 flex gap-[3px] text-[10px] text-muted" aria-hidden>
                  {weeks.map((_, wi) => (
                    <span key={wi} className="w-[12px] overflow-visible whitespace-nowrap">
                      {monthAt[wi] ?? ""}
                    </span>
                  ))}
                </div>
                <div className="flex gap-[3px]" role="img" aria-label={t.calendar(String(last.year))}>
                  {weeks.map((w, wi) => (
                    <div key={wi} className="flex flex-col gap-[3px]">
                      {w.map((n, di) =>
                        n === null ? (
                          <span key={di} className="h-[12px] w-[12px]" />
                        ) : (
                          <span
                            key={di}
                            title={t.cell(n)}
                            className={`h-[12px] w-[12px] scale-50 rounded-[3px] opacity-0 transition-[transform,opacity] duration-500 group-data-[in]/act:scale-100 group-data-[in]/act:opacity-100 ${SHADE[level(n)]}`}
                            style={{ transitionDelay: `${wi * 14}ms` }}
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-[12px] text-muted">
              {t.footnote(new Date(data.fetched + "T00:00:00").toLocaleDateString(intlLocale(locale)), String(last.year))}
            </p>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
