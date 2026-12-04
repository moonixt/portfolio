import {
  siAngular, siBlender, siClaude, siCursor, siDjango, siDocker, siElectron, siFastapi, siFmod, siGithubactions, siGnubash, siJavascript,
  siJetpackcompose, siKotlin, siLinux, siModelcontextprotocol, siMongodb, siNextdotjs, siNginx, siDotnet, siPostgresql, siPython,
  siReact, siRedhat, siRedis, siSqlite, siStripe, siSupabase, siTailwindcss, siTypescript, siUnrealengine,
} from "simple-icons";

export type TechIcon = { path: string; color: string } | { src: string };

const si = (i: { path: string; hex: string }): TechIcon => ({ path: i.path, color: `#${i.hex}` });

// Chave: nome como aparece na Stack, em minúsculas. Itens sem marca (REST, harnesses…) ficam só com texto.
// C#, AWS e SQL Server (Devicon) e Codex e Grok (Lobe Icons) não existem no simple-icons; vêm de /public/icons.
export const techIcons: Record<string, TechIcon> = {
  "red hat": si(siRedhat),
  "aws academy": { src: "/icons/amazonwebservices.svg" },
  python: si(siPython),
  typescript: si(siTypescript),
  "c#": { src: "/icons/csharp.svg" },
  javascript: si(siJavascript),
  bash: si(siGnubash),
  react: si(siReact),
  "next.js": si(siNextdotjs),
  angular: si(siAngular),
  electron: si(siElectron),
  kotlin: si(siKotlin),
  "jetpack compose": si(siJetpackcompose),
  tailwind: si(siTailwindcss),
  fastapi: si(siFastapi),
  "asp.net core": si(siDotnet),
  django: si(siDjango),
  mcp: si(siModelcontextprotocol),
  cursor: si(siCursor),
  claude: si(siClaude),
  codex: { src: "/icons/codex.svg" },
  grok: { src: "/icons/grok.svg" },
  postgresql: si(siPostgresql),
  supabase: si(siSupabase),
  "sql server": { src: "/icons/microsoftsqlserver.svg" },
  sqlite: si(siSqlite),
  mongodb: si(siMongodb),
  redis: si(siRedis),
  docker: si(siDocker),
  aws: { src: "/icons/amazonwebservices.svg" },
  linux: si(siLinux),
  "github actions": si(siGithubactions),
  nginx: si(siNginx),
  stripe: si(siStripe),
  "unreal engine 5": si(siUnrealengine),
  "blender 3d": si(siBlender),
  fmod: si(siFmod),
};

// Marcas escuras demais para o fundo escuro ficam em cinza claro.
export function readable(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return l < 0.35 ? "#e7e5e4" : hex;
}
