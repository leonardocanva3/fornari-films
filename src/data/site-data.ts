import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Camera,
  Clapperboard,
  Film,
  Flame,
  Globe2,
  Handshake,
  Landmark,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  PenTool,
  Play,
  Sparkles,
  Trophy,
  Users,
  Video
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ProductionCategory =
  | "Filmes"
  | "Documentários"
  | "Publicidade"
  | "Cultura"
  | "Em desenvolvimento";

export type Production = {
  slug: string;
  title: string;
  category: ProductionCategory;
  year?: string;
  status?: string;
  image?: string;
  description: string;
  roles?: string[];
  director?: string;
  authors?: string[];
  awards?: string[];
  watchUrl?: string;
  watchPassword?: string;
  trailerUrl?: string;
  externalUrl?: string;
  platform?: string;
  featured?: boolean;
  format?: string;
};

export type WorkArea = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export type CommercialWork = {
  title: string;
  description: string;
  url?: string;
  platform?: string;
  tag: string;
};

const whatsappMessage =
  "Olá, Daisy! Conheci a Fornari Films pelo site e gostaria de conversar sobre uma produção ou parceria.";

export const siteData = {
  company: {
    name: "Fornari Films Co.",
    tagline: "Cinema, publicidade e cultura.",
    legalLine: "Fornari Films Co. — Cinema, publicidade e cultura.",
    whatsapp: "(51) 99763-3764",
    whatsappUrl: `https://wa.me/5551997633764?text=${encodeURIComponent(whatsappMessage)}`,
    rawWhatsappUrl: "https://wa.me/5551997633764",
    email: "fornarifilms@gmail.com",
    instagram: "https://www.instagram.com/fornarifilmscompany/",
    signature: "Produção audiovisual brasileira"
  },
  logos: {
    horizontal: "/logos/fornari-logo-horizontal.jpg",
    header: "/logos/fornari-logo-header.png",
    horizontalTransparent: "/logos/fornari-logo-horizontal-transparent.png",
    vertical: "/logos/fornari-logo-vertical.jpg",
    verticalTransparent: "/logos/fornari-logo-vertical-transparent.png",
    symbol: "/logos/fornari-symbol-source.jpg",
    wide: "/logos/fornari-logo-wide-source.jpg"
  },
  images: {
    guardioesPremiacao: "/images/fornari/guardioes-premiacao.png",
    guardioesBastidoresCamera: "/images/fornari/guardioes-bastidores-camera.png",
    guardioesCartelaCreditos: "/images/fornari/guardioes-cartela-creditos.png",
    guardioesEquipeBastidores: "/images/fornari/guardioes-equipe-bastidores.png"
  },
  seo: {
    title: "Fornari Films Co. | Cinema, Publicidade e Produção Audiovisual",
    description:
      "A Fornari Films Co. desenvolve filmes, documentários, produções publicitárias e projetos culturais, conectando histórias, profissionais e parceiros no Brasil e no exterior.",
    keywords: [
      "produtora audiovisual",
      "produtora de cinema",
      "produção audiovisual",
      "produtora audiovisual Porto Alegre",
      "cinema Rio Grande do Sul",
      "documentários",
      "produção executiva",
      "direção de produção",
      "filmes independentes",
      "projetos culturais",
      "produção publicitária",
      "Daisy Fornari",
      "Fornari Films",
      "coprodução cinematográfica",
      "financiamento audiovisual"
    ]
  },
  nav: [
    { label: "Início", href: "/" },
    { label: "A Fornari", href: "/sobre" },
    { label: "Produções", href: "/producoes" },
    { label: "Projetos", href: "/projetos" },
    { label: "Trajetória", href: "/sobre#trajetoria" },
    { label: "Parcerias", href: "/#parcerias" },
    { label: "Contato", href: "/contato" }
  ],
  hero: {
    eyebrow: "Cinema • Publicidade • Cultura",
    title: "Histórias que atravessam a tela e encontram pessoas.",
    subtitle:
      "A Fornari Films Co. desenvolve e produz projetos audiovisuais, culturais e publicitários, conectando talentos, territórios e histórias para criar obras relevantes e memoráveis.",
    primaryCta: "Conheça nossas produções",
    secondaryCta: "Apresente seu projeto",
    indicators: ["Filmes", "Documentários", "Publicidade", "Projetos culturais"]
  },
  about: {
    title: "Uma produtora movida por histórias",
    body: [
      "A Fornari Films Co. é uma produtora audiovisual dedicada ao desenvolvimento de filmes, documentários, conteúdos publicitários e projetos culturais.",
      "A empresa atua desde a concepção criativa até a produção, articulando profissionais, instituições e parceiros para transformar ideias em narrativas com identidade, sensibilidade e relevância.",
      "Com atuação ligada ao cinema, à publicidade e à cultura, a Fornari Films também desenvolve projetos em prospecção de financiamento e estabelece conexões profissionais no Brasil e no exterior."
    ],
    highlights: [
      "Produção audiovisual",
      "Direção de produção",
      "Produção executiva",
      "Desenvolvimento de projetos",
      "Publicidade",
      "Cultura",
      "Cinema independente"
    ]
  },
  workAreas: [
    {
      title: "Cinema",
      text: "Desenvolvimento e produção de curtas, longas-metragens e projetos cinematográficos autorais.",
      icon: Film
    },
    {
      title: "Documentários",
      text: "Narrativas documentais que preservam histórias, territórios, culturas e experiências humanas.",
      icon: Camera
    },
    {
      title: "Produção publicitária",
      text: "Conteúdos comerciais e institucionais desenvolvidos com linguagem cinematográfica.",
      icon: Megaphone
    },
    {
      title: "Produção executiva",
      text: "Planejamento, articulação de equipes, parceiros, recursos e execução de projetos audiovisuais.",
      icon: BriefcaseBusiness
    },
    {
      title: "Projetos culturais",
      text: "Concepção e produção de iniciativas ligadas à cultura, ao teatro, à música, ao cinema e à formação.",
      icon: Landmark
    },
    {
      title: "Desenvolvimento e financiamento",
      text: "Estruturação de projetos, apresentações, parcerias e prospecção de oportunidades de financiamento.",
      icon: Handshake
    }
  ] satisfies WorkArea[],
  productions: [
    {
      slug: "guardioes-do-fogo",
      title: "Guardiões do Fogo",
      category: "Documentários",
      status: "Produção premiada",
      description:
        "Guardiões do Fogo é uma produção que une memória, cultura, território e ancestralidade. O projeto foi reconhecido no N2B WIP LAB com o Prêmio Destaque Films Commissions Brasileiras e o Prêmio Aquisição TV Cultura.",
      roles: ["Diretora de Produção", "Produtora Executiva"],
      director: "Ellen Corrêa e Talita Prestes",
      awards: [
        "Aprovado pela Lei Paulo Gustavo de Porto Alegre, Rio Grande do Sul",
        "Premiado no N2B WIP LAB",
        "Prêmio Destaque Films Commissions Brasileiras",
        "Prêmio Aquisição TV Cultura",
        "Reconhecimento em evento realizado em Fernando de Noronha"
      ],
      watchUrl: "https://vimeo.com/1107769457",
      watchPassword: "guiabo",
      trailerUrl: "https://vimeo.com/1145362639",
      platform: "Vimeo",
      featured: true,
      format: "Filme"
    },
    {
      slug: "o-maniaco-do-facebook",
      title: "O Maníaco do Facebook",
      category: "Filmes",
      status: "Realizado",
      description:
        "Longa com direção de produção assinada por Daisy Fornari. O link externo do material fornecido está parcialmente ilegível e deve ser confirmado antes da publicação.",
      roles: ["Direção de produção"],
      externalUrl: "",
      format: "Longa-metragem"
    },
    {
      slug: "wyndham-resort",
      title: "Produções para Wyndham Resort",
      category: "Publicidade",
      status: "Realizado",
      description:
        "Produções comerciais e institucionais com linguagem audiovisual para Wyndham Resort.",
      roles: ["Produção publicitária"],
      externalUrl: "https://www.youtube.com/watch?v=7gR4429LVOQ",
      platform: "YouTube"
    },
    {
      slug: "relojoaria-otica-safira",
      title: "Relojoaria e Ótica Safira",
      category: "Publicidade",
      status: "Realizado",
      description:
        "Produção publicitária para marca local, estruturada para comunicação comercial e institucional.",
      roles: ["Produção publicitária"],
      externalUrl: "https://www.youtube.com/watch?v=1pP4vox7PFY",
      platform: "YouTube"
    },
    {
      slug: "canal-ser-pai",
      title: "Conteúdos para Canal Ser Pai",
      category: "Publicidade",
      status: "Realizado",
      description:
        "Conteúdos audiovisuais desenvolvidos para canal com foco em comunicação, experiência e narrativa.",
      roles: ["Produção de conteúdo"]
    },
    {
      slug: "historias-de-viamao",
      title: "Canal Histórias de Viamão",
      category: "Cultura",
      status: "Realizado",
      description:
        "Conteúdos ligados à preservação de memórias, cultura local e narrativas de território.",
      roles: ["Produção de conteúdo"]
    },
    {
      slug: "producoes-culturais",
      title: "Produções culturais",
      category: "Cultura",
      status: "Realizado",
      description:
        "Projetos ligados à cultura, teatro, música, cinema, mostras, festivais, workshops e formação.",
      roles: ["Produção cultural"]
    },
    {
      slug: "projetos-em-desenvolvimento",
      title: "Projetos em desenvolvimento",
      category: "Em desenvolvimento",
      status: "Prospecção",
      description:
        "Projetos autorais em diferentes etapas de desenvolvimento, articulação e prospecção de financiamento.",
      roles: ["Desenvolvimento", "Produção"]
    }
  ] as Production[],
  developmentProjects: [
    {
      slug: "pedro-ii",
      title: "Pedro II",
      category: "Em desenvolvimento",
      format: "Longa-metragem",
      director: "Gustavo Brum",
      status: "Prospecção de financiamento",
      description: "Longa-metragem com produção da Fornari Films Co.",
      roles: ["Produção"],
      externalUrl:
        "https://drive.google.com/file/d/1z7hkFVqLoE_IK4uGaEXSX8TuL44-8ebf/view?usp=sharing"
    },
    {
      slug: "mulher-completa",
      title: "Mulher Completa",
      category: "Em desenvolvimento",
      format: "Longa-metragem",
      authors: ["Daisy Fornari"],
      status: "Desenvolvimento e prospecção de financiamento",
      description: "Romance espiritualista de autoria de Daisy Fornari.",
      roles: ["Autoria", "Desenvolvimento"],
      externalUrl:
        "https://drive.google.com/file/d/1yNnl_8la65XTFu0xLNbeAYin6iuuy728/view?usp=sharing"
    },
    {
      slug: "sete-sinais",
      title: "Sete Sinais",
      category: "Em desenvolvimento",
      format: "Curta-metragem",
      authors: ["Daisy Fornari"],
      status: "Prospecção de financiamento",
      description: "Curta-metragem de autoria de Daisy Fornari.",
      roles: ["Roteiro", "Direção"],
      externalUrl:
        "https://drive.google.com/file/d/1CyUn1g-f4kkQALu6Iv1O-5FH1mY9hUKZ/view?usp=sharing"
    },
    {
      slug: "primeira-mulher",
      title: "Primeira Mulher",
      category: "Em desenvolvimento",
      format: "Curta-metragem",
      director: "Rafael Rodrigues",
      status: "Desenvolvimento ou prospecção",
      description: "Curta-metragem em desenvolvimento ou prospecção.",
      roles: ["Projeto em desenvolvimento"],
      externalUrl:
        "https://drive.google.com/file/d/1whvRYUpQJLnBEOdQu_ty7P5osMCxZeCr/view"
    }
  ] as Production[],
  commercialWorks: [
    {
      title: "Wyndham Resort",
      description: "Produção audiovisual institucional.",
      url: "https://www.youtube.com/watch?v=7gR4429LVOQ",
      platform: "YouTube",
      tag: "Publicidade"
    },
    {
      title: "Wyndham Resort II",
      description: "Segundo vídeo informado no material.",
      url: "https://www.youtube.com/watch?v=15w_FBwij98",
      platform: "YouTube",
      tag: "Publicidade"
    },
    {
      title: "Relojoaria e Ótica Safira",
      description: "Produção publicitária para marca.",
      url: "https://www.youtube.com/watch?v=1pP4vox7PFY",
      platform: "YouTube",
      tag: "Publicidade"
    },
    {
      title: "Amazon 2018",
      description: "Assistência de produção de elenco na série Chuteira Preta.",
      tag: "Televisão"
    },
    {
      title: "Rio de Janeiro",
      description: "Trabalhos de produção realizados no Rio de Janeiro.",
      tag: "Produção"
    },
    {
      title: "Cultura, teatro, música e audiovisual",
      description: "Trabalhos ligados à cultura, teatro, música e audiovisual.",
      tag: "Cultura"
    }
  ] satisfies CommercialWork[],
  daisy: {
    name: "Daisy Fornari",
    subtitle: "Diretora, roteirista, produtora executiva e diretora de produção",
    bio: [
      "Daisy Fornari é formada em Publicidade pela PUC-RS, jornalista e possui MBA em Marketing.",
      "Também realizou a especialização “Film Directing, Cinematography and Lighting”, conduzida por Gustavo Brum no Greenery Studios, em Los Angeles, Califórnia.",
      "Atua como diretora, roteirista, produtora executiva e diretora de produção no audiovisual, com experiência em cinema, publicidade, televisão, festivais, projetos culturais e formação.",
      "Produziu curtas como “O Sósia”, “Cubos”, “Apenas Mais Uma História”, “O Livro Negro”, “Cão de Rua” e “Um José Qualquer”.",
      "Assinou a direção de produção do longa “O Maníaco do Facebook” e do documentário “Guardiões do Fogo”, no qual também atuou como produtora executiva.",
      "Participou da assistência de produção de elenco nas séries “Chuteira Preta”, da Amazon, em 2018, e “Terrorama”, no Rio de Janeiro, em 2015.",
      "Também desenvolveu produções publicitárias e institucionais para marcas, canais e projetos culturais, além de atuar em mostras, festivais, workshops e iniciativas ligadas à cultura.",
      "Daisy é roteirista e diretora do curta “Sete Sinais”, desenvolve o longa “Mulher Completa” e integra a produção do longa “Pedro II”, dirigido por Gustavo Brum."
    ],
    pillars: [
      "Biografia",
      "Formação",
      "Experiência",
      "Cinema",
      "Cultura",
      "Projetos atuais"
    ],
    timeline: [
      "Formação em Publicidade pela PUC-RS",
      "Jornalismo",
      "MBA em Marketing",
      "Formação cinematográfica em Los Angeles",
      "Produção de curtas",
      "Direção de produção em longas",
      "Produções publicitárias",
      "Festivais e projetos culturais",
      "Colegiado do Audiovisual do Rio Grande do Sul em 2023 e 2024",
      "Parecerista do audiovisual e da Lei Paulo Gustavo",
      "Parcerias no Rio Grande do Sul e no Amazonas",
      "Projetos em desenvolvimento"
    ],
    additional: [
      "Parceria profissional no município de Parintins, Amazonas",
      "Projetos ligados ao MTG Anita e Garibaldi",
      "1ª Mostra de Curtas da ASCINE POA",
      "1º Granimado, Festival de Animação de Gramado",
      "Mostra de Curtas A Redenção, relacionada ao aniversário de Porto Alegre",
      "Roteiro para o canal/podcast “Comédias da Quarentena”"
    ]
  },
  partner: {
    title: "Parceria criativa e cinematográfica",
    name: "Gustavo Brum",
    text: [
      "Com mais de 25 anos na indústria cinematográfica e mais de 150 créditos registrados no IMDb, Gustavo Brum construiu uma trajetória internacional ligada à direção, direção de fotografia, iluminação e produção.",
      "Sua experiência inclui longas-metragens, documentários, séries, videoclipes, comerciais e produções para televisão.",
      "Sua parceria com a Fornari Films fortalece a conexão entre desenvolvimento criativo, excelência técnica e produção cinematográfica internacional."
    ],
    highlights: [
      "Mais de 25 anos na indústria cinematográfica",
      "Mais de 150 créditos no IMDb",
      "Direção de fotografia e iluminação",
      "Cinema, televisão e publicidade",
      "Workshops na UC Berkeley e outras instituições",
      "Quatro prêmios Emmy informados no currículo"
    ],
    directed: ["Return to Nihasa", "Phenomena of Love", "Statues of Limitations"],
    technicalCredits: [
      "O Preço do Amanhã",
      "Duro de Matar: Um Bom Dia para Morrer",
      "Os Descendentes",
      "Uma Família em Apuros"
    ],
    links: [
      { label: "Conhecer o diretor", href: "https://www.gusbrunson.com" },
      {
        label: "Ver portfólio internacional",
        href: "https://www.gusbrunson.com/feature-films"
      },
      { label: "Consultar IMDb", href: "https://www.imdb.com/name/nm1297211/" }
    ]
  },
  awards: [
    {
      project: "Guardiões do Fogo",
      institution: "Lei Paulo Gustavo de Porto Alegre",
      recognition: "Projeto aprovado"
    },
    {
      project: "Guardiões do Fogo",
      institution: "N2B WIP LAB",
      recognition: "Prêmio Destaque Films Commissions Brasileiras"
    },
    {
      project: "Guardiões do Fogo",
      institution: "TV Cultura",
      recognition: "Prêmio Aquisição TV Cultura"
    },
    {
      project: "Guardiões do Fogo",
      institution: "Noronha 2C / Fernando de Noronha",
      recognition: "Melhor Filme pela Film Commission"
    },
    {
      project: "Guardiões do Fogo",
      institution: "TV Cultura",
      recognition: "Prêmio TV Cultura",
      year: "2026"
    }
  ],
  process: [
    {
      title: "Escuta e desenvolvimento",
      text: "Compreensão da história, da proposta, do público e dos objetivos do projeto."
    },
    {
      title: "Estruturação",
      text: "Organização criativa, técnica, financeira e institucional."
    },
    {
      title: "Articulação",
      text: "Formação de equipe, conexão com parceiros, profissionais, instituições e oportunidades."
    },
    {
      title: "Produção",
      text: "Execução do projeto com acompanhamento técnico, criativo e operacional."
    },
    {
      title: "Finalização e circulação",
      text: "Entrega, apresentação, distribuição, festivais, plataformas ou veiculação."
    }
  ],
  partnership: {
    title: "Grandes histórias também começam com uma conversa.",
    text: "A Fornari Films está aberta a coproduções, parcerias criativas, projetos culturais, produções publicitárias e oportunidades de investimento em obras audiovisuais.",
    interests: [
      "Coprodução",
      "Patrocínio",
      "Investimento",
      "Publicidade",
      "Projetos culturais",
      "Produção executiva"
    ]
  },
  instagram: {
    title: "Cinema também acontece fora da tela",
    text: "Acompanhe os bastidores, projetos, festivais, produções e novas histórias da Fornari Films."
  },
  contactTypes: [
    "Quero apresentar um projeto",
    "Quero contratar uma produção",
    "Quero propor uma parceria",
    "Quero apoiar ou investir",
    "Outro assunto"
  ],
  contactCards: [
    {
      title: "Projetos audiovisuais",
      text: "Desenvolvimento, direção de produção e produção executiva.",
      icon: Clapperboard
    },
    {
      title: "Parcerias e coproduções",
      text: "Conexões criativas, culturais, institucionais e internacionais.",
      icon: Users
    },
    {
      title: "Publicidade e conteúdo institucional",
      text: "Conteúdos para marcas, canais e organizações.",
      icon: Building2
    }
  ],
  iconMap: {
    play: Play,
    trophy: Trophy,
    sparkles: Sparkles,
    flame: Flame,
    message: MessageCircle,
    mail: Mail,
    globe: Globe2,
    pen: PenTool,
    lightbulb: Lightbulb,
    badge: BadgeCheck,
    video: Video
  }
};

export const allProductions = [
  ...siteData.productions,
  ...siteData.developmentProjects
];

export const getProductionBySlug = (slug: string) =>
  allProductions.find((production) => production.slug === slug);
