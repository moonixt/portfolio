// Artigos próprios. Fontes: feed do Substack (panik4.substack.com) e a seção Artigos da wiki Panika Tech Research.

export type Article = {
  title: string;
  excerpt: string;
  href: string;
  source: "Substack" | "Panika Tech Research";
  date: string; // ISO
  read: string;
  lang: "PT" | "EN";
  topics: string[];
  accent: string;
  cover?: { src: string; light?: boolean };
};

export const articles: Article[] = [
  {
    title: "Pstack, engenharia de software nível SpaceX",
    excerpt:
      "Descobri uma stack de skills chamada pstack, feita por uma engenheira da SpaceX para aumentar a confiança de entrega de um agente. Conto o que cada skill faz e como vi isso funcionando com meu agente coordenador e seus workers.",
    href: "https://panika-tech-research.apps.grok.bot/artigos/pstack-engenharia-de-software-nivel-spacex",
    source: "Panika Tech Research",
    date: "2026-11-15",
    read: "2 min",
    lang: "PT",
    topics: ["Skills de agente", "Cloud Agents", "Evals", "Architect"],
    accent: "#22d3ee",
    cover: { src: "/media/panika-research.webp", light: true },
  },
  {
    title: "How I Keep Hermina’s Six Frontends in Sync as a Solo Developer",
    excerpt: "Não guardo seis projetos diferentes na cabeça ao mesmo tempo. Um loop por componente mantém todos os frontends da Hermina alinhados.",
    href: "https://panik4.substack.com/p/how-i-keep-herminas-six-frontends",
    source: "Substack",
    date: "2026-07-07",
    read: "5 min",
    lang: "EN",
    topics: ["Setup do ambiente", "Inventário", "Execução", "Validação", "Registro de progresso"],
    accent: "#a78bfa",
    cover: { src: "/media/articles/hermina-frontends.webp", light: true },
  },
  {
    title: "Persona Sharing: Persistent Orchestration",
    excerpt: "Uma abordagem de arquitetura para manter continuidade, memória e coerência quando agentes de IA precisam rodar em ambientes diferentes.",
    href: "https://panik4.substack.com/p/persona-sharing-persistent-orchestration",
    source: "Substack",
    date: "2026-05-08",
    read: "11 min",
    lang: "EN",
    topics: ["Persona persistente", "Workspace", "Registro de agentes", "Orquestrador", "Handoff entre runtimes"],
    accent: "#f472b6",
  },
];
