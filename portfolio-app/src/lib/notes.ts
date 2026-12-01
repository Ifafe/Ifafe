import type { Locale } from './dictionaries';

export interface NoteSection {
  heading: string;
  body: string;
  code?: string;
}

export interface EngineeringNote {
  id: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  tags: readonly string[];
  sections: readonly NoteSection[];
}

export const engineeringNotes: Record<Locale, readonly EngineeringNote[]> = {
  pt: [
    {
      id: 'sgeikamba-multitenancy',
      date: '2025',
      readTime: '3 min',
      title: 'Multi-tenancy, RBAC e Audit Logging com Prisma e PostgreSQL',
      summary:
        'Como estruturei o isolamento de dados por escola e rastreabilidade financeira no SGEIKamba sem multiplicar bases de dados.',
      tags: ['PostgreSQL', 'Prisma', 'RBAC', 'SaaS'],
      sections: [
        {
          heading: 'Por que isolamento lógico com chave composta',
          body: 'Criar uma base de dados por escola aumenta drasticamente o custo operacional de migrações e backups. No SGEIKamba, optei por isolamento a nível de tabela com tenantId obrigatório em todas as entidades de domínio e índices compostos começando por tenantId.',
          code: `model Invoice {
  id        String   @id @default(cuid())
  tenantId  String
  studentId String
  amount    Decimal
  createdAt DateTime @default(now())

  @@index([tenantId, createdAt])
  @@index([tenantId, studentId])
}`,
        },
        {
          heading: 'RBAC + Audit Log na mesma transação',
          body: 'Em sistemas escolares, operações financeiras (propinas, estornos, alterações de notas) exigem saber quem executou cada ação. Cada mutação crítica valida a permissão do perfil antes de abrir a transação e grava um registo imutável de auditoria junto com a operação principal.',
        },
        {
          heading: 'Lição prática',
          body: 'Centralizar o escopo do tenant na camada de repositório/serviço evita esquecer filtros em queries isoladas. Se uma função de domínio exige tenantId explicitamente na assinatura, o próprio compilador TypeScript ajuda a impedir vazamentos entre instituições.',
        },
      ],
    },
    {
      id: 'gruponexo-dominios-ao',
      date: '2026',
      readTime: '3 min',
      title: 'Pesquisa de domínios .ao e infraestrutura B2B no GRUPO NEXO',
      summary:
        'Decisões de arquitetura e UX para simplificar consulta de domínios locais (.co.ao / .ao) e contratação de e-mail corporativo.',
      tags: ['Next.js', 'DNS', 'SPF/DKIM', 'UX'],
      sections: [
        {
          heading: 'Reduzir fricção logo no primeiro ecrã',
          body: 'Em vez de esconder a consulta de domínios num formulário secundário, coloquei a barra de verificação diretamente no hero com seleção imediata de extensões locais (.co.ao, .ao) e globais (.com, .net, .org). O utilizador valida a ideia de marca em segundos.',
        },
        {
          heading: 'E-mail corporativo confiável (SPF, DKIM e DMARC)',
          body: 'Um problema recorrente em PMEs angolanas é e-mails corporativos caírem em spam por falta de autenticação DNS. A oferta técnica foi estruturada já incluindo configuração de registos SPF e DKIM desde o onboarding.',
        },
        {
          heading: 'Separação clara por intenção de compra',
          body: 'Cada serviço (Domínios, E-mails, Websites, Apps) tem contexto próprio e canal direto de atendimento via WhatsApp — alinhado ao comportamento real de decisão B2B em Angola e Portugal.',
        },
      ],
    },
    {
      id: 'omuenho-monolito-modular',
      date: '2025',
      readTime: '2 min',
      title: 'Por que um monólito modular venceu microsserviços no Omuenho',
      summary:
        'Unificar CMS, campanhas, newsletters e analytics num único repositório Node.js + TypeScript reduziu latência e complexidade de deploy.',
      tags: ['Node.js', 'TypeScript', 'Arquitetura', 'PostgreSQL'],
      sections: [
        {
          heading: 'Complexidade distribuída tem preço alto',
          body: 'Dividir um portal editorial em 4 microsserviços (CMS, mídia, analytics, newsletter) obrigaria a gerir filas, autenticação entre serviços e deploys coordenados sem necessidade real de escala independente no início.',
        },
        {
          heading: 'Fronteiras claras dentro do mesmo processo',
          body: 'Organizei o backend por módulos de domínio isolados (editorial, campaigns, analytics, media), cada um expondo apenas seus casos de uso. Assim o deploy continua único e rápido, mas o código permanece pronto para extração futura se algum módulo exigir escala isolada.',
          code: `src/modules/
├── editorial/   # artigos, categorias, rascunhos
├── campaigns/   # newsletters e agendamentos
├── analytics/   # métricas de leitura e sessões
└── media/       # upload e armazenamento binário`,
        },
      ],
    },
  ],
  en: [
    {
      id: 'sgeikamba-multitenancy',
      date: '2025',
      readTime: '3 min',
      title: 'Multi-tenancy, RBAC, and Audit Logging with Prisma & PostgreSQL',
      summary:
        'How I structured school-level tenant isolation and financial traceability in SGEIKamba without multiplying databases.',
      tags: ['PostgreSQL', 'Prisma', 'RBAC', 'SaaS'],
      sections: [
        {
          heading: 'Why logical isolation with composite indexes',
          body: 'Spinning up one database per school quickly multiplies migration and backup overhead. In SGEIKamba, I enforced table-level isolation with a required tenantId on every domain model and composite indexes leading with tenantId.',
          code: `model Invoice {
  id        String   @id @default(cuid())
  tenantId  String
  studentId String
  amount    Decimal
  createdAt DateTime @default(now())

  @@index([tenantId, createdAt])
  @@index([tenantId, studentId])
}`,
        },
        {
          heading: 'RBAC + Audit Log inside the same transaction',
          body: 'School finance operations (tuition, refunds, grade updates) require knowing who did what. Every critical mutation verifies role permissions first and writes an immutable audit entry inside the same database transaction.',
        },
        {
          heading: 'Practical takeaway',
          body: 'Requiring tenantId explicitly at the service/repository boundary lets the TypeScript compiler prevent accidental cross-tenant queries before code ever reaches production.',
        },
      ],
    },
    {
      id: 'gruponexo-dominios-ao',
      date: '2026',
      readTime: '3 min',
      title: '.ao Domain Lookup and B2B Digital Infrastructure at GRUPO NEXO',
      summary:
        'Architecture and UX decisions to streamline local domain checks (.co.ao / .ao) and corporate email onboarding.',
      tags: ['Next.js', 'DNS', 'SPF/DKIM', 'UX'],
      sections: [
        {
          heading: 'Removing friction above the fold',
          body: 'Instead of burying domain availability behind a secondary page, I placed the lookup input right in the hero with quick-select local (.co.ao, .ao) and global (.com, .net, .org) TLDs so businesses can validate their name in seconds.',
        },
        {
          heading: 'Deliverable corporate email (SPF, DKIM, DMARC)',
          body: 'A common pain point for SMBs is corporate email landing in spam due to missing DNS auth records. The service flow was structured around provisioning SPF and DKIM cleanly from day one.',
        },
        {
          heading: 'Intent-driven service architecture',
          body: 'Each offering (Domains, Corporate Email, Websites, Apps) has dedicated structure paired with direct WhatsApp intake — matching how B2B buyers actually communicate in Angola and Portugal.',
        },
      ],
    },
    {
      id: 'omuenho-monolito-modular',
      date: '2025',
      readTime: '2 min',
      title: 'Why a Modular Monolith Beat Microservices for Omuenho',
      summary:
        'Unifying CMS, campaigns, newsletters, and analytics in a single Node.js + TypeScript codebase kept latency and ops overhead low.',
      tags: ['Node.js', 'TypeScript', 'Architecture', 'PostgreSQL'],
      sections: [
        {
          heading: 'Distributed complexity is not free',
          body: 'Splitting an editorial portal into four separate services (CMS, media, analytics, newsletters) would introduce service-to-service auth, queues, and coordinated deploys without a real independent-scaling need.',
        },
        {
          heading: 'Strict module boundaries in one process',
          body: 'I structured the backend around isolated domain modules (editorial, campaigns, analytics, media), each exposing only its use cases. Deployments stay simple while leaving clean seams if any module ever needs to be extracted.',
          code: `src/modules/
├── editorial/   # articles, categories, drafts
├── campaigns/   # newsletters & scheduling
├── analytics/   # readership & session metrics
└── media/       # binary upload & storage`,
        },
      ],
    },
  ],
};
