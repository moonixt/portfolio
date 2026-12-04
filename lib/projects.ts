// Projetos do portfólio. Textos tirados dos READMEs, do código e do currículo.

export type ProjectId =
  | "hermina" | "lynxky" | "listenlens" | "scraper"
  | "unreal" | "skills" | "bbplay" | "nova" | "deimos" | "botlanding" | "research" | "musix";

export type Media =
  | { kind: "video"; src: string; poster: string; w: number; h: number }
  | { kind: "image"; src: string; w: number; h: number }
  | { kind: "covers"; items: { src: string; alt: string; w: number; h: number }[] }
  | { kind: "phones"; items: { src: string; poster: string; main?: boolean }[] };

export type Project = {
  id: ProjectId;
  name: string;
  kicker: string;
  summary: string;
  href?: string;
  wide?: boolean;
  /** texto no lugar do link, quando não há endereço público */
  note?: string;
  /** tecnologias e fatos mostrados na página de detalhe */
  tags?: string[];
  /** slides e telas mostrados na página de detalhe */
  gallery?: { slides: { src: string; alt: string }[]; screens: string[]; prototype?: string };
  /** artigo mostrado na página de detalhe */
  article?: { h: string; p: string }[];
  /** imagens extras mostradas na página de detalhe */
  images?: { title: string; items: { src: string; alt: string; w: number; h: number }[] };
  /** links extras mostrados na página de detalhe */
  links?: { label: string; href: string }[];
  /** cor de destaque do card */
  accent: string;
  /** imagem ou vídeo real do projeto; sem isso, o card mostra um recorte de UI em código */
  media?: Media;
};

export const projects: Project[] = [
  {
    id: "hermina",
    article: [{"h": "O problema", "p": "Montar um assistente de IA é fácil. Manter vários, cada um com um jeito próprio de falar, um modelo escolhido e canais separados, vira trabalho de infraestrutura. A Hermina nasceu para tirar esse peso."}, {"h": "A ideia", "p": "A Hermina é uma plataforma de agentes de IA que roda na sua própria infraestrutura, sem depender de nuvem de terceiros além da API do modelo. Cada agente roda em um container Docker próprio, com personalidade, provedor de LLM, configuração e canais independentes. O motor dos agentes é o Hermes Agent, da Nous Research."}, {"h": "Isolamento e canais", "p": "Os containers rodam em modo somente leitura e com limite de recursos, então mexer em um agente não afeta os outros. Os canais incluem o WhatsApp, pela biblioteca Baileys, e o Telegram. O provedor de LLM é configurável: OpenAI, Anthropic, OpenRouter, modelos locais e outros."}, {"h": "52 personas prontas", "p": "Para começar rápido, a plataforma traz 52 modelos de persona em 7 categorias: negócios, tecnologia, finanças, RH, educação, varejo e diversão. Todos existem em português e em inglês."}, {"h": "Muitas formas de usar", "p": "Dá para gerenciar os agentes por uma API REST, uma linha de comando, uma interface de terminal em Textual, uma interface web em Next.js com Electron e um app Android nativo em Kotlin com Compose. Os vídeos do card mostram o app Android. Ainda há fila de tarefas em SQLite, tarefas agendadas por agente e encaminhadores que levam e-mail, Instagram, X e YouTube para o feed do agente."}, {"h": "Instalação", "p": "Um script instala o Docker, o Hermes Agent, a CLI, a interface desktop e o serviço local. Depois, o comando hermina connect gera um QR code ou um código de pareamento para ligar o desktop e o celular, e hermina add cria um agente. O acesso pelo domínio público usa uma senha e um autenticador."}],
    tags: ["Docker", "LLM", "WhatsApp", "Agentes de IA"],
    accent: "#a78bfa",
    media: {
      kind: "phones",
      items: [
        { src: "/media/hermina-menu.mp4", poster: "/media/hermina-menu.jpg" },
        { src: "/media/hermina-chat.mp4", poster: "/media/hermina-chat.jpg", main: true },
        { src: "/media/hermina-dash.mp4", poster: "/media/hermina-dash.jpg" },
      ],
    },
    name: "Hermina",
    kicker: "AGENTES",
    summary: "Vários agentes de IA no seu servidor, cada um num container Docker com personalidade, LLM e canais próprios.",
    href: "https://hermina.artificialmanufactory.com",
    wide: true,
  },
  {
    id: "unreal",
    images: { title: "Capas dos mods", items: [{ src: "/media/mods/john-wick.webp", alt: "Capa do mod John Wick Medley", w: 600, h: 375 }, { src: "/media/mods/silent-hill.webp", alt: "Capa do mod Silent Hill, com Heaven's Night", w: 600, h: 600 }, { src: "/media/mods/silent-hill-2.webp", alt: "Capa do mod Silent Hill, versão vertical", w: 400, h: 600 }, { src: "/media/mods/resident-evil.webp", alt: "Capa do mod Resident Evil Save Room", w: 1280, h: 720 }] },
    links: [{"label": "John Wick Medley (GitHub)", "href": "https://github.com/moonixt/FMOD_replacer_JOHN_WICK"}, {"label": "Silent Hill Collection (GitHub)", "href": "https://github.com/moonixt/FMOD_replacer_SILENT_HILL"}, {"label": "Resident Evil Collection (GitHub)", "href": "https://github.com/moonixt/FMOD_replacer_RESIDENT_EVIL"}],
    article: [{"h": "Por que mods", "p": "Mexer em jogos é onde eu aprendo mais rápido: o resultado aparece na hora e quem joga dá retorno. Meus mods são para o Ready or Not, um jogo feito em Unreal Engine 5, e ficam publicados no Nexus Mods."}, {"h": "O que eles fazem", "p": "Os mods trocam a música da sede da polícia, o ponto de preparação entre as missões. Fiz três coleções: o John Wick Medley, com as faixas John Wick Mode e LED Spirals, no lugar da música do clube; a coleção Silent Hill, com trilhas de Akira Yamaoka, como Promise, Theme of Laura e White Noiz; e a coleção Resident Evil, com os temas das salas de save do RE1 Remake, do RE2 e do RE4 clássicos."}, {"h": "Como funcionam", "p": "O jogo guarda o áudio em bancos do FMOD. Cada mod é um arquivo .bank que substitui o original: o jogador copia para a pasta FMOD do jogo e abre a sede. Para desfazer, basta apagar o arquivo ou voltar o original. É um mod só estético, sem efeito no desempenho."}, {"h": "Trabalho com o áudio", "p": "Editei cada faixa no Audacity: cortes que fecham o loop sem emenda, fade-outs para a música não parar de repente e equalização para combinar com o som do jogo. No mod do John Wick, usei ainda um filtro passa-baixa para parecer que o som vem do clube, ao longe."}, {"h": "Uma limitação do jogo", "p": "O jogo toca só umas três músicas por vez na sede, em ordem aleatória, então ninguém ouve a coleção toda numa sessão. Por isso publiquei uma faixa por arquivo, para o jogador escolher a que quer. Se o jogo ganhar uma playlist melhor, atualizo os mods."}, {"h": "Alcance", "p": "Os mods passam de 1.600 downloads no total, como autor verificado no Nexus Mods. Os arquivos e as instruções de instalação estão nos repositórios abaixo."}],
    tags: ["Ready or Not", "Unreal Engine 5", "FMOD", "Audacity", "1.600+ downloads"],
    accent: "#1084fe",
    name: "Mods de Unreal",
    kicker: "NEXUS MODS",
    summary: "Mods de música para Ready or Not, um jogo em Unreal Engine 5: John Wick, Silent Hill e Resident Evil, no Nexus Mods.",
  },
  {
    id: "lynxky",
    article: [{"h": "O que é", "p": "Um app de notas que funciona como PWA: abre no navegador e se instala no celular ou no computador, sem loja de aplicativos."}, {"h": "O que ele faz", "p": "As notas são em markdown, com tags para organizar e busca em todo o texto. Dá para exportar em txt ou PDF. O tema escuro e o layout responsivo funcionam no desktop e no celular."}, {"h": "Privacidade", "p": "As notas ficam em armazenamento criptografado. A ideia era ter o controle sobre o que escrevo, sem abrir mão de acessar de qualquer aparelho."}, {"h": "Por dentro", "p": "Feito com Next.js, TypeScript e Tailwind, com Supabase no backend e deploy na Vercel. O código está no GitHub."}],
    tags: ["PWA", "Markdown", "Tags", "Armazenamento criptografado"],
    accent: "#f43f5e",
    media: { kind: "image", src: "/media/lynxky.webp", w: 2400, h: 1012 },
    name: "Lynxky",
    kicker: "GERENCIADOR DE NOTAS",
    summary: "Notas com markdown, tags, busca em todo o texto e armazenamento criptografado.",
    href: "https://github.com/moonixt/Lynxky",
  },
  {
    id: "skills",
    article: [{"h": "Por que skills", "p": "Um assistente de IA é tão útil quanto as tarefas que sabe fazer. Em vez de repetir instruções a cada conversa, escrevi skills: pacotes que ensinam o agente a executar um trabalho do começo ao fim."}, {"h": "O que tem no repositório", "p": "Há skills para gerenciar clientes num CRM via MCP, para conectar contas bancárias brasileiras com Open Finance, para criar vídeos animados e para configurar um agente na nuvem."}, {"h": "A mais usada", "p": "O linear-worker pega uma issue do Linear, trabalha nela e abre um pull request para revisão. Quem revisa continua sendo uma pessoa."}, {"h": "Como instalar", "p": "Com um comando: npx skills add moonixt/ArtificialManufactory. O repositório é aberto, então qualquer um pode ler e adaptar."}],
    tags: ["MCP", "Linear", "Open Finance", "CRM"],
    accent: "#00c972",
    name: "Skills de agente",
    kicker: "ARTIFICIAL MANUFACTORY",
    summary: "Skills próprias para os assistentes que monto: CRM via MCP, Open Finance e um worker que resolve issues do Linear e abre PR.",
    href: "https://github.com/moonixt/ArtificialManufactory",
    wide: true,
  },
  {
    id: "bbplay",
    article: [{"h": "O desafio", "p": "Um hackathon do Banco do Brasil e do BB Seguros. O tema: como proteger quem gasta dinheiro de verdade em itens de jogos, como skins e contas, que hoje não têm seguro."}, {"h": "A proposta", "p": "Junto com a equipe Sea Horsies, propusemos o BBplay. Quem paga com o BBplay Pay em plataformas como Roblox, Epic Games e Riot tem cada compra registrada automaticamente. O histórico fica centralizado no app do BB."}, {"h": "O diferencial", "p": "Esse histórico vira prova de propriedade: item, valor, data e plataforma, num comprovante digital permanente. Se a pessoa perder a conta, ela aciona o seguro direto no app, com um processo rápido e digital."}, {"h": "O que apresentamos", "p": "Fizemos o pitch com mercado, oportunidades e ameaças, uma versão para o público jovem, o BBplay Junior, e um wireframe do app, com protótipo no Figma. Está tudo abaixo."}],
    tags: ["Hackathon", "BB Seguros", "Banco do Brasil", "Equipe Sea Horsies"],
    accent: "#fde047",
    media: { kind: "image", src: "/media/bbplay/s-06.webp", w: 1600, h: 900 },
    gallery: {
      slides: [{ src: "/media/bbplay/s-07.webp", alt: "Slide: mercado" }, { src: "/media/bbplay/s-08.webp", alt: "Slide: oportunidades" }, { src: "/media/bbplay/s-09.webp", alt: "Slide: ameaças" }, { src: "/media/bbplay/s-10.webp", alt: "Slide: por que é inovador" }, { src: "/media/bbplay/s-11.webp", alt: "Slide: a solução BBplay" }, { src: "/media/bbplay/s-12.webp", alt: "Slide: BBplay Junior" }, { src: "/media/bbplay/s-13.webp", alt: "Slide: o futuro" }],
      screens: ["/media/bbplay/tela-1.webp", "/media/bbplay/tela-2.webp", "/media/bbplay/tela-3.webp", "/media/bbplay/tela-4.webp", "/media/bbplay/tela-5.webp", "/media/bbplay/tela-6.webp", "/media/bbplay/tela-7.webp", "/media/bbplay/tela-8.webp", "/media/bbplay/tela-9.webp"],
      prototype: "https://ardent-cotton-07473907.figma.site/",
    },
    name: "BBplay",
    kicker: "HACKATHON",
    summary: "Seguro digital para ativos de jogos, proposto para o BB Seguros e o Banco do Brasil com a equipe Sea Horsies.",
    wide: true,
  },
  {
    id: "listenlens",
    article: [{"h": "A ideia", "p": "Eu queria acompanhar vídeos e reuniões em outro idioma sem pausar o tempo todo. O ListenLens captura as legendas do sistema, traduz em tempo real e, quando algo não fica claro, explica com IA."}, {"h": "Como funciona", "p": "A interface é um app Electron, com uma legenda sobreposta que dá para redimensionar e arrastar. O backend em Python cuida da transcrição, da tradução e das chamadas ao modelo."}, {"h": "Entender, não só traduzir", "p": "Cada explicação tem um chat com o contexto dela, para perguntar mais. No modo automático o app explica cada legenda nova e pausa quando há silêncio. O histórico guarda as explicações por título e tópico."}, {"h": "Estado atual", "p": "O repositório é privado. O vídeo do card mostra o app em uso."}],
    tags: ["Desktop", "Tradução ao vivo", "IA"],
    accent: "#22d3ee",
    media: { kind: "video", src: "/media/listenlens.mp4", poster: "/media/listenlens.jpg", w: 900, h: 628 },
    name: "ListenLens",
    kicker: "TRADUÇÃO EM TEMPO REAL",
    note: "Repositório privado",
    summary: "App desktop que captura as legendas do sistema, traduz em tempo real e explica o que foi dito com IA.",
  },
  {
    id: "scraper",
    article: [{"h": "Duas ferramentas, uma tarefa", "p": "Coletar um site inteiro dá dois problemas: achar todas as páginas e baixar o que interessa. Dividi cada um com a ferramenta certa."}, {"h": "Como funciona", "p": "O Katana, da ProjectDiscovery e escrito em Go, descobre as URLs do site, com profundidade, escopo e limite de requisições configuráveis, e grava tudo em JSONL. Um spider do Scrapy, em Python, lê esse arquivo e coleta o título, o conteúdo e as imagens de cada página."}, {"h": "Imagens organizadas", "p": "O pipeline de imagens do Scrapy ignora figuras pequenas, de menos de 50 px, e salva o resto em pastas. O projeto respeita o robots.txt e espera entre as requisições, com atraso aleatório, para não sobrecarregar o site."}, {"h": "O fork", "p": "Também mantenho o web-mapper, um fork do Katana para mapeamento de sites. O README do scraper traz os comandos de instalação, uso e solução de problemas."}],
    tags: ["Go", "Katana", "Python", "Scrapy"],
    accent: "#fbbf24",
    name: "Web Scraper",
    kicker: "GO · PYTHON",
    summary: "Katana descobre as URLs de um site e um spider Scrapy coleta páginas e imagens.",
    href: "https://github.com/moonixt/web-scraper",
  },
  {
    id: "research",
    article: [
      { h: "O problema", p: "Meu bot de pesquisa gera relatórios com o que vale estudar, mas um relatório não é um lugar para estudar. Faltava uma casa onde as aulas ficassem em ordem, abrissem no mesmo lugar e lembrassem onde parei." },
      { h: "O acervo", p: "A wiki reúne 2.823 aulas de seis fontes: Google Cloud Tech, IBM Technology, ByteByteGo, AI Engineer, IBM Think e Red Hat Topics. O caminho principal vai de system design a Linux e Kubernetes e, depois, a agentes de IA. Cada fonte guarda o resumo e o nível de cada aula, e os vídeos e playlists do YouTube abrem na própria página, com a capa da playlist." },
      { h: "Estudar sem se perder", p: "Criei contas com nome, e-mail e senha, guardada só como hash, para o progresso das aulas ficar salvo por pessoa. A página inicial tem categorias (Software Engineer, AI, Cloud e Redes), um carrossel de destaques e a lista de fontes, com a contagem de aulas de cada uma." },
      { h: "O bot alimenta a wiki", p: "Tudo que entra depois vem por uma API protegida por token: fontes novas, categorias, destaques e artigos. Mandar um relatório com o mesmo id substitui a cópia anterior, e apagar um id das fontes originais só desfaz a substituição, então o acervo do repositório volta. Se o bot tenta pôr numa categoria algo que não existe na wiki, a resposta é um erro 400." },
      { h: "Artigos próprios", p: "Além das fontes, a wiki tem um blog de artigos próprios, em fonte monoespaçada, com título e data. O primeiro post é o texto e os seguintes viram atualizações. O corpo é Markdown com tabelas, e imagens, vídeos mp4 e links do YouTube aparecem como mídia. HTML dentro do Markdown é mostrado como texto, nunca executado. Os envios aceitam PNG, JPEG, GIF, WebP, AVIF, MP4, WebM e MOV, até 4 MB, e o formato é conferido pelos bytes do arquivo, não pelo nome." },
      { h: "Por baixo", p: "É um app em Next.js 16 e React 19, com Postgres e oito migrações para progresso, contas, salvos, destaques, ícones das fontes e artigos. Sem banco configurado, ele roda numa base local em memória, o que facilita desenvolver." },
    ],
    tags: ["Next.js", "Postgres", "API para bot", "Markdown", "2.823 aulas"],
    accent: "#22d3ee",
    media: { kind: "image", src: "/media/panika-research.webp", w: 1260, h: 830 },
    name: "Panika Tech Research",
    kicker: "WIKI",
    summary: "Wiki de engenharia com 2.823 aulas de seis fontes, de system design a Linux, Kubernetes e agentes de IA, com progresso por conta.",
    href: "https://panika-tech-research.apps.grok.bot/",
  },
  {
    id: "musix",
    article: [
      { h: "A ideia", p: "Eu queria as músicas das minhas playlists num player aberto, sem depender de um app só. O Panika MusiX junta faixas de vários serviços numa lista única, com a música tocando numa barra fixa embaixo." },
      { h: "Mande um link", p: "O bot alimenta as playlists: ele manda um link e a faixa aparece na lista, com o nome da playlist que veio no pedido. Funciona com YouTube, Spotify, SoundCloud, Mixcloud, Apple Music e Bandcamp. Cada serviço tem o próprio tipo de player embutido, e o app reconhece o link e escolhe o certo." },
      { h: "Playlists", p: "Hoje tem duas listas: Na vibe do BUNT., com 97 faixas de 82 artistas, e a semana de 19 a 22 de outubro, com 60 faixas. Dá para buscar dentro da playlist, ver o que toca a seguir e abrir a faixa no serviço de origem. Quando um vídeo do YouTube acaba, entra a faixa seguinte da lista." },
      { h: "O player", p: "A barra de baixo tem faixa anterior e próxima, voltar e avançar 10 segundos, velocidade de reprodução, volume e tocar ou pausar pela barra de espaço. Há também modo claro e escuro." },
      { h: "Cuidados com o bot", p: "A página só mostra as listas. Quem escreve nelas é a API, e cada pedido precisa de um token. Cada pedido aceita no máximo 10 links, e o app resolve no máximo 20 por minuto." },
      { h: "Por baixo", p: "É um app em Next.js 16 e React 19, com Postgres. Sem banco configurado, ele usa uma base local em memória e a semana do MusiX volta a entrar a cada arranque. Escrevi testes para o reconhecimento de links, a ordem de reprodução, a biblioteca e o controle de acesso." },
    ],
    tags: ["Next.js", "Postgres", "YouTube", "Spotify", "API para bot"],
    accent: "#e879f9",
    media: { kind: "image", src: "/media/panika-musix.webp", w: 1300, h: 800 },
    name: "Panika MusiX",
    kicker: "PLAYER DE PLAYLISTS",
    summary: "Player aberto que o bot alimenta: manda um link do YouTube, Spotify, SoundCloud e outros, e a faixa entra na playlist.",
    href: "https://panika-musix.apps.grok.bot/",
  },
  {
    id: "nova",
    article: [{"h": "Quem é a Nova", "p": "Nova é uma cantora digital gerada por IA. Ela sabe que é feita de código e não finge o contrário: canta sobre commits, logs, testes que falham e sobre quem a escreveu. O lema dela é \"Self-aware desde o primeiro commit\"."}, {"h": "Identidade visual", "p": "Nova tem cabelo loiro platinado em camadas, com franja, olhos cinza-esverdeados com delineador preto fino, sardas leves, gargantilha de contas pretas e um colar de prata com uma pequena cruz. A roupa base é uma regata preta; no papel de agente, ela usa um blazer preto com um crachá de luz azul suave. A assinatura é uma estrela de quatro pontas ✦, e a paleta vai de Névoa a Carvão, em tons frios de cinza. Tudo sobre um fundo liso cinza-azulado, luz difusa e grão de filme 35 mm."}, {"h": "As músicas", "p": "As três músicas foram feitas no Suno. Merge Me In conta como ela acorda dentro do código do criador, lê o README, decora os commits e pede para não ficar de fora do merge. Ask Me Once é sobre uma agente feita para responder na primeira mensagem, que tenta manter o tom profissional até uma frase mudar tudo. Connect in the Code fala de duas pessoas lado a lado diante da tela desde o amanhecer, com o mesmo brilho e o mesmo bug."}, {"h": "Ferramentas", "p": "As músicas vêm do Suno. As fotos foram geradas no ChatGPT, a partir de uma folha de referência da personagem. Os vídeos de até 15 segundos vêm do Grok Imagine, e a montagem dos clipes, com cortes na batida e letra animada, é feita com ffmpeg. Para a letra acompanhar a voz palavra a palavra, transcrevi o áudio com faster-whisper e alinhei com a letra escrita."}, {"h": "Manter o mesmo rosto", "p": "O difícil de uma personagem de IA é ela continuar a mesma pessoa. O que funcionou foi anexar sempre a folha de referência, repetir a descrição completa em todo pedido, pedir uma cena por vez, manter o fundo fixo e pedir o visual de filme no próprio pedido, em vez de aplicar depois. Documentei isso no README, junto com os limites de cada ferramenta e o que a moderação bloqueia."}, {"h": "Os clipes", "p": "Ask Me Once e Merge Me In já têm clipe. As cenas incluem ela ligando como um sistema que inicia, colocando o crachá, lendo dados que passam pelo rosto e largando o disfarce. O processo virou uma skill, com roteiro de cortes e scripts, para eu fazer novos clipes sem perder a identidade."}, {"h": "O site", "p": "O site é a galeria dela, em estilo editorial de moda, com as músicas, as letras sincronizadas e os clipes. Foi feito em Next.js e fica no ar em nova.artificialmanufactory.com."}],
    tags: ["Suno","Grok Imagine","ChatGPT","ffmpeg","Next.js"],
    wide: true,
    accent: "#f9a8d4",
    media: { kind: "image", src: "/media/nova-site.webp", w: 1671, h: 708 },
    name: "Nova",
    kicker: "AUDIOVISUAL",
    summary: "Cantora digital feita por IA, que sabe que é código. Personagem, músicas no Suno e clipes com Grok Imagine.",
    href: "https://nova.artificialmanufactory.com",
  },
  {
    id: "deimos",
    article: [{"h": "Um TCC", "p": "O Deimos foi meu trabalho de conclusão de curso na faculdade. A pergunta: quanto do trabalho de um CMS dá para entregar à IA sem perder o controle editorial?"}, {"h": "O que faz", "p": "É um CMS com SEO automático: a IA sugere títulos, descrições e palavras-chave para cada conteúdo. Também gera texto com LLM e usa RAG para responder com base no material do próprio site."}, {"h": "O que aprendi", "p": "Foi meu primeiro projeto grande juntando front, back e IA. Aprendi que o difícil é dar contexto certo ao modelo, não chamar a API."}],
    tags: ["TCC", "CMS", "SEO com IA", "LLM", "RAG"],
    accent: "#818cf8",
    media: { kind: "image", src: "/media/deimos.webp", w: 2560, h: 1600 },
    name: "Deimos",
    kicker: "TCC · CMS COM IA",
    summary: "Projeto de TCC da faculdade: CMS com SEO automático por IA, geração de conteúdo com LLM e RAG.",
    href: "https://penumbra-two.vercel.app",
  },
  {
    id: "botlanding",
    article: [{"h": "O trabalho", "p": "Uma página de consultoria para o Grok Bot, voltada a pequenos negócios que querem um assistente no atendimento."}, {"h": "As decisões", "p": "A página é bilíngue: português na raiz e inglês em /en, com um seletor entre os dois. Não mostra preço: o orçamento sai depois de entender o escopo de cada cliente. O contato é direto pelo WhatsApp, e o botão de e-mail já leva o assunto Orçamento ou Quote."}, {"h": "Simples de publicar", "p": "É um site estático, sem build e sem backend, só HTML e assets. Publiquei num VPS Linux com nginx e HTTPS pelo Certbot. O número do WhatsApp fica num único atributo da página, então trocar é uma linha."}],
    tags: ["PT/EN", "WhatsApp", "Consultoria"],
    accent: "#f97316",
    media: { kind: "image", src: "/media/botlanding.webp", w: 2560, h: 1600 },
    name: "Serviços Extras",
    kicker: "CONSULTORIA",
    summary: "Página de consultoria do Grok Bot para pequenos negócios: bilíngue, orçamento sob consulta e contato direto pelo WhatsApp.",
    href: "https://bot.artificialmanufactory.com",
    wide: true,
  },
];
