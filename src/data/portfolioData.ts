export type ProjectCategory =
  | 'Automações & Bots'
  | 'Sistemas & Web'
  | 'QA & Visão Computacional'
  | 'Mobile & Desktop'
  | 'Jogos & CLI';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  longDescription: string;
  tags: string[];
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivateRepo?: boolean;
  badge?: string;
  stats?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: string; // 'Aplicado com IA' | 'Em Exploração' | 'Prático'
    icon?: string;
    description: string;
  }[];
}

export interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  location?: string;
  type: 'academic' | 'project' | 'course';
  description: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: 'Wander Silva',
  fullName: 'Wander Silva Andrade',
  title: 'Criador de Soluções & Automações com IA',
  subtitle: 'Agentes IA & MCP • Automações & QA • Full Stack • Mobile & Desktop',
  bio: 'Exploro e utilizo o poder da Inteligência Artificial como principal alavanca para idealizar, prototipar e construir aplicações web, apps mobile/desktop, suítes de QA automatizado, agentes de IA e automações operacionais — transformando problemas reais em ferramentas práticas.',
  location: 'Santa Catarina, Brasil',
  email: 'wandermaci3l@gmail.com',
  github: 'https://github.com/WanderSlv',
  githubUsername: 'WanderSlv',
  linkedin: 'https://www.linkedin.com/in/wander-silva-andrade/',
  status: 'Criando projetos e soluções potencializados por IA',
  avatarUrl: 'https://avatars.githubusercontent.com/u/165096619?v=4',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'IA, Automações & QA',
    iconName: 'Cpu',
    skills: [
      {
        name: 'Engenharia de Prompt & Agentes IA',
        level: 'Prático',
        description:
          'Orquestração de LLMs (Gemini, Ollama, Claude Code) e criação de skills universais (.agents) para acelerar engenharia, suporte e diagnóstico',
      },
      {
        name: 'Model Context Protocol (MCP) & Extensões',
        level: 'Prático',
        description:
          'Extensões Chrome Manifest V3 com injeção DOM em React-Select (Atlaskit), integração Jira MCP e inspeção de fluxos conversacionais',
      },
      {
        name: 'QA Automatizado & Regressão Visual',
        level: 'Prático',
        description:
          'Suítes E2E com Selenium, Pytest e testes de API REST, combinadas a comparação pixel a pixel com OpenCV e dashboards web em tempo real',
      },
      {
        name: 'Visão Computacional (YOLOv8 & OpenCV)',
        level: 'Aplicado com IA',
        description:
          'Detecção veicular em tempo real, OCR de placas (EasyOCR) e processamento de imagens integrado a APIs',
      },
      {
        name: 'Chatbots & Atendimento Multicanal',
        level: 'Prático',
        description:
          'Engines de fluxo visual (ReactFlow), Lead Scoring e integração com WhatsApp (Baileys), Telegram Bot/GramJS e WebSockets',
      },
      {
        name: 'Web Scraping & Monitores',
        level: 'Aplicado com IA',
        description:
          'Robôs de monitoramento contínuo para tarifas aéreas, eventos (Discovery API V2) e alertas automatizados',
      },
    ],
  },
  {
    title: 'Back-End & Bancos de Dados',
    iconName: 'Server',
    skills: [
      {
        name: 'Node.js, NestJS & Express',
        level: 'Prático',
        description:
          'APIs RESTful e WebSockets com TypeScript, NestJS 11, Express, autenticação JWT, validação com Zod e testes automatizados',
      },
      {
        name: 'Python, FastAPI, CLI & SSH',
        level: 'Prático',
        description:
          'Ferramentas CLI com Web UI nativa, automações remotas via SSH, sanitização LGPD em tempo real, TUI (curses) e APIs FastAPI',
      },
      {
        name: 'PostgreSQL, Prisma ORM & SQLite',
        level: 'Prático',
        description:
          'Modelagem relacional, migrações, seeds, auditoria e persistência com Prisma ORM, PostgreSQL, SQLite e Supabase (RLS)',
      },
      {
        name: 'Java, Spring Boot & Linguagem C',
        level: 'Em Exploração',
        description:
          'Fundamentos de POO e APIs em Java/Spring Boot (Alura) e desenvolvimento em C com Raylib na graduação no IFSC',
      },
    ],
  },
  {
    title: 'Front-End, Mobile & Desktop',
    iconName: 'Layout',
    skills: [
      {
        name: 'React 19, Vite & ReactFlow',
        level: 'Prático',
        description:
          'SPAs modernas, painéis administrativos com Recharts, construtores visuais de fluxos e testes com Vitest',
      },
      {
        name: 'Next.js 16 & Tailwind CSS v4',
        level: 'Aplicado com IA',
        description:
          'Aplicações web com App Router, páginas orientadas à conversão, estilização ágil responsiva e dark mode',
      },
      {
        name: 'React Native & Expo',
        level: 'Aplicado com IA',
        description:
          'Aplicativos mobile multiplataforma com Expo Router, React Navigation e TypeScript',
      },
      {
        name: 'Tauri (Desktop)',
        level: 'Aplicado com IA',
        description:
          'Aplicativos desktop corporativos leves combinando backend Rust com interfaces web React',
      },
    ],
  },
  {
    title: 'DevOps, Testes & Ambiente',
    iconName: 'Database',
    skills: [
      {
        name: 'Git, GitHub & GitHub Actions',
        level: 'Prático',
        description:
          'Versionamento, fluxos em equipe, deploy contínuo no GitHub Pages e scripts instaladores cross-platform',
      },
      {
        name: 'Docker & Docker Compose',
        level: 'Aplicado com IA',
        description:
          'Orquestração de bancos PostgreSQL, backends e serviços containerizados para desenvolvimento e produção',
      },
      {
        name: 'Jest, Vitest & Pytest',
        level: 'Prático',
        description:
          'Testes unitários, de componentes, de API e E2E automatizados para garantir confiabilidade das entregas',
      },
      {
        name: 'Linux, SSH & Cloud (Vercel)',
        level: 'Prático',
        description:
          'Ambiente Linux diário, automações em servidores remotos via SSH, Obsidian e publicação na Vercel',
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'jira-ai-assistant',
    title: 'Jira AI Assistant — Automação de Chamados com IA',
    subtitle: 'Preenchimento em 1 clique via Chrome Extension, IA Multimodal & Jira MCP',
    category: 'Automações & Bots',
    description:
      'Assistente local que transforma relatos informais, prints e logs em chamados canônicos no Jira com 1 clique, unindo extensão Chrome Manifest V3, IA multimodal (Gemini/Ollama) e integração direta com Jira MCP.',
    longDescription:
      'O Jira AI Assistant elimina o atrito na abertura e triagem de chamados técnicos. Conta com servidor Node.js/Express, múltiplos provedores de IA (Google Gemini, Ollama local offline e fallback determinístico) com análise e anexo automático de prints colados via Ctrl+V, além de uma extensão Chrome Manifest V3 com botão flutuante direto no Jira e suporte a portais Jira Service Management (/form/34) via polling assíncrono em React-Select (Atlaskit). Inclui a skill nativa jira-card-creator integrada ao Jira MCP (jira_create_issue) e mais de 30 testes automatizados com Jest.',
    tags: ['JavaScript', 'Chrome Extension', 'Node.js', 'Gemini & Ollama', 'Jira MCP', 'Jest'],
    techStack: [
      'JavaScript (ES6+)',
      'Chrome Extension (Manifest V3)',
      'Node.js & Express',
      'Google Gemini AI',
      'Ollama (Local LLMs)',
      'Jira MCP (jira_create_issue)',
      'React-Select / Atlaskit DOM Injection',
      'Jest',
      'Tailwind CSS',
    ],
    features: [
      'Geração canônica de chamados técnicos (título, contexto, esperado vs. observado, passos e análise técnica)',
      'Extensão Chrome Manifest V3 com botão flutuante no Jira, suporte ao JSM (/form/34) e polling assíncrono em React-Select',
      'IA Multimodal com colagem de prints (Ctrl+V), análise visual e anexo automático de evidências no chamado',
      'Multi-provedor de IA (Google Gemini, Ollama offline e fallback determinístico sem chave de API)',
      'Skill nativa jira-card-creator conectada ao Jira MCP e à skill nina-log-analysis, com 30+ testes Jest',
    ],
    isPrivateRepo: true,
    badge: 'Chrome Ext & MCP',
    stats: [
      { label: 'Automação', value: '1-Click Jira & JSM' },
      { label: 'Qualidade', value: '30+ Testes Jest' },
    ],
  },
  {
    id: 'analisa-log-ia',
    title: 'Auxiliador em Análise de Log (analisa-log)',
    subtitle: 'Diagnóstico de incidentes com IA, SSH, Web UI Local, MCP & Obsidian',
    category: 'Automações & Bots',
    description:
      'Ferramenta CLI e Web UI para diagnóstico acelerado de logs em produção com IA, atalho remoto SSH (@host/servico), sanitização LGPD em tempo real, integração com MCP e documentação no Obsidian.',
    longDescription:
      'Criado para equipes de suporte, operações e DevOps, o analisa-log acelera a investigação de incidentes sem instalar nada em servidores de produção. Suporta análise via clipboard (-c), pipe ou atalho remoto direto (@host/servico), interface web local nativa em Python (analisa-log --ui), sanitização automática LGPD, salvamento estruturado no Obsidian (--save) e conexão com MCP para inspeção de fluxos conversacionais. Traz a skill universal nina-log-analysis (.agents) compatível com Antigravity e Claude Code, com instalador em 1 comando, proteções contra prompt injection e travas anti-loop.',
    tags: ['Python', 'CLI', 'Web UI', 'SSH', 'LGPD', 'MCP', 'Obsidian'],
    techStack: [
      'Python 3',
      'CLI & Shell Scripts',
      'Web UI Local Python',
      'Automação SSH (@host/servico)',
      'Sanitizador Regex LGPD',
      'Model Context Protocol (MCP)',
      'Skills Universais (.agents)',
      'Obsidian Integration',
    ],
    features: [
      'Leitura instantânea via clipboard (-c), pipe ou atalho SSH remoto direto (@host/servico) sem tocar em produção',
      'Interface Gráfica Web Local (analisa-log --ui) com seleção rápida de serviços, filtros e visualização ao vivo',
      'Sanitização LGPD em tempo real (ofuscação de CPFs, telefones, tokens e dados sensíveis)',
      'Skill universal nina-log-analysis com instalador em 1 linha, suporte a Antigravity/Claude Code e trava anti-prompt-injection',
      'Documentação automática em Markdown no Obsidian (--save), timeouts de segurança e suíte de testes unitários',
    ],
    isPrivateRepo: true,
    badge: 'CLI & IA Produção',
    stats: [
      { label: 'Modos', value: 'SSH + CLI + Web UI' },
      { label: 'Segurança', value: 'LGPD & Anti-Loop' },
    ],
  },
  {
    id: 'automatizar-testes-ninachat',
    title: 'Automatizar Testes NinaChat — QA E2E & Regressão Visual',
    subtitle: 'Suíte E2E (Selenium + API), Regressão Visual OpenCV e Dashboard Web',
    category: 'QA & Visão Computacional',
    description:
      'Suíte completa de testes automatizados (UI, API REST e regressão visual em 26 telas com OpenCV) acompanhada de dashboard web em tempo real e instalador em 1 comando para Linux, macOS e Windows.',
    longDescription:
      'Plataforma de garantia de qualidade desenvolvida em Python para validar ponta a ponta fluxos críticos da plataforma NinaChat. Combina Page Objects em Selenium com clientes de API REST no pytest em 12 módulos de teste — incluindo validação ativa de 13 filtros de conversas, envio de arquivos/áudio com transcrição, transferências e chat de equipe — além de uma engine própria de regressão visual pixel a pixel em 26 telas com OpenCV. Inclui servidor web local (server.py) para disparar e acompanhar os testes no navegador e instaladores 1-linha cross-platform.',
    tags: ['Python', 'Selenium', 'Pytest', 'OpenCV', 'QA E2E', 'Dashboard Web'],
    techStack: [
      'Python 3',
      'Selenium WebDriver',
      'Pytest',
      'Requests (API REST)',
      'OpenCV & NumPy',
      'WebDriver Manager',
      'Dashboard Web Local',
      'Shell & PowerShell Installers',
    ],
    features: [
      '12 módulos E2E cobrindo login, chat, anexos/áudio, mensagens rápidas, CRUD de tags, transferências, histórico e 13 filtros',
      'Engine de regressão visual pixel a pixel comparando baselines e diffs em 26 telas com OpenCV',
      'Dashboard Web local em tempo real (porta 8000) para execução completa ou seletiva da suíte',
      'Arquitetura limpa separada em Page Objects, API clients, fixtures pytest e engine visual',
      'Setup automático em 1 linha (Linux, macOS e Windows) com git pull, venv, dependências e .env guiado',
    ],
    isPrivateRepo: true,
    badge: 'QA & OpenCV',
    stats: [
      { label: 'Cobertura', value: '12 Módulos + 26 Telas' },
      { label: 'Setup', value: '1-Line Cross-Platform' },
    ],
  },
  {
    id: 'autobot-veiculos',
    title: 'AutoBot — Plataforma de Atendimento & Venda de Veículos',
    subtitle: 'Flow Builder visual, Inbox multicanal e CRM com NestJS, React 19 e PostgreSQL',
    category: 'Sistemas & Web',
    description:
      'Plataforma full stack para concessionárias com construtor visual de fluxos (React Flow), inbox multicanal (WhatsApp, Telegram e WebSocket), Lead Scoring com IA, gestão de estoque e agendamentos.',
    longDescription:
      'O AutoBot evoluiu para uma arquitetura modular desacoplada com back-end em NestJS 11 + Prisma ORM + PostgreSQL 16 e front-end em React 19 + Vite + Tailwind CSS. Reúne construtor visual de fluxos conversacionais (@xyflow/react), atendimento unificado em tempo real via WhatsApp (Baileys), Telegram Bot/GramJS e Chat Web (Socket.io), qualificação automática de leads (HOT/WARM/COLD) com suporte a Ollama/OpenAI, gestão de estoque com exportação para OLX/Facebook Marketplace, módulo de agendamentos, RBAC, auditoria, criptografia AES-256-GCM e CSP — com testes automatizados (Jest/Vitest) e deploy ativo na Vercel.',
    tags: ['NestJS', 'React 19', 'TypeScript', 'ReactFlow', 'Prisma', 'WhatsApp & Telegram'],
    techStack: [
      'NestJS 11 & TypeScript',
      'Prisma ORM & PostgreSQL 16',
      'React 19 & Vite',
      '@xyflow/react (React Flow)',
      'Tailwind CSS & TanStack Query',
      'Socket.io & WhatsApp (Baileys)',
      'Telegraf / GramJS (Telegram)',
      'Ollama / OpenAI',
      'Jest, Vitest & Docker',
    ],
    features: [
      'Construtor Visual de Fluxos (Flow Builder) com grafos interativos, variáveis dinâmicas, condições, nós com IA e simulador ao vivo',
      'Inbox multicanal em tempo real integrando WhatsApp (Baileys), Telegram Bot, Telegram Pessoal (GramJS) e Web Widget (Socket.io)',
      'CRM com Lead Scoring automático (HOT/WARM/COLD), disparo ativo (Outreach) e importação em lote via CSV/Excel',
      'Gestão completa de estoque com geração de pacote ZIP de fotos e anúncios formatados para OLX e Facebook Marketplace',
      'Segurança e operação: RBAC, agendamentos, auditoria de mutações, rate limiting, criptografia AES-256-GCM e headers CSP',
    ],
    liveUrl: 'https://venda-de-veiculos.vercel.app',
    isPrivateRepo: true,
    badge: 'Full Stack + Online',
    stats: [
      { label: 'Arquitetura', value: 'NestJS 11 + React 19' },
      { label: 'Canais', value: 'WhatsApp, TG & Web' },
    ],
  },
  {
    id: 'mega-puf-design',
    title: 'Mega Puf Design — Catálogo & Plataforma Comercial',
    subtitle: 'Aplicação web em Next.js 16, Prisma e PostgreSQL focada em conversão',
    category: 'Sistemas & Web',
    description:
      'Plataforma web para fabricação, venda e reforma de pufs com catálogo filtrável, página dedicada de reformas, avaliações de clientes e orçamento direto pelo WhatsApp.',
    longDescription:
      'Desenvolvido com Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 e Prisma ORM com banco containerizado via Docker Compose. O projeto foi estruturado para gerar vendas e orçamentos diretos via WhatsApp, oferecendo páginas dedicadas para catálogo de produtos, serviço especializado de reforma de pufs, história da fábrica, avaliações e formulário de contato.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'Tailwind v4', 'Docker'],
    techStack: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Tailwind CSS v4',
      'Docker Compose',
    ],
    features: [
      'Catálogo estruturado de pufs com filtros por modelo, material, tamanho e faixa de preço',
      'Página dedicada à Reforma de Pufs focada em conversão com CTA direto para WhatsApp',
      'Seções de avaliações de clientes, página institucional e formulário de contato',
      'Modelagem com Prisma ORM e ambiente pronto com Docker Compose',
    ],
    githubUrl: 'https://github.com/WanderSlv/megapuf',
    badge: 'Next.js 16',
    stats: [
      { label: 'Stack', value: 'Next.js 16 + Prisma' },
      { label: 'Foco', value: 'Catálogo & Conversão' },
    ],
  },
  {
    id: 'gestao-comercial-cia',
    title: 'Sistema de Gestão Comercial — Cia da Saúde',
    subtitle: 'PDV completo, estoque, comissões, auditoria e dashboard gerencial',
    category: 'Sistemas & Web',
    description:
      'Sistema completo para operação diária de loja com PDV, controle de estoque com estorno automático, clientes com validação de CPF, vendedores, auditoria e gráficos gerenciais.',
    longDescription:
      'Construído com back-end Node.js/Express + Prisma ORM + SQLite + JWT/bcryptjs e front-end SPA em React + Vite + Recharts. O MVP implementa 9 módulos operacionais completos: ponto de venda interativo com descontos e parcelamento, controle automatizado de movimentações de estoque e estornos em cancelamentos, validação matemática de CPF, apuração de comissões de vendedores, dashboard gerencial com alertas de estoque crítico, logs de auditoria ADMIN e importação/exportação em lote via CSV.',
    tags: ['Node.js', 'Express', 'Prisma', 'SQLite', 'React', 'Recharts'],
    techStack: [
      'Node.js & Express',
      'Prisma ORM',
      'SQLite',
      'JWT & bcryptjs',
      'React & Vite',
      'Recharts',
      'Lucide React',
    ],
    features: [
      'PDV interativo com carrinho, busca autocomplete por nome/CPF, descontos, parcelamento e estorno automático de estoque',
      'Cadastro completo de clientes (validação matemática de CPF), produtos (margem/código de barras) e vendedores com comissões',
      'Dashboard gerencial com gráficos Recharts (faturamento vs. volume), ranking de vendedores e alertas de estoque crítico',
      'Auditoria automática de ações sensíveis para ADMIN e carga/exportação em lote via CSV',
    ],
    isPrivateRepo: true,
    badge: 'PDV & Gestão',
    stats: [
      { label: 'Escopo', value: '9 Módulos Completos' },
      { label: 'Stack', value: 'Express + Prisma + React' },
    ],
  },
  {
    id: 'financeiro-pessoal',
    title: 'Sistema de Gestão Financeira Pessoal',
    subtitle: 'Controle de despesas, receitas e resumos analíticos com autenticação JWT',
    category: 'Sistemas & Web',
    description:
      'Aplicação full stack em TypeScript com API REST (Express + Prisma + PostgreSQL + Zod), autenticação JWT e painel interativo em React com gráficos Recharts.',
    longDescription:
      'Projeto estruturado em monorepo (backend/ e frontend/) com back-end em Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, autenticação JWT e validação de esquemas com Zod. O front-end em React, React Router, Tailwind CSS e Recharts entrega gestão completa de transações, resumo financeiro consolidado, notificações toast, seed de demonstração e configuração pronta para deploy na Vercel.',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'React', 'Zod'],
    techStack: [
      'Node.js & Express',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'JWT & Zod',
      'React & React Router',
      'Recharts & Tailwind CSS',
    ],
    features: [
      'Autenticação JWT completa (login e registro) com validação de dados via Zod',
      'CRUD completo de despesas e receitas persistidas em PostgreSQL com Prisma ORM',
      'Dashboard analítico com resumos financeiros e gráficos interativos em Recharts',
      'Seed de demonstração automatizado e configuração pronta para Vercel',
    ],
    isPrivateRepo: true,
    badge: 'Full Stack TS',
    stats: [
      { label: 'Banco', value: 'PostgreSQL + Prisma' },
      { label: 'Validação', value: 'TypeScript + Zod' },
    ],
  },
  {
    id: 'projeto-seal',
    title: 'Projeto SEAL — App de Apoio à Educação Especial',
    subtitle: 'Aplicativo Mobile em React Native & Expo para o município de São José (SC)',
    category: 'Mobile & Desktop',
    description:
      'Aplicativo mobile criado em equipe para centralizar orientações e procedimentos do Setor de Educação Especial de São José (SC), apoiando pais e responsáveis com informação oficial.',
    longDescription:
      'O Projeto SEAL foi concebido para modernizar e centralizar a comunicação entre o Setor de Educação Especial do município de São José e as famílias atendidas. Desenvolvido em React Native com Expo, Expo Router e TypeScript, garante que apenas o setor responsável publique conteúdos oficiais, oferecendo uma fonte confiável, acessível e segura de dúvidas e procedimentos em Android, iOS e Web.',
    tags: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Mobile'],
    techStack: [
      'React Native 0.79',
      'Expo 53',
      'Expo Router',
      'React 19',
      'TypeScript',
      'React Navigation',
      'Jest',
    ],
    features: [
      'Centralização prática de procedimentos e dúvidas do Setor de Educação Especial para pais e responsáveis',
      'Publicação controlada exclusivamente pelo setor responsável para máxima confiabilidade das informações',
      'Navegação baseada em rotas com Expo Router e suporte multiplataforma (Android, iOS e Web)',
    ],
    isPrivateRepo: true,
    badge: 'Mobile Impacto Social',
    stats: [
      { label: 'Plataforma', value: 'React Native + Expo' },
      { label: 'Objetivo', value: 'Educação Especial SC' },
    ],
  },
  {
    id: 'leitura-carro-ia',
    title: 'Visão Computacional & Reconhecimento de Placas',
    subtitle: 'Detecção de veículos e OCR inteligente com YOLOv8 e OpenCV',
    category: 'QA & Visão Computacional',
    description:
      'MVP funcional para controle autônomo de acesso e estacionamento utilizando modelos de IA para detecção de veículos e OCR de placas.',
    longDescription:
      'Sistema de visão computacional desenvolvido com orientação de IA que processa streams de vídeo e fotos de câmeras. Aplica o modelo YOLOv8 para detecção precisa da presença veicular e algoritmos EasyOCR para leitura automática e higienização de placas, expondo endpoints via FastAPI.',
    tags: ['Python', 'YOLOv8', 'OpenCV', 'EasyOCR', 'FastAPI', 'SQLite'],
    techStack: ['Python 3.10+', 'FastAPI', 'YOLOv8 (Ultralytics)', 'OpenCV', 'EasyOCR', 'SQLite', 'Pydantic'],
    features: [
      'Detecção em tempo real de automóveis via rede neural YOLOv8',
      'Reconhecimento óptico de caracteres (OCR) de placas brasileiras/Mercosul',
      'API RESTful rápida com FastAPI para consulta e registro de acessos',
      'Armazenamento estruturado de histórico com timestamp e logs de confiança',
    ],
    badge: 'Visão Computacional',
    stats: [
      { label: 'Modelo', value: 'YOLOv8 Neural Net' },
      { label: 'Framework', value: 'FastAPI + OpenCV' },
    ],
  },
  {
    id: 'gestao-abertura-cargos',
    title: 'Sistema Desktop Corporativo de Gestão de Cargos',
    subtitle: 'App Desktop nativo com Tauri, React e Supabase',
    category: 'Mobile & Desktop',
    description:
      'Software corporativo criado com IA para RH e liderança gerenciarem requisições de vagas e cargos com autenticação segura.',
    longDescription:
      'Criado com auxílio de IA combinando o framework Tauri (Rust) com a agilidade do React e Tailwind no front-end. Toda a persistência é gerenciada via Supabase, contando com políticas granulares de segurança (Row Level Security) e sincronização em nuvem.',
    tags: ['Tauri (Rust)', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    techStack: ['Tauri', 'Rust Backend Engine', 'React', 'TypeScript', 'Supabase DB', 'Tailwind CSS'],
    features: [
      'Executável Desktop com pegada de memória reduzida via Tauri',
      'Fluxo completo de solicitação, triagem e aprovação de cargos',
      'Segurança corporativa com Supabase Auth e Row Level Security',
      'Interface limpa com suporte a modo escuro e filtros avançados',
    ],
    badge: 'Desktop App',
    stats: [
      { label: 'Engine', value: 'Tauri / Rust' },
      { label: 'Auth & DB', value: 'Supabase RLS' },
    ],
  },
  {
    id: 'tetris-terminal',
    title: 'Tetris Terminal — Jogo Clássico em Python',
    subtitle: 'Implementação completa em terminal com curses e testes unitários',
    category: 'Jogos & CLI',
    description:
      'Jogo Tetris completo rodando diretamente no terminal com Python curses, mecânicas clássicas responsivas e suíte de testes unitários dedicada.',
    longDescription:
      'Implementação completa do clássico Tetris para terminal escrita em Python puro utilizando a biblioteca nativa curses. Conta com renderização fluida no console, sistema completo de rotação, detecção de colisões, limpeza de linhas, pontuação progressiva e uma suíte dedicada de testes automatizados (test_tetris.py) garantindo a confiabilidade das regras do jogo.',
    tags: ['Python', 'Curses (TUI)', 'Terminal Game', 'Unittest'],
    techStack: ['Python 3', 'Curses (Biblioteca Padrão)', 'Unittest'],
    features: [
      'Interface interativa de terminal (TUI) sem dependências externas pesadas',
      'Lógica completa de peças, rotação, detecção de colisão e progressão de nível',
      'Suíte de testes unitários automatizados (test_tetris.py) validando as regras de jogo',
    ],
    githubUrl: 'https://github.com/WanderSlv/tetris',
    badge: 'Python TUI',
    stats: [
      { label: 'Linguagem', value: 'Python Puro' },
      { label: 'Qualidade', value: 'Testes Unitários' },
    ],
  },
  {
    id: 'fuja-das-bolas',
    title: 'A Fuja das Bolas — Jogo em C & Raylib (IFSC)',
    subtitle: 'Trabalho final de Programação I no IFSC Campus São José',
    category: 'Jogos & CLI',
    description:
      'Jogo 2D de sobrevivência desenvolvido em linguagem C e Raylib como projeto final de PRG1 no IFSC, com pontuação dinâmica por tempo e ranking persistido em arquivo.',
    longDescription:
      'Desenvolvido como trabalho final da disciplina de Programação I no Instituto Federal de Santa Catarina (IFSC - Campus São José). Escrito em linguagem C com a biblioteca gráfica Raylib e automação de compilação via Makefile, desafia o jogador a desviar de múltiplos obstáculos esféricos enquanto converte o tempo de sobrevivência em pontuação e salva os recordes em highscores.txt.',
    tags: ['C', 'Raylib', 'Makefile', 'GCC', 'IFSC'],
    techStack: ['Linguagem C', 'Raylib', 'GCC', 'Makefile', 'Linux'],
    features: [
      'Loop gráfico 2D e detecção de colisões implementados diretamente em C com Raylib',
      'Pontuação dinâmica baseada no tempo de sobrevivência com persistência local de recordes',
      'Compilação automatizada via Makefile documentada para Linux (openSUSE/Debian) e Windows',
    ],
    githubUrl: 'https://github.com/WanderSlv/PRG1-projetoFinal-Homolog',
    badge: 'IFSC • C & Raylib',
    stats: [
      { label: 'Linguagem', value: 'C + Raylib' },
      { label: 'Origem', value: 'Projeto Final IFSC' },
    ],
  },
  {
    id: 'notificacao-passagens',
    title: 'Crawler & Monitor de Passagens Aéreas',
    subtitle: 'Automação inteligente de busca de tarifas e disparos de alertas',
    category: 'Automações & Bots',
    description:
      'Robô de monitoramento contínuo de passagens aéreas que analisa variações de preços e dispara notificações automáticas de oportunidades.',
    longDescription:
      'Ferramenta desenvolvida em Python com auxílio de IA para rastrear preços de passagens aéreas em tempo real. Utiliza estratégias de web scraping para identificar reduções significativas de tarifa, persistindo o histórico em SQLite e disparando alertas formatados.',
    tags: ['Python', 'Web Scraping', 'Automação', 'SQLite', 'Alertas'],
    techStack: ['Python', 'BeautifulSoup', 'Requests', 'SQLite', 'HTML/CSS Alerts'],
    features: [
      'Monitoramento periódico e agendado de rotas aéreas',
      'Cálculo de variação percentual de preços contra a média histórica',
      'Disparo de alertas formatados com links diretos de compra',
      'Execução leve e silenciosa em background',
    ],
    badge: 'Automação Python',
    stats: [
      { label: 'Linguagem', value: 'Python' },
      { label: 'Persistência', value: 'Histórico SQLite' },
    ],
  },
  {
    id: 'ticketmaster-monitor',
    title: 'Monitor de Ingressos & Eventos em Tempo Real',
    subtitle: 'Rastreamento de disponibilidade via Discovery API V2',
    category: 'Automações & Bots',
    description:
      'Sistema semiassistido para monitoramento contínuo de disponibilidade de ingressos e eventos com integração à Discovery API.',
    longDescription:
      'Projeto concebido com assistência de IA para monitorar ingressos de alta demanda em eventos ao vivo. Conecta-se à Discovery API V2 oficial, validando disponibilidade de assentos por setor e notificando quando novos lotes são liberados.',
    tags: ['JavaScript', 'Node.js', 'API Integration', 'Automação'],
    techStack: ['Node.js', 'JavaScript', 'Discovery API V2', 'Webhooks'],
    features: [
      'Polling inteligente respeitando rate-limits da API oficial',
      'Monitoramento de setores e datas específicas de shows e jogos',
      'Logs detalhados de disponibilidade e status',
    ],
    badge: 'API & Real-Time',
    stats: [
      { label: 'Integração', value: 'Discovery API' },
      { label: 'Modo', value: 'Semiassistido' },
    ],
  },
  {
    id: 'ecossistema-java-alura',
    title: 'Estudos Práticos em Java & Back-End',
    subtitle: 'Explorando conceitos de orientação a objetos, lógica e APIs',
    category: 'Sistemas & Web',
    description:
      'Exercícios, desafios e projetos práticos desenvolvidos ao longo da trilha de Desenvolvimento Back-End Java da Alura.',
    longDescription:
      'Repositório de estudos práticos realizados ao longo da carreira Back-End Java da Alura, consolidando lógica de programação, orientação a objetos, modelagem de dados e conceitos fundamentais do ecossistema Java e Spring.',
    tags: ['Java', 'POO', 'Back-End', 'Spring Boot', 'Alura'],
    techStack: ['Java', 'Spring Boot', 'POO & Estruturas de Dados', 'SQL'],
    features: [
      'Resolução de desafios práticos de lógica e programação orientada a objetos',
      'Estruturação de projetos e fundamentos de back-end Java',
      'Base sólida complementada com experimentos em APIs e persistência',
    ],
    githubUrl: 'https://github.com/WanderSlv/Estudos-Java---Alura',
    badge: 'Estudos & Prática',
    stats: [
      { label: 'Foco', value: 'Aprendizado Contínuo' },
      { label: 'Ecossistema', value: 'Java + Back-End' },
    ],
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: '2024 - Presente',
    title: 'Soluções com IA, Automações Operacionais, QA & Full Stack',
    institution: 'Projetos Práticos, Ferramentas de Produção & Desenvolvimento com IA',
    type: 'project',
    description:
      'Criação de ferramentas de alto impacto com IA: assistente de chamados Jira (Chrome Extension + MCP), diagnóstico de logs em produção (analisa-log + LGPD + Obsidian), suíte de QA E2E com regressão visual OpenCV, plataforma multicanal AutoBot (NestJS/ReactFlow/WhatsApp), sistemas comerciais/PDV e app mobile SEAL.',
    skills: [
      'Agentes IA & MCP',
      'Chrome Extensions',
      'NestJS & React 19',
      'Next.js 16',
      'Python & Selenium',
      'OpenCV & YOLOv8',
      'React Native / Expo',
      'Docker & Prisma',
    ],
  },
  {
    year: '2024 - 2026',
    title: 'Estudos em Tecnologia & Back-End',
    institution: 'Alura Cursos Online de Tecnologia',
    type: 'course',
    description:
      'Aprofundamento contínuo em fundamentos de programação, orientação a objetos, desenvolvimento back-end Java, APIs REST e bancos de dados relacionais.',
    skills: ['Java', 'POO', 'Lógica de Programação', 'Spring Boot', 'SQL'],
  },
  {
    year: 'Graduação (Em Andamento)',
    title: 'Engenharia de Telecomunicações',
    institution: 'Instituto Federal de Santa Catarina (IFSC)',
    location: 'São José, Santa Catarina',
    type: 'academic',
    description:
      'Graduando em Engenharia de Telecomunicações com base sólida em raciocínio analítico, redes de comunicação, sinais, programação em C (incluindo projetos gráficos com Raylib) e sistemas computacionais.',
    skills: ['Engenharia', 'Telecomunicações', 'Linguagem C', 'Redes de Comunicação', 'Algoritmos', 'Sistemas Computacionais'],
  },
];
