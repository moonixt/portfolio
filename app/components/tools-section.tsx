"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import { siClaudecode, siCursor, siDeepseek } from "simple-icons";
import { Wrap } from "@/app/components/ui";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";

type Tool = {
  name: string;
  /** posição do centro, em % do palco */
  x: number;
  y: number;
  size: number;
  logo: { path: string; color: string } | { src: string; cover?: boolean; full?: boolean };
  float: [number, number, number, number]; // dx, dy, duração, atraso
};

const TOOLS: Tool[] = [
  { name: "Cursor", x: 56, y: 17, size: 84, logo: { path: siCursor.path, color: "#f5f5f4" }, float: [4, -10, 7, 0] },
  { name: "OpenBot", x: 12, y: 39, size: 76, logo: { src: "/icons/openbot.webp", cover: true }, float: [-5, 8, 8, 1.2] },
  { name: "Claude Code", x: 47, y: 51, size: 68, logo: { path: siClaudecode.path, color: `#${siClaudecode.hex}` }, float: [6, 6, 6.5, 0.6] },
  { name: "Codex", x: 86, y: 54, size: 80, logo: { src: "/icons/codex.svg" }, float: [-4, -9, 7.5, 1.8] },
  { name: "Grok Bot", x: 80, y: 86, size: 74, logo: { src: "/icons/grok-bot.svg", full: true }, float: [-6, -8, 8.5, 0.9] },
  { name: "DeepSeek", x: 34, y: 86, size: 72, logo: { path: siDeepseek.path, color: `#${siDeepseek.hex}` }, float: [7, -6, 9, 0.3] },
];

export function ToolsSection({ locale }: { locale: Locale }) {
  const t = messages[locale].tools;
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="ferramentas" className="scroll-mt-20 pt-24 pb-24">
      <Wrap>
        <div className="relative border-t border-white/8 pt-4">
          <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
          <p className="text-[12px] text-muted">{t.label}</p>
        </div>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-16">
          <div>
            <h2 className="max-w-[14ch] text-[2.4rem] leading-[1.04] font-medium tracking-[-0.035em] sm:text-[3.4rem]">{t.headline}</h2>
            <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.6] text-muted">
              {t.body}
            </p>
          </div>
          <div ref={stage} className="group/t relative mx-auto h-[380px] w-full max-w-[460px]" role="list" aria-label={t.aria}>
            {/* detalhes soltos, como na referência */}
            <span aria-hidden className="absolute top-[12%] left-[26%] h-2.5 w-2.5 rounded-full bg-[#e5338a]" />
            <span aria-hidden className="absolute top-[9%] left-[29%] h-1 w-1 rounded-full bg-[#e5338a]" />
            <svg aria-hidden viewBox="0 0 120 30" className="absolute top-[17%] left-[28%] h-8 w-[90px] text-white/25" fill="none">
              <path d="M2 4 C 30 24, 70 24, 118 12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
            </svg>
            <div
              aria-hidden
              className="absolute top-[3%] right-[-2%] origin-bottom-left scale-75 rounded-full bg-[#1677ff] px-3.5 py-1.5 text-[12px] whitespace-nowrap text-white opacity-0 transition-all delay-[900ms] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[in]/t:scale-100 group-data-[in]/t:opacity-100"
            >
              {t.bubble}
            </div>
            {TOOLS.map((t, i) => (
              <div
                key={t.name}
                role="listitem"
                aria-label={t.name}
                style={{ left: `${t.x}%`, top: `${t.y}%`, width: t.size, height: t.size, marginLeft: -t.size / 2, marginTop: -t.size / 2, transitionDelay: `${150 + i * 110}ms` } as React.CSSProperties}
                className="absolute scale-50 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[in]/t:scale-100 group-data-[in]/t:opacity-100"
              >
                <div
                  style={{ "--fx": `${t.float[0]}px`, "--fy": `${t.float[1]}px`, "--fd": `${t.float[2]}s`, "--fl": `${t.float[3]}s` } as React.CSSProperties}
                  className="float group/c relative flex h-full w-full items-center justify-center rounded-full border-[3px] border-[#2b2926] bg-[#171614] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
                >
                  <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full">
                    {"path" in t.logo ? (
                      <svg viewBox="0 0 24 24" aria-hidden className="h-[54%] w-[54%]" fill={t.logo.color}>
                        <path d={t.logo.path} />
                      </svg>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.logo.src} alt="" aria-hidden draggable={false} className={t.logo.cover ? "h-full w-full object-cover" : t.logo.full ? "h-[62%] w-[62%]" : "h-[54%] w-[54%]"} />
                    )}
                  </span>
                  <span className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full bg-white/8 px-2.5 py-0.5 text-[11px] whitespace-nowrap text-ink/80 opacity-0 transition-opacity group-hover/c:opacity-100">
                    {t.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}
