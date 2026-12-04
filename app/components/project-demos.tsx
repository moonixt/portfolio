// Recortes de interface de cada projeto, feitos em código (sem iframe nem captura).

import type { Locale } from "@/lib/locale";

const win = "overflow-hidden rounded-xl border border-white/8 bg-bg";

const hermina = {
  pt: {
    label: "Agentes",
    names: ["Atendimento", "Financeiro", "Recrutador"],
    active: "Atendimento",
    user: "Vocês abrem no sábado?",
    bot: "Abrimos sim, das 9h às 13h. Quer que eu reserve um horário?",
    chips: ["persona: recepção", "LLM: OpenRouter", "cron: 08:00"],
  },
  en: {
    label: "Agents",
    names: ["Support", "Finance", "Recruiter"],
    active: "Support",
    user: "Are you open on Saturday?",
    bot: "Yes, 9am to 1pm. Want me to book a time?",
    chips: ["persona: front desk", "LLM: OpenRouter", "cron: 08:00"],
  },
};

export function HerminaDemo({ locale }: { locale: Locale }) {
  const t = hermina[locale];
  const agents = [
    { n: t.names[0], c: "bg-[var(--c)]" },
    { n: t.names[1], c: "bg-[var(--c)]" },
    { n: t.names[2], c: "bg-muted" },
  ];
  return (
    <div className={`${win} grid sm:grid-cols-[150px_1fr]`}>
      <div className="border-b border-white/8 p-3 sm:border-r sm:border-b-0">
        <p className="text-[11px] text-muted">{t.label}</p>
        <ul className="mt-2 space-y-1">
          {agents.map((a, i) => (
            <li key={a.n} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] ${i === 0 ? "bg-white/8 text-ink" : "text-muted"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${a.c}`} />
              {a.n}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="text-ink">{t.active}</span>
          <span className="rounded-full border border-white/10 px-2 py-0.5">container · read-only</span>
        </div>
        <div className="mt-3 space-y-2">
          <p className="msg-land ml-auto w-fit max-w-[85%] rounded-lg bg-white/6 px-3 py-2 text-[12px] text-ink">
            {t.user}
          </p>
          <p className="msg-land max-w-[90%] text-[12px] leading-5 text-ink/80" style={{ animationDelay: "0.9s" }}>
            {t.bot}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px] text-muted">
          {t.chips.map((chip) => (
            <span key={chip} className="rounded-md border border-white/8 px-2 py-1">{chip}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const lynxky = {
  pt: {
    tags: "Tags",
    items: ["#ideias", "#estudos", "#trabalho"],
    title: "# Roteiro da semana",
    done: "- [x] revisar PRs",
    todo: "- [ ] **deploy** da v2",
    sync: "● sincronizado",
  },
  en: {
    tags: "Tags",
    items: ["#ideas", "#study", "#work"],
    title: "# Week plan",
    done: "- [x] review PRs",
    todo: "- [ ] ship v2",
    sync: "● synced",
  },
};

export function LynxkyDemo({ locale }: { locale: Locale }) {
  const t = lynxky[locale];
  return (
    <div className={`${win} grid grid-cols-[96px_1fr]`}>
      <div className="border-r border-white/8 p-2.5 text-[11px]">
        <p className="text-muted">{t.tags}</p>
        {t.items.map((tag, i) => (
          <p key={tag} className={`mt-1.5 rounded px-1.5 py-0.5 ${i === 0 ? "bg-white/8 text-ink" : "text-muted"}`}>
            {tag}
          </p>
        ))}
      </div>
      <div className="p-3 font-mono text-[11px] leading-5">
        <p className="text-ink">{t.title}</p>
        <p className="text-muted">{t.done}</p>
        <p className="text-muted">
          {t.todo}<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
        </p>
        <p className="mt-2 flex gap-1.5 font-sans text-[10px]">
          <span className="rounded-full bg-white/6 px-2 py-0.5 text-ink">PDF</span>
          <span className="rounded-full bg-white/6 px-2 py-0.5 text-ink">TXT</span>
          <span className="rounded-full px-2 py-0.5 text-[var(--c)]">{t.sync}</span>
        </p>
      </div>
    </div>
  );
}

const lens = {
  pt: {
    live: "Legenda ao vivo",
    dir: "● EN → PT",
    source: "the gradient tells us which direction lowers the loss",
    line: "o gradiente mostra qual direção reduz a perda",
    explain: "Explicação",
    term: "Gradiente descendente:",
    body: " o modelo ajusta os pesos no sentido que diminui o erro, um pequeno passo por vez.",
  },
  en: {
    live: "Live caption",
    dir: "● PT → EN",
    source: "o gradiente mostra qual direção reduz a perda",
    line: "the gradient tells us which direction lowers the loss",
    explain: "Explanation",
    term: "Gradient descent:",
    body: " the model nudges its weights in the direction that lowers the error, one small step at a time.",
  },
};

export function ListenLensDemo({ locale }: { locale: Locale }) {
  const t = lens[locale];
  return (
    <div className="space-y-2">
      <div className="rounded-xl border border-white/10 bg-black/70 px-3 py-2.5 backdrop-blur">
        <p className="flex justify-between text-[10px] text-muted">
          <span>{t.live}</span>
          <span className="text-[var(--c)]">{t.dir}</span>
        </p>
        <p className="mt-1 text-[12px] text-ink/60">{t.source}</p>
        <p className="mt-0.5 text-[13px] text-ink">{t.line}</p>
      </div>
      <div className={`${win} p-3`}>
        <p className="text-[11px] text-muted">{t.explain}</p>
        <p className="mt-1 text-[12px] leading-5 text-ink/85">
          <span className="text-ink">{t.term}</span>
          {t.body}
        </p>
      </div>
    </div>
  );
}

const scraper = {
  pt: {
    found: "[INF] urls.jsonl · descoberta concluída",
    spider: "[scrapy] spider aberto: page",
    host: "https://exemplo.com",
  },
  en: {
    found: "[INF] urls.jsonl · discovery finished",
    spider: "[scrapy] spider opened: page",
    host: "https://example.com",
  },
};

export function ScraperDemo({ locale }: { locale: Locale }) {
  const t = scraper[locale];
  return (
    <div className={`${win} p-3 font-mono text-[11px] leading-5`}>
      <p className="text-muted">
        <span className="text-[var(--c)]">$</span> katana -u {t.host} -d 3 -o urls.jsonl
      </p>
      <p className="text-ink/60">{t.found}</p>
      <p className="mt-1.5 text-muted">
        <span className="text-[var(--c)]">$</span> scrapy crawl page -a katana_file=&quot;urls.jsonl&quot;
      </p>
      <p className="text-ink/60">
        {t.spider}<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
      </p>
    </div>
  );
}

const skillsCopy = {
  pt: "linear-worker · PR aberto para revisão",
  en: "linear-worker · PR open for review",
};

export function SkillsDemo({ locale }: { locale: Locale }) {
  const skills = ["linear-worker", "client-management", "connect-your-bank-brazil", "video-motion-am", "setup-cloud-agent"];
  return (
    <div className={`${win} p-3`}>
      <p className="font-mono text-[11px] text-muted">
        <span className="text-[var(--c)]">$</span> npx skills add moonixt/ArtificialManufactory
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {skills.map((s, i) => (
          <li key={s} className={`rounded-md px-2 py-1 font-mono text-[10px] ${i === 0 ? "bg-white/10 text-ink" : "bg-white/4 text-muted"}`}>
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-2.5 flex items-center gap-2 text-[11px] text-ink/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" />
        {skillsCopy[locale]}
      </p>
    </div>
  );
}

const vladka = {
  pt: { level: "Nível 8", hit: "Drone Raider: -14 HP no alvo", crit: "Crítico! -28 HP" },
  en: { level: "Level 8", hit: "Drone Raider: -14 HP on the target", crit: "Critical! -28 HP" },
};

export function VladkaDemo({ locale }: { locale: Locale }) {
  const t = vladka[locale];
  return (
    <div className={`${win} p-3 font-mono text-[11px] leading-5`}>
      <p className="flex justify-between text-muted">
        <span>terminal-idle-rpg</span>
        <span>{t.level}</span>
      </p>
      <p className="mt-1.5 text-ink/80">{t.hit}</p>
      <p className="text-[var(--c)]">{t.crit}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
        <div className="h-full w-[58%] rounded-full bg-ink/80" />
      </div>
      <p className="mt-2 text-muted">
        <span className="text-[var(--c)]">$</span> status<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
      </p>
    </div>
  );
}

const unreal = {
  pt: { label: "Downloads no Nexus Mods", count: "1.600+" },
  en: { label: "Downloads on Nexus Mods", count: "1,600+" },
};

export function UnrealDemo({ locale }: { locale: Locale }) {
  const t = unreal[locale];
  return (
    <div className={`${win} p-4`}>
      <p className="text-[11px] text-muted">{t.label}</p>
      <p className="mt-1 text-[64px] leading-none font-medium tracking-[-0.04em] text-ink">{t.count}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {["Ready or Not", "Unreal Engine 5", "FMOD"].map((tag) => (
          <li key={tag} className="rounded-md bg-white/6 px-2 py-1 text-[11px] text-ink/85">
            {tag}
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" /> Verified Mod Author · UE5
      </p>
    </div>
  );
}

const bbplay = {
  pt: {
    asset: "Ativo protegido",
    skin: "Skin · comprada na Steam",
    fraud: "antifraude por IA: aprovado",
    steps: ["Compra no BBplay Pay", "Histórico de propriedade", "Sinistro validado em 3 níveis"],
  },
  en: {
    asset: "Protected asset",
    skin: "Skin · bought on Steam",
    fraud: "AI fraud check: approved",
    steps: ["Purchase on BBplay Pay", "Ownership history", "Claim checked in 3 steps"],
  },
};

export function BBplayDemo({ locale }: { locale: Locale }) {
  const t = bbplay[locale];
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_1fr]">
      <div className={`${win} p-3`}>
        <p className="text-[11px] text-muted">{t.asset}</p>
        <p className="mt-1 text-[13px] text-ink">{t.skin}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--c)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" /> {t.fraud}
        </p>
      </div>
      <ol className={`${win} space-y-1.5 p-3`}>
        {t.steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-[12px] text-ink/85">
            <span className="grid h-4 w-4 flex-none place-items-center rounded-full bg-white/10 text-[10px]">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function NovaDemo({ locale }: { locale: Locale }) {
  void locale;
  const words = ["I", "woke", "in", "your", "branch", "last", "night"];
  return (
    <div className={`${win} p-3`}>
      <p className="flex justify-between text-[11px] text-muted">
        <span>Merge Me In</span>
        <span>0:13</span>
      </p>
      <p className="mt-2 text-[15px] leading-snug" aria-label={words.join(" ")}>
        {words.map((w, i) => (
          <span key={i} className="lyric-word" style={{ animationDelay: `${0.4 + i * 0.32}s` }} aria-hidden>
            {w}{" "}
          </span>
        ))}
      </p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/8">
        <div className="h-full w-[7%] rounded-full bg-ink" />
      </div>
    </div>
  );
}

const deimos = {
  pt: { state: "otimizado", hello: "Olá 👋 Serei seu assistente pessoal.", live: "Google Analytics · tempo real" },
  en: { state: "optimized", hello: "Hello 👋 I'll be your personal assistant.", live: "Google Analytics · live" },
};

export function DeimosDemo({ locale }: { locale: Locale }) {
  const t = deimos[locale];
  return (
    <div className={`${win} p-3`}>
      <p className="flex items-center justify-between text-[11px] text-muted">
        <span>SEO</span>
        <span className="text-[var(--c)]">{t.state}</span>
      </p>
      <div className="mt-2 rounded-lg bg-white/5 px-3 py-2 text-[12px] text-ink">
        {t.hello}
      </div>
      <p className="mt-2 text-[11px] text-muted">{t.live}</p>
    </div>
  );
}

const landing = {
  pt: { primary: "Converse no WhatsApp →", secondary: "Ver o orçamento", en: false },
  en: { primary: "Chat on WhatsApp →", secondary: "See the quote", en: true },
};

export function BotLandingDemo({ locale }: { locale: Locale }) {
  const t = landing[locale];
  return (
    <div className={`${win} flex flex-wrap items-center gap-3 p-3`}>
      <span className="rounded-full border border-white/10 p-0.5 text-[11px]">
        <span className={`rounded-full px-2 py-0.5 ${t.en ? "text-muted" : "bg-white text-bg"}`}>PT</span>
        <span className={`rounded-full px-2 py-0.5 ${t.en ? "bg-white text-bg" : "text-muted"}`}>EN</span>
      </span>
      <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-bg">{t.primary}</span>
      <span className="rounded-full border border-white/12 px-3 py-1.5 text-[12px] text-ink">{t.secondary}</span>
    </div>
  );
}
