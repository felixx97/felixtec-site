export const PORTFOLIO_CASES = [
  {
    id: 'pedequat',
    name: 'PedeQuat — Delivery Comunitário',
    shortName: 'PedeQuat',
    category: 'App Web Mobile-First • TCC UFSC',
    badge: 'Produto Próprio • TCC UFSC',
    description:
      'Plataforma mobile-first de delivery e marketplace comunitário para municípios de pequeno porte (até 50 mil habitantes). Nascido do meu TCC em Ciência da Informação na UFSC, une vitrine de bairro sem cadastro prévio, checkout em 1 tela (Pix, cartão e troco automático) e painel operacional para lojistas direto pelo celular.',
    image: '/images/site-pedequat.webp?v=2',
    url: 'https://pedequat.com.br/',
    figmaUrl:
      'https://www.figma.com/proto/VY9IsIEKfqxPQQYCPDqWnF/Projeto-TCC-2026?node-id=0-1&t=VI0Nxkp3Utbr87lK-1',
    ctaLabel: 'Acessar App',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO • PRODUTO PRÓPRIO & TCC UFSC (2026)',
      title: 'PedeQuat — Marketplace Comunitário Mobile-First',
      subtitle:
        'Comércio digital em municípios de pequeno porte (até 50 mil habitantes): da pesquisa empírica e arquitetura da informação até a aplicação web mobile-first com backend MySQL em produção.',
      screens: [
        {
          id: 'home',
          label: 'Vitrine Inicial',
          caption:
            'Acesso aberto sem login prévio: seleção da cidade (Quatipuru - PA), lojas parceiras com frete grátis, categorias do bairro e destaques em grade de 2 colunas.',
          image: '/images/pedequat/screen-home.webp',
        },
        {
          id: 'produto',
          label: 'Produto',
          caption:
            'Bottom sheet nativo no celular com foto ampliável, descrição detalhada, disponibilidade real em estoque e botão direto para adicionar à sacola.',
          image: '/images/pedequat/screen-produto.webp',
        },
        {
          id: 'sacola',
          label: 'Sacola & Cupom',
          caption:
            'Resumo claro dos itens da loja com ajuste instantâneo de quantidade, aviso de horário comercial, cálculo de subtotal e suporte a cupons da vila.',
          image: '/images/pedequat/screen-sacola.webp',
        },
        {
          id: 'checkout',
          label: 'Entrega & Troco',
          caption:
            'Checkout em 1 tela: escolha entre entrega domicílio (bike/moto) ou retirada no balcão + Pix, cartão na entrega ou dinheiro com cálculo automático de troco.',
          image: '/images/pedequat/screen-checkout.webp',
        },
        {
          id: 'admin',
          label: 'Painel Admin (MySQL)',
          caption:
            'Painel administrativo mobile-first conectado ao banco MySQL: monitoramento de lojas ativas, fila de aprovações, pedidos registrados e gestão completa pelo celular.',
          image: '/images/pedequat/screen-admin.webp',
        },
      ],
      context:
        'Em cidades pequenas (como Quatipuru-PA, ~11 mil hab., referência do estudo), grandes apps de entrega não operam ou cobram taxas inviáveis. O comércio local depende de conversas manuais no WhatsApp, gerando sobrecarga no balcão, falta de preços visíveis e desistência de compras. O PedeQuat foi projetado para rodar leve no navegador do celular — sem exigir download nem cadastro burocrático.',
      metrics: [
        {
          value: '78,9%',
          label: 'dos lojistas atendem balcão físico e WhatsApp sozinhos',
        },
        {
          value: '68,4%',
          label: 'misturam WhatsApp pessoal com pedidos da loja',
        },
        {
          value: '64,2%',
          label: 'dos clientes já desistiram por demora ou falta de catálogo',
        },
        {
          value: '9 RF + 3 RNF',
          label: 'requisitos validados em campo com 51 respondentes',
        },
      ],
      pillars: [
        {
          title: 'Vitrine Mobile-First sem Atrito',
          desc: 'Navegação aberta sem exigir login prévio, busca rápida pelo início do nome, abas por segmento do bairro (mercados, padarias, hortifrúti, farmácias) e grade de 2 colunas com foto, peso, preço e controles + / -.',
        },
        {
          title: 'Checkout em 1 Tela Adaptado ao Interior',
          desc: 'Sacola dedicada por loja, escolha entre entrega domiciliar (bike/moto) ou retirada no balcão, e pagamentos locais: Pix direto para o vendedor, maquininha na entrega ou dinheiro com cálculo automático de troco.',
        },
        {
          title: 'Acompanhamento Transparente em 4 Etapas',
          desc: 'Linha do tempo em tempo real (Recebido → Em Separação → Saiu para Entrega → Entregue), identificação do entregador parceiro da vila e resumo estruturado via WhatsApp.',
        },
        {
          title: 'Painel Lojista & Cadastro Inteligente (EAN)',
          desc: 'Interface móvel enxuta para o comerciante gerenciar pedidos pendentes, faturamento do dia, estoque e cadastrar produtos pelo celular com leitura de código de barras e selo de produção comunitária.',
        },
      ],
      skills: [
        'Mobile-First Web App',
        'UX Research & Campo',
        'Arquitetura da Informação',
        'Design de Interação',
        'Modelagem de Fluxos',
        'Prototipagem Figma',
        'Checkout Pix & Troco',
        'Painel Lojista + EAN',
      ],
      academicNote:
        'Baseado no TCC "Comércio digital em municípios de pequeno porte: desafios de adoção e proposta de arquitetura para um marketplace comunitário" — Bacharelado em Ciência da Informação, UFSC (2026).',
    },
  },
  {
    id: 'high-tech',
    name: 'High Tech Floripa',
    shortName: 'High Tech',
    category: 'Centro comercial tecnológico',
    description:
      'Site corporativo sob medida para o centro comercial localizado estrategicamente ao lado do Passeio Primavera. Focado em design elegante, velocidade e atração de negócios corporativos.',
    image: '/images/site-high-tech.webp',
    url: 'https://hightechfloripa.com.br/',
  },
  {
    id: 'at-work',
    name: 'At Work SC',
    shortName: 'At Work',
    category: 'Co-working',
    description:
      'Plataforma premium para o espaço de coworking situado dentro do centro High Tech. Apresenta planos de endereço fiscal, diárias de coworking e reservas de salas de reuniões com fluxo simplificado.',
    image: '/images/site-at-work.webp?v=2',
    url: 'https://atworksc.com.br/',
  },
  {
    id: 'jukere',
    name: 'Jukerê Partners',
    shortName: 'Jukerê',
    category: 'Investidores',
    description:
      'Plataforma de alta sofisticação para captação e investimento imobiliário em cotas de terrenos permutados, apresentando track record de sócios e simulações claras para investidores qualificados.',
    image: '/images/site-jukere.webp',
    url: 'https://jukere.com.br/',
  },
  {
    id: 'vips-tv',
    name: 'Vips TV — Fernando Graça',
    shortName: 'Vips TV',
    category: 'Mídia & Entretenimento Digital',
    description:
      'Portal de comunicação para o apresentador de TV Fernando Graça. Conta com galerias de eventos em destaque, mídias de vídeo integradas, coberturas especiais e portal de notícias dinâmico.',
    image: '/images/site-vips-tv.webp',
    url: 'https://vipstv.com.br/',
  },
  {
    id: 'estelar',
    name: 'Estelar Engenharia',
    shortName: 'Estelar',
    category: 'Energia & Infraestrutura',
    description:
      'Site corporativo focado em engenharia de energia e projetos de fontes alternativas e renováveis. Apresenta design limpo, robusto e extremamente institucional.',
    image: '/images/site-estelar.webp',
    url: 'https://www.estelarengenharia.com.br/',
  },
  {
    id: 'douglas-oliver',
    name: 'Douglas Oliver',
    shortName: 'Douglas Oliver',
    category: 'Saúde & Bem-Estar',
    description:
      'Plataforma para terapeuta e massoterapeuta. Focado em agendamento prático de sessões de massoterapia com design acolhedor, humanizado e responsivo.',
    image: '/images/site-terapeuta-doug.webp',
    url: 'https://terapeutadoug.com.br/',
  },
  {
    id: 'origeneng',
    name: 'OrigenEng',
    shortName: 'OrigenEng',
    category: 'Construção & Engenharia Civil',
    description:
      'Landing page corporativa para engenharia de proteção patrimonial. Otimizada para captação de clientes, solicitações de orçamentos e conversão direta via formulário.',
    image: '/images/site-origeneng.webp',
    url: 'https://www.origeneng.com.br/',
  },
];
