import type { Frame, Labels, Language } from "./conversation";

export const routineCopy = {
  pt: {
    question: "Como estão os testes dos PRs abertos?",
    diagnosis: "Dois PRs estão com testes falhando.",
    prompt: "Todo dia às 8h30, revise os PRs abertos e me avise aqui quais testes falharam.",
    actions: ["Criação de rotina"],
    answer: "Agendei a revisão diária para as 8h30. Vou enviar o resultado neste chat.",
    schedule: "Revisar PRs · Todos os dias às 8h30",
  },
  en: {
    question: "How are the tests on our open PRs?",
    diagnosis: "Two PRs have failing tests.",
    prompt: "Every day at 8:30 AM, review open PRs and tell me here which tests failed.",
    actions: ["Creating routine"],
    answer: "Scheduled for 8:30 AM every day. I’ll post the results in this chat.",
    schedule: "Review PRs · Daily at 8:30 AM",
  },
} satisfies Record<Language, Partial<Labels> & { schedule: string }>;

export function routineFrameAt(time: number, labels: Labels): Frame {
  const sent = time >= 4400;
  const working = sent && time < 6200;
  const answer = labels.answer.slice(0, Math.max(0, Math.floor((time - 6200) / 26)));
  const done = answer === labels.answer;
  return {
    diagnosis: labels.diagnosis,
    draft: sent ? "" : labels.prompt.slice(0, Math.max(0, Math.floor((time - 650) / 40))),
    sent, working, answer, done,
    busy: sent && !done,
    steps: time >= 4800 ? 1 : 0,
    elapsed: Math.max(0, Math.floor((time - 4400) / 1000)),
    scoutWorking: false,
  };
}
