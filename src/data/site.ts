export type ServiceIconKey =
  | 'video'
  | 'trafego'
  | 'vendas'
  | 'social'
  | 'google'
  | 'identidade';

export type MethodStepSlug = 'posicionar' | 'atrair' | 'vender';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortDescription: string;
  icon: ServiceIconKey;
  methodStep: MethodStepSlug;
  heroTitle: string;
  heroSubtitle: string;
  deliverables: string[];
  forWho: string[];
  steps: string[];
  faq: ServiceFaqItem[];
}

export type ProductIncludedIconKey =
  | 'message-circle'
  | 'calendar-check'
  | 'users'
  | 'brain'
  | 'map'
  | 'google-business'
  | 'search'
  | 'instagram'
  | 'video'
  | 'globe'
  | 'meta-google-ads'
  | 'headset'
  | 'sparkles'
  | 'instagram-facebook';

export interface ProductIncludedItem {
  icon: ProductIncludedIconKey;
  title: string;
  description: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  accent: string;
  navTagline: string;
  ogImage: string;
  logoWhite?: string;
  logoBlack?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoAlt?: string;
  iconWhite?: string;
  iconBlack?: string;
  iconWidth?: number;
  iconHeight?: number;
  tagline: string;
  badge?: string;
  cardIcon: 'headset' | 'sparkles' | 'store';
  cardHighlights: string[];
  eyebrow: string;
  subtitle: string;
  pains: string[];
  solution: string;
  solutionBenefits: string[];
  included: ProductIncludedItem[];
  steps: string[];
  forWhom: string[];
  testimonialNames: string[];
  marqueeClientIds?: string[];
  faq: ServiceFaqItem[];
  finalCta: string;
}

export interface SegmentItem {
  slug: string;
  name: string;
  pain: string;
  promise: string;
  recommendedServices: string[];
}

export interface CaseItem {
  id: string;
  client: string;
  segment: string;
  segmentSlug: string;
  result: string;
  quote: string;
  logo: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
  alt: string;
  shape: 'wide' | 'medium' | 'square';
  width: number;
  height: number;
  fullBleed?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface MethodStepItem {
  number: string;
  slug: MethodStepSlug;
  title: string;
  shortDescription: string;
  whatItIs: string;
  deliverables: string[];
  serviceSlugs: string[];
}

export interface TimelineWeekItem {
  week: string;
  title: string;
  description: string;
}

export interface RegionUSItem {
  city: string;
  state: string;
}

export interface TextTestimonialItem {
  name: string;
  role: string;
  highlight: string;
  quote: string;
  initials: string;
  featured: boolean;
  photo?: string;
}

export interface VideoTestimonialItem {
  id: string;
  title: string;
}

export interface InstagramPostItem {
  image: string;
  url: string;
  type: 'image' | 'carousel' | 'video';
  alt: string;
}

export interface RegionItem {
  uf: string;
  name: string;
  hq?: boolean;
}

export const bmLogoWhiteSrc = '/assets/aistudio/logo-bm-branca_3465eea9.png';

export const siteMeta = {
  name: 'BM Assessoria',
  legalName: 'BM Assessoria de Marketing e Vendas',
  domain: 'https://www.bmassessoria.com.br',
  defaultTitle: 'BM Assessoria | Marketing e Vendas em Campo Grande - MS',
  defaultDescription:
    'Assessoria de marketing e vendas: conteúdo, tráfego pago e treinamento de time comercial para sua empresa vender todos os dias.',
  ogImage: 'https://www.bmassessoria.com.br/og-image.png',
  logoUrl: 'https://www.bmassessoria.com.br/logo-bm-branca.png',
} as const;

export const FORM_EMAIL = 'jonatasribeiro@bmassessoria.com.br';
export const WEB3FORMS_ACCESS_KEY: string = import.meta.env.VITE_WEB3FORMS_KEY ?? '';

export const contact = {
  whatsappNumber: '5567991510132',
  phoneLabel: '(67) 99151-0132',
  email: 'jonatasribeiro@bmassessoria.com.br',
  address: 'R. Mal. Rondon, 2083, Sala 104, Centro, Campo Grande - MS, 79002-204',
  hours: 'Segunda a sexta, das 8h às 18h',
  instagram: 'https://www.instagram.com/bmassessoria.mkt',
  facebook: '[LINK FACEBOOK]',
  youtube: '[LINK YOUTUBE]',
  tiktok: '[LINK TIKTOK]',
} as const;

export const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20falar%20com%20a%20BM%20Assessoria.`;

export const contactUS = {
  address: '2681 Roosevelt Blvd',
  city: 'Clearwater, FL 33760 - EUA',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=2681+Roosevelt+Blvd+Clearwater+FL+33760',
  phone: '+1 (727) 621-4390',
  whatsapp: 'https://wa.me/17276214390',
  email: 'contato@bmassessoriaagency.com',
  website: 'https://bmassessoriaagency.com',
} as const;

export const stats: StatItem[] = [
  { value: '+240', label: 'empresas atendidas' },
  { value: '+14 anos', label: 'de experiência em vendas' },
];

export const services: ServiceItem[] = [
  {
    slug: 'trafego-pago',
    name: 'Tráfego Pago',
    shortDescription:
      'Anúncios no Meta e no Google para levar as pessoas certas até o seu WhatsApp, a sua loja ou a sua agenda.',
    icon: 'trafego',
    methodStep: 'atrair',
    heroTitle: 'Tráfego Pago',
    heroSubtitle:
      'Anúncios no Meta e no Google para levar as pessoas certas até o seu WhatsApp, a sua loja ou a sua agenda.',
    deliverables: [
      'Planejamento de campanhas por objetivo',
      'Criação e gestão de anúncios no Instagram, Facebook e Google',
      'Segmentação de público por região, interesse e intenção de busca',
      'Acompanhamento diário de investimento e resultados',
      'Relatório mensal com o que funcionou e os próximos passos',
    ],
    forWho: [
      'Empresas que querem previsibilidade de contatos',
      'Quem já impulsionou posts e não viu retorno',
      'Negócios locais que dependem de clientes da região',
    ],
    steps: [
      'Diagnóstico e definição de objetivo',
      'Campanhas no ar',
      'Otimização e relatório mensal',
    ],
    faq: [
      {
        question: 'Qual o investimento mínimo em anúncios?',
        answer:
          'Definimos junto com você no diagnóstico, de acordo com o objetivo e a região.',
      },
      {
        question: 'Vocês criam as artes dos anúncios?',
        answer:
          'Sim, criamos os criativos ou usamos os vídeos produzidos pela BM.',
      },
      {
        question: 'Em quanto tempo vejo resultado?',
        answer:
          'As campanhas começam a gerar dados nos primeiros dias; os ajustes melhoram o desempenho ao longo das semanas.',
      },
    ],
  },
  {
    slug: 'social-media',
    name: 'Social Media',
    shortDescription:
      'Seu Instagram com estratégia, identidade e constância, para ser lembrado e gerar conversas.',
    icon: 'social',
    methodStep: 'posicionar',
    heroTitle: 'Social Media',
    heroSubtitle:
      'Seu Instagram com estratégia, identidade e constância, para ser lembrado e gerar conversas.',
    deliverables: [
      'Planejamento mensal de conteúdo',
      'Criação de posts, carrosséis e stories',
      'Legendas no tom da sua marca',
      'Calendário de publicações',
      'Análise mensal de desempenho',
    ],
    forWho: [
      'Quem posta sem estratégia',
      'Empresas que querem passar mais profissionalismo',
      'Quem não tem tempo para cuidar das redes',
    ],
    steps: [
      'Imersão na sua marca',
      'Planejamento e criação',
      'Publicação e análise',
    ],
    faq: [
      {
        question: 'Vocês respondem as mensagens?',
        answer:
          'O atendimento fica com a sua equipe; nós treinamos como responder para vender mais.',
      },
      {
        question: 'Quantos posts por mês?',
        answer: 'Definimos no plano, de acordo com o seu objetivo.',
      },
      {
        question: 'Preciso aprovar os conteúdos?',
        answer: 'Sim, tudo passa pela sua aprovação antes de publicar.',
      },
    ],
  },
  {
    slug: 'conteudo-e-video',
    name: 'Conteúdo e Edição de Vídeo',
    shortDescription:
      'Roteiro, gravação e edição de vídeos que mostram o valor do seu trabalho.',
    icon: 'video',
    methodStep: 'posicionar',
    heroTitle: 'Conteúdo e Edição de Vídeo',
    heroSubtitle:
      'Roteiro, gravação e edição de vídeos que mostram o valor do seu trabalho.',
    deliverables: [
      'Roteiros estratégicos para Reels, TikTok e YouTube',
      'Captação em Campo Grande - MS',
      'Orientação de gravação passo a passo para quem está em outra cidade',
      'Edição profissional com legendas e cortes dinâmicos',
      'Adaptação para cada rede social',
    ],
    forWho: [
      'Profissionais que travam na frente da câmera',
      'Empresas que querem vídeos com cara profissional',
      'Quem não sabe o que gravar',
    ],
    steps: [
      'Roteiro',
      'Gravação (presencial ou orientada)',
      'Edição e entrega',
    ],
    faq: [
      {
        question: 'Atendem fora de Campo Grande?',
        answer:
          'Sim. Fazemos o roteiro e a edição e orientamos a sua gravação.',
      },
      {
        question: 'Tenho vergonha de gravar, funciona para mim?',
        answer:
          'Sim. Muitos clientes começaram assim; o roteiro e a orientação deixam tudo mais natural.',
      },
      {
        question: 'Os vídeos servem para anúncios?',
        answer: 'Sim, podem ser usados no orgânico e no tráfego pago.',
      },
    ],
  },
  {
    slug: 'google',
    name: 'Google',
    shortDescription:
      'Sua empresa encontrada no Google: Perfil da Empresa (antigo Google Meu Negócio), Google Maps e busca local.',
    icon: 'google',
    methodStep: 'posicionar',
    heroTitle: 'Google',
    heroSubtitle:
      'Sua empresa encontrada no Google: Perfil da Empresa (antigo Google Meu Negócio), Google Maps e busca local.',
    deliverables: [
      'Criação e otimização do Perfil da Empresa no Google',
      'Fotos, horários, serviços e categorias corretos',
      'Estratégia para receber mais avaliações',
      'Postagens no perfil',
      'SEO local para aparecer nas buscas da sua região',
    ],
    forWho: [
      'Negócios que querem ser achados por quem busca na região',
      'Quem não aparece no Google Maps',
      'Empresas com perfil desatualizado',
    ],
    steps: [
      'Auditoria do perfil',
      'Otimização completa',
      'Acompanhamento mensal',
    ],
    faq: [
      {
        question: 'Google Meu Negócio e Perfil da Empresa são a mesma coisa?',
        answer: 'Sim, o Google apenas mudou o nome.',
      },
      {
        question: 'Vocês garantem o primeiro lugar?',
        answer:
          'Ninguém pode garantir posição no Google; trabalhamos tudo o que aumenta a sua relevância.',
      },
      {
        question: 'Preciso ter endereço físico?',
        answer:
          'Ajuda, mas também é possível configurar para quem atende em uma região.',
      },
    ],
  },
  {
    slug: 'time-de-vendas-e-social-selling',
    name: 'Time de Vendas e Social Selling',
    shortDescription:
      'Seu atendimento preparado para transformar contatos em clientes, no WhatsApp e nas redes sociais.',
    icon: 'vendas',
    methodStep: 'vender',
    heroTitle: 'Time de Vendas e Social Selling',
    heroSubtitle:
      'Seu atendimento preparado para transformar contatos em clientes, no WhatsApp e nas redes sociais.',
    deliverables: [
      'Diagnóstico do atendimento atual',
      'Scripts de atendimento para WhatsApp',
      'Treinamento de social selling no Instagram, TikTok e WhatsApp',
      'Processo de follow-up e recuperação de contatos',
      'Acompanhamento e ajustes',
    ],
    forWho: [
      'Empresas que recebem contatos e vendem pouco',
      'Secretárias e equipes sem padrão de atendimento',
      'Quem quer vender pelas redes sociais',
    ],
    steps: [
      'Diagnóstico do atendimento',
      'Treinamento e scripts',
      'Acompanhamento',
    ],
    faq: [
      {
        question: 'O treinamento é presencial?',
        answer: 'Pode ser presencial em Campo Grande ou online.',
      },
      {
        question: 'Serve para qualquer segmento?',
        answer: 'Sim, os scripts são adaptados ao seu negócio.',
      },
      {
        question: 'E se eu tiver só uma pessoa no atendimento?',
        answer:
          'Funciona igual; o processo deixa o atendimento mais organizado mesmo com uma pessoa.',
      },
    ],
  },
  {
    slug: 'identidade-visual',
    name: 'Identidade Visual',
    shortDescription:
      'Uma marca com cara profissional, coerente em todos os lugares onde o cliente te encontra.',
    icon: 'identidade',
    methodStep: 'posicionar',
    heroTitle: 'Identidade Visual',
    heroSubtitle:
      'Uma marca com cara profissional, coerente em todos os lugares onde o cliente te encontra.',
    deliverables: [
      'Criação ou atualização de logotipo',
      'Paleta de cores e tipografia',
      'Manual de uso da marca',
      'Modelos para redes sociais',
      'Aplicações em materiais da empresa',
    ],
    forWho: [
      'Empresas que estão começando',
      'Marcas desatualizadas',
      'Quem quer passar mais confiança e valor',
    ],
    steps: [
      'Briefing e pesquisa',
      'Criação e ajustes',
      'Entrega do manual e arquivos',
    ],
    faq: [
      {
        question: 'Quantas opções de logo recebo?',
        answer:
          'Apresentamos as propostas no processo e ajustamos até a aprovação.',
      },
      {
        question: 'Recebo os arquivos editáveis?',
        answer:
          'Sim, entregamos os arquivos finais em todos os formatos necessários.',
      },
      {
        question: 'Vocês aplicam a nova marca nas redes?',
        answer: 'Sim, criamos os modelos para as redes sociais.',
      },
    ],
  },
];

export const methodSteps: MethodStepItem[] = [
  {
    number: '1',
    slug: 'posicionar',
    title: 'Posicionar',
    shortDescription: 'Conteúdo e vídeos que mostram o valor do seu trabalho.',
    whatItIs:
      'Construímos uma presença digital que transmite o nível real do seu serviço antes mesmo do primeiro contato.',
    deliverables: ['[ENTREGA 1]', '[ENTREGA 2]', '[ENTREGA 3]'],
    serviceSlugs: [
      'conteudo-e-video',
      'social-media',
      'identidade-visual',
      'google',
    ],
  },
  {
    number: '2',
    slug: 'atrair',
    title: 'Atrair',
    shortDescription: 'Tráfego pago para levar o cliente certo até você.',
    whatItIs:
      'Direcionamos campanhas no Instagram, Facebook e Google para pessoas da sua região com real intenção de compra.',
    deliverables: ['[ENTREGA 1]', '[ENTREGA 2]', '[ENTREGA 3]'],
    serviceSlugs: ['trafego-pago'],
  },
  {
    number: '3',
    slug: 'vender',
    title: 'Vender',
    shortDescription: 'Time comercial treinado para transformar contato em cliente.',
    whatItIs:
      'Alinhamos processo, abordagem e acompanhamento para que os contatos gerados pelo marketing virem vendas.',
    deliverables: ['[ENTREGA 1]', '[ENTREGA 2]', '[ENTREGA 3]'],
    serviceSlugs: ['time-de-vendas-e-social-selling'],
  },
];

export const methodTimeline: TimelineWeekItem[] = [
  {
    week: 'Semana 1',
    title: 'Diagnóstico',
    description:
      'Mapeamento completo do negócio, oferta, canais atuais e processo comercial.',
  },
  {
    week: 'Semana 2',
    title: 'Estrutura',
    description: 'Perfis, identidade e páginas prontos para receber novos contatos.',
  },
  {
    week: 'Semana 3',
    title: 'Conteúdo',
    description: 'Roteiros, gravação orientada e edição para posicionar a marca.',
  },
  {
    week: 'Semana 4',
    title: 'Anúncios e time',
    description: 'Campanhas no ar e time treinado para atender e converter.',
  },
];

export const products: ProductItem[] = [
  {
    slug: 'secretaria-lucrativa',
    name: 'Secretária Lucrativa',
    accent: '#E8B4A0',
    navTagline: 'Curso para secretárias que vendem mais',
    ogImage: '/og-secretaria-lucrativa.png',
    logoWhite: '/assets/aistudio/logo-secretaria-lucrativa-branca_0956fa2a.png',
    logoBlack: '/assets/aistudio/logo-secretaria-lucrativa-preta_580c5f9b.png',
    logoWidth: 1213,
    logoHeight: 195,
    logoAlt: 'Secretária Lucrativa — curso da BM Assessoria',
    tagline:
      'Curso para secretárias que transformam atendimento em agenda cheia de oportunidades.',
    cardIcon: 'headset',
    cardHighlights: [
      'Script de atendimento via WhatsApp',
      'Resgate de agenda',
      'Social selling',
      'Gatilhos mentais com ética',
    ],
    eyebrow: 'Curso para secretárias',
    subtitle:
      'Ensine a sua secretária a atender, responder e conduzir o paciente até o agendamento, com script, método e segurança.',
    pains: [
      'Pacientes perguntam o preço no WhatsApp e somem.',
      'A agenda tem buracos e faltas que ninguém recupera.',
      'Cada atendimento é feito de um jeito, sem padrão.',
      'A secretária responde, mas não conduz para o agendamento.',
    ],
    solution:
      'A Secretária Lucrativa é o curso da BM que prepara a sua secretária para ser parte do comercial da clínica. Ela aprende a atender pelo WhatsApp com script, recuperar a agenda, usar as redes sociais para gerar conversas e aplicar gatilhos mentais com ética para levar o paciente ao agendamento.',
    solutionBenefits: [
      'Scripts prontos para responder preço sem perder o paciente',
      'Rotina prática para resgatar faltas e contatos antigos',
      'Atendimento padronizado do primeiro oi até a confirmação na agenda',
    ],
    included: [
      {
        icon: 'message-circle',
        title: 'Script de atendimento via WhatsApp',
        description:
          "Modelos de mensagem do primeiro contato ao agendamento, incluindo como responder 'quanto custa?'.",
      },
      {
        icon: 'calendar-check',
        title: 'Resgate de agenda',
        description:
          'Como recuperar faltas, remarcações e pacientes que pararam de responder.',
      },
      {
        icon: 'users',
        title: 'Social selling',
        description:
          'Como usar o Instagram e o WhatsApp para iniciar conversas e gerar novos agendamentos.',
      },
      {
        icon: 'brain',
        title: 'Gatilhos mentais',
        description:
          'Os gatilhos certos, usados com ética, para conduzir a decisão do paciente.',
      },
    ],
    steps: [
      'Matrícula da secretária',
      'Aulas práticas com os scripts',
      'Aplicação no dia a dia da clínica',
      'Ajustes com o time da BM',
    ],
    forWhom: [
      'Clínicas e consultórios com secretária ou recepção',
      'Profissionais que recebem muitas mensagens e agendam pouco',
      'Quem quer padronizar o atendimento',
    ],
    testimonialNames: ['Dra. Ana Paula Righetto', 'Dra. Jhelly Valcanaia'],
    faq: [
      {
        question: 'O curso é para a secretária ou para o profissional?',
        answer:
          'Para a secretária ou recepcionista, mas o profissional pode e deve acompanhar.',
      },
      {
        question: 'Serve para qualquer especialidade?',
        answer:
          'Sim. Os scripts são adaptados à realidade de cada clínica ou consultório.',
      },
      {
        question: 'Preciso ter muitas mensagens para aplicar?',
        answer:
          'Não. O método serve para organizar desde o primeiro atendimento.',
      },
      {
        question: 'Como faço para contratar?',
        answer:
          "Clique em 'Quero saber mais' e fale com a nossa equipe pelo WhatsApp.",
      },
    ],
    finalCta: 'Transforme a sua secretária na melhor vendedora da clínica.',
  },
  {
    slug: 'consultorio-5-estrelas',
    name: 'Consultório 5 Estrelas',
    accent: '#5EC4B6',
    navTagline: 'Posicionamento completo para a saúde',
    ogImage: '/og-consultorio-5-estrelas.png',
    logoWhite: '/images/produtos/consultorio-5-estrelas/logo-consultorio-5-estrelas-branca.png',
    logoBlack: '/images/produtos/consultorio-5-estrelas/logo-consultorio-5-estrelas-preta.png',
    logoWidth: 1261,
    logoHeight: 393,
    logoAlt: 'Consultório 5 Estrelas — produto da BM Assessoria',
    iconWhite: '/images/produtos/consultorio-5-estrelas/icone-consultorio-5-estrelas-branco.png',
    iconBlack: '/images/produtos/consultorio-5-estrelas/icone-consultorio-5-estrelas-preto.png',
    iconWidth: 553,
    iconHeight: 609,
    tagline:
      'Posicionamento completo para profissionais da saúde serem a primeira escolha da região.',
    badge: 'Mais completo',
    cardIcon: 'sparkles',
    cardHighlights: [
      'Mapa de Posicionamento',
      'Google, SEO, site e redes sociais',
      'Roteiro, vídeo, tráfego pago e Stories Magnético',
      'Treinamento de vendas da secretária',
    ],
    eyebrow: 'Posicionamento para a área da saúde',
    subtitle:
      'Do posicionamento ao agendamento: a estrutura completa para o profissional da saúde ser encontrado, lembrado e escolhido.',
    pains: [
      'Você é bom no que faz, mas pouca gente fica sabendo.',
      'O Instagram não traz pacientes novos.',
      'Você não aparece no Google quando procuram a sua especialidade na sua cidade.',
      'Os contatos chegam, mas a secretária não converte.',
    ],
    solution:
      'O Consultório 5 Estrelas é a solução completa da BM para profissionais da saúde. Começamos pelo Mapa de Posicionamento e estruturamos tudo o que faz o paciente encontrar, confiar e agendar: Google, site, redes sociais, vídeos, tráfego pago e o preparo da secretária para vender.',
    solutionBenefits: [
      'Presença forte no Google Maps, nas buscas e nas redes sociais',
      'Conteúdo, vídeos e Stories Magnético alinhados ao seu conselho',
      'Tráfego pago e recepção treinada para transformar buscas em consultas',
    ],
    included: [
      {
        icon: 'map',
        title: 'Mapa de Posicionamento',
        description:
          'Definimos como você quer ser lembrado, para quem e com qual diferencial.',
      },
      {
        icon: 'google-business',
        title: 'Perfil da Empresa no Google (Google Meu Negócio)',
        description:
          'Perfil completo e otimizado para aparecer no Google Maps e nas buscas da região.',
      },
      {
        icon: 'search',
        title: 'SEO',
        description:
          'Seu nome e sua especialidade bem posicionados nas buscas do Google.',
      },
      {
        icon: 'instagram',
        title: 'Social media',
        description:
          'Planejamento, artes e publicações com a sua identidade.',
      },
      {
        icon: 'video',
        title: 'Captação, roteiro e edição de vídeos',
        description:
          'Roteiro, gravação e edição. Para profissionais fora de Campo Grande, fazemos o roteiro e a edição e orientamos a gravação passo a passo.',
      },
      {
        icon: 'globe',
        title: 'Site profissional',
        description:
          'Um site rápido e claro, feito para gerar contato pelo WhatsApp.',
      },
      {
        icon: 'meta-google-ads',
        title: 'Gestão de tráfego pago',
        description:
          'Anúncios no Meta e no Google para levar pacientes até você.',
      },
      {
        icon: 'headset',
        title: 'Treinamento de vendas da secretária + social selling',
        description:
          'Sua recepção preparada para converter os contatos em agendamentos.',
      },
      {
        icon: 'sparkles',
        title: 'Stories Magnético',
        description:
          'Um roteiro de stories para o seu dia a dia, criado a partir do mapeamento da sua rotina. Os stories falam com quem já te segue, o público mais perto de agendar.',
      },
    ],
    steps: [
      'Diagnóstico e Mapa de Posicionamento',
      'Estruturação: Google, site e redes',
      'Conteúdo, vídeos e anúncios rodando',
      'Treinamento da secretária e acompanhamento mensal',
    ],
    forWhom: [
      'Médicos, dentistas, fisioterapeutas, nutricionistas e outros profissionais da saúde',
      'Clínicas que querem crescer com posicionamento',
      'Quem quer ser referência na sua região',
    ],
    testimonialNames: [
      'Dra. Amanda de Castro',
      'Dra. Tatiana Borges',
      'Dra. Rachel Queiroz',
      'Dr. Rodrigo Laraya',
      'Dr. Emmanuel Neto',
      'Lívia Martini',
    ],
    faq: [
      {
        question: 'Atendem profissionais fora de Campo Grande?',
        answer:
          'Sim. Fazemos o roteiro e a edição dos vídeos e orientamos a gravação passo a passo, além de todo o restante à distância.',
      },
      {
        question: 'O que é o Stories Magnético?',
        answer:
          'É um roteiro diário de stories baseado na sua rotina. Como os stories são vistos por quem já te segue, é o conteúdo mais próximo da decisão de agendar.',
      },
      {
        question: 'O conteúdo respeita as normas do conselho da minha profissão?',
        answer:
          'Sim. Todo o conteúdo é produzido com atenção às regras de publicidade da sua área.',
      },
      {
        question: 'Em quanto tempo vejo resultado?',
        answer:
          'Cada caso é único. Na reunião de diagnóstico mostramos o plano e o que esperar em cada etapa.',
      },
      {
        question: 'Como faço para contratar?',
        answer: "Clique em 'Quero saber mais' ou faça o diagnóstico gratuito.",
      },
    ],
    finalCta: 'Seja a primeira escolha dos pacientes da sua região.',
  },
  {
    slug: 'vitrine-lucrativa',
    name: 'Vitrine Lucrativa',
    accent: '#F2B544',
    navTagline: 'Marketing para o varejo',
    ogImage: '/og-vitrine-lucrativa.png',
    logoWhite: '/images/produtos/vitrine-lucrativa/logo-vitrine-lucrativa-clara.png',
    logoBlack: '/images/produtos/vitrine-lucrativa/logo-vitrine-lucrativa-escura.png',
    logoWidth: 1203,
    logoHeight: 469,
    logoAlt: 'Vitrine Lucrativa — produto da BM Assessoria',
    iconWhite: '/images/produtos/vitrine-lucrativa/icone-vitrine-lucrativa-claro.png',
    iconBlack: '/images/produtos/vitrine-lucrativa/icone-vitrine-lucrativa-escuro.png',
    iconWidth: 559,
    iconHeight: 556,
    tagline:
      'Marketing para o varejo atrair mais clientes para a loja física e para o WhatsApp.',
    cardIcon: 'store',
    cardHighlights: [
      'Perfil da Empresa no Google (Google Meu Negócio)',
      'Social media para produtos e ofertas',
      'Gestão de tráfego pago (Meta e Google)',
      'Acompanhamento e ajustes mensais',
    ],
    eyebrow: 'Marketing para o varejo',
    subtitle:
      'Mais gente encontrando a sua loja no Google, acompanhando nas redes e chamando no WhatsApp.',
    pains: [
      'A loja depende de quem passa na frente.',
      'O Instagram está parado ou sem estratégia.',
      'Quem procura a sua categoria no Google encontra o concorrente.',
      'Você já impulsionou posts, mas não viu retorno.',
    ],
    solution:
      'A Vitrine Lucrativa é o produto da BM feito para o varejo. Unimos três frentes que trazem cliente para a loja: Google, redes sociais e anúncios, trabalhando juntas e com acompanhamento.',
    solutionBenefits: [
      'Loja em destaque no Google Maps e nas buscas da região',
      'Feed e artes que valorizam produtos, novidades e ofertas',
      'Campanhas segmentadas no Meta e no Google levando ao WhatsApp e à loja',
    ],
    included: [
      {
        icon: 'google-business',
        title: 'Perfil da Empresa no Google (Google Meu Negócio)',
        description:
          'Sua loja aparecendo no Google Maps e nas buscas da região, com fotos, horários e avaliações.',
      },
      {
        icon: 'instagram-facebook',
        title: 'Social media',
        description:
          'Planejamento, artes e publicações que mostram produtos, ofertas e a experiência da loja.',
      },
      {
        icon: 'meta-google-ads',
        title: 'Gestão de tráfego pago',
        description:
          'Anúncios para levar clientes até a loja e até o WhatsApp.',
      },
    ],
    steps: [
      'Diagnóstico da loja',
      'Google e redes organizados',
      'Anúncios no ar',
      'Acompanhamento e ajustes mensais',
    ],
    forWhom: [
      'Lojas físicas, farmácias, academias, escolas, lojas de moda, móveis e decoração',
      'Outros negócios locais que vendem para clientes da sua região',
    ],
    testimonialNames: [],
    marqueeClientIds: [
      'havanna',
      'lilica-ripilica',
      'estilo-fino',
      'farmalabe',
      'academia-formula',
      'colegio-status',
      'pe-de-vitamina',
      'acqualive',
    ],
    faq: [
      {
        question: 'Serve para qualquer tipo de loja?',
        answer:
          'Sim, para negócios locais que vendem para clientes da sua região.',
      },
      {
        question: 'Preciso ter loja física?',
        answer:
          'O produto é pensado para quem tem ponto físico, mas também gera contatos pelo WhatsApp.',
      },
      {
        question: 'Vocês fazem as artes?',
        answer: 'Sim. Planejamento, artes e publicações ficam com a BM.',
      },
      {
        question: 'Como faço para contratar?',
        answer: "Clique em 'Quero saber mais' e fale com a nossa equipe.",
      },
    ],
    finalCta: 'Faça a sua loja ser vista por quem está pronto para comprar.',
  },
];

export const segments: SegmentItem[] = [
  {
    slug: 'clinicas-de-estetica',
    name: 'Clínicas de Estética',
    pain: '[DOR DO SEGMENTO CLÍNICAS DE ESTÉTICA]',
    promise: '[PROMESSA DO SEGMENTO CLÍNICAS DE ESTÉTICA]',
    recommendedServices: [
      'conteudo-e-video',
      'trafego-pago',
      'time-de-vendas-e-social-selling',
      'social-media',
    ],
  },
  {
    slug: 'consultorios',
    name: 'Consultórios e Profissionais da Saúde',
    pain: '[DOR DO SEGMENTO CONSULTÓRIOS]',
    promise: '[PROMESSA DO SEGMENTO CONSULTÓRIOS]',
    recommendedServices: [
      'conteudo-e-video',
      'google',
      'trafego-pago',
      'identidade-visual',
    ],
  },
  {
    slug: 'servicos',
    name: 'Empresas de Serviços',
    pain: '[DOR DO SEGMENTO SERVIÇOS]',
    promise: '[PROMESSA DO SEGMENTO SERVIÇOS]',
    recommendedServices: [
      'trafego-pago',
      'time-de-vendas-e-social-selling',
      'google',
      'social-media',
    ],
  },
  {
    slug: 'varejo',
    name: 'Varejo',
    pain: '[DOR DO SEGMENTO VAREJO]',
    promise: '[PROMESSA DO SEGMENTO VAREJO]',
    recommendedServices: [
      'conteudo-e-video',
      'trafego-pago',
      'time-de-vendas-e-social-selling',
      'social-media',
    ],
  },
  {
    slug: 'alimentacao',
    name: 'Alimentação',
    pain: '[DOR DO SEGMENTO ALIMENTAÇÃO]',
    promise: '[PROMESSA DO SEGMENTO ALIMENTAÇÃO]',
    recommendedServices: [
      'conteudo-e-video',
      'social-media',
      'trafego-pago',
      'google',
    ],
  },
];

export const cases: CaseItem[] = [
  {
    id: 'case-1',
    client: '[CLIENTE 1]',
    segment: 'Clínicas de Estética',
    segmentSlug: 'clinicas-de-estetica',
    result: '[RESULTADO 1]',
    quote: '[DEPOIMENTO 1]',
    logo: '/assets/aistudio/clinica-arkhos_73d5c77e.png',
  },
  {
    id: 'case-2',
    client: '[CLIENTE 2]',
    segment: 'Empresas de Serviços',
    segmentSlug: 'servicos',
    result: '[RESULTADO 2]',
    quote: '[DEPOIMENTO 2]',
    logo: '/assets/aistudio/academia-formula_4666ff88.png',
  },
  {
    id: 'case-3',
    client: '[CLIENTE 3]',
    segment: 'Varejo',
    segmentSlug: 'varejo',
    result: '[RESULTADO 3]',
    quote: '[DEPOIMENTO 3]',
    logo: '/assets/aistudio/havanna_8d87721b.png',
  },
];

export const clientLogos: ClientLogoItem[] = [
  {
    id: 'academia-formula',
    name: 'Academia Fórmula',
    src: '/assets/aistudio/academia-formula_4666ff88.png',
    alt: 'Logo Academia Fórmula, cliente da BM Assessoria',
    shape: 'wide',
    width: 848,
    height: 185,
  },
  {
    id: 'ortobom',
    name: 'Ortobom',
    src: '/assets/aistudio/logo-ortobom-azul_996f21cd.png',
    alt: 'Ortobom',
    shape: 'wide',
    width: 1034,
    height: 202,
  },
  {
    id: 'acqualive',
    name: 'Acqualive',
    src: '/assets/aistudio/acqualive_8561993a.png',
    alt: 'Logo Acqualive, cliente da BM Assessoria',
    shape: 'wide',
    width: 848,
    height: 153,
  },
  {
    id: 'clinica-arkhos',
    name: 'Clínica Arkhos',
    src: '/assets/aistudio/clinica-arkhos_73d5c77e.png',
    alt: 'Logo Clínica Arkhos, cliente da BM Assessoria',
    shape: 'medium',
    width: 779,
    height: 328,
  },
  {
    id: 'colegio-status',
    name: 'Colégio Status',
    src: '/assets/aistudio/colegio-status_1e22bb5c.png',
    alt: 'Logo Colégio Status, cliente da BM Assessoria',
    shape: 'medium',
    width: 848,
    height: 305,
  },
  {
    id: 'dr-emmanuel-neto',
    name: 'Dr. Emmanuel Neto',
    src: '/assets/aistudio/dr-emmanuel-neto_1fbd7ddf.png',
    alt: 'Logo Dr. Emmanuel Neto, cliente da BM Assessoria',
    shape: 'wide',
    width: 848,
    height: 210,
  },
  {
    id: 'dra-amanda-de-castro',
    name: 'Dra. Amanda de Castro',
    src: '/assets/aistudio/dra-amanda-de-castro_92f897be.png',
    alt: 'Logo Dra. Amanda de Castro, cliente da BM Assessoria',
    shape: 'medium',
    width: 787,
    height: 328,
  },
  {
    id: 'dra-ana-paula-righetto',
    name: 'Dra. Ana Paula Righetto',
    src: '/assets/aistudio/dra-ana-paula-righetto_2436f7b4.png',
    alt: 'Logo Dra. Ana Paula Righetto, cliente da BM Assessoria',
    shape: 'square',
    width: 366,
    height: 328,
  },
  {
    id: 'dra-andressa-siepierski',
    name: 'Dra. Andressa Siepierski',
    src: '/assets/aistudio/dra-andressa-siepierski_4a9f4134.png',
    alt: 'Logo Dra. Andressa Siepierski, cliente da BM Assessoria',
    shape: 'medium',
    width: 600,
    height: 328,
  },
  {
    id: 'estilo-fino',
    name: 'Estilo Fino',
    src: '/assets/aistudio/estilo-fino_fad2e5fc.png',
    alt: 'Logo Estilo Fino, cliente da BM Assessoria',
    shape: 'wide',
    width: 848,
    height: 207,
  },
  {
    id: 'farmalabe',
    name: 'Farmalabe',
    src: '/assets/aistudio/farmalabe_9cbb54ae.png',
    alt: 'Logo Farmalabe, cliente da BM Assessoria',
    shape: 'medium',
    width: 668,
    height: 328,
  },
  {
    id: 'havanna',
    name: 'Havanna',
    src: '/assets/aistudio/havanna_8d87721b.png',
    alt: 'Logo Havanna, cliente da BM Assessoria',
    shape: 'medium',
    width: 848,
    height: 267,
  },
  {
    id: 'lilica-ripilica',
    name: 'Lilica Ripilica',
    src: '/assets/aistudio/lilica-ripilica_86f5f294.png',
    alt: 'Logo Lilica Ripilica, cliente da BM Assessoria',
    shape: 'wide',
    width: 848,
    height: 206,
  },
  {
    id: 'pe-de-vitamina',
    name: 'Pé de Vitamina',
    src: '/assets/aistudio/pe-de-vitamina_449d0534.png',
    alt: 'Logo Pé de Vitamina, cliente da BM Assessoria',
    shape: 'square',
    width: 540,
    height: 328,
  },
  {
    id: 'slims',
    name: 'Slims',
    src: '/assets/aistudio/slims_8ea9643e.png',
    alt: 'Logo Slims, cliente da BM Assessoria',
    shape: 'square',
    width: 171,
    height: 328,
  },
];

export const heroClientBadges: ClientLogoItem[] = [
  {
    id: 'icone-academia-formula',
    name: 'Academia Fórmula',
    src: '/assets/aistudio/icone-academia-formula_0feebb45.png',
    alt: 'Academia Fórmula, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-ortobom',
    name: 'Ortobom',
    src: '/assets/aistudio/icone-ortobom_f45ca1b2.png',
    alt: 'Ortobom',
    shape: 'square',
    width: 512,
    height: 512,
    fullBleed: true,
  },
  {
    id: 'icone-acqualive',
    name: 'Acqualive',
    src: '/assets/aistudio/icone-acqualive_86c49311.png',
    alt: 'Acqualive, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-havanna',
    name: 'Havanna',
    src: '/assets/aistudio/icone-havanna_d71bdd0a.png',
    alt: 'Havanna, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-colegio-status',
    name: 'Colégio Status',
    src: '/assets/aistudio/icone-colegio-status_73b841c2.png',
    alt: 'Colégio Status, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-lilica-ripilica',
    name: 'Lilica Ripilica',
    src: '/assets/aistudio/icone-lilica-ripilica.png',
    alt: 'Lilica Ripilica, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-farmalabe',
    name: 'Farmalabe',
    src: '/assets/aistudio/icone-farmalabe.png',
    alt: 'Farmalabe, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
  {
    id: 'icone-clinica-arkhos',
    name: 'Clínica Arkhos',
    src: '/assets/aistudio/icone-clinica-arkhos.png',
    alt: 'Clínica Arkhos, cliente da BM Assessoria',
    shape: 'square',
    width: 256,
    height: 256,
  },
];

export const regions: RegionItem[] = [
  { uf: 'MS', name: 'Mato Grosso do Sul', hq: true },
  { uf: 'MT', name: 'Mato Grosso' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'BA', name: 'Bahia' },
];

export const regionsUS: RegionUSItem[] = [
  { city: 'Orlando', state: 'FL' },
  { city: 'Miami', state: 'FL' },
];

export const instagramHandle = 'bmassessoria.mkt';
export const instagramProfileUrl = 'https://www.instagram.com/bmassessoria.mkt';
export const instagramFeedUrl = 'https://feeds.behold.so/paWvv2FQlil9LpoqMfcU';

export const forWhoHome = [
  {
    id: 'indicacao',
    icon: 'users' as const,
    text: 'Dependem de indicação e nunca sabem como vai ser o próximo mês.',
  },
  {
    id: 'anuncios',
    icon: 'target' as const,
    text: 'Investem em anúncio, mas os contatos não viram venda.',
  },
  {
    id: 'redes',
    icon: 'smartphone' as const,
    text: 'Não têm roteiro de vídeos e postam por postar, sem estratégia, gerando frustração.',
  },
  {
    id: 'comercial',
    icon: 'briefcase' as const,
    text: 'Não conseguem gerar demanda suficiente para manter o negócio ativo.',
  },
];

export const founder = {
  name: 'Jonatas Ribeiro',
  eyebrow: 'QUEM ESTÁ POR TRÁS',
  photoPlaceholder: '[FOTO JONATAS]',
  bio: 'Estrategista digital e consultor de vendas, com mais de 14 anos de experiência em vendas e mais de 240 projetos de consultoria. Autor do livro digital O Poder da Primeira Venda. Acredita que toda empresa precisa vender todos os dias.',
};

export const textTestimonials: TextTestimonialItem[] = [
  {
    featured: true,
    name: 'Dra. Ana Paula Righetto',
    role: 'Dermatologista · Clínica Revigore',
    highlight: 'Saí de uma clínica pequena para a clínica dos meus sonhos.',
    quote:
      'O Jonatas entrou na minha história há cerca de 5 anos, quando eu tinha uma clínica pequena. Eu não queria só postagens, queria alavancar o negócio. Ele estruturou a divulgação, os processos de venda e de atendimento e treinou a minha secretária. Hoje tenho a minha própria clínica e seguimos crescendo juntos.',
    initials: 'AR',
    photo: '/assets/aistudio/dra-ana-paula-righetto_67df9c66.webp',
  },
  {
    featured: true,
    name: 'Dra. Tatiana Borges',
    role: 'Dermatologista e Nutróloga',
    highlight: 'Os lucros e o faturamento aumentaram.',
    quote:
      'Começamos há dois anos, quando eu tinha poucos seguidores e visualizações. O objetivo era deixar o Instagram mais profissional e atraente. O suporte é atencioso, pontual e solícito, a edição dos vídeos é sofisticada, e os lucros e o faturamento aumentaram. Seguimos juntos rumo às nossas metas.',
    initials: 'TB',
    photo: '/assets/aistudio/dra-tatiana-borges_78438017.webp',
  },
  {
    featured: true,
    name: 'Dra. Amanda de Castro',
    role: 'Dermatologista',
    highlight: 'O compromisso que eu não encontrava em ninguém.',
    quote:
      'Há três anos o Jonatas cuida de todo o social media e da criação de conteúdo da minha clínica. Antes, eu sofria com a falta de comprometimento de outras empresas. Aqui, prazos e horários são cumpridos, eu trabalho em paz e vejo bons resultados na captação de pacientes.',
    initials: 'AC',
    photo: '/assets/aistudio/dra-amanda-de-castro_a8829533.webp',
  },
  {
    featured: false,
    name: 'Dra. Jhelly Valcanaia',
    role: 'Médica · Instituto Essentis',
    highlight: 'Do conteúdo ao script do consultório.',
    quote:
      'Ele me ajudou a criar o Desinflame Day, que já está na terceira edição e teve muita repercussão entre as pacientes. Também estruturou a gestão, o treinamento, os scripts do consultório e a forma de responder aos pacientes. Eu mudo edições, peço tudo em cima da hora, e ele sempre dá um jeito.',
    initials: 'JV',
    photo: '/assets/aistudio/dra-jhelly-valcanaia_ed268be8.webp',
  },
  {
    featured: false,
    name: 'Dr. Emmanuel Neto',
    role: 'Endocrinologista',
    highlight: 'A intervenção certa, na hora certa.',
    quote:
      'O marketing digital era uma realidade distante para mim. O Jonatas apresentou o assunto de forma simples e montou uma estratégia. Bom senso, conhecimento e estratégia são o diferencial dele num mercado cheio de profissionais. Recomendo a quem quer investir em marketing digital.',
    initials: 'EN',
    photo: '/assets/aistudio/dr-emmanuel-neto_2231fbdf.webp',
  },
  {
    featured: false,
    name: 'Dra. Rachel Queiroz',
    role: 'Pediatra há mais de 40 anos',
    highlight: 'Eu tinha vergonha de gravar. Hoje me expresso com tranquilidade.',
    quote:
      'Eu queria um social media para chamar de meu, e já estamos juntos há mais de um ano. O Jonatas me estimulou a fazer vídeos, capta as minhas ideias e o meu estilo e tem paciência com cada ajuste. Chegamos ao ponto de ele criar o post perfeito para mim.',
    initials: 'RQ',
    photo: '/assets/aistudio/dra-rachel-queiroz_c3960d81.webp',
  },
  {
    featured: false,
    name: 'Dr. Rodrigo Laraya',
    role: 'Ortopedista',
    highlight: 'Alcancei muito mais pessoas do que no consultório.',
    quote:
      'Em 16 anos de carreira, eu nunca tinha levado o meu nome para as redes sociais, e sozinho não conseguiria. Com o Jonatas, passei a orientar pacientes sobre prevenção e saúde muito além do atendimento presencial. Uma experiência fantástica, pessoal e profissionalmente.',
    initials: 'RL',
    photo: '/assets/aistudio/dr-rodrigo-laraya_84a3f5de.webp',
  },
  {
    featured: false,
    name: 'Dr. Rafael Soares',
    role: 'Dermatologista e Nutrólogo',
    highlight: 'Aprendi onde vale investir esforço e dinheiro.',
    quote:
      'Foi quase um ano de trabalho muito produtivo nas campanhas. O Jonatas me mostrou onde vale ou não a pena investir, analisa os resultados de perto e está sempre disposto a conversar, trazer feedback e buscar soluções.',
    initials: 'RS',
    photo: '/assets/aistudio/dr-rafael-soares_1b14d319.webp',
  },
  {
    featured: false,
    name: 'Lívia Martini',
    role: 'Fisioterapeuta · Microfisioterapia',
    highlight: 'Pela primeira vez, consegui falar para a câmera.',
    quote:
      'Eu tinha muita dificuldade em falar para a câmera e já tinha desistido do marketing. O Jonatas me incentivou a retomar o projeto de falar sobre microfisioterapia e garantiu que daria certo. Gravei pela primeira vez e hoje me sinto representada nos meus vídeos. Um trabalho sério.',
    initials: 'LM',
    photo: '/assets/aistudio/livia-martini_ab34da3b.webp',
  },
];

export const videoTestimonials: VideoTestimonialItem[] = [
  { id: 'rikBBTcAwws', title: 'Depoimento em vídeo de cliente da BM Assessoria 1' },
  { id: 'kC5fyglE3js', title: 'Depoimento em vídeo de cliente da BM Assessoria 2' },
  { id: 'j7sxcIXOPtg', title: 'Depoimento em vídeo de cliente da BM Assessoria 3' },
  { id: 'KP0pzEXwfQM', title: 'Depoimento em vídeo de cliente da BM Assessoria 4' },
  { id: '10NGh5tjUzk', title: 'Depoimento em vídeo de cliente da BM Assessoria 5' },
  { id: 'kyWnvspjCoM', title: 'Depoimento em vídeo de cliente da BM Assessoria 6' },
  { id: 'HkshBfDWWRY', title: 'Depoimento em vídeo de cliente da BM Assessoria 7' },
  { id: 'nxuCg7-Wlb0', title: 'Depoimento em vídeo de cliente da BM Assessoria 8' },
  { id: 'm0bwVBci3o4', title: 'Depoimento em vídeo de cliente da BM Assessoria 9' },
  { id: 'FXRVNxYIsx4', title: 'Depoimento em vídeo de cliente da BM Assessoria 10' },
  { id: 'SPy0FszXX0U', title: 'Depoimento em vídeo de cliente da BM Assessoria 11' },
  { id: '667OLqCrItk', title: 'Depoimento em vídeo de cliente da BM Assessoria 12' },
  { id: 'BWVFWdM0X4c', title: 'Depoimento em vídeo de cliente da BM Assessoria 13' },
  { id: 'mKhntw3lkRs', title: 'Depoimento em vídeo de cliente da BM Assessoria 14' },
  { id: 'ioL-UZWHpSc', title: 'Depoimento em vídeo de cliente da BM Assessoria 15' },
  { id: 'xDXfQqj2ui8', title: 'Depoimento em vídeo de cliente da BM Assessoria 16' },
];

export const homeFaq = [
  {
    question: 'Como funciona o diagnóstico gratuito?',
    answer:
      'Uma conversa com a nossa equipe para entender o seu negócio, analisar o seu marketing e mostrar o que fazer primeiro.',
  },
  {
    question: 'Vocês atendem empresas de qualquer segmento?',
    answer:
      'Atendemos principalmente clínicas, consultórios, empresas de serviços, varejo e alimentação. No diagnóstico mostramos se faz sentido para o seu caso.',
  },
  {
    question: 'Preciso já ter redes sociais e site?',
    answer: 'Não. A BM estrutura do zero ou reorganiza o que você já tem.',
  },
  {
    question: 'Em quanto tempo vejo resultado?',
    answer:
      'Depende do seu segmento, região e investimento. No diagnóstico apresentamos um plano com prazos realistas.',
  },
  {
    question: 'Vocês treinam o meu time de vendas?',
    answer:
      'Sim. Treinamos e acompanhamos o time para atender e converter os contatos gerados pelo marketing.',
  },
  {
    question: 'Tenho que contratar depois do diagnóstico?',
    answer: 'Não. O diagnóstico é gratuito e sem compromisso.',
  },
];

export const navLinks = [
  { label: 'Serviços', to: '/servicos', dropdownType: 'services' as const },
  { label: 'Produtos', to: '/produtos', dropdownType: 'products' as const },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
];

export interface RouteMeta {
  path: string;
  inSitemap: boolean;
}

export function getAllStaticRoutes(): RouteMeta[] {
  const routes: RouteMeta[] = [
    { path: '/', inSitemap: true },
    { path: '/servicos', inSitemap: true },
    ...services.map((service) => ({
      path: `/servicos/${service.slug}`,
      inSitemap: true,
    })),
    { path: '/produtos', inSitemap: true },
    ...products.map((product) => ({
      path: `/produtos/${product.slug}`,
      inSitemap: true,
    })),
    ...segments.map((segment) => ({
      path: `/segmentos/${segment.slug}`,
      inSitemap: true,
    })),
    { path: '/sobre', inSitemap: true },
    { path: '/contato', inSitemap: true },
    { path: '/diagnostico', inSitemap: false },
    { path: '/privacidade', inSitemap: false },
  ];

  return routes;
}
