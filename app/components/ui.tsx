import type { ReactNode } from "react";

// Coluna central estreita, como no design system (Grok Build)
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1040px] px-5 sm:px-6 ${className}`}>{children}</div>;
}

// Cabeçalho de seção: traço + linha, rótulo pequeno, título e apoio
export function SectionHead({
  label,
  title,
  sub,
  aside,
}: {
  label: string;
  title: string;
  sub?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="relative border-t border-white/8 pt-5">
      <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
      <p className="text-[12px] text-muted">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-6">
        <h2 className="text-[26px] leading-tight font-medium tracking-[-0.02em] sm:text-[30px]">{title}</h2>
        {aside ? <div className="hidden flex-none pb-1 sm:block">{aside}</div> : null}
      </div>
      {sub ? <p className="mt-3 max-w-[46ch] text-[14px] leading-6 text-muted">{sub}</p> : null}
    </div>
  );
}

export function Pill({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
        solid ? "bg-white text-bg hover:bg-white/90" : "border border-white/12 text-ink hover:border-white/30"
      }`}
    >
      {children}
    </a>
  );
}
