/**
 * Conteúdo do guia em slides (/guia).
 * Para mudar um texto, edite só este arquivo.
 *
 * Material de onboarding do template — pode ser removido quando a aplicação
 * tiver a própria tela inicial (ver CLAUDE.md, seção "Guia do template").
 */

export type Slide = {
  /** Rótulo curto no topo do slide */
  kicker: string;
  title: string;
  /** Parágrafo de abertura */
  lead?: string;
  /** Lista de pontos */
  points?: { title: string; text: string }[];
  /** Tabela simples de 3 colunas (ex.: regras de dados) */
  table?: { head: [string, string, string]; rows: [string, string, string][] };
  /** Passos numerados */
  steps?: string[];
  /** Destaque no rodapé do slide */
  note?: string;
};

export const slides: Slide[] = [
  {
    kicker: "Objetivo",
    title: "Ferramentas internas da MundPay, criadas por qualquer área",
    lead:
      "Este é o template oficial para novas aplicações internas feitas com ajuda de IA. Ele permite que pessoas de qualquer área construam o que precisam dentro de uma estrutura que o time de tecnologia já conhece e sabe publicar.",
    points: [
      { title: "Padronizado", text: "Toda aplicação nasce com a mesma base: login, banco, cache e regras." },
      { title: "Seguro", text: "Acesso a dados da MundPay controlado, sem escrita direta em produção." },
      { title: "Pronto para deploy", text: "Docker e healthcheck prontos: o time de tecnologia publica sem retrabalho." },
    ],
  },
  {
    kicker: "Antes de começar",
    title: "O que você precisa ter",
    steps: [
      "VPN da MundPay (WireGuard) ligada.",
      "Token pessoal do Second Brain na variável SECOND_BRAIN_MCP_TOKEN (peça ao time de tecnologia — vale 90 dias).",
      "Node.js, Docker e Claude Code instalados.",
      "Rodar `npm install` e `npm run setup` — isso sobe banco, cache e login.",
      "Rodar `npm run dev` e abrir http://localhost:3000.",
    ],
    note: "Ao abrir o Claude Code no projeto, ele mostra automaticamente o que está faltando no seu ambiente.",
  },
  {
    kicker: "Second Brain",
    title: "O Second Brain é obrigatório",
    lead:
      "É a base de conhecimento da MundPay: modelagem das tabelas, processos, regras de negócio e glossário. A IA consulta o Second Brain (via MCP) antes de implementar qualquer coisa que envolva a MundPay.",
    points: [
      { title: "Fonte da verdade", text: "Nomes de tabelas, colunas e regras vêm de lá — a IA não adivinha." },
      { title: "Só pela VPN", text: "Sem VPN, o Second Brain não responde e a IA para e te orienta a conectar." },
      { title: "Não documentado?", text: "A IA avisa e você confirma com o time de tecnologia." },
    ],
  },
  {
    kicker: "Dados",
    title: "As 3 regras de ouro dos dados",
    table: {
      head: ["Preciso...", "Onde", "Como"],
      rows: [
        ["Guardar dados da própria ferramenta", "Banco da aplicação", "Livre: leitura e escrita"],
        ["Ler dados da MundPay", "Base da MundPay", "Somente leitura — conexão bloqueia escrita"],
        ["Criar ou alterar dados da MundPay", "API da MundPay", "Somente pela API, nunca direto no banco"],
      ],
    },
    note: "Nada de copiar dados da MundPay como cópia permanente. Para desempenho, use cache com prazo.",
  },
  {
    kicker: "Endpoints",
    title: "Falta um endpoint? Peça ao dev",
    lead:
      "Quando a ferramenta precisa gravar algo na MundPay e a API ainda não oferece isso, não é um bloqueio — é o processo.",
    steps: [
      "A IA identifica todas as operações de escrita que a funcionalidade precisa.",
      "Agrupa as que faltam em docs/solicitacao-de-endpoints.md, com tudo que o dev precisa saber.",
      "Continua construindo: a tela mostra “aguardando liberação” só nessa ação.",
      "Você envia o documento ao time de tecnologia.",
      "Quando o endpoint chega, a IA troca a função pendente pela chamada real.",
    ],
  },
  {
    kicker: "Login e usuários",
    title: "Uma conta MundPay, sem senha nova",
    points: [
      { title: "SSO pelo Authentik", text: "O login é o da MundPay. A aplicação nunca tem cadastro ou senha própria." },
      { title: "Usuário automático", text: "No primeiro acesso, a pessoa é criada na tabela users, vinculada à conta do Authentik." },
      { title: "Dados por usuário", text: "Tudo que é “de alguém” se liga ao ID do usuário, nunca ao e-mail." },
      { title: "Sair de verdade", text: "O botão Sair encerra a sessão na aplicação e no Authentik." },
    ],
  },
  {
    kicker: "Segurança",
    title: "Regras que não se negociam",
    points: [
      { title: "Segredos no .env", text: "Senhas, tokens e URLs nunca no código, no chat ou no git." },
      { title: "Tudo exige login", text: "Toda página e toda ação no servidor verificam o usuário." },
      { title: "Dados sensíveis", text: "CPF, dados bancários e de clientes: só o necessário, mascarado." },
      { title: "Nada inventado", text: "Sem dados falsos que pareçam reais. Exemplos sempre marcados como exemplo." },
    ],
  },
  {
    kicker: "Trabalhando com a IA",
    title: "Como o Claude trabalha com você",
    points: [
      { title: "Português simples", text: "Explica o que vai fazer e o que fez, sem jargão." },
      { title: "Passos pequenos", text: "Uma tela ou funcionalidade por vez, verificando erros antes de dizer “pronto”." },
      { title: "Pergunta quando não sabe", text: "Regra de negócio não clara? Consulta o Second Brain ou pergunta a você." },
      { title: "Respeita a estrutura", text: "Não troca a stack nem mexe em login e deploy sem aprovação do time de tecnologia." },
    ],
  },
  {
    kicker: "Produção",
    title: "Do protótipo à produção",
    steps: [
      "Você constrói e testa localmente com a IA.",
      "Envia ao time de tecnologia o repositório e o pedido de endpoints (se houver).",
      "O time publica com o Dockerfile do template e configura as variáveis de produção.",
      "O healthcheck (/api/health) garante que tudo está no ar.",
    ],
    note: "Precisa de algo fora do padrão (outro banco, fila, armazenamento)? Converse antes com o time de tecnologia.",
  },
];
