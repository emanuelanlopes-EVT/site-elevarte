// Dados centrais do site: contato, páginas, serviços e textos de SEO.
// Tudo que aparece no Google (título, descrição) e nos dados estruturados sai daqui.

export const SITE = {
  name: 'Agência Elevarte',
  shortName: 'Elevarte',
  url: 'https://agenciaelevarte.com.br',
  phone: '+55 47 99766-7963',
  phoneE164: '+5547997667963',
  whatsapp: 'https://wa.me/5547997667963',
  email: 'elevarteitajai@gmail.com',
  instagram: 'https://instagram.com/elevartemkt',
  instagramHandle: '@elevartemkt',
  city: 'Itajaí',
  state: 'SC',
  stateName: 'Santa Catarina',
  // CONFIRA: cidades atendidas (aparecem nos dados para o Google e na página de Itajaí).
  areaServed: ['Itajaí', 'Balneário Camboriú', 'Navegantes'],
  ogImage: '/imagens/logotipo.png.png',
};

export const waLink = (msg: string) => `${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  icon: string;
  desc: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  sections: { title: string; text: string }[];
  deliverables: string[];
  faq: { q: string; a: string }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'trafego-pago',
    number: '01',
    title: 'Tráfego Pago',
    icon: '↗',
    desc: 'Campanhas estratégicas no Google, Meta, TikTok e LinkedIn com foco em conversão e ROI máximo.',
    tags: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'LinkedIn'],
    seoTitle: 'Gestão de Tráfego Pago em Itajaí (SC) | Google e Meta Ads | Elevarte',
    seoDescription:
      'Gestão de tráfego pago em Itajaí e região: campanhas no Google Ads, Meta Ads (Instagram e Facebook) e TikTok focadas em leads e vendas. Fale com a Elevarte.',
    headline: 'Gestão de tráfego pago em Itajaí',
    intro:
      'Anúncio sem estratégia é dinheiro indo embora. A Elevarte estrutura e gerencia campanhas no Google Ads, Meta Ads (Instagram e Facebook), TikTok Ads e LinkedIn Ads para empresas de Itajaí e região que querem gerar leads e vendas com previsibilidade.',
    sections: [
      {
        title: 'Como trabalhamos',
        text: 'Começamos pelo diagnóstico: público, oferta, ticket médio e margem. A partir disso definimos o objetivo de cada campanha, a verba por canal e as métricas que importam (custo por lead, custo de aquisição e retorno sobre o investimento). Depois, testamos criativos e públicos toda semana e escalamos o que traz resultado.',
      },
      {
        title: 'Google Ads para quem já procura o seu serviço',
        text: 'No Google, você aparece para quem está pesquisando agora o que você vende. Trabalhamos campanhas de pesquisa, Performance Max e campanhas locais, com foco em quem busca o seu serviço em Itajaí, Balneário Camboriú e cidades vizinhas.',
      },
      {
        title: 'Meta Ads para gerar demanda',
        text: 'No Instagram e no Facebook, criamos demanda: anúncios que apresentam a sua marca para o público certo, campanhas de remarketing para quem já visitou seu site e campanhas de captação de leads direto no WhatsApp.',
      },
    ],
    deliverables: [
      'Diagnóstico e plano de mídia',
      'Configuração de pixel, conversões e Google Analytics 4',
      'Criação e gestão das campanhas',
      'Testes de criativos e públicos',
      'Relatório mensal com custo por lead e retorno',
    ],
    faq: [
      {
        q: 'Quanto preciso investir em anúncios?',
        a: 'Depende do segmento e do objetivo. Para negócios locais em Itajaí, é possível começar com verbas menores e escalar conforme os resultados aparecem. A verba de anúncios é paga direto ao Google ou à Meta, separada da gestão.',
      },
      {
        q: 'Em quanto tempo vejo resultado?',
        a: 'As campanhas começam a gerar dados nos primeiros dias. A otimização mais consistente acontece entre o primeiro e o terceiro mês, quando já há histórico suficiente para ajustar públicos e criativos.',
      },
    ],
  },
  {
    slug: 'social-media',
    number: '02',
    title: 'Social Media',
    icon: '◎',
    desc: 'Gestão completa das redes sociais com conteúdo relevante, consistente e orientado a engajamento.',
    tags: ['Instagram', 'LinkedIn', 'YouTube', 'TikTok'],
    seoTitle: 'Social Media em Itajaí (SC) | Gestão de Instagram | Elevarte',
    seoDescription:
      'Gestão de redes sociais em Itajaí: planejamento, criação de conteúdo, Reels e gestão de Instagram, TikTok e LinkedIn com estratégia. Conheça a Elevarte.',
    headline: 'Social media estratégico em Itajaí',
    intro:
      'Postar por postar não gera cliente. A Elevarte cuida das redes sociais da sua empresa com planejamento, conteúdo que mostra autoridade e uma linha editorial pensada para vender — não só para ganhar curtidas.',
    sections: [
      {
        title: 'Planejamento antes do post',
        text: 'Todo mês começa com um calendário editorial alinhado aos objetivos do negócio: lançamentos, datas importantes, dúvidas frequentes dos clientes e conteúdos que quebram objeções de compra.',
      },
      {
        title: 'Conteúdo que mostra quem você é',
        text: 'Produzimos posts, carrosséis e roteiros de Reels com a identidade da sua marca. Para empresas de Itajaí e região, também organizamos captações de vídeo para mostrar bastidores, equipe e resultados reais.',
      },
      {
        title: 'Redes sociais integradas ao tráfego pago',
        text: 'Os conteúdos que performam melhor viram anúncios. Assim o orçamento de mídia vai para o que já provou que funciona.',
      },
    ],
    deliverables: [
      'Linha editorial e calendário mensal',
      'Criação de posts, carrosséis e roteiros de Reels',
      'Legendas e copy alinhadas à marca',
      'Gestão do perfil e acompanhamento de métricas',
      'Relatório mensal de alcance e engajamento',
    ],
    faq: [
      {
        q: 'Vocês gravam os vídeos?',
        a: 'Montamos os roteiros e orientamos a gravação. Captações presenciais em Itajaí e região podem ser incluídas conforme o plano.',
      },
      {
        q: 'Quantos posts por mês?',
        a: 'A quantidade depende do plano escolhido. Priorizamos consistência e qualidade em vez de volume.',
      },
    ],
  },
  {
    slug: 'branding',
    number: '03',
    title: 'Branding & Identidade',
    icon: '◈',
    desc: 'Construção e reposicionamento de marca com design system, naming e estratégia de voz.',
    tags: ['Identidade Visual', 'Naming', 'Tom de Voz'],
    seoTitle: 'Branding e Identidade Visual em Itajaí (SC) | Elevarte',
    seoDescription:
      'Criação e reposicionamento de marca em Itajaí: identidade visual, logotipo, naming e tom de voz para empresas que querem ser percebidas como referência.',
    headline: 'Branding e identidade visual em Itajaí',
    intro:
      'Sua marca é a primeira impressão do seu negócio. A Elevarte cria e reposiciona marcas com estratégia: quem você atende, o que te diferencia e como isso aparece no logotipo, nas cores, nas fontes e no jeito de falar.',
    sections: [
      {
        title: 'Estratégia de marca',
        text: 'Antes do visual, definimos posicionamento, público, diferenciais e personalidade da marca. É essa base que deixa a identidade coerente em todos os pontos de contato.',
      },
      {
        title: 'Identidade visual completa',
        text: 'Logotipo e suas versões, paleta de cores, tipografia, elementos gráficos e aplicações em redes sociais, materiais impressos e sinalização.',
      },
      {
        title: 'Tom de voz',
        text: 'Um guia simples de como a marca fala: palavras que usa, palavras que evita e exemplos prontos para redes sociais, site e atendimento.',
      },
    ],
    deliverables: [
      'Diagnóstico e posicionamento de marca',
      'Logotipo e variações',
      'Paleta de cores e tipografia',
      'Manual de marca',
      'Guia de tom de voz',
    ],
    faq: [
      {
        q: 'Vocês fazem só o logotipo?',
        a: 'Fazemos projetos de identidade completos, porque um logotipo sozinho não sustenta a marca. O escopo é ajustado ao momento da empresa.',
      },
    ],
  },
  {
    slug: 'seo',
    number: '04',
    title: 'SEO & Conteúdo',
    icon: '◐',
    desc: 'Estratégia editorial e otimização técnica para dominar o ranqueamento orgânico do seu nicho.',
    tags: ['On-Page', 'Google Meu Negócio', 'Blog', 'Link Building'],
    seoTitle: 'SEO em Itajaí (SC) | Google Meu Negócio e Conteúdo | Elevarte',
    seoDescription:
      'SEO local em Itajaí: otimização de site, Perfil da Empresa no Google (Google Meu Negócio) e conteúdo para aparecer no Google, no Maps e nas respostas de IA.',
    headline: 'SEO e SEO local em Itajaí',
    intro:
      'Aparecer no Google quando o cliente procura o que você vende é o canal de aquisição mais barato que existe. A Elevarte cuida do SEO do seu site e do seu Perfil da Empresa no Google para você ser encontrado em Itajaí e região — inclusive nas respostas de ferramentas de IA, como o ChatGPT e o Modo IA do Google.',
    sections: [
      {
        title: 'SEO local e Google Meu Negócio',
        text: 'Otimizamos o Perfil da Empresa no Google: categorias, serviços, fotos, posts e estratégia de avaliações. É o que define quem aparece no mapa quando alguém pesquisa "perto de mim" ou o nome da cidade.',
      },
      {
        title: 'SEO técnico e on-page',
        text: 'Corrigimos o que impede o Google de ler o seu site: velocidade, títulos, descrições, dados estruturados, sitemap e páginas por serviço e por cidade.',
      },
      {
        title: 'Conteúdo que responde dúvidas',
        text: 'Criamos artigos e páginas que respondem às perguntas reais dos seus clientes. Esse conteúdo é o que o Google e as IAs usam para indicar uma empresa.',
      },
    ],
    deliverables: [
      'Auditoria de SEO do site',
      'Otimização do Perfil da Empresa no Google',
      'Pesquisa de palavras-chave locais',
      'Páginas de serviço e conteúdo para blog',
      'Relatório mensal de posições e cliques',
    ],
    faq: [
      {
        q: 'Quanto tempo leva para aparecer no Google?',
        a: 'Ajustes no Perfil da Empresa costumam ter efeito em semanas. Posições orgânicas no site levam alguns meses, dependendo da concorrência do segmento em Itajaí.',
      },
    ],
  },
  {
    slug: 'crm-automacao',
    number: '05',
    title: 'CRM & Automação',
    icon: '⊕',
    desc: 'Funis de venda, e-mail marketing e automação para nutrir leads e aumentar a taxa de fechamento.',
    tags: ['RD Station', 'HubSpot', 'ActiveCampaign'],
    seoTitle: 'CRM e Automação de Marketing em Itajaí (SC) | Elevarte',
    seoDescription:
      'Implantação de CRM, funis de venda, automação de WhatsApp e e-mail marketing para empresas de Itajaí que querem vender mais com os leads que já têm.',
    headline: 'CRM e automação de marketing',
    intro:
      'Gerar lead é metade do caminho. A outra metade é não deixar o lead esfriar. A Elevarte organiza o seu funil de vendas com CRM e automações para que nenhum contato se perca entre o anúncio e o fechamento.',
    sections: [
      {
        title: 'Funil organizado',
        text: 'Mapeamos as etapas de venda da sua empresa e configuramos o CRM para que o time comercial saiba exatamente quem atender primeiro.',
      },
      {
        title: 'Automação que nutre',
        text: 'Sequências de e-mail e WhatsApp que apresentam a empresa, respondem dúvidas e levam o lead até a conversa com o vendedor.',
      },
    ],
    deliverables: [
      'Mapeamento do funil de vendas',
      'Implantação e configuração do CRM',
      'Automações de e-mail e WhatsApp',
      'Integração com formulários e anúncios',
    ],
    faq: [
      {
        q: 'Qual CRM vocês usam?',
        a: 'Trabalhamos com as principais ferramentas do mercado, como RD Station, HubSpot e ActiveCampaign, e indicamos a que faz mais sentido para o tamanho da sua operação.',
      },
    ],
  },
  {
    slug: 'analytics',
    number: '06',
    title: 'Analytics & BI',
    icon: '⊞',
    desc: 'Dashboards em tempo real, atribuição de receita e relatórios gerenciais para decisões estratégicas.',
    tags: ['GA4', 'Looker Studio', 'Power BI'],
    seoTitle: 'Analytics e Dashboards de Marketing | GA4 e Looker Studio | Elevarte',
    seoDescription:
      'Configuração de Google Analytics 4, rastreamento de conversões e dashboards de marketing em Looker Studio para decidir com dados, não com achismo.',
    headline: 'Analytics e dashboards de marketing',
    intro:
      'Sem medir, não dá para melhorar. A Elevarte configura o rastreamento do seu site e das suas campanhas e entrega dashboards simples, que mostram de onde vêm os clientes e quanto custa cada um.',
    sections: [
      {
        title: 'Rastreamento correto',
        text: 'Google Analytics 4, Tag Manager e conversões configurados para registrar o que importa: formulários, cliques no WhatsApp, ligações e vendas.',
      },
      {
        title: 'Dashboards que qualquer um entende',
        text: 'Painéis no Looker Studio ou Power BI com as métricas do negócio, atualizados automaticamente.',
      },
    ],
    deliverables: [
      'Configuração do GA4 e Tag Manager',
      'Rastreamento de conversões',
      'Dashboard de marketing',
      'Reunião mensal de análise',
    ],
    faq: [
      {
        q: 'Já tenho Google Analytics. Ainda preciso disso?',
        a: 'Na maioria das vezes, o Analytics está instalado mas não mede conversões. Revisamos a configuração e corrigimos o que falta.',
      },
    ],
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  body: string;
}

// EDITE / ADICIONE artigos aqui. 'body' aceita **negrito** e quebras de linha.
export const POSTS: BlogPost[] = [
  {
    slug: 'estrategia-antes-execucao',
    title: 'Por que estratégia vem antes da execução',
    date: '2026',
    tag: 'Estratégia',
    excerpt: 'Postar todo dia não é estratégia. Entenda por que o planejamento é o que separa marca que cresce de marca que só aparece.',
    body: `A maioria dos negócios começa no marketing pela ponta errada: **execução sem direção**. Posta-se por postar, anuncia-se sem público definido, e no fim do mês a pergunta é sempre a mesma — "cadê o retorno?".

**Estratégia é o mapa.** Antes de qualquer post ou anúncio, é preciso responder: quem é o público, qual o diferencial, qual a jornada de compra e qual métrica realmente importa.

Quando a estratégia vem primeiro, a execução deixa de ser aposta e vira processo. Cada real investido tem um porquê, e cada resultado pode ser medido e otimizado.

Na Elevarte, todo projeto começa com um diagnóstico. Só depois a gente coloca a mão na massa.`,
  },
  {
    slug: 'trafego-pago-comecar',
    title: 'Tráfego pago: por onde começar sem queimar verba',
    date: '2026',
    tag: 'Tráfego Pago',
    excerpt: 'Meta e Google Ads podem ser uma máquina de vendas — ou um ralo de dinheiro. A diferença está na estrutura.',
    body: `Tráfego pago não é "impulsionar post". É construir uma **estrutura de campanhas** alinhada a um objetivo claro.

**1. Defina o objetivo real:** vendas, leads ou reconhecimento? Cada um pede uma configuração diferente.

**2. Conheça o público:** públicos amplos demais gastam à toa; segmentados demais limitam o alcance. O equilíbrio vem dos dados.

**3. Criativos testados:** o anúncio é 70% do resultado. Teste variações de imagem, vídeo e copy.

**4. Meça o que importa:** CPA, ROAS e taxa de conversão dizem mais que curtidas.

Começar bem estruturado evita o erro clássico de "gastei e não vendi".`,
  },
  {
    slug: 'kpis-que-importam',
    title: 'Os KPIs que realmente importam pro seu negócio',
    date: '2026',
    tag: 'Dados',
    excerpt: 'Curtida não paga boleto. Veja quais métricas acompanhar para saber se o marketing está dando resultado.',
    body: `Vaidade vende ilusão. **Curtidas e seguidores** são bons indicadores de alcance, mas não de negócio.

As métricas que importam de verdade:

**Custo por Lead (CPL):** quanto você paga para gerar um contato interessado.

**Custo de Aquisição (CAC):** quanto custa transformar esse contato em cliente.

**ROAS / ROI:** quanto retorna para cada real investido.

**Taxa de conversão:** de visitantes a leads, de leads a vendas.

Quando você acompanha os números certos, o marketing deixa de ser custo e vira investimento previsível.`,
  },
];

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  type?: 'website' | 'article';
}

const HOME_DESC =
  'Agência de marketing digital em Itajaí (SC): tráfego pago, social media, branding e SEO com estratégia antes da execução. Atendemos Itajaí, Balneário Camboriú e região.';

// Todas as páginas que o build gera como HTML pronto.
export const PAGES: PageMeta[] = [
  { path: '/', title: 'Agência de Marketing Digital em Itajaí (SC) | Elevarte', description: HOME_DESC },
  {
    path: '/agencia-de-marketing-itajai/',
    title: 'Agência de Marketing em Itajaí (SC): Tráfego, Social Media e SEO | Elevarte',
    description:
      'Procurando uma agência de marketing em Itajaí? A Elevarte cuida de tráfego pago, redes sociais, branding e SEO local para empresas de Itajaí e região.',
  },
  ...SERVICES.map((s) => ({ path: `/servicos/${s.slug}/`, title: s.seoTitle, description: s.seoDescription })),
  {
    path: '/sobre/',
    title: 'Quem Somos | Elevarte, Agência de Marketing em Itajaí',
    description:
      'Conheça a Elevarte, agência 360° de marketing de Itajaí (SC) que une estratégia, dados e criatividade para fazer empresas crescerem.',
  },
  {
    path: '/cases/',
    title: 'Cases | Elevarte',
    description: 'Exemplos de como a estratégia da Elevarte se traduz em crescimento.',
    // Os cases atuais são ilustrativos: a página fica fora do Google até ter cases reais.
    noindex: true,
  },
  {
    path: '/blog/',
    title: 'Blog de Marketing Digital | Elevarte Itajaí',
    description: 'Artigos sobre estratégia, tráfego pago, dados e crescimento para empresas — sem enrolação, direto ao ponto.',
  },
  ...POSTS.map((p) => ({
    path: `/blog/${p.slug}/`,
    title: `${p.title} | Blog Elevarte`,
    description: p.excerpt,
    type: 'article' as const,
  })),
];

export const NOT_FOUND: PageMeta = {
  path: '/404/',
  title: 'Página não encontrada | Elevarte',
  description: HOME_DESC,
  noindex: true,
};

export const normalizePath = (p: string) => {
  let path = p.split('?')[0].split('#')[0] || '/';
  if (!path.startsWith('/')) path = '/' + path;
  if (!path.endsWith('/')) path += '/';
  return path;
};

export const findPage = (path: string): PageMeta =>
  PAGES.find((p) => p.path === normalizePath(path)) ?? NOT_FOUND;
