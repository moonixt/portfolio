"use client";

import { useEffect, useRef } from "react";
import type React from "react";

export type Panel = {
  id: string;
  icon: "stripes" | "grid" | "rings";
  title: string;
  kicker: string;
  accent: string;
  children: React.ReactNode;
};

function Mark({ kind }: { kind: Panel["icon"] }) {
  const id = `m-${kind}`;
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11 md:h-12 md:w-12" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <defs>
        <clipPath id={id}>
          <circle cx="32" cy="32" r="29" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="29" />
      <g clipPath={`url(#${id})`}>
        {kind === "stripes" && [-24, -8, 8, 24, 40].map((o) => <line key={o} x1={o} y1="64" x2={o + 64} y2="0" />)}
        {kind === "grid" && (
          <>
            {[16, 32, 48].map((o) => (
              <g key={o}>
                <line x1={o} y1="0" x2={o} y2="64" />
                <line x1="0" y1={o} x2="64" y2={o} />
              </g>
            ))}
          </>
        )}
        {kind === "rings" && [8, 17, 26].map((r) => <circle key={r} cx="32" cy="32" r={r} />)}
      </g>
    </svg>
  );
}

// Painéis grandes que se empilham ao rolar: o seguinte sobe por cima, o anterior recua e escurece.
// O texto de cada painel aparece em sequência quando ele entra na tela.
export function StackPanels({ panels }: { panels: Panel[] }) {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    els.forEach((el) => (reduced ? (el.dataset.in = "") : io.observe(el)));
    if (reduced) return () => io.disconnect();

    let raf = 0;
    const tick = () => {
      raf = 0;
      const desktop = window.innerWidth >= 1024;
      els.forEach((el, i) => {
        const inner = el.firstElementChild as HTMLElement;
        const next = els[i + 1];
        if (!desktop || !next) {
          inner.style.transform = "";
          inner.style.filter = "";
          return;
        }
        const top = el.getBoundingClientRect().top;
        const nt = next.getBoundingClientRect().top;
        const h = el.offsetHeight;
        const t = Math.min(1, Math.max(0, 1 - (nt - top) / (h + 24)));
        inner.style.transform = `scale(${1 - 0.06 * t})`;
        inner.style.filter = `brightness(${1 - 0.55 * t})`;
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">
      {panels.map((p, i) => (
        <section
          key={p.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          style={{ top: `calc(4.5rem + ${i * 14}px)` }}
          className={`group/p lg:sticky ${i < panels.length - 1 ? "mb-6 lg:mb-[22vh]" : ""}`}
        >
          <div
            style={{ transformOrigin: "50% 0", "--c": p.accent } as React.CSSProperties}
            className="relative overflow-hidden rounded-[28px] border border-white/20 bg-bg p-6 will-change-transform md:p-9 lg:flex lg:h-[min(640px,calc(100vh-9rem))] lg:flex-col"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(55% 70% at 100% 0%, color-mix(in srgb, ${p.accent} 16%, transparent), transparent 70%), radial-gradient(40% 50% at 0% 100%, color-mix(in srgb, ${p.accent} 8%, transparent), transparent 70%)` }}
            />
            <div className="relative flex items-center justify-between gap-4 translate-y-4 opacity-0 transition-all duration-700 ease-out group-data-[in]/p:translate-y-0 group-data-[in]/p:opacity-100" style={{ color: p.accent }}>
              <div className="flex items-center gap-4">
                <Mark kind={p.icon} />
                <span className="text-[12px] font-semibold tracking-[0.1em] text-muted">{p.kicker}</span>
              </div>
              <span className="text-[12px] tabular-nums text-muted">
                {String(i + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="relative mt-5 translate-y-6 text-[40px] leading-[1.02] font-normal tracking-[-0.035em] opacity-0 transition-all delay-100 duration-700 ease-out group-data-[in]/p:translate-y-0 group-data-[in]/p:opacity-100 md:text-[60px]">
              {p.title}
            </h3>
            <div className="relative mt-7 min-h-0 flex-1">{p.children}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
