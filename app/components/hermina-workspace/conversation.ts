export const copy = {
  pt: {
    search: "Buscar bots...", all: "Todos", unread: "Não lidos",
    previews: ["Atualizei a documentação.", "Revisei o layout no celular.", "Notas da versão prontas."],
    scout: "Testes do checkout", passed: "Os testes passaram.", thinking: "Pensando…",
    title: "Adicionar cargo", activity: "Atividade", settings: "Configurações",
    working: "Em andamento", answered: "Bot respondeu", request: "Solicitação", reply: "Resposta de Atlas",
    steps: "Etapas", actions: ["Leitura de arquivos", "Alteração de arquivos", "Contato com outro bot"],
    question: "Por que alguns pedidos chegam duplicados?",
    diagnosis: "O botão de compra continua ativo durante o pagamento. Um segundo clique envia outro pedido.",
    prompt: "Corrija e peça ao Scout para testar com uma conexão lenta.",
    answer: "Desativei o botão durante o pagamento. O Scout confirmou que dois cliques rápidos geram um único pedido.",
    placeholder: "Mensagem para Atlas...", routine: "Nova rotina",
    empty: "Nenhuma rotina ainda. Uma rotina executa este bot em um horário definido.",
    caption: "Conversa de exemplo", pause: "Pausar", play: "Continuar", replay: "Repetir", enlarge: "Ampliar captura",
  },
  en: {
    search: "Search bots...", all: "All", unread: "Unread",
    previews: ["Updated the API docs.", "Reviewed the mobile layout.", "Release notes are ready."],
    scout: "Checkout tests", passed: "All tests passed.", thinking: "Thinking…",
    title: "Add title", activity: "Activity", settings: "Settings",
    working: "Working", answered: "Bot replied", request: "Request", reply: "Reply from Atlas",
    steps: "Steps", actions: ["Reading files", "File changes", "Contacting another bot"],
    question: "Why are customers seeing duplicate orders?",
    diagnosis: "The checkout button stays active while payment is processing. A second click sends another request.",
    prompt: "Fix it and ask Scout to test it on a slow connection.",
    answer: "I disabled the button during payment. Scout confirmed that two quick clicks now create a single order.",
    placeholder: "Message Atlas...", routine: "New routine",
    empty: "No routines yet. A routine runs this bot on a schedule.",
    caption: "Sample conversation", pause: "Pause", play: "Resume", replay: "Replay", enlarge: "Enlarge screenshot",
  },
};

export type Language = keyof typeof copy;
export type Labels = typeof copy[Language];

const sentAt = 5800;
const stepStarts = [6300, 7800, 9400];
const replyAt = 11600;
export const duration = 19000;

function type(text: string, elapsed: number, length: number) {
  return text.slice(0, Math.max(0, Math.floor(text.length * elapsed / length)));
}

export function frameAt(ms: number, labels: Labels) {
  const diagnosis = type(labels.diagnosis, ms, 2050);
  const sent = ms >= sentAt;
  const working = sent && ms < replyAt;
  const steps = stepStarts.filter(start => ms >= start).length;
  const answer = type(labels.answer, ms - replyAt, 3150);
  const done = answer === labels.answer;
  return {
    sent, working, steps, diagnosis, answer, done,
    busy: sent ? !done : diagnosis !== labels.diagnosis,
    draft: sent ? "" : type(labels.prompt, ms - 2650, 2600),
    elapsed: Math.max(0, Math.floor((ms - sentAt) / 1000)),
    scoutWorking: working && steps === stepStarts.length,
  };
}

export type Frame = ReturnType<typeof frameAt>;
