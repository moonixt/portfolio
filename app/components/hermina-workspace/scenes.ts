import type { Language } from "./conversation";

export const scenes = [
  { id: "team", length: 19000, pt: "Trabalho em equipe", en: "Teamwork" },
  { id: "models", length: 8200, pt: "Troca de modelo", en: "Model switching" },
  { id: "soul", length: 9500, pt: "Soul", en: "Soul" },
  { id: "library", length: 9000, pt: "Biblioteca", en: "Library" },
  { id: "routines", length: 10000, pt: "Rotinas", en: "Routines" },
] as const;

export type Scene = typeof scenes[number]["id"];
export type SceneProps = { time: number; language: Language };

export function advance(position: { index: number; time: number }, elapsed: number) {
  let { index, time } = position;
  time += elapsed;
  while (time >= scenes[index].length) {
    time -= scenes[index].length;
    index = (index + 1) % scenes.length;
  }
  return { index, time };
}

export function typed(text: string, ms: number, length: number) {
  return text.slice(0, Math.max(0, Math.floor(text.length * ms / length)));
}

export const descriptions = {
  models: { pt: "Atlas troca de Codex para Claude Sonnet e ajusta o raciocínio.", en: "Atlas switches from Codex to Claude Sonnet and adjusts reasoning." },
  soul: { pt: "Atlas recebe instruções para reproduzir o erro e pedir testes ao Scout.", en: "Atlas gets instructions to reproduce the bug and ask Scout to test it." },
  library: { pt: "A busca por checkout e o filtro por Scout encontram o arquivo de testes.", en: "Searching for checkout and filtering by Scout finds the test file." },
  routines: { pt: "Pelo chat, o usuário pede ao Atlas que revise os PRs todo dia às 8h30. O bot confirma o agendamento.", en: "The user asks Atlas in chat to review open PRs every day at 8:30 AM. Atlas confirms the schedule." },
};
