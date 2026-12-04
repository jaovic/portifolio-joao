export type Locale = "pt" | "en";
export type L<T = string> = Record<Locale, T>;

/* ------------------------------------------------------------------ PROFILE */
export const NAME = "João Victor Martins";
export const SHORT_NAME = "João Victor";
export const GITHUB_URL = "https://github.com/jaovic";
export const LINKEDIN_URL = "https://www.linkedin.com/in/joao-victor-martins-silva";
export const EMAIL = "j_victorfernandes@hotmail.com";
export const PHONE_DISPLAY = "+55 31 99704-2924";
export const WHATSAPP_URL = "https://wa.me/5531997042924";
export const CV_URL: L = {
  pt: "/cv-joao-victor-martins.pdf",
  en: "/cv-joao-victor-martins-en.pdf",
};

export const profile = {
  role: {
    pt: "Engenheiro de Software Back-end",
    en: "Back-end Software Engineer",
  },
  focus: {
    pt: "Fintech · Pagamentos · iGaming",
    en: "Fintech · Payments · iGaming",
  },
  location: { pt: "Belo Horizonte, MG · Brasil", en: "Belo Horizonte, Brazil" },
  headline: {
    pt: "Construo o back-end onde dinheiro não pode sumir.",
    en: "I build the back-end where money can't go missing.",
  },
  tagline: {
    pt: "Carteiras digitais, depósitos, saques, KYC e integrações com PSPs — sistemas multi-tenant que continuam corretos sob concorrência, retries e alta volumetria.",
    en: "Digital wallets, deposits, withdrawals, KYC and PSP integrations — multi-tenant systems that stay correct under concurrency, retries and heavy load.",
  },
  summary: {
    pt: [
      "Sou desenvolvedor back-end especializado em sistemas de alta criticidade: pagamentos, plataformas financeiras e arquiteturas multi-tenant que precisam se manter seguras, resilientes e consistentes.",
      "Meu dia a dia é resolver os problemas que só aparecem em produção — race conditions, atomicidade, idempotência, consistência transacional e processamento assíncrono — com PHP/Laravel, Go, Node.js, Redis, Kafka, MySQL, DynamoDB e AWS.",
      "Venho de uma base full stack (Nest, Vue/Nuxt, React/Next), o que me dá visão de ponta a ponta: da modelagem de dados à entrega ao usuário. Tenho interesse ativo em segurança da informação e LGPD, com participação em bug bounty e CTFs.",
    ],
    en: [
      "I'm a back-end developer specialized in high-criticality systems: payments, financial platforms and multi-tenant architectures that have to stay secure, resilient and consistent.",
      "My day-to-day is solving the problems that only show up in production — race conditions, atomicity, idempotency, transactional consistency and async processing — with PHP/Laravel, Go, Node.js, Redis, Kafka, MySQL, DynamoDB and AWS.",
      "I come from a full-stack background (Nest, Vue/Nuxt, React/Next), which gives me end-to-end perspective: from data modeling to user delivery. I'm actively into information security and LGPD compliance, taking part in bug bounty programs and CTFs.",
    ],
  },
};

/* --------------------------------------------------------------- UI STRINGS */
export const ui = {
  nav: {
    expertise: { pt: "Especialidades", en: "Expertise" },
    work: { pt: "Casos", en: "Case studies" },
    experience: { pt: "Experiência", en: "Experience" },
    stack: { pt: "Stack", en: "Stack" },
    contact: { pt: "Contato", en: "Contact" },
  },
  hero: {
    available: {
      pt: "Disponível para novas oportunidades",
      en: "Available for new opportunities",
    },
    cta_contact: { pt: "Falar comigo", en: "Get in touch" },
    cta_cv: { pt: "Baixar CV", en: "Download CV" },
  },
  sections: {
    about: { pt: "Sobre", en: "About" },
    expertise: { pt: "O que eu resolvo", en: "What I solve" },
    work: { pt: "Estudos de caso", en: "Case studies" },
    experience: { pt: "Trajetória", en: "Experience" },
    stack: { pt: "Ferramentas do dia a dia", en: "Everyday toolbox" },
    credentials: { pt: "Formação & idiomas", en: "Education & languages" },
    repos: { pt: "No GitHub", en: "On GitHub" },
    contact: { pt: "Vamos conversar", en: "Let's talk" },
  },
  labels: {
    problem: { pt: "Desafio", en: "Challenge" },
    solution: { pt: "O que eu fiz", en: "What I did" },
    proprietary: {
      pt: "Código proprietário · descrição anonimizada",
      en: "Proprietary code · anonymized write-up",
    },
    viewRepo: { pt: "Ver repositório", en: "View repository" },
    allRepos: { pt: "Ver todos os repositórios", en: "See all repositories" },
    before: { pt: "Antes do código", en: "Before code" },
    education: { pt: "Formação", en: "Education" },
    certifications: { pt: "Certificações", en: "Certifications" },
    languages: { pt: "Idiomas", en: "Languages" },
    copy: { pt: "Copiar e-mail", en: "Copy email" },
    copied: { pt: "Copiado!", en: "Copied!" },
  },
  contact: {
    title: {
      pt: "Procurando alguém para o seu back-end financeiro?",
      en: "Looking for someone for your financial back-end?",
    },
    body: {
      pt: "Estou disponível para posições de back-end remotas, híbridas ou presenciais em BH. Respondo rápido por e-mail ou WhatsApp.",
      en: "I'm available for back-end roles, remote, hybrid or on-site in Belo Horizonte. I reply fast by email or WhatsApp.",
    },
  },
  footer: {
    built: {
      pt: "Feito com Next.js, React e Tailwind.",
      en: "Built with Next.js, React and Tailwind.",
    },
  },
} satisfies Record<string, Record<string, L>>;

/* ------------------------------------------------------------------ METRICS */
export const metrics: { value: L; label: L }[] = [
  {
    value: { pt: "4+ anos", en: "4+ years" },
    label: { pt: "de back-end em produção, desde 2022", en: "of production back-end, since 2022" },
  },
  {
    value: { pt: "Dezenas", en: "Dozens" },
    label: { pt: "de operadoras em uma plataforma multi-tenant", en: "of operators on one multi-tenant platform" },
  },
  {
    value: { pt: "100 mil+", en: "100k+" },
    label: { pt: "boletos em carteira de cobrança", en: "bank slips in a collections system" },
  },
  {
    value: { pt: "PIX · TED", en: "PIX · TED" },
    label: { pt: "e PSPs integrados em fluxos financeiros", en: "and PSPs integrated into money flows" },
  },
];

/* ---------------------------------------------------------------- EXPERTISE */
export type IconName =
  | "repeat"
  | "lock"
  | "webhook"
  | "layers"
  | "gauge"
  | "radio"
  | "shield";

export const expertise: { icon: IconName; title: L; desc: L }[] = [
  {
    icon: "repeat",
    title: { pt: "Idempotência", en: "Idempotency" },
    desc: {
      pt: "Fluxos financeiros que nunca cobram ou creditam duas vezes — mesmo com retries, timeouts e falhas parciais.",
      en: "Money flows that never charge or credit twice — even with retries, timeouts and partial failures.",
    },
  },
  {
    icon: "lock",
    title: { pt: "Concorrência & atomicidade", en: "Concurrency & atomicity" },
    desc: {
      pt: "Race conditions resolvidas com locks, transações e desenho de estado corretos sob alta volumetria.",
      en: "Race conditions solved with proper locking, transactions and state design under heavy load.",
    },
  },
  {
    icon: "webhook",
    title: { pt: "Webhooks confiáveis", en: "Reliable webhooks" },
    desc: {
      pt: "Outbox, backoff, deduplicação e assinatura HMAC-SHA256 para entrega idempotente.",
      en: "Outbox, backoff, deduplication and HMAC-SHA256 signing for idempotent delivery.",
    },
  },
  {
    icon: "layers",
    title: { pt: "Multi-tenant", en: "Multi-tenant" },
    desc: {
      pt: "Configuração por tenant e provedores plugáveis via registry + factory, sem mudar o fluxo.",
      en: "Per-tenant configuration and pluggable providers via registry + factory, without changing the flow.",
    },
  },
  {
    icon: "gauge",
    title: { pt: "Analytics rápido", en: "Fast analytics" },
    desc: {
      pt: "Roteamento de queries entre Apache Pinot, Databricks e MySQL e pré-agregação para dashboards.",
      en: "Query routing across Apache Pinot, Databricks and MySQL, plus pre-aggregation for dashboards.",
    },
  },
  {
    icon: "radio",
    title: { pt: "Mensageria & async", en: "Messaging & async" },
    desc: {
      pt: "Kafka, SQS e Lambda para desacoplar serviços e absorver picos de processamento.",
      en: "Kafka, SQS and Lambda to decouple services and absorb processing spikes.",
    },
  },
];

/* -------------------------------------------------------------- CASE STUDIES */
export const caseStudies: {
  tag: string;
  title: L;
  problem: L;
  solution: L<string[]>;
  stack: string[];
}[] = [
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Carteira digital & saques em alta concorrência",
      en: "Digital wallet & withdrawals at high concurrency",
    },
    problem: {
      pt: "Plataforma B2B de iGaming com dezenas de operadoras movimentando dinheiro ao mesmo tempo: qualquer race condition vira saldo errado.",
      en: "A B2B iGaming platform with dozens of operators moving money at once: any race condition becomes a wrong balance.",
    },
    solution: {
      pt: [
        "Idempotência ponta a ponta em depósitos e saques para evitar crédito/débito duplicado.",
        "Atomicidade e consistência transacional com controle explícito de concorrência.",
        "Integrações resilientes com múltiplos PSPs.",
      ],
      en: [
        "End-to-end idempotency on deposits and withdrawals to avoid double credit/debit.",
        "Atomicity and transactional consistency with explicit concurrency control.",
        "Resilient integrations with multiple PSPs.",
      ],
    },
    stack: ["PHP/Laravel", "MySQL", "Redis", "Kafka", "DynamoDB", "AWS"],
  },
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Microserviço de KYC multi-provider em Go",
      en: "Multi-provider KYC microservice in Go",
    },
    problem: {
      pt: "Cada operadora precisava de um provedor de verificação de identidade diferente, com regras próprias e sem duplicar o fluxo.",
      en: "Each operator needed a different identity-verification provider, with its own rules, without duplicating the flow.",
    },
    solution: {
      pt: [
        "Registry + factory com configuração por tenant (Legitimuz, Serasa, Pay2Free).",
        "Fluxos de verificação interativa e motor de risco.",
        "Webhooks confiáveis: outbox, backoff, deduplicação e HMAC-SHA256.",
      ],
      en: [
        "Registry + factory with per-tenant configuration (Legitimuz, Serasa, Pay2Free).",
        "Interactive verification flows and a risk engine.",
        "Reliable webhooks: outbox, backoff, deduplication and HMAC-SHA256.",
      ],
    },
    stack: ["Go", "PostgreSQL", "MongoDB", "Redis", "Docker"],
  },
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Dashboards de indicadores mais rápidos",
      en: "Faster KPI dashboards",
    },
    problem: {
      pt: "Consultas analíticas pesadas deixavam lentos os dashboards usados pelas operadoras.",
      en: "Heavy analytical queries were slowing down the dashboards operators rely on.",
    },
    solution: {
      pt: [
        "Otimização de consultas no Apache Pinot.",
        "Roteamento de queries entre Pinot, Databricks e MySQL conforme o caso de uso.",
        "Pré-agregação de métricas, reduzindo o tempo de resposta.",
      ],
      en: [
        "Query optimization on Apache Pinot.",
        "Query routing across Pinot, Databricks and MySQL by use case.",
        "Metric pre-aggregation, cutting response time.",
      ],
    },
    stack: ["Apache Pinot", "Databricks", "MySQL"],
  },
  {
    tag: "Petrus Software",
    title: {
      pt: "Plataforma de ticketing de ponta a ponta",
      en: "End-to-end ticketing platform",
    },
    problem: {
      pt: "Produto novo: vender, emitir e validar ingressos com pagamento integrado.",
      en: "A new product: sell, issue and validate tickets with integrated payments.",
    },
    solution: {
      pt: [
        "Criação e gestão de eventos.",
        "Emissão e validação de ingressos.",
        "Pagamentos com PIX e cartão de crédito.",
      ],
      en: [
        "Event creation and management.",
        "Ticket issuing and validation.",
        "Payments via PIX and credit card.",
      ],
    },
    stack: ["Next.js", "React", "Node.js"],
  },
];

/* --------------------------------------------------------------- EXPERIENCE */
export const experience: {
  company: string;
  role: L;
  period: L;
  location: L;
  note?: L;
  bullets: L<string[]>;
  stack: string[];
}[] = [
  {
    company: "Cactus Gaming",
    role: { pt: "Desenvolvedor Back-end", en: "Back-end Developer" },
    period: { pt: "dez 2025 — out 2026", en: "Dec 2025 — Oct 2026" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    note: {
      pt: "Contratado diretamente após a fase de parceria com a Petrus — a Cactus reteve o time.",
      en: "Hired directly after the Petrus partnership — Cactus retained the team.",
    },
    stack: ["PHP/Laravel", "Go", "Kafka", "Redis", "MySQL", "DynamoDB", "AWS", "Apache Pinot"],
    bullets: {
      pt: [
        "Back-end de plataforma B2B de iGaming multi-tenant que atende dezenas de operadoras independentes.",
        "Fluxos financeiros críticos — carteira, depósitos, saques e PSPs — com foco em race conditions, atomicidade, idempotência e consistência.",
        "Microserviço de KYC em Go, multi-tenant e multi-provider, com motor de risco e webhooks confiáveis.",
        "Otimização de analytics no Apache Pinot com roteamento entre Pinot, Databricks e MySQL.",
        "Sustentação: investigação de incidentes, correção de bugs e novas features do requisito à entrega.",
      ],
      en: [
        "Back-end of a multi-tenant B2B iGaming platform serving dozens of independent operators.",
        "Critical money flows — wallet, deposits, withdrawals and PSPs — focused on race conditions, atomicity, idempotency and consistency.",
        "Multi-tenant, multi-provider KYC microservice in Go, with a risk engine and reliable webhooks.",
        "Analytics optimization on Apache Pinot with routing across Pinot, Databricks and MySQL.",
        "Production support: incident investigation, bug fixing and new features from requirements to delivery.",
      ],
    },
  },
  {
    company: "Petrus Software",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "set 2025 — dez 2025", en: "Sep 2025 — Dec 2025" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    stack: ["Node.js", "PHP", "Nuxt.js", "Vue.js", "Next.js", "React"],
    bullets: {
      pt: [
        "Front-end de plataforma whitelabel de iGaming em Nuxt.js, pensada para personalização por cliente.",
        "Plataforma de ticketing em Next.js de ponta a ponta, com PIX e cartão.",
        "Atuação no produto de iGaming em parceria com a Cactus Gaming.",
      ],
      en: [
        "Front-end of a white-label iGaming platform in Nuxt.js, built for per-client customization.",
        "End-to-end ticketing platform in Next.js, with PIX and card payments.",
        "Worked on the iGaming product in partnership with Cactus Gaming.",
      ],
    },
  },
  {
    company: "Pratique Fitness",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "abr 2025 — set 2025", en: "Apr 2025 — Sep 2025" },
    location: { pt: "Belo Horizonte, MG", en: "Belo Horizonte, Brazil" },
    stack: ["Node.js", "PHP", "Next.js", "React"],
    bullets: {
      pt: [
        "Checkout de pagamento do app: gateways, validação de dados sensíveis, confirmação e tratamento de erros.",
        "Sistema financeiro de agendamento e autorização de pagamentos com hierarquia de aprovação e relatórios.",
        "Plataforma B2B entre empresas e praticantes e onboarding do primeiro acesso.",
      ],
      en: [
        "App payment checkout: gateways, sensitive-data validation, confirmation and error handling.",
        "Financial payment scheduling and authorization system with approval hierarchy and reports.",
        "B2B company × member platform and first-run onboarding.",
      ],
    },
  },
  {
    company: "Bem Protege Brasil",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "dez 2023 — abr 2025", en: "Dec 2023 — Apr 2025" },
    location: { pt: "Belo Horizonte, MG", en: "Belo Horizonte, Brazil" },
    stack: ["Node.js", "Vue.js", "React", "AWS SQS", "AWS Lambda"],
    bullets: {
      pt: [
        "Distribuição de carteira de cobrança gerenciando mais de 100 mil boletos bancários.",
        "Multi-cotações sobre grandes volumes de dados com SQS + Lambda.",
        "Débito automático integrado ao gateway do Banco Itaú e sistema de comissões para corretores.",
      ],
      en: [
        "Collections-portfolio distribution managing 100k+ bank slips (boletos).",
        "Multi-quote processing over large data volumes with SQS + Lambda.",
        "Automatic debit integrated with Banco Itaú's gateway and a broker commission system.",
      ],
    },
  },
  {
    company: "QESH",
    role: { pt: "Desenvolvedor Back-end Node.js", en: "Back-end Developer (Node.js)" },
    period: { pt: "jan 2022 — abr 2023", en: "Jan 2022 — Apr 2023" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    stack: ["Node.js", "TypeScript", "Microservices", "JWT"],
    bullets: {
      pt: [
        "Validação, verificação e compensação de transações bancárias via TED e PIX em time de microsserviços.",
        "IAM interno: autenticação JWT, hierarquia de roles, permissões granulares e middleware de acesso.",
        "Clean Architecture, SOLID e testes unitários e de integração.",
      ],
      en: [
        "Validation, verification and clearing of TED and PIX bank transactions in a microservices team.",
        "Internal IAM: JWT auth, role hierarchy, granular permissions and access middleware.",
        "Clean Architecture, SOLID, and unit and integration tests.",
      ],
    },
  },
];

export const earlierCareer: L = {
  pt: "2015 – 2021 · Suporte técnico e redes na Horizontes Fibra (incluindo supervisão de equipe), além de vendas e atendimento — de onde vem meu cuidado com quem usa o sistema.",
  en: "2015 – 2021 · Technical support and networking at Horizontes Fibra (including team supervision), plus sales and customer service — where my care for the people using the system comes from.",
};

/* -------------------------------------------------------------------- STACK */
export const stackGroups: { title: L; items: string[] }[] = [
  {
    title: { pt: "Linguagens & frameworks", en: "Languages & frameworks" },
    items: ["Go", "PHP", "Laravel", "Node.js", "NestJS", "TypeScript"],
  },
  {
    title: { pt: "Dados", en: "Data" },
    items: ["MySQL", "PostgreSQL", "Redis", "DynamoDB", "MongoDB", "Apache Pinot", "Databricks"],
  },
  {
    title: { pt: "Mensageria & cloud", en: "Messaging & cloud" },
    items: ["Kafka", "AWS SQS", "AWS Lambda", "Docker", "Webhooks"],
  },
  {
    title: { pt: "Front-end", en: "Front-end" },
    items: ["React", "Next.js", "Vue.js", "Nuxt.js"],
  },
];

/* -------------------------------------------------------------- CREDENTIALS */
export const education: { school: string; course: L; period: string } = {
  school: "Faculdade Pitágoras",
  course: {
    pt: "Análise e Desenvolvimento de Sistemas",
    en: "Systems Analysis and Development",
  },
  period: "2018 — 2020",
};

export const certifications: L[] = [
  { pt: "Certificado de autoridade: PHP", en: "Authority certificate: PHP" },
  { pt: "Certificado de autoridade: JavaScript", en: "Authority certificate: JavaScript" },
  { pt: "LGPD", en: "LGPD (Brazilian data protection law)" },
  { pt: "Segurança da informação", en: "Information security" },
  { pt: "Mikrotik — do básico ao avançado", en: "Mikrotik — beginner to advanced" },
];

export const languages: { name: L; level: L }[] = [
  { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
  { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Nativo / bilíngue", en: "Native / bilingual" } },
  { name: { pt: "Catalão", en: "Catalan" }, level: { pt: "Nativo / bilíngue", en: "Native / bilingual" } },
  { name: { pt: "Inglês", en: "English" }, level: { pt: "Básico", en: "Elementary" } },
];

/* -------------------------------------------------------------------- REPOS */
export const repos: { name: string; desc: L; url: string; tags: string[] }[] = [
  {
    name: "Bank-transactions",
    desc: {
      pt: "Simulação de banco em microsserviços — depósitos e transferências entre clientes via Apache Kafka.",
      en: "Microservices bank simulation — deposits and transfers between customers via Apache Kafka.",
    },
    url: "https://github.com/jaovic/Bank-transactions",
    tags: ["Kafka", "Microservices", "Node.js"],
  },
  {
    name: "Blog-API-Go-Keycloak",
    desc: {
      pt: "API REST em Go para blog multi-autor, com autenticação e autorização OIDC via Keycloak.",
      en: "Go REST API for a multi-author blog, with OIDC authentication and authorization via Keycloak.",
    },
    url: "https://github.com/jaovic/Blog-API-Go-Keycloak",
    tags: ["Go", "Keycloak", "OIDC"],
  },
  {
    name: "homelab",
    desc: {
      pt: "Homelab self-hosted gerenciado como código: Proxmox + Docker, reverse proxy, observabilidade e apps.",
      en: "Self-hosted homelab managed as code: Proxmox + Docker, reverse proxy, observability and apps.",
    },
    url: "https://github.com/jaovic/homelab",
    tags: ["Proxmox", "Docker", "IaC"],
  },
  {
    name: "Nest-best-practices",
    desc: {
      pt: "CRUD em NestJS aplicando boas práticas de arquitetura limpa e organização de código.",
      en: "NestJS CRUD applying clean-architecture best practices and code organization.",
    },
    url: "https://github.com/jaovic/Nest-best-practices-and-architectures",
    tags: ["NestJS", "Prisma", "TypeScript"],
  },
];
