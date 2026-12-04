// Currículo em português. Fonte: Derek_Willian_Resume.pdf (repo CV-DEREK, out/2026).

import type { Locale } from "@/lib/locale";
import { certsEn, educationEn, introEn, jobsEn, languagesEn, skillsEn } from "@/lib/resume-en";

export const intro =
  "Engenheiro de software pleno, com trajeto por redes, suporte técnico, operações e produto full stack. Hoje implemento harnesses de agentes e protocolos (ACP, A2A, MCP): runtimes isolados, mensagens como o usuário, revisão humana antes do envio e VMs de computer use. Entrego sistemas de logística em React, Angular, TypeScript e C#/.NET, com WhatsApp e IA de voz e texto em fluxos operacionais.";

export type Job = {
  period: string;
  role: string;
  company: string;
  place: string;
  note?: string;
  bullets: string[];
  current?: boolean;
  accent: string;
  /** ano curto para a linha do tempo e para a tira do card */
  short: string;
  /** ícone ilustrativo do card */
  icon: "code" | "home" | "plane" | "scale" | "headset" | "network";
};

export const jobs: Job[] = [
  {
    period: "Jul/2026 — hoje",
    icon: "code",
    short: "2026 →",
    accent: "#00c972",
    role: "Engenheiro de software full stack pleno",
    company: "Lemar Transportes",
    place: "São Paulo · presencial",
    note: "Promovido de engenheiro full stack",
    current: true,
    bullets: [
      "Responsável pela entrega de sistemas internos de logística (React, Angular, TypeScript, C#/.NET)",
      "Integrações com WhatsApp e IA de voz e texto em fluxos operacionais",
      "Desempenho em grades de alto volume; entrega guiada por especificação com Claude Code e Codex",
    ],
  },
  {
    period: "Jan — Jul/2026",
    icon: "code",
    short: "2026",
    accent: "#34d399",
    role: "Engenheiro de software full stack",
    company: "Lemar Transportes",
    place: "São Paulo · presencial",
    bullets: [
      "Interfaces em React, Angular e TypeScript, com componentes reutilizáveis",
      "APIs em C#/.NET e WhatsApp para a comunicação operacional",
      "Filtros, grades e dashboards; Git, branches e controle de entrega",
    ],
  },
  {
    period: "Nov/2024 — Out/2025",
    icon: "home",
    short: "2024–25",
    accent: "#fb7185",
    role: "Analista de tempo real de força de trabalho pleno",
    company: "Airbnb, via Foundever",
    place: "Portugal · remoto",
    bullets: [
      "Planejamento de equipe e dimensionamento em tempo real para o suporte do Airbnb Portugal, mantendo níveis de serviço e alocação de recursos",
    ],
  },
  {
    period: "Mai — Nov/2024",
    icon: "plane",
    short: "2024",
    accent: "#60a5fa",
    role: "Analista de tempo real de força de trabalho",
    company: "eDreams ODIGEO, via Foundever",
    place: "Portugal · remoto",
    bullets: [
      "Monitoramento de desempenho intradia e cobertura de SLA nas operações; apontou problemas recorrentes de processo e propôs correções",
    ],
  },
  {
    period: "Fev/2023 — Mai/2024",
    icon: "scale",
    short: "2023–24",
    accent: "#f472b6",
    role: "Especialista em resoluções",
    company: "Airbnb, via Foundever",
    place: "São Paulo",
    bullets: ["Investigava e mediava conflitos da plataforma e emitia decisões finais aos usuários"],
  },
  {
    period: "Jun/2021 — Jan/2023",
    icon: "headset",
    short: "2021–23",
    accent: "#38bdf8",
    role: "Analista de suporte técnico",
    company: "Dell Technologies, via Foundever",
    place: "São Paulo",
    bullets: ["Diagnóstico por chat e atendimento de tickets de usuários finais da Dell"],
  },
  {
    period: "Jun/2019 — Dez/2020",
    icon: "network",
    short: "2019–20",
    accent: "#fb923c",
    role: "Técnico de redes",
    company: "Me Liga.net, provedor de internet",
    place: "São Paulo",
    bullets: [
      "Infraestrutura de rede para mais de 500 clientes, com 99,5% de disponibilidade",
      "Mais de 100 instalações de fibra e 25% menos chamados de suporte com manutenção preventiva",
    ],
  },
];

export const skills: { group: string; items: string }[] = [
  { group: "Linguagens", items: "Python, TypeScript, C#, JavaScript, SQL, Bash" },
  { group: "Front-end", items: "React, Next.js, Angular, Electron, Tailwind" },
  { group: "Mobile", items: "Kotlin, Jetpack Compose" },
  { group: "Back-end", items: "FastAPI, ASP.NET Core, Django, REST, WebSockets" },
  { group: "Agentes", items: "MCP, Cursor, Claude, Codex, Grok" },
  { group: "Dados", items: "PostgreSQL, Supabase, SQL Server, SQLite, MongoDB, Redis" },
  { group: "DevOps e nuvem", items: "Docker, AWS, Linux, GitHub Actions, Nginx, Stripe" },
  { group: "Jogos", items: "Unreal Engine 5, Blueprints, Blender 3D, FMOD" },
];

export const certs = [
  { by: "Red Hat", items: "RH124, DO188 (Podman) e DO457 (Ansible)", when: "dez/2025" },
  { by: "AWS Academy", items: "Cloud Security e Cloud Architecting", when: "dez/2025" },
  { by: "AWS Academy", items: "Cloud Foundations", when: "out/2022" },
];

export const education = {
  school: "Faculdade Impacta de Tecnologia",
  degree: "Bacharelado em Sistemas de Informação",
  period: "Jan/2022 — Dez/2025 · concluído",
  capstone: "TCC: CMS com SEO automático por IA, em Python, Next.js, FastAPI e LLMs (OpenAI, Groq)",
};

export const languages = [
  { name: "Português", level: "nativo", score: 100 },
  { name: "Inglês", level: "fluente", score: 88 },
  { name: "Espanhol", level: "intermediário", score: 55 },
];

export const studyYears = { from: "2022", to: "2025" };

export function resumeFor(locale: Locale) {
  if (locale === "en") {
    return { intro: introEn, jobs: jobsEn, skills: skillsEn, certs: certsEn, education: educationEn, languages: languagesEn };
  }
  return { intro, jobs, skills, certs, education, languages };
}
