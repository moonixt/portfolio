import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Derek Willian",
  description: "404 — Derek Willian",
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-24">
      <div className="max-w-md text-center">
        <p className="text-[12px] tracking-[0.08em] text-muted">404</p>
        <h1 className="mt-4 text-[2.2rem] leading-none font-medium tracking-[-0.035em] sm:text-[3rem]">
          <span data-locale-slot="pt">Página não encontrada</span>
          <span data-locale-slot="en">Page not found</span>
        </h1>
        <p className="mt-4 text-[15px] leading-6 text-muted">
          <span data-locale-slot="pt">Esse endereço não existe.</span>
          <span data-locale-slot="en">This address does not exist.</span>
        </p>
        <div className="mt-8">
          <Link
            data-locale-slot="pt"
            href="/"
            className="inline-flex h-8 items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-bg hover:bg-white/90"
          >
            Ir para o início
          </Link>
          <Link
            data-locale-slot="en"
            href="/en"
            className="inline-flex h-8 items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-bg hover:bg-white/90"
          >
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
