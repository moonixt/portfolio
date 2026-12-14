"use client";

// Mock da área de trabalho da Hermina, copiado da landing (apps/site/app/_components/workspace-demo).
// No card, a demo é desenhada na largura de desktop (960px) e reduzida com transform: scale para caber;
// na página de detalhe, ela ocupa a largura toda e dá para trocar de cena.

import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/locale";
import { WorkspaceDemo } from "./WorkspaceDemo";
import theme from "./theme.module.css";

const base = 960;

export function HerminaWorkspace({ locale, fit = false }: { locale: Locale; fit?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 0, height: 0 });

  useLayoutEffect(() => {
    const box = outer.current;
    const demo = inner.current;
    if (!fit || !box || !demo) return;
    const measure = () => {
      const scale = Math.min(1, box.clientWidth / base);
      setSize({ scale, height: demo.offsetHeight * scale });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(demo);
    measure();
    return () => observer.disconnect();
  }, [fit]);

  if (!fit) {
    // na página de detalhe, cliques na demo não devem fechar nem reabrir o card
    return (
      <div className={theme.theme} onClick={(e) => e.stopPropagation()}>
        <WorkspaceDemo language={locale} />
      </div>
    );
  }
  return (
    <div ref={outer} className={`${theme.theme} ${theme.fit}`} style={{ height: size.height || undefined }}>
      <div
        ref={inner}
        className={theme.inner}
        style={{ transform: `scale(${size.scale})`, visibility: size.scale ? undefined : "hidden" }}
      >
        <WorkspaceDemo language={locale} />
      </div>
    </div>
  );
}
