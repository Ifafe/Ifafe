export type Locale = 'pt' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  problem: string;
  decisions: readonly string[];
  outcome: string;
  tags: readonly string[];
  link?: string;
  github?: string;
  image?: string;
  status?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  tags: readonly string[];
  type: 'work' | 'education';
}

export interface StackGroup {
  category: string;
  items: readonly string[];
}

export interface Dictionary {
  meta: {
    name: string;
    role: string;
    location: string;
    summary: string;
    availability: string;
  };
  nav: {
    about: string;
    experience: string;
    projects: string;
    notes: string;
    stack: string;
    contact: string;
  };
  sections: {
    about: string;
    experience: string;
    projects: string;
    notes: string;
    stack: string;
    contact: string;
  };
  about: {
    paragraphs: readonly string[];
    nowLabel: string;
    nowItems: readonly string[];
  };
  experience: {
    saveResume: string;
    items: readonly ExperienceItem[];
  };
  projects: {
    viewLive: string;
    viewCode: string;
    caseStudy: string;
    close: string;
    problemLabel: string;
    decisionsLabel: string;
    outcomeLabel: string;
    list: readonly ProjectItem[];
  };
  stack: {
    intro: string;
    groups: readonly StackGroup[];
  };
  contact: {
    heading: string;
    description: string;
    copyEmail: string;
    copied: string;
    sendEmail: string;
    email: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    navigationGroup: string;
    projectsGroup: string;
    notesGroup: string;
    actionsGroup: string;
    copyEmail: string;
    toggleTheme: string;
    toggleLanguage: string;
    printResume: string;
    openGithub: string;
    openLinkedin: string;
    hint: string;
  };
  footer: {
    note: string;
    rights: string;
  };
  controls: {
    toggleTheme: string;
    toggleLanguage: string;
    openCommandPalette: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  pt: {
    meta: {
      name: 'Domingos Ifafe',
      role: 'Full Stack & Mobile Engineer',
      location: 'Lisboa, PT · Luanda, AO',
      summary:
        'Desenvolvo plataformas web, SaaS multi-tenant e apps mobile em produção — de APIs em Java e Node.js a interfaces em React, Next.js e Flutter.',
      availability: 'Disponível para estágios, projetos e posições Full Stack',
    },
    nav: {
      about: 'Sobre',
      experience: 'Experiência',
      projects: 'Projetos',
      notes: 'Notas',
      stack: 'Stack',
      contact: 'Contacto',
    },
    sections: {
      about: 'Sobre',
      experience: 'Experiência & Formação',
      projects: 'Projetos Selecionados',
      notes: 'Notas Técnicas',
      stack: 'Stack Técnica',
      contact: 'Contacto',
    },
    about: {
      paragraphs: [
        'Comecei pela base da infraestrutura: formei-me em Gestão de Redes e Sistemas Informáticos no ITLS (Angola) e passei quatro anos a administrar servidores e redes no Colégio Angolano de Talatona. Essa base deu-me rigor prático sobre como sistemas reais falham, escalam e precisam ser mantidos.',
        'Em paralelo, dediquei-me ao desenvolvimento de software e ao ensino — formei mais de 100 alunos em programação e redes em escolas técnicas. Desde 2020 desenvolvo plataformas editoriais, e-commerce, SaaS multi-tenant e aplicações mobile para clientes e projetos próprios.',
        'Atualmente curso Desenvolvimento de Software no Instituto Politécnico de Bragança (IPB), em Portugal, aprofundando engenharia de software, arquitetura backend com Java/Spring e Node.js, e interfaces web e mobile com React, Next.js e Flutter.',
      ],
      nowLabel: 'Agora',
      nowItems: [
        'A aprofundar arquitetura backend em Java/Spring Boot e estruturas de dados no CTeSP de Desenvolvimento de Software (IPB).',
        'A evoluir o BiometricoMovel em Flutter + Supabase com autenticação biométrica e sincronização em tempo real.',
        'Aberto a estágios curriculares/profissionais e oportunidades Full Stack em Portugal ou remoto.',
      ],
    },
    experience: {
      saveResume: 'Guardar CV (PDF)',
      items: [
        {
          role: 'Desenvolvimento de Software (CTeSP)',
          company: 'Instituto Politécnico de Bragança (IPB)',
          location: 'Portugal',
          period: '2025 — Presente',
          description:
            'Formação superior técnica focada em engenharia de software, estruturas de dados, arquitetura de sistemas e desenvolvimento web/mobile no contexto europeu.',
          tags: ['Engenharia de Software', 'Java', 'Algoritmos', 'Web'],
          type: 'education',
        },
        {
          role: 'Desenvolvedor Full Stack',
          company: 'Freelance & Projetos Próprios',
          location: 'Angola & Portugal',
          period: '2020 — Presente',
          description:
            'Concepção, arquitetura e entrega ponta a ponta de plataformas SaaS, portais editoriais, lojas online e aplicações mobile em produção.',
          tags: ['TypeScript', 'Next.js', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Flutter'],
          type: 'work',
        },
        {
          role: 'Técnico de Informática',
          company: 'Colégio Angolano de Talatona',
          location: 'Angola',
          period: '2021 — 2025',
          description:
            'Administração de servidores, manutenção da infraestrutura de rede institucional e suporte técnico de sistemas críticos no dia a dia escolar.',
          tags: ['Servidores', 'Redes', 'Infraestrutura', 'Linux/Windows'],
          type: 'work',
        },
        {
          role: 'Professor de Informática',
          company: 'Ensino Técnico',
          location: 'Angola',
          period: '2021 — 2023',
          description:
            'Docência de programação e redes para turmas de ensino técnico, acompanhando mais de 100 alunos em projetos práticos de software.',
          tags: ['Ensino', 'Programação', 'Redes', 'Mentoria'],
          type: 'work',
        },
        {
          role: 'Gestão de Redes e Sistemas Informáticos',
          company: 'ITLS',
          location: 'Angola',
          period: '2018 — 2021',
          description:
            'Formação técnica em administração de sistemas, segurança de redes e configuração de infraestruturas empresariais.',
          tags: ['Redes', 'Segurança', 'Sistemas'],
          type: 'education',
        },
      ],
    },
    projects: {
      viewLive: 'Site',
      viewCode: 'Código',
      caseStudy: 'Case Study',
      close: 'Fechar',
      problemLabel: 'Problema',
      decisionsLabel: 'Decisões Técnicas',
      outcomeLabel: 'Resultado',
      list: [
        {
          id: 'gruponexo',
          title: 'GRUPO NEXO Inc°',
          subtitle: 'Infraestrutura Digital & Domínios (.ao)',
          year: '2026',
          description:
            'Plataforma comercial de infraestrutura digital em Angola e Portugal: pesquisa de domínios (.co.ao, .ao, .com), e-mail corporativo com SPF/DKIM, websites e apps.',
          problem:
            'Empresas em Angola precisavam de um ponto único e claro para verificar disponibilidade de domínios locais (.ao / .co.ao), contratar e-mail corporativo e iniciar projetos web/mobile.',
          decisions: [
            'Pesquisa interativa de domínios diretamente no hero com suporte a extensões locais (.co.ao, .ao) e globais (.com, .net, .org).',
            'Arquitetura orientada a conversão com páginas dedicadas por serviço (Domínios, E-mails, Websites, Apps), alternância claro/escuro e integração direta com WhatsApp.',
            'Posicionamento visual limpo e técnico destacando soluções reais em produção para empresas em Angola e Portugal.',
          ],
          outcome:
            'Plataforma em produção (gruponexo.co.ao) servindo clientes empresariais com verificação de domínios e captação direta.',
          tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Domínios .ao', 'SEO'],
          link: 'https://www.gruponexo.co.ao/',
          image: '/images/gruponexo-preview.webp',
        },
        {
          id: 'omuenho',
          title: 'Omuenho',
          subtitle: 'Portal Editorial & CMS',
          year: '2025',
          description:
            'Plataforma editorial completa com CMS próprio, gestão de campanhas, estatísticas de visitantes integradas e automação de newsletters.',
          problem:
            'A equipa editorial precisava publicar conteúdo, gerir campanhas e acompanhar métricas de leitura sem depender de múltiplos serviços pagos ou plugins frágeis.',
          decisions: [
            'Arquitetura monolítica modularizada em Node.js + TypeScript para manter deploy simples e baixo acoplamento entre CMS, campanhas e analytics.',
            'Modelagem relacional em PostgreSQL com Prisma ORM e gestão controlada de mídia binária.',
            'Pipeline interno de métricas de leitura e disparo automatizado de newsletters integrado ao fluxo editorial.',
          ],
          outcome:
            'Portal em produção (omuenho.com) com fluxo unificado de publicação, campanhas e análise de audiência.',
          tags: ['Node.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL'],
          link: 'https://omuenho.com',
          image: '/images/omuenho-preview.webp',
        },
        {
          id: 'sgeikamba',
          title: 'SGEIKamba',
          subtitle: 'SaaS Multi-tenant de Gestão Escolar',
          year: '2025',
          description:
            'Sistema SaaS para gestão académica e financeira de instituições de ensino, com painel analítico, controlo de permissões e registo de auditoria.',
          problem:
            'Escolas precisam gerir matrículas, finanças e permissões de diferentes perfis num único sistema sem vazamento de dados entre instituições.',
          decisions: [
            'Isolamento multi-tenant a nível de base de dados em PostgreSQL com Prisma para garantir separação rigorosa por escola.',
            'Controlo de acesso baseado em funções (RBAC) aliado a audit logging para rastreabilidade de operações financeiras.',
            'Internacionalização dinâmica (i18n) e dashboards analíticos construídos sobre Next.js e TypeScript.',
          ],
          outcome:
            'Plataforma SaaS funcional online e de código aberto, pronta para onboarding de múltiplas instituições.',
          tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'RBAC'],
          link: 'https://sgeikamba.vercel.app/pt',
          github: 'https://github.com/Ifafe/SGEIkamba',
          image: '/images/sgeikamba-preview.webp',
        },
        {
          id: 'cvnettec',
          title: 'CvnetTec',
          subtitle: 'E-commerce de Componentes Mobile',
          year: '2024',
          description:
            'Loja online especializada em peças e acessórios mobile, com catálogo filtrável por marca e categoria, carrinho persistente e suporte a tema claro/escuro.',
          problem:
            'Clientes técnicos e finais precisavam localizar peças específicas por marca/modelo rapidamente a partir do telemóvel.',
          decisions: [
            'Interface mobile-first em Next.js, TypeScript e Tailwind CSS com carregamento rápido de catálogo.',
            'Filtragem combinada por marca e categoria sem recarregamento de página, reduzindo fricção na busca por componentes.',
            'Carrinho persistente e alternância de tema claro/escuro integrada.',
          ],
          outcome:
            'Loja publicada em produção com navegação ágil em redes móveis e experiência otimizada para compra rápida.',
          tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
          link: 'https://cvnet-tec.vercel.app/',
          image: '/images/cvnettec-preview.webp',
        },
        {
          id: 'biometricomovel',
          title: 'BiometricoMovel',
          subtitle: 'Autenticação Biométrica Mobile',
          year: '2025',
          status: 'Em desenvolvimento',
          description:
            'Aplicação híbrida para controlo de acesso e autenticação biométrica em dispositivos móveis com sincronização em tempo real.',
          problem:
            'Substituir registos manuais de presença e acesso por validação biométrica rápida diretamente em dispositivos móveis.',
          decisions: [
            'Aplicação cross-platform em Flutter (Dart) seguindo Material Design 3 para interface adaptativa.',
            'Backend em Supabase com sincronização em tempo real e autenticação segura via JWT.',
            'Arquitetura preparada para operação resiliente em cenários de conectividade instável.',
          ],
          outcome:
            'Em desenvolvimento ativo no GitHub com fluxo de autenticação biométrica e sincronização em nuvem implementados.',
          tags: ['Flutter', 'Dart', 'Supabase', 'JWT', 'Material 3'],
          github: 'https://github.com/Ifafe/biometricoMovel',
          image: '/images/biometrico-preview.webp',
        },
        {
          id: 'nail-vip-krisne',
          title: 'NAIL VIP KRISNE',
          subtitle: 'Atelier de Unhas em Massamá',
          year: '2026',
          description:
            'Website editorial para atelier de unhas em Massamá (Sintra), com catálogo de serviços e preços, galeria interativa, opiniões de clientes, tema claro/escuro e fluxo direto de marcação.',
          problem:
            'O atelier precisava apresentar serviços, preços transparentes e portfólio de trabalhos com estética calma e profissional, reduzindo mensagens repetitivas antes da marcação.',
          decisions: [
            'Direção visual editorial em off-white quente com tipografia serifada e alternância de tema claro/escuro, alinhada à experiência presencial do atelier.',
            'Catálogo de serviços e preços filtrável por categoria aliado a carrossel de trabalhos reais e secção de cuidados e avaliações.',
            'Fluxo de marcação direta sempre acessível no topo e no hero, otimizado para clientes que chegam pelo telemóvel e Instagram.',
          ],
          outcome:
            'Website em produção (vip-krisne.com) centralizando portfólio, preçário e marcações para clientes em Massamá e Sintra.',
          tags: ['React', 'TypeScript', 'Tailwind CSS', 'SEO Local'],
          link: 'https://www.vip-krisne.com/',
          image: '/images/vipkrisne-preview.webp',
        },
      ],
    },
    stack: {
      intro: 'Ferramentas que utilizo no dia a dia em produção e estudo ativo.',
      groups: [
        {
          category: 'Backend',
          items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript', 'REST APIs', 'Prisma'],
        },
        {
          category: 'Frontend & Mobile',
          items: ['React', 'Next.js', 'Flutter', 'Dart', 'Tailwind CSS'],
        },
        {
          category: 'Dados & Infra',
          items: ['PostgreSQL', 'Supabase', 'Firebase', 'Linux', 'Redes & Servidores'],
        },
        {
          category: 'Engenharia',
          items: ['Arquitetura Multi-tenant', 'RBAC', 'Git', 'Design Systems', 'Mentoria Técnica'],
        },
      ],
    },
    contact: {
      heading: 'Vamos conversar',
      description:
        'Aberto a oportunidades como desenvolvedor Full Stack ou Mobile, projetos selecionados e colaborações técnicas. A forma mais rápida de falar comigo é por e-mail.',
      copyEmail: 'Copiar e-mail',
      copied: 'Copiado',
      sendEmail: 'Enviar e-mail',
      email: 'domingosifafe@gmail.com',
    },
    commandPalette: {
      placeholder: 'Ir para seção, projeto ou ação...',
      empty: 'Nenhum resultado encontrado.',
      navigationGroup: 'Navegação',
      projectsGroup: 'Case Studies',
      notesGroup: 'Notas Técnicas',
      actionsGroup: 'Ações',
      copyEmail: 'Copiar e-mail',
      toggleTheme: 'Alternar tema (Claro / Escuro)',
      toggleLanguage: 'Mudar idioma para English',
      printResume: 'Guardar CV em PDF',
      openGithub: 'Abrir GitHub',
      openLinkedin: 'Abrir LinkedIn',
      hint: 'ESC para fechar · ↑↓ para navegar · ↵ selecionar',
    },
    footer: {
      note: 'Desenvolvido com React, TypeScript e Tailwind CSS.',
      rights: 'Todos os direitos reservados.',
    },
    controls: {
      toggleTheme: 'Alternar tema',
      toggleLanguage: 'Switch to English',
      openCommandPalette: 'Abrir menu de comandos',
    },
  },
  en: {
    meta: {
      name: 'Domingos Ifafe',
      role: 'Full Stack & Mobile Engineer',
      location: 'Lisboa, PT · Luanda, AO',
      summary:
        'I build production web platforms, multi-tenant SaaS, and mobile apps — from Java and Node.js APIs to React, Next.js, and Flutter interfaces.',
      availability: 'Open to internships, projects & Full Stack roles',
    },
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      notes: 'Notes',
      stack: 'Stack',
      contact: 'Contact',
    },
    sections: {
      about: 'About',
      experience: 'Experience & Education',
      projects: 'Selected Projects',
      notes: 'Engineering Notes',
      stack: 'Technical Stack',
      contact: 'Contact',
    },
    about: {
      paragraphs: [
        'I started close to the metal: trained in Network & IT Systems Management at ITLS (Angola), I spent four years administering servers and institutional networks at Colégio Angolano de Talatona. That background gave me a practical instinct for how real systems fail, scale, and stay maintainable.',
        'Alongside infrastructure work, I focused on software engineering and teaching — mentoring over 100 students in programming and networking at technical schools. Since 2020, I have shipped editorial platforms, e-commerce stores, multi-tenant SaaS products, and mobile apps.',
        'I am currently studying Software Development at the Polytechnic Institute of Bragança (IPB) in Portugal, deepening my work in backend architecture with Java/Spring and Node.js, and modern interfaces with React, Next.js, and Flutter.',
      ],
      nowLabel: 'Now',
      nowItems: [
        'Deepening backend architecture in Java/Spring Boot and data structures in Software Development (IPB).',
        'Building BiometricoMovel in Flutter + Supabase with biometric auth and real-time sync.',
        'Open to internships and Full Stack engineering opportunities in Portugal or remote.',
      ],
    },
    experience: {
      saveResume: 'Save Résumé (PDF)',
      items: [
        {
          role: 'Software Development (CTeSP)',
          company: 'Polytechnic Institute of Bragança (IPB)',
          location: 'Portugal',
          period: '2025 — Present',
          description:
            'Higher technical degree focused on software engineering, data structures, systems architecture, and web/mobile development.',
          tags: ['Software Engineering', 'Java', 'Algorithms', 'Web'],
          type: 'education',
        },
        {
          role: 'Full Stack Developer',
          company: 'Freelance & Independent Projects',
          location: 'Angola & Portugal',
          period: '2020 — Present',
          description:
            'End-to-end architecture and delivery of SaaS platforms, editorial portals, online stores, and mobile applications in production.',
          tags: ['TypeScript', 'Next.js', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Flutter'],
          type: 'work',
        },
        {
          role: 'IT Systems Technician',
          company: 'Colégio Angolano de Talatona',
          location: 'Angola',
          period: '2021 — 2025',
          description:
            'Server administration, institutional network maintenance, and day-to-day support for mission-critical campus infrastructure.',
          tags: ['Servers', 'Networking', 'Infrastructure', 'Linux/Windows'],
          type: 'work',
        },
        {
          role: 'Computer Science Teacher',
          company: 'Technical School',
          location: 'Angola',
          period: '2021 — 2023',
          description:
            'Taught programming and computer networks to technical classes, guiding over 100 students through hands-on software projects.',
          tags: ['Teaching', 'Programming', 'Networking', 'Mentorship'],
          type: 'work',
        },
        {
          role: 'Network & IT Systems Management',
          company: 'ITLS',
          location: 'Angola',
          period: '2018 — 2021',
          description:
            'Technical training in systems administration, network security, and enterprise infrastructure setup.',
          tags: ['Networking', 'Security', 'Systems'],
          type: 'education',
        },
      ],
    },
    projects: {
      viewLive: 'Live',
      viewCode: 'Source',
      caseStudy: 'Case Study',
      close: 'Close',
      problemLabel: 'Problem',
      decisionsLabel: 'Technical Decisions',
      outcomeLabel: 'Outcome',
      list: [
        {
          id: 'gruponexo',
          title: 'GRUPO NEXO Inc°',
          subtitle: 'Digital Infrastructure & .ao Domains',
          year: '2026',
          description:
            'Commercial digital infrastructure platform serving businesses in Angola and Portugal: domain search (.co.ao, .ao, .com), corporate email with SPF/DKIM, websites, and apps.',
          problem:
            'Businesses in Angola needed a clear, unified platform to check local domain availability (.ao / .co.ao), set up corporate email, and commission web and mobile products.',
          decisions: [
            'Interactive domain availability search right in the hero supporting local (.co.ao, .ao) and global (.com, .net, .org) TLDs.',
            'Conversion-focused architecture with dedicated service pages (Domains, Corporate Email, Websites, Apps), light/dark theme toggle, and direct WhatsApp intake.',
            'Crisp, technical visual system highlighting live production work for clients in Angola and Portugal.',
          ],
          outcome:
            'Live in production (gruponexo.co.ao) powering domain lookups and B2B client onboarding.',
          tags: ['Next.js', 'TypeScript', 'Tailwind CSS', '.ao Domains', 'SEO'],
          link: 'https://www.gruponexo.co.ao/',
          image: '/images/gruponexo-preview.webp',
        },
        {
          id: 'omuenho',
          title: 'Omuenho',
          subtitle: 'Editorial Portal & CMS',
          year: '2025',
          description:
            'Full-stack editorial platform featuring a custom CMS, campaign management, built-in visitor analytics, and automated newsletter delivery.',
          problem:
            'The editorial team needed to publish articles, run campaigns, and track readership without stitching together fragile plugins or costly third-party tools.',
          decisions: [
            'Modular monolithic architecture in Node.js + TypeScript to keep deployments simple while separating CMS, campaigns, and analytics.',
            'Relational schema on PostgreSQL via Prisma ORM with controlled binary media storage.',
            'Built-in readership metrics pipeline and automated newsletter delivery tied directly to editorial workflows.',
          ],
          outcome:
            'Live in production (omuenho.com) unifying publishing, campaigns, and audience insights.',
          tags: ['Node.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL'],
          link: 'https://omuenho.com',
          image: '/images/omuenho-preview.webp',
        },
        {
          id: 'sgeikamba',
          title: 'SGEIKamba',
          subtitle: 'Multi-tenant School Management SaaS',
          year: '2025',
          description:
            'SaaS platform for academic and financial administration of schools, with analytical dashboards, role-based access control, and audit logging.',
          problem:
            'Schools need unified academic, financial, and role management in one platform with strict data isolation between tenants.',
          decisions: [
            'Database-level multi-tenancy on PostgreSQL via Prisma to enforce tenant isolation.',
            'Role-based access control (RBAC) paired with audit logging for full traceability of financial actions.',
            'Dynamic internationalization (i18n) and analytical dashboards built with Next.js and TypeScript.',
          ],
          outcome:
            'Live open-source SaaS platform structured for multi-institution onboarding.',
          tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'RBAC'],
          link: 'https://sgeikamba.vercel.app/pt',
          github: 'https://github.com/Ifafe/SGEIkamba',
          image: '/images/sgeikamba-preview.webp',
        },
        {
          id: 'cvnettec',
          title: 'CvnetTec',
          subtitle: 'Mobile Components E-commerce',
          year: '2024',
          description:
            'Online storefront specialized in mobile parts and accessories, with brand and category filtering, persistent cart, and light/dark themes.',
          problem:
            'Technicians and buyers needed to locate specific mobile parts by brand and model quickly on mobile connections.',
          decisions: [
            'Mobile-first storefront built in Next.js, TypeScript, and Tailwind CSS for fast catalog rendering.',
            'Instant combined brand and category filtering without full-page reloads.',
            'Persistent shopping cart state and seamless light/dark theme support.',
          ],
          outcome:
            'Shipped to production with fast catalog browsing on mobile networks.',
          tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
          link: 'https://cvnet-tec.vercel.app/',
          image: '/images/cvnettec-preview.webp',
        },
        {
          id: 'biometricomovel',
          title: 'BiometricoMovel',
          subtitle: 'Mobile Biometric Authentication',
          year: '2025',
          status: 'In development',
          description:
            'Hybrid mobile application for biometric authentication and device access control with real-time cloud synchronization.',
          problem:
            'Replace manual attendance and access logs with fast, reliable biometric verification on mobile devices.',
          decisions: [
            'Cross-platform Flutter (Dart) app following Material Design 3 for adaptive mobile UX.',
            'Supabase backend powering real-time synchronization and JWT-based authentication.',
            'Designed with resilience in mind for intermittent mobile connectivity.',
          ],
          outcome:
            'Actively developed on GitHub with biometric authentication flows and cloud sync in place.',
          tags: ['Flutter', 'Dart', 'Supabase', 'JWT', 'Material 3'],
          github: 'https://github.com/Ifafe/biometricoMovel',
          image: '/images/biometrico-preview.webp',
        },
        {
          id: 'nail-vip-krisne',
          title: 'NAIL VIP KRISNE',
          subtitle: 'Nail Atelier in Massamá, Portugal',
          year: '2026',
          description:
            'Editorial website for a nail atelier in Massamá (Sintra), featuring a services and pricing catalog, interactive work gallery, client reviews, light/dark mode, and direct appointment booking.',
          problem:
            'The atelier needed to showcase services, clear pricing, and real portfolio work with a calm, elevated aesthetic while cutting down repetitive pre-booking questions.',
          decisions: [
            'Warm editorial visual direction pairing serif headings with light/dark theme support to mirror the in-studio experience.',
            'Filterable services and pricing catalog paired with a real-work showcase carousel, aftercare guidance, and client reviews.',
            'Always-accessible booking flow designed for mobile visitors arriving from Instagram and local search.',
          ],
          outcome:
            'Live in production (vip-krisne.com) unifying portfolio, pricing, and appointment booking for clients in Massamá and Sintra.',
          tags: ['React', 'TypeScript', 'Tailwind CSS', 'Local SEO'],
          link: 'https://www.vip-krisne.com/',
          image: '/images/vipkrisne-preview.webp',
        },
      ],
    },
    stack: {
      intro: 'Tools I use daily in production and active study.',
      groups: [
        {
          category: 'Backend',
          items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript', 'REST APIs', 'Prisma'],
        },
        {
          category: 'Frontend & Mobile',
          items: ['React', 'Next.js', 'Flutter', 'Dart', 'Tailwind CSS'],
        },
        {
          category: 'Data & Infra',
          items: ['PostgreSQL', 'Supabase', 'Firebase', 'Linux', 'Networking & Servers'],
        },
        {
          category: 'Engineering',
          items: ['Multi-tenant Architecture', 'RBAC', 'Git', 'Design Systems', 'Technical Mentorship'],
        },
      ],
    },
    contact: {
      heading: 'Get in touch',
      description:
        'Open to Full Stack or Mobile engineering roles, selected projects, and technical collaborations. Email is the fastest way to reach me.',
      copyEmail: 'Copy email',
      copied: 'Copied',
      sendEmail: 'Send email',
      email: 'domingosifafe@gmail.com',
    },
    commandPalette: {
      placeholder: 'Jump to section, project, or action...',
      empty: 'No matching results.',
      navigationGroup: 'Navigation',
      projectsGroup: 'Case Studies',
      notesGroup: 'Engineering Notes',
      actionsGroup: 'Actions',
      copyEmail: 'Copy email address',
      toggleTheme: 'Toggle theme (Light / Dark)',
      toggleLanguage: 'Switch language to Português',
      printResume: 'Save Résumé as PDF',
      openGithub: 'Open GitHub',
      openLinkedin: 'Open LinkedIn',
      hint: 'ESC to close · ↑↓ to navigate · ↵ select',
    },
    footer: {
      note: 'Built with React, TypeScript, and Tailwind CSS.',
      rights: 'All rights reserved.',
    },
    controls: {
      toggleTheme: 'Toggle theme',
      toggleLanguage: 'Mudar para Português',
      openCommandPalette: 'Open command menu',
    },
  },
};
