import {
  BannerVariant,
  BubbleVariant,
  CatalogItem,
  FrameVariant,
  Rarity,
  StickerVariant,
  toRomanNumeral,
} from './catalogTypes';

export type GeekFrameVariant = Extract<
  FrameVariant,
  | 'vigilia-gargula'
  | 'filho-do-sol'
  | 'forca-cinetica'
  | 'mago-santuario'
  | 'linhagem-omega'
  | 'armadura-centuriao'
  | 'simbionte-abissal'
  | 'trono-infinito'
  | 'soberano-abissalia'
  | 'pacto-penumbra'
>;

export type GeekBubbleVariant = Extract<
  BubbleVariant,
  | 'sinal-noturno'
  | 'cristal-fortaleza'
  | 'pulso-velocista'
  | 'mandala-arcana'
  | 'protocolo-mutante'
  | 'reator-tatico'
  | 'manto-simbionte'
  | 'decreto-cosmico'
  | 'juramento-abissal'
  | 'codigo-penumbra'
>;

export type GeekBannerVariant = Extract<
  BannerVariant,
  | 'distrito-penumbra'
  | 'cidadela-solar'
  | 'corredor-temporal'
  | 'santuario-supremo'
  | 'instituto-omega'
  | 'hangar-mark-vii'
  | 'abismo-simbiotico'
  | 'observatorio-multiversal'
  | 'trono-abissalia'
  | 'beco-redencao'
>;

export type GeekStickerVariant = Extract<
  StickerVariant,
  | 'sinal-morcego'
  | 'reator-arco'
  | 'martelo-trovao'
  | 'escudo-estelar'
  | 'olho-arcano'
  | 'anel-esmeralda'
  | 'manopla-reliquias'
  | 'garras-titanio'
  | 'simbionte-olhos'
  | 'laco-verdade'
>;

interface GeekPackSpec {
  key: string;
  setTitle: string;
  frameTitle: string;
  bubbleTitle: string;
  bannerTitle: string;
  bannerSubtitle: string;
  rarity: Rarity;
  edition: string;
  styleTag: string;
  palette: [string, string, string];
  frameVariant: GeekFrameVariant;
  bubbleVariant: GeekBubbleVariant;
  bannerVariant: GeekBannerVariant;
  setDesc: string;
  frameDesc: string;
  bubbleDesc: string;
  bannerDesc: string;
  sampleMessage: string;
}

const GEEK_PACKS: GeekPackSpec[] = [
  {
    key: 'vigilia-gargula',
    setTitle: 'Conjunto Vigília da Gárgula',
    frameTitle: 'Vigília da Gárgula',
    bubbleTitle: 'Sinal Noturno',
    bannerTitle: 'DISTRITO DE PENUMBRA',
    bannerSubtitle: 'Vigilância Noturna · Chuva & Gárgulas',
    rarity: 'Mítico',
    edition: 'Expansão Heróis · Noir',
    styleTag: 'Vigilante Sombrio',
    palette: ['#94A3B8', '#F5D061', '#0B0D14'],
    frameVariant: 'vigilia-gargula',
    bubbleVariant: 'sinal-noturno',
    bannerVariant: 'distrito-penumbra',
    setDesc:
      'Inspirado nos detetives das trevas urbanas: grafite blindado, asas de morcego esculpidas e névoa de chuva sob o farol noturno.',
    frameDesc:
      'Blindagem em titânio grafite com asas de gárgula, visor âmbar tático e névoa urbana reativa.',
    bubbleDesc:
      'Balão tático em ardósia noturna com cantos chanfrados, sinal luminoso dourado e leitura cirúrgica.',
    bannerDesc:
      'Arranha-céus góticos sob tempestade cortados pelo feixe dourado do farol de alerta no céu.',
    sampleMessage:
      'O sinal acendeu sobre os arranha-céus. Patrulha iniciada no distrito sul.',
  },
  {
    key: 'filho-do-sol',
    setTitle: 'Conjunto Último Filho do Sol',
    frameTitle: 'Último Filho do Sol',
    bubbleTitle: 'Cristal da Fortaleza',
    bannerTitle: 'CIDADELA SOLAR',
    bannerSubtitle: 'Fortaleza Polar · Energia Estelar',
    rarity: 'Mítico',
    edition: 'Expansão Heróis · Solar',
    styleTag: 'Deuses Solares',
    palette: ['#38BDF8', '#F5D061', '#DC2626'],
    frameVariant: 'filho-do-sol',
    bubbleVariant: 'cristal-fortaleza',
    bannerVariant: 'cidadela-solar',
    setDesc:
      'Tributo aos exilados estelares movidos por sóis amarelos: facetas cristalinas polares, ouro solar e brasão escarlate.',
    frameDesc:
      'Anel de cristal glacial e ouro estelar coroado por brasão em diamante solar pulsante.',
    bubbleDesc:
      'Balão azul-cobalto de alta energia com filete escarlate e emblema cristalino iluminado.',
    bannerDesc:
      'Torres translúcidas de gelo estelar banhadas pela luz de um sol dourado em órbita.',
    sampleMessage:
      'Enquanto o sol amarelo brilhar, nenhuma linha de defesa cairá.',
  },
  {
    key: 'forca-cinetica',
    setTitle: 'Conjunto Força Cinética',
    frameTitle: 'Força Cinética',
    bubbleTitle: 'Pulso do Velocista',
    bannerTitle: 'CORREDOR TEMPORAL',
    bannerSubtitle: 'Força Cinética · Ruptura de Tempo',
    rarity: 'Lendário',
    edition: 'Expansão Heróis · Relâmpago',
    styleTag: 'Velocista Escarlate',
    palette: ['#E11D48', '#FACC15', '#1F0810'],
    frameVariant: 'forca-cinetica',
    bubbleVariant: 'pulso-velocista',
    bannerVariant: 'corredor-temporal',
    setDesc:
      'Raios dourados percorrendo um aro carmesim aerodinâmico com faíscas elétricas em shader de alta velocidade.',
    frameDesc:
      'Turbinas laterais aladas com relâmpagos de força cinética girando ao redor do avatar.',
    bubbleDesc:
      'Balão escarlate profundo com descarga elétrica dourada e borda em alta voltagem.',
    bannerDesc:
      'Túnel de distorção temporal rasgado por feixes de energia escarlate e relâmpagos gêmeos.',
    sampleMessage:
      'Cruzei três linhas do tempo antes mesmo da mensagem terminar de carregar.',
  },
  {
    key: 'mago-santuario',
    setTitle: 'Conjunto Mago do Santuário',
    frameTitle: 'Mago do Santuário',
    bubbleTitle: 'Mandala Arcana',
    bannerTitle: 'SANTUÁRIO SUPREMO',
    bannerSubtitle: 'Artes Místicas · Selos & Portais',
    rarity: 'Mítico',
    edition: 'Expansão Heróis · Arcano',
    styleTag: 'Mago Supremo',
    palette: ['#F97316', '#10B981', '#2B1018'],
    frameVariant: 'mago-santuario',
    bubbleVariant: 'mandala-arcana',
    bannerVariant: 'santuario-supremo',
    setDesc:
      'Mandalas geométricas giratórias em fogo laranja e selos místicos esmeralda para guardiões da realidade.',
    frameDesc:
      'Círculos rúnicos concêntricos com rotação contínua, manto carmesim e o Olho Arcano no topo.',
    bubbleDesc:
      'Balão místico em carmim sombrio e ouro ígneo com mandala de feitiço em rotação.',
    bannerDesc:
      'Janela circular ancestral do santuário atravessada por selos dimensionais em chamas.',
    sampleMessage:
      'As linhas entre os universos estão estáveis — mantenham o selo fechado.',
  },
  {
    key: 'linhagem-omega',
    setTitle: 'Conjunto Linhagem Ômega',
    frameTitle: 'Linhagem Ômega',
    bubbleTitle: 'Protocolo Mutante',
    bannerTitle: 'INSTITUTO ÔMEGA',
    bannerSubtitle: 'Cúpula Telepática · Metahumanos',
    rarity: 'Épico',
    edition: 'Expansão Heróis · Genética',
    styleTag: 'Metahumanos Ômega',
    palette: ['#2563EB', '#F5D061', '#E11D48'],
    frameVariant: 'linhagem-omega',
    bubbleVariant: 'protocolo-mutante',
    bannerVariant: 'instituto-omega',
    setDesc:
      'Inspirado em escolas de jovens superdotados e mutantes incompreendidos: aço azulado, visor rubi e ondas psiônicas.',
    frameDesc:
      'Colar de titânio escovado com emblema cruzado X, brilho visor carmesim e pulsos telepáticos.',
    bubbleDesc:
      'Balão tático aço-cobalto com feixe óptico rubi e sintonizador psíquico nos cantos.',
    bannerDesc:
      'Cúpula esférica de detecção telepática mapeando assinaturas genéticas pelo globo.',
    sampleMessage:
      'Localizador cerebral ativo: mais dois mutantes classe Ômega identificados.',
  },
  {
    key: 'armadura-centuriao',
    setTitle: 'Conjunto Armadura Centurião',
    frameTitle: 'Armadura Centurião',
    bubbleTitle: 'Reator Tático',
    bannerTitle: 'HANGAR MARK VII',
    bannerSubtitle: 'Engenharia Bilionária · Reator Arc',
    rarity: 'Mítico',
    edition: 'Expansão Heróis · Titânio',
    styleTag: 'Armadura Tecnológica',
    palette: ['#DC2626', '#F5D061', '#22D3EE'],
    frameVariant: 'armadura-centuriao',
    bubbleVariant: 'reator-tatico',
    bannerVariant: 'hangar-mark-vii',
    setDesc:
      'Liga metálica ouro-titânio e vermelho imperial alimentada por núcleo de reator ciano pulsante.',
    frameDesc:
      'Placas articuladas em carmesim metálico e ouro com HUD holográfico e núcleo Arc no topo.',
    bubbleDesc:
      'Interface tática de capacete em titânio escuro com núcleo de energia ciano de alta precisão.',
    bannerDesc:
      'Oficina secreta de engenharia avançada com projeção holográfica de reator em órbita.',
    sampleMessage:
      'Telemetria calibrada, sistemas de voo em 100%. Hora de testar a Mark VII.',
  },
  {
    key: 'simbionte-abissal',
    setTitle: 'Conjunto Simbionte Abissal',
    frameTitle: 'Simbionte Abissal',
    bubbleTitle: 'Manto Simbionte',
    bannerTitle: 'ABISMO SIMBIÓTICO',
    bannerSubtitle: 'Hospedeiro Vivo · Matéria Negra',
    rarity: 'Lendário',
    edition: 'Expansão Heróis · Sombrio',
    styleTag: 'Simbionte Vivo',
    palette: ['#F8FAFC', '#94A3B8', '#090A0F'],
    frameVariant: 'simbionte-abissal',
    bubbleVariant: 'manto-simbionte',
    bannerVariant: 'abismo-simbiotico',
    setDesc:
      'Matéria orgânica viva com distorção fluida em SVG, gavinhas prateadas e olhos brancos serrilhados.',
    frameDesc:
      'Tentáculos negros líquidos com reflexo especular e máscara simbiótica de alto contraste.',
    bubbleDesc:
      'Balão em obsidiana viva contornado por gavinhas fluidas e presas brancas estilizadas.',
    bannerDesc:
      'Massa simbiótica em movimento envolta em névoa abissal e olhar predador branco puro.',
    sampleMessage:
      'Nós não seguimos regras da superfície. A caçada começa quando o chat escurece.',
  },
  {
    key: 'trono-infinito',
    setTitle: 'Conjunto Trono do Infinito',
    frameTitle: 'Trono do Infinito',
    bubbleTitle: 'Decreto Cósmico',
    bannerTitle: 'OBSERVATÓRIO MULTIVERSAL',
    bannerSubtitle: 'Entidades & Relíquias · 6 Gemas',
    rarity: 'Mítico',
    edition: 'Expansão Heróis · Cósmico',
    styleTag: 'Império Cósmico',
    palette: ['#F5D061', '#A855F7', '#22D3EE'],
    frameVariant: 'trono-infinito',
    bubbleVariant: 'decreto-cosmico',
    bannerVariant: 'observatorio-multiversal',
    setDesc:
      'Conjunto supremo dos impérios estelares: ouro forjado em estrela morta cravejado com seis relíquias prismáticas.',
    frameDesc:
      'Anel cósmico dourado engastado com seis gemas elementais e shader de plasma multiversal.',
    bubbleDesc:
      'Balão imperial cósmico em violeta profundo com barra de seis gemas luminescentes.',
    bannerDesc:
      'Fenda do multiverso vigiada por entidades estelares com seis relíquias em órbita.',
    sampleMessage:
      'Todas as seis relíquias convergem para o ponto zero do multiverso.',
  },
  {
    key: 'soberano-abissalia',
    setTitle: 'Conjunto Soberano de Abissália',
    frameTitle: 'Soberano de Abissália',
    bubbleTitle: 'Juramento Abissal',
    bannerTitle: 'TRONO DE ABISSÁLIA',
    bannerSubtitle: 'Reino Submerso · Sete Mares',
    rarity: 'Épico',
    edition: 'Expansão Heróis · Atlante',
    styleTag: 'Rei Submerso',
    palette: ['#10B981', '#F5D061', '#062022'],
    frameVariant: 'soberano-abissalia',
    bubbleVariant: 'juramento-abissal',
    bannerVariant: 'trono-abissalia',
    setDesc:
      'Escamas reais em ouro atlante combinadas com bioluminescência esmeralda das fossas oceânicas.',
    frameDesc:
      'Coroa de tridente de cinco pontas sobre armadura de escamas douradas e anel de vontade esmeralda.',
    bubbleDesc:
      'Balão abissal esmeralda-ouro com selo real dos sete mares e leitura cristalina.',
    bannerDesc:
      'Cidadela submersa de arcos dourados iluminada por correntes bioluminescentes.',
    sampleMessage:
      'Os sete reinos submersos respondem ao chamado do tridente.',
  },
  {
    key: 'pacto-penumbra',
    setTitle: 'Conjunto Pacto da Penumbra',
    frameTitle: 'Pacto da Penumbra',
    bubbleTitle: 'Código da Penumbra',
    bannerTitle: 'BECO DA REDENÇÃO',
    bannerSubtitle: 'Anti-Heróis · Correntes & Aço',
    rarity: 'Lendário',
    edition: 'Expansão Heróis · Anti-Herói',
    styleTag: 'Anti-Herói Implacável',
    palette: ['#E11D48', '#E2E8F0', '#120C10'],
    frameVariant: 'pacto-penumbra',
    bubbleVariant: 'codigo-penumbra',
    bannerVariant: 'beco-redencao',
    setDesc:
      'Correntes de ferro forjado, manto carmesim vivo e insígnia prateada para anti-heróis implacáveis.',
    frameDesc:
      'Correntes espectrais em volta de placa de aço escovado com crânio tático prateado no topo.',
    bubbleDesc:
      'Balão escuro em aço e carmesim com elos metálicos e marca implacável de justiça.',
    bannerDesc:
      'Beco sombrio sob lua carmesim atravessado por correntes e brasão prateado.',
    sampleMessage:
      'Sem discursos, sem misericórdia. Apenas o trabalho concluído antes do amanhecer.',
  },
];

export const GEEK_SET_ITEMS: CatalogItem[] = GEEK_PACKS.map((p, idx) => ({
  id: `set-geek-${p.key}`,
  title: p.setTitle,
  romanNumeral: toRomanNumeral(51 + idx),
  category: 'sets',
  niche: 'Heróis & Multiverso',
  rarity: p.rarity,
  edition: p.edition,
  description: p.setDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  frameVariant: p.frameVariant,
  bubbleVariant: p.bubbleVariant,
  bannerVariant: p.bannerVariant,
  sampleMessage: p.sampleMessage,
}));

export const GEEK_FRAME_ITEMS: CatalogItem[] = GEEK_PACKS.map((p, idx) => ({
  id: `frame-geek-${p.key}`,
  title: p.frameTitle,
  romanNumeral: toRomanNumeral(51 + idx),
  category: 'frames',
  niche: 'Heróis & Multiverso',
  rarity: p.rarity,
  edition: p.edition,
  description: p.frameDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  frameVariant: p.frameVariant,
}));

export const GEEK_BUBBLE_ITEMS: CatalogItem[] = GEEK_PACKS.map((p, idx) => ({
  id: `bubble-geek-${p.key}`,
  title: p.bubbleTitle,
  romanNumeral: toRomanNumeral(51 + idx),
  category: 'bubbles',
  niche: 'Heróis & Multiverso',
  rarity: p.rarity,
  edition: p.edition,
  description: p.bubbleDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  bubbleVariant: p.bubbleVariant,
  sampleMessage: p.sampleMessage,
}));

export const GEEK_BANNER_ITEMS: CatalogItem[] = GEEK_PACKS.map((p, idx) => ({
  id: `banner-geek-${p.key}`,
  title: p.bannerTitle,
  romanNumeral: toRomanNumeral(51 + idx),
  category: 'banners',
  niche: 'Heróis & Multiverso',
  rarity: p.rarity,
  edition: p.edition,
  description: p.bannerDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  bannerVariant: p.bannerVariant,
}));

interface GeekStickerSpec {
  variant: GeekStickerVariant;
  title: string;
  rarity: Rarity;
  edition: string;
  styleTag: string;
  description: string;
  palette: [string, string, string];
}

const GEEK_STICKER_SPECS: GeekStickerSpec[] = [
  {
    variant: 'sinal-morcego',
    title: 'Farol da Penumbra',
    rarity: 'Mítico',
    edition: 'Série Vigilante',
    styleTag: 'Sinal Noturno',
    description:
      'Projetor dourado cortando nuvens tempestuosas com a silhueta alada da vigília urbana.',
    palette: ['#F5D061', '#1E293B', '#0B0D14'],
  },
  {
    variant: 'reator-arco',
    title: 'Núcleo do Reator',
    rarity: 'Mítico',
    edition: 'Série Titânio',
    styleTag: 'Energia Arc',
    description:
      'Coração energético triangular em plasma ciano envolvido por liga de titânio e ouro.',
    palette: ['#22D3EE', '#DC2626', '#F5D061'],
  },
  {
    variant: 'martelo-trovao',
    title: 'Martelo do Trovão',
    rarity: 'Lendário',
    edition: 'Série Tempestade',
    styleTag: 'Relíquia Estelar',
    description:
      'Martelo de guerra forjado em estrela extinta cercado por arcos elétricos azul-celeste.',
    palette: ['#94A3B8', '#38BDF8', '#F5D061'],
  },
  {
    variant: 'escudo-estelar',
    title: 'Escudo da Liberdade',
    rarity: 'Lendário',
    edition: 'Série Sentinela',
    styleTag: 'Liga Vibracional',
    description:
      'Escudo circular indestrutível em anéis carmesim e prata com estrela central prateada.',
    palette: ['#DC2626', '#2563EB', '#F8FAFC'],
  },
  {
    variant: 'olho-arcano',
    title: 'Olho do Mago',
    rarity: 'Mítico',
    edition: 'Série Santuário',
    styleTag: 'Relíquia Temporal',
    description:
      'Amuleto dourado milenar abrigando um olho místico esmeralda cercado por runas.',
    palette: ['#F5D061', '#10B981', '#F97316'],
  },
  {
    variant: 'anel-esmeralda',
    title: 'Anel da Vontade',
    rarity: 'Épico',
    edition: 'Série Tropa Estelar',
    styleTag: 'Força Esmeralda',
    description:
      'Anel energético forjado em pura força de vontade irradiando feixes de luz esmeralda.',
    palette: ['#10B981', '#A7F3D0', '#064E3B'],
  },
  {
    variant: 'manopla-reliquias',
    title: 'Manopla Cósmica',
    rarity: 'Mítico',
    edition: 'Série Infinito',
    styleTag: 'Relíquias Supremas',
    description:
      'Manopla dourada de titã cravejada com seis gemas cósmicas capazes de dobrar o universo.',
    palette: ['#F5D061', '#A855F7', '#E11D48'],
  },
  {
    variant: 'garras-titanio',
    title: 'Garras de Titânio',
    rarity: 'Épico',
    edition: 'Série Mutante',
    styleTag: 'Lâmina Ômega',
    description:
      'Três garras metálicas indestrutíveis rasgando o ar com faíscas incandescentes.',
    palette: ['#E2E8F0', '#F59E0B', '#1E293B'],
  },
  {
    variant: 'simbionte-olhos',
    title: 'Máscara Simbiótica',
    rarity: 'Lendário',
    edition: 'Série Abissal',
    styleTag: 'Matéria Negra',
    description:
      'Emblema vivo de simbionte negro com olhos serrilhados brancos e gavinhas em movimento.',
    palette: ['#F8FAFC', '#64748B', '#090A0F'],
  },
  {
    variant: 'laco-verdade',
    title: 'Laço & Tiara Real',
    rarity: 'Lendário',
    edition: 'Série Temíscira',
    styleTag: 'Guerreira Amazona',
    description:
      'Laço dourado incandescente da verdade entrelaçado à tiara estrelada em ouro imperial.',
    palette: ['#F5D061', '#E11D48', '#FFF3C4'],
  },
];

export const GEEK_STICKER_ITEMS: CatalogItem[] = GEEK_STICKER_SPECS.map(
  (s, idx) => ({
    id: `sticker-geek-${s.variant}`,
    title: s.title,
    romanNumeral: toRomanNumeral(51 + idx),
    category: 'stickers',
    niche: 'Heróis & Multiverso',
    rarity: s.rarity,
    edition: s.edition,
    description: s.description,
    palette: s.palette,
    styleTag: s.styleTag,
    stickerVariant: s.variant,
  })
);

export const GEEK_BANNER_MAP = Object.fromEntries(
  GEEK_PACKS.map((p) => [
    p.bannerVariant,
    {
      title: p.bannerTitle,
      subtitle: p.bannerSubtitle,
      salaLabel: `Sala ${toRomanNumeral(51 + GEEK_PACKS.indexOf(p))}`,
      palette: p.palette,
    },
  ])
) as Record<
  GeekBannerVariant,
  {
    title: string;
    subtitle: string;
    salaLabel: string;
    palette: [string, string, string];
  }
>;
