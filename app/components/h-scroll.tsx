"use client";

import { useLayoutEffect, useRef } from "react";
import type React from "react";

// Em telas grandes a seção fica fixa e a rolagem vertical empurra os cards para o lado.
// Abaixo de 1024 px continua a grade normal.
const HEADER = 56;
export function HScroll({ children, rows: rowCount = 2, reverse = false, timeline = false, top }: { children: React.ReactNode; rows?: number; reverse?: boolean; timeline?: boolean; top?: React.ReactNode }) {
  // reverse: a ordem não muda, mas a faixa começa pela ponta direita e a rolagem move os itens para a direita
  const sgn = reverse ? -1 : 1;
  const outer = useRef<HTMLDivElement>(null);
  const rowEls = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const items = Array.isArray(children) ? (children as React.ReactNode[]) : [children];
  const per = Math.ceil(items.length / rowCount);
  const rows = Array.from({ length: rowCount }, (_, i) => items.slice(i * per, (i + 1) * per)).filter((r) => r.length);

  useLayoutEffect(() => {
    const o = outer.current!;
    const els = rowEls.current.filter(Boolean) as HTMLDivElement[];
    const b = bar.current!;
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dists: number[] = [];
    // nós da linha do tempo: posição de cada um dentro da fileira
    let nodes: HTMLElement[][] = [];
    let nodeX: number[][] = [];
    // itens que sobem conforme entram na tela (data-rise): posição de cada um dentro da fileira
    let rises: HTMLElement[][] = [];
    let riseX: number[][] = [];
    let dist = 0;
    let target = 0;
    let cur = 0;
    let raf = 0;

    // cada fileira é um carrossel: anda a própria distância e chega ao fim junto com a outra
    const paint = () => {
      const p = dist ? cur / dist : 0;
      els.forEach((el, i) => (el.style.transform = `translate3d(${-(reverse ? 1 - p : p) * (dists[i] ?? 0)}px,0,0)`));
      b.style.transform = `scaleX(${p})`;
      // cada card sobe e aparece em função da rolagem, à medida que se aproxima da tela
      const vw = window.innerWidth;
      rises.forEach((list, i) => {
        const tx = -(reverse ? 1 - p : p) * (dists[i] ?? 0);
        list.forEach((n, k) => {
          const t = reduced ? 1 : Math.min(1, Math.max(0, (vw - (riseX[i][k] + tx)) / (vw * 0.24)));
          const e = 1 - Math.pow(1 - t, 3);
          n.style.transform = `translate3d(0,${(1 - e) * 200}px,0)`;
          n.style.opacity = String(Math.min(1, t * 2.2));
        });
      });
      // a linha do tempo se desenha: a ponta vai do primeiro nó até o fim da faixa, junto com a rolagem
      nodes.forEach((list, i) => {
        if (!list.length) return;
        const n0 = nodeX[i][0];
        const tip = n0 + (window.innerWidth - n0) * p + p * (dists[i] ?? 0);
        els[i].style.setProperty("--draw", `${Math.max(0, tip - n0)}px`);
        list.forEach((n, k) => (nodeX[i][k] <= tip + 1 ? n.setAttribute("data-on", "") : n.removeAttribute("data-on")));
      });
    };
    const step = () => {
      raf = 0;
      cur += (target - cur) * (reduced ? 1 : 0.14);
      if (Math.abs(target - cur) < 0.5) cur = target;
      paint();
      if (cur !== target) raf = requestAnimationFrame(step);
    };
    const compute = () => {
      if (!mq.matches) return;
      target = Math.min(dist, Math.max(0, HEADER - o.getBoundingClientRect().top));
      if (!raf) raf = requestAnimationFrame(step);
    };
    const measure = () => {
      if (!mq.matches) {
        o.style.removeProperty("--sh");
        els.forEach((el) => (el.style.transform = ""));
        b.style.transform = "";
        dists = [];
        nodes = [];
        nodeX = [];
        rises.forEach((list) => list.forEach((n) => ((n.style.transform = ""), (n.style.opacity = ""))));
        rises = [];
        riseX = [];
        dist = target = cur = 0;
        return;
      }
      dists = els.map((el) => Math.max(0, el.offsetWidth - window.innerWidth));
      nodes = els.map((el) => Array.from(el.querySelectorAll<HTMLElement>("[data-node]")));
      rises = els.map((el) => Array.from(el.querySelectorAll<HTMLElement>("[data-rise]")));
      riseX = rises.map((list, i) => {
        // mede sem o efeito de subida aplicado, só a posição horizontal
        const r = els[i].getBoundingClientRect();
        return list.map((n) => n.getBoundingClientRect().left - r.left);
      });
      nodeX = nodes.map((list, i) => {
        const r = els[i].getBoundingClientRect();
        return list.map((n) => {
          const b2 = n.getBoundingClientRect();
          return b2.left + b2.width / 2 - r.left;
        });
      });
      dist = Math.max(0, ...dists);
      o.style.setProperty("--sh", `${dist + window.innerHeight - HEADER}px`);
      compute();
      paint();
    };

    // Arrastar: mover o mouse na horizontal muda a rolagem da página, e a fileira segue o cursor
    const f = frame.current!;
    const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
    const progress = () => (dist ? clamp01((HEADER - o.getBoundingClientRect().top) / dist) : 0);
    const goTo = (p: number) => {
      const start = window.scrollY + o.getBoundingClientRect().top - HEADER;
      window.scrollTo({ top: start + p * dist, behavior: "instant" });
    };
    const onDown = (e: PointerEvent) => {
      if (!mq.matches || dist === 0 || e.button !== 0) return;
      const row = els.findIndex((el) => el.contains(e.target as Node));
      if (row < 0) return;
      const x0 = e.clientX;
      const p0 = progress();
      const span = dists[row] || dist;
      let moved = false;
      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - x0;
        if (!moved && Math.abs(dx) < 6) return;
        if (!moved) {
          moved = true;
          f.setAttribute("data-dragging", "");
        }
        goTo(clamp01(p0 - (sgn * dx) / span));
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        f.removeAttribute("data-dragging");
        if (moved) {
          // depois de arrastar, o clique que vem junto não abre o card
          const block = (ev: Event) => {
            ev.stopPropagation();
            ev.preventDefault();
          };
          f.addEventListener("click", block, { capture: true, once: true });
          setTimeout(() => f.removeEventListener("click", block, { capture: true }), 0);
        }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };
    const onDragStart = (e: Event) => mq.matches && e.preventDefault();
    // Tab em um card fora da tela leva a fileira até ele
    const onFocus = (e: FocusEvent) => {
      if (!mq.matches || dist === 0) return;
      f.scrollLeft = 0;
      const t = e.target as HTMLElement;
      const row = els.findIndex((el) => el.contains(t));
      if (row < 0) return;
      const r = t.getBoundingClientRect();
      const margin = window.innerWidth * 0.1;
      const delta = r.left < margin ? r.left - margin : r.right > window.innerWidth - margin ? r.right - (window.innerWidth - margin) : 0;
      if (delta) goTo(clamp01(progress() + (sgn * delta) / (dists[row] || dist)));
    };
    f.addEventListener("pointerdown", onDown);
    f.addEventListener("dragstart", onDragStart);
    f.addEventListener("focusin", onFocus);

    measure();
    const ro = new ResizeObserver(measure);
    els.forEach((el) => ro.observe(el));
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
      f.removeEventListener("pointerdown", onDown);
      f.removeEventListener("dragstart", onDragStart);
      f.removeEventListener("focusin", onFocus);
      o.style.removeProperty("--sh");
      els.forEach((el) => (el.style.transform = ""));
    };
  }, [reverse, sgn]);

  return (
    <div ref={outer} className="relative mt-4 lg:h-[var(--sh,auto)]">
      <div ref={frame} className="lg:sticky lg:top-14 lg:flex lg:h-[calc(100vh-3.5rem)] lg:cursor-grab lg:flex-col lg:justify-center lg:overflow-hidden lg:[touch-action:pan-y]">
        {top}
        <div className="mx-auto grid w-full max-w-[1040px] gap-3 px-5 sm:px-6 md:grid-cols-2 lg:mx-0 lg:flex lg:w-full lg:max-w-none lg:flex-col lg:items-start lg:gap-4 lg:px-0">
          {rows.map((row, i) => (
            <div
              key={i}
              ref={(el) => {
                rowEls.current[i] = el;
              }}
              className={`contents lg:flex ${timeline ? "lg:relative lg:pt-14" : ""} lg:w-max lg:gap-4 lg:pr-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] lg:pl-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] lg:will-change-transform`}
            >
              {timeline && (
                <>
                  <span aria-hidden className="pointer-events-none absolute top-[21px] right-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] left-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] hidden h-px bg-white/12 lg:block" />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-[20px] left-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] hidden h-[3px] rounded-full bg-gradient-to-r from-success/10 to-success shadow-[0_0_14px_rgba(0,201,114,0.55)] lg:block"
                    style={{ width: "var(--draw, 0px)" }}
                  />
                </>
              )}
              {row}
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-6 hidden px-[max(1.5rem,calc((100vw-1040px)/2+1.5rem))] lg:block" aria-hidden>
          <div className="h-px w-full bg-white/10">
            <span ref={bar} className={`block h-px bg-ink ${reverse ? "origin-right" : "origin-left"}`} style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

