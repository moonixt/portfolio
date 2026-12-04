// Recortes de interface de cada projeto, feitos em código (sem iframe nem captura).

const win = "overflow-hidden rounded-xl border border-white/8 bg-bg";

export function HerminaDemo() {
  const agents = [
    { n: "Atendimento", p: "WhatsApp", s: "ativo", c: "bg-[var(--c)]" },
    { n: "Financeiro", p: "Telegram", s: "ativo", c: "bg-[var(--c)]" },
    { n: "Recrutador", p: "WhatsApp", s: "pausado", c: "bg-muted" },
  ];
  return (
    <div className={`${win} grid sm:grid-cols-[150px_1fr]`}>
      <div className="border-b border-white/8 p-3 sm:border-r sm:border-b-0">
        <p className="text-[11px] text-muted">Agentes</p>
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
          <span className="text-ink">Atendimento</span>
          <span className="rounded-full border border-white/10 px-2 py-0.5">container · read-only</span>
        </div>
        <div className="mt-3 space-y-2">
          <p className="msg-land ml-auto w-fit max-w-[85%] rounded-lg bg-white/6 px-3 py-2 text-[12px] text-ink">
            Vocês abrem no sábado?
          </p>
          <p className="msg-land max-w-[90%] text-[12px] leading-5 text-ink/80" style={{ animationDelay: "0.9s" }}>
            Abrimos sim, das 9h às 13h. Quer que eu reserve um horário?
          </p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px] text-muted">
          <span className="rounded-md border border-white/8 px-2 py-1">persona: recepção</span>
          <span className="rounded-md border border-white/8 px-2 py-1">LLM: OpenRouter</span>
          <span className="rounded-md border border-white/8 px-2 py-1">cron: 08:00</span>
        </div>
      </div>
    </div>
  );
}

export function LynxkyDemo() {
  return (
    <div className={`${win} grid grid-cols-[96px_1fr]`}>
      <div className="border-r border-white/8 p-2.5 text-[11px]">
        <p className="text-muted">Tags</p>
        {["#ideias", "#estudos", "#trabalho"].map((t, i) => (
          <p key={t} className={`mt-1.5 rounded px-1.5 py-0.5 ${i === 0 ? "bg-white/8 text-ink" : "text-muted"}`}>
            {t}
          </p>
        ))}
      </div>
      <div className="p-3 font-mono text-[11px] leading-5">
        <p className="text-ink"># Roteiro da semana</p>
        <p className="text-muted">- [x] revisar PRs</p>
        <p className="text-muted">
          - [ ] **deploy** da v2<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
        </p>
        <p className="mt-2 flex gap-1.5 font-sans text-[10px]">
          <span className="rounded-full bg-white/6 px-2 py-0.5 text-ink">PDF</span>
          <span className="rounded-full bg-white/6 px-2 py-0.5 text-ink">TXT</span>
          <span className="rounded-full px-2 py-0.5 text-[var(--c)]">● sincronizado</span>
        </p>
      </div>
    </div>
  );
}

export function ListenLensDemo() {
  return (
    <div className="space-y-2">
      <div className="rounded-xl border border-white/10 bg-black/70 px-3 py-2.5 backdrop-blur">
        <p className="flex justify-between text-[10px] text-muted">
          <span>Legenda ao vivo</span>
          <span className="text-[var(--c)]">● EN → PT</span>
        </p>
        <p className="mt-1 text-[12px] text-ink/60">the gradient tells us which direction lowers the loss</p>
        <p className="mt-0.5 text-[13px] text-ink">o gradiente mostra qual direção reduz a perda</p>
      </div>
      <div className={`${win} p-3`}>
        <p className="text-[11px] text-muted">Explicação</p>
        <p className="mt-1 text-[12px] leading-5 text-ink/85">
          <span className="text-ink">Gradiente descendente:</span> o modelo ajusta os pesos no sentido que diminui o
          erro, um pequeno passo por vez.
        </p>
      </div>
    </div>
  );
}

export function ScraperDemo() {
  return (
    <div className={`${win} p-3 font-mono text-[11px] leading-5`}>
      <p className="text-muted">
        <span className="text-[var(--c)]">$</span> katana -u https://exemplo.com -d 3 -o urls.jsonl
      </p>
      <p className="text-ink/60">[INF] urls.jsonl · descoberta concluída</p>
      <p className="mt-1.5 text-muted">
        <span className="text-[var(--c)]">$</span> scrapy crawl page -a katana_file=&quot;urls.jsonl&quot;
      </p>
      <p className="text-ink/60">
        [scrapy] spider aberto: page<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
      </p>
    </div>
  );
}

export function SkillsDemo() {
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
        linear-worker · PR aberto para revisão
      </p>
    </div>
  );
}

export function VladkaDemo() {
  return (
    <div className={`${win} p-3 font-mono text-[11px] leading-5`}>
      <p className="flex justify-between text-muted">
        <span>terminal-idle-rpg</span>
        <span>Nível 8</span>
      </p>
      <p className="mt-1.5 text-ink/80">Drone Raider: -14 HP no alvo</p>
      <p className="text-[var(--c)]">Crítico! -28 HP</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
        <div className="h-full w-[58%] rounded-full bg-ink/80" />
      </div>
      <p className="mt-2 text-muted">
        <span className="text-[var(--c)]">$</span> status<span className="caret ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-[var(--c)]" />
      </p>
    </div>
  );
}

export function UnrealDemo() {
  return (
    <div className={`${win} p-4`}>
      <p className="text-[11px] text-muted">Downloads no Nexus Mods</p>
      <p className="mt-1 text-[64px] leading-none font-medium tracking-[-0.04em] text-ink">1.600+</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {["Ready or Not", "Unreal Engine 5", "FMOD"].map((t) => (
          <li key={t} className="rounded-md bg-white/6 px-2 py-1 text-[11px] text-ink/85">
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" /> Verified Mod Author · UE5
      </p>
    </div>
  );
}

export function BBplayDemo() {
  const steps = ["Compra no BBplay Pay", "Histórico de propriedade", "Sinistro validado em 3 níveis"];
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_1fr]">
      <div className={`${win} p-3`}>
        <p className="text-[11px] text-muted">Ativo protegido</p>
        <p className="mt-1 text-[13px] text-ink">Skin · comprada na Steam</p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--c)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" /> antifraude por IA: aprovado
        </p>
      </div>
      <ol className={`${win} space-y-1.5 p-3`}>
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-[12px] text-ink/85">
            <span className="grid h-4 w-4 flex-none place-items-center rounded-full bg-white/10 text-[10px]">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function NovaDemo() {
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

export function DeimosDemo() {
  return (
    <div className={`${win} p-3`}>
      <p className="flex items-center justify-between text-[11px] text-muted">
        <span>SEO</span>
        <span className="text-[var(--c)]">otimizado</span>
      </p>
      <div className="mt-2 rounded-lg bg-white/5 px-3 py-2 text-[12px] text-ink">
        Olá 👋 Serei seu assistente pessoal.
      </div>
      <p className="mt-2 text-[11px] text-muted">Google Analytics · tempo real</p>
    </div>
  );
}

export function BotLandingDemo() {
  return (
    <div className={`${win} flex flex-wrap items-center gap-3 p-3`}>
      <span className="rounded-full border border-white/10 p-0.5 text-[11px]">
        <span className="rounded-full bg-white px-2 py-0.5 text-bg">PT</span>
        <span className="px-2 text-muted">EN</span>
      </span>
      <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-bg">Converse no WhatsApp →</span>
      <span className="rounded-full border border-white/12 px-3 py-1.5 text-[12px] text-ink">Ver o orçamento</span>
    </div>
  );
}
