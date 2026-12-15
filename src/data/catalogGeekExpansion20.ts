import {
  BannerVariant,
  BubbleVariant,
  CatalogItem,
  FrameVariant,
  Rarity,
  StickerVariant,
  toRomanNumeral,
} from './catalogTypes';

export type Geek20FrameVariant = Extract<
  FrameVariant,
  | 'cavaleiro-das-sombras'
  | 'oraculo-da-torre'
  | 'capuz-escarlate'
  | 'guardiao-krypton'
  | 'arauto-solar'
  | 'sentinela-nova'
  | 'espectro-velocidade'
  | 'impulso-quantico'
  | 'protocolo-titanio'
  | 'armadura-colosso'
  | 'satelite-orbital'
  | 'manto-astral'
  | 'espelho-dimensional'
  | 'chama-faltine'
  | 'toxina-abissal'
  | 'carnificina-rubra'
  | 'fenix-sombria'
  | 'cavaleiro-lunar'
  | 'guarda-atlante'
  | 'coroa-das-mares'
>;

export type Geek20BubbleVariant = Extract<
  BubbleVariant,
  | 'ecos-da-torre'
  | 'codigo-oraculo'
  | 'veredito-escarlate'
  | 'selo-krypton'
  | 'brilho-arauto'
  | 'pulso-nova'
  | 'rastro-cinetico'
  | 'salto-quantico'
  | 'telemetria-titanio'
  | 'escudo-colosso'
  | 'link-orbital'
  | 'sutra-astral'
  | 'fenda-espelho'
  | 'pacto-faltine'
  | 'veneno-abissal'
  | 'furia-carmesim'
  | 'cinza-fenix'
  | 'voto-lunar'
  | 'chamado-atlante'
  | 'abismo-das-mares'
>;

export type Geek20BannerVariant = Extract<
  BannerVariant,
  | 'torre-do-morcego'
  | 'central-oraculo'
  | 'distrito-escarlate'
  | 'orbita-krypton'
  | 'observatorio-solar-geek'
  | 'nova-prime'
  | 'pista-velocidade'
  | 'camara-quantica'
  | 'forja-titanio'
  | 'bastiao-colosso'
  | 'estacao-orbital'
  | 'biblioteca-astral'
  | 'dimensao-espelho'
  | 'reino-faltine'
  | 'laboratorio-simbiose'
  | 'cela-carmesim'
  | 'ninho-fenix'
  | 'templo-khonshu'
  | 'muralha-atlante'
  | 'trono-das-mares'
>;

export type Geek20StickerVariant = Extract<
  StickerVariant,
  | 'asa-noturna'
  | 'batarang-dourado'
  | 'capacete-escarlate'
  | 'emblema-solar'
  | 'estrela-nova'
  | 'asas-cineticas'
  | 'cronometro-quantico'
  | 'modulo-titanio'
  | 'punho-colosso'
  | 'satelite-arc'
  | 'anel-astral'
  | 'prisma-espelho'
  | 'chama-mistica'
  | 'presa-simbionte'
  | 'lamina-carmesim'
  | 'pena-fenix'
  | 'crescente-lunar'
  | 'lanca-atlante'
  | 'coroa-abissal'
  | 'bussola-multiverso'
>;

export interface Geek20PackSpec {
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
  frameVariant: Geek20FrameVariant;
  bubbleVariant: Geek20BubbleVariant;
  bannerVariant: Geek20BannerVariant;
  setDesc: string;
  frameDesc: string;
  bubbleDesc: string;
  bannerDesc: string;
  sampleMessage: string;
  archetype:
    | 'vigilante'
    | 'solar'
    | 'speedster'
    | 'armor'
    | 'arcane'
    | 'symbiote'
    | 'cosmic'
    | 'atlante';
}

export const GEEK20_PACKS: Geek20PackSpec[] = [
  {
    key: 'cavaleiro-das-sombras',
    setTitle: 'Conjunto Cavaleiro das Sombras',
    frameTitle: 'Cavaleiro das Sombras',
    bubbleTitle: 'Ecos da Torre',
    bannerTitle: 'TORRE DO MORCEGO',
    bannerSubtitle: 'Vigilância Gótica · Aço & Névoa',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Noir',
    styleTag: 'Detetive Sombrio',
    palette: ['#64748B', '#F5D061', '#090D16'],
    frameVariant: 'cavaleiro-das-sombras',
    bubbleVariant: 'ecos-da-torre',
    bannerVariant: 'torre-do-morcego',
    setDesc:
      'Armadura tática noturna com capa recortada, sensores âmbar e atmosfera de tempestade sobre os telhados góticos.',
    frameDesc:
      'Aro em carbono grafite com orelhas de vigília esculpidas e visor dourado tático.',
    bubbleDesc:
      'Balão noturno blindado com filete âmbar de alerta e sombra densa.',
    bannerDesc:
      'Torre gótica sob chuva cortada por relâmpagos dourados na linha do horizonte.',
    sampleMessage: 'Relatório criptografado enviado da torre norte. Patrulha em curso.',
    archetype: 'vigilante',
  },
  {
    key: 'oraculo-da-torre',
    setTitle: 'Conjunto Oráculo da Torre',
    frameTitle: 'Oráculo da Torre',
    bubbleTitle: 'Código Oráculo',
    bannerTitle: 'CENTRAL DO ORÁCULO',
    bannerSubtitle: 'Rede Tática · Decodificação',
    rarity: 'Épico',
    edition: 'Expansão Geek · Tático',
    styleTag: 'Inteligência Noturna',
    palette: ['#22D3EE', '#A855F7', '#0B1020'],
    frameVariant: 'oraculo-da-torre',
    bubbleVariant: 'codigo-oraculo',
    bannerVariant: 'central-oraculo',
    setDesc:
      'Terminal holográfico de vigilância urbana unindo ciano espectral e violeta cifrado.',
    frameDesc:
      'Mira holográfica dupla com matriz criptográfica em órbita contínua.',
    bubbleDesc:
      'Balão de terminal tático com leitura de alta precisão e cantos luminosos.',
    bannerDesc:
      'Sala de servidores vigilantes monitorando toda a metrópole em tempo real.',
    sampleMessage: 'Câmeras do setor Leste redirecionadas. Rota limpa para extração.',
    archetype: 'vigilante',
  },
  {
    key: 'capuz-escarlate',
    setTitle: 'Conjunto Capuz Escarlate',
    frameTitle: 'Capuz Escarlate',
    bubbleTitle: 'Veredito Escarlate',
    bannerTitle: 'DISTRITO ESCARLATE',
    bannerSubtitle: 'Anti-Herói Urbano · Aço & Pólvora',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Anti-Herói',
    styleTag: 'Vigilante Implacável',
    palette: ['#DC2626', '#94A3B8', '#14090D'],
    frameVariant: 'capuz-escarlate',
    bubbleVariant: 'veredito-escarlate',
    bannerVariant: 'distrito-escarlate',
    setDesc:
      'Capacete carmesim fosco combinado com aço escovado e lâminas táticas de precisão.',
    frameDesc:
      'Aro em titânio escuro coroado por máscara carmesim de linhas angulares.',
    bubbleDesc:
      'Balão grafite-rubi com marca tática escarlate e contraste cirúrgico.',
    bannerDesc:
      'Becos industriais banhados por neon vermelho sob neblina pesada.',
    sampleMessage: 'Sem avisos prévios desta vez. O distrito tem um novo código.',
    archetype: 'vigilante',
  },
  {
    key: 'guardiao-krypton',
    setTitle: 'Conjunto Guardião de Krypton',
    frameTitle: 'Guardião de Krypton',
    bubbleTitle: 'Selo de Krypton',
    bannerTitle: 'ÓRBITA DE KRYPTON',
    bannerSubtitle: 'Herança Estelar · Sol Amarelo',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Estelar',
    styleTag: 'Exilado Estelar',
    palette: ['#38BDF8', '#DC2626', '#F5D061'],
    frameVariant: 'guardiao-krypton',
    bubbleVariant: 'selo-krypton',
    bannerVariant: 'orbita-krypton',
    setDesc:
      'Cristais arquitetônicos kryptonianos banhados por aura solar dourada e selo real carmesim.',
    frameDesc:
      'Anel estelar em safira polar e ouro com brasão pentagonal em relevo.',
    bubbleDesc:
      'Balão azul-real com emblema solar cristalino e brilho atmosférico.',
    bannerDesc:
      'Cidadela orbital sobre um gigante vermelho em colapso luminoso.',
    sampleMessage: 'Acima da atmosfera, a esperança brilha mais forte que qualquer tempestade.',
    archetype: 'solar',
  },
  {
    key: 'arauto-solar',
    setTitle: 'Conjunto Arauto Solar',
    frameTitle: 'Arauto Solar',
    bubbleTitle: 'Brilho do Arauto',
    bannerTitle: 'OBSERVATÓRIO SOLAR',
    bannerSubtitle: 'Fusão Estelar · Coroa de Ouro',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Cósmico',
    styleTag: 'Divindade Solar',
    palette: ['#F5D061', '#F97316', '#1C1108'],
    frameVariant: 'arauto-solar',
    bubbleVariant: 'brilho-arauto',
    bannerVariant: 'observatorio-solar-geek',
    setDesc:
      'Chamas de plasma dourado forjadas no núcleo de estrelas jovens para guerreiros celestiais.',
    frameDesc:
      'Coroa de labaredas solares em movimento com shader de calor incandescente.',
    bubbleDesc:
      'Balão em bronze escuro com filete de plasma dourado e leitura impecável.',
    bannerDesc:
      'Anéis gravitacionais orbitando uma coroa solar incandescente.',
    sampleMessage: 'A luz de mil sóis converge neste ponto do espaço.',
    archetype: 'solar',
  },
  {
    key: 'sentinela-nova',
    setTitle: 'Conjunto Sentinela Nova',
    frameTitle: 'Sentinela Nova',
    bubbleTitle: 'Pulso Nova',
    bannerTitle: 'NOVA PRIME',
    bannerSubtitle: 'Tropa Estelar · Gravimetria',
    rarity: 'Épico',
    edition: 'Expansão Geek · Galáctico',
    styleTag: 'Guardião Galáctico',
    palette: ['#FACC15', '#2563EB', '#0C142B'],
    frameVariant: 'sentinela-nova',
    bubbleVariant: 'pulso-nova',
    bannerVariant: 'nova-prime',
    setDesc:
      'Capacete dourado da tropa intergaláctica com estrela de oito pontas e propulsão azul-cobalto.',
    frameDesc:
      'Aro em azul espacial com estrela dourada tripla no topo e faíscas gravitacionais.',
    bubbleDesc:
      'Balão azul-estelar com estrela dourada de comando e sombra nítida.',
    bannerDesc:
      'Portal estelar de Nova Prime vigiado por cruzeiros dourados em formação.',
    sampleMessage: 'Setor 2814 estabilizado. Patrulha galáctica em velocidade máxima.',
    archetype: 'cosmic',
  },
  {
    key: 'espectro-velocidade',
    setTitle: 'Conjunto Espectro da Velocidade',
    frameTitle: 'Espectro da Velocidade',
    bubbleTitle: 'Rastro Cinético',
    bannerTitle: 'PISTA DE VELOCIDADE',
    bannerSubtitle: 'Energia Azul · Ruptura Sônica',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Velocista',
    styleTag: 'Força Cinética Azul',
    palette: ['#38BDF8', '#E2E8F0', '#0A1628'],
    frameVariant: 'espectro-velocidade',
    bubbleVariant: 'rastro-cinetico',
    bannerVariant: 'pista-velocidade',
    setDesc:
      'Raios azul-relâmpago de alta frequência cortando um aro prateado supersônico.',
    frameDesc:
      'Turbinas cromadas com arcos elétricos azuis em rotação acelerada.',
    bubbleDesc:
      'Balão aerodinâmico azul-noturno com relâmpago prateado nos cantos.',
    bannerDesc:
      'Autoestrada dimensional rasgada por rastros de luz azul supersônica.',
    sampleMessage: 'A barreira do som ficou três quarteirões atrás de nós.',
    archetype: 'speedster',
  },
  {
    key: 'impulso-quantico',
    setTitle: 'Conjunto Impulso Quântico',
    frameTitle: 'Impulso Quântico',
    bubbleTitle: 'Salto Quântico',
    bannerTitle: 'CÂMARA QUÂNTICA',
    bannerSubtitle: 'Partículas · Acelerador Subatômico',
    rarity: 'Épico',
    edition: 'Expansão Geek · Ciência',
    styleTag: 'Velocidade Subatômica',
    palette: ['#A855F7', '#22D3EE', '#120B24'],
    frameVariant: 'impulso-quantico',
    bubbleVariant: 'salto-quantico',
    bannerVariant: 'camara-quantica',
    setDesc:
      'Órbitas subatômicas em violeta e ciano para viajantes entre escalas quânticas.',
    frameDesc:
      'Anéis de acelerador inclinados em rotação contínua com núcleo luminoso.',
    bubbleDesc:
      'Balão violeta-profundo com circuito subatômico ciano de alta leitura.',
    bannerDesc:
      'Interior de câmara quântica com anéis gravitacionais suspensos.',
    sampleMessage: 'Salto temporal sincronizado em 0.004 nanossegundos.',
    archetype: 'speedster',
  },
  {
    key: 'protocolo-titanio',
    setTitle: 'Conjunto Protocolo Titânio',
    frameTitle: 'Protocolo Titânio',
    bubbleTitle: 'Telemetria Titânio',
    bannerTitle: 'FORJA DE TITÂNIO',
    bannerSubtitle: 'Liga Aeroespacial · Reator Mk.XL',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Engenharia',
    styleTag: 'Armadura Avançada',
    palette: ['#CBD5E1', '#22D3EE', '#B91C1C'],
    frameVariant: 'protocolo-titanio',
    bubbleVariant: 'telemetria-titanio',
    bannerVariant: 'forja-titanio',
    setDesc:
      'Chassi em prata-titânio polida com propulsores carmesim e núcleo de plasma frio.',
    frameDesc:
      'Placas usinadas em titânio com HUD ciano de precisão milimétrica.',
    bubbleDesc:
      'Balão metálico escovado com linha de telemetria ciano e cantos chanfrados.',
    bannerDesc:
      'Braços robóticos montando exoesqueletos de titânio sob laser azul.',
    sampleMessage: 'Integridade do chassi em 100%. Propulsores auxiliares armados.',
    archetype: 'armor',
  },
  {
    key: 'armadura-colosso',
    setTitle: 'Conjunto Armadura Colosso',
    frameTitle: 'Armadura Colosso',
    bubbleTitle: 'Escudo Colosso',
    bannerTitle: 'BASTIÃO COLOSSO',
    bannerSubtitle: 'Blindagem Pesada · Impacto Orbital',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Blindado',
    styleTag: 'Exoesqueleto Pesado',
    palette: ['#DC2626', '#F5D061', '#1E1110'],
    frameVariant: 'armadura-colosso',
    bubbleVariant: 'escudo-colosso',
    bannerVariant: 'bastiao-colosso',
    setDesc:
      'Blindagem pesada de contenção em carmesim e ouro maciço com reator central reforçado.',
    frameDesc:
      'Colar de placas blindadas duplas e reator dourado de contenção.',
    bubbleDesc:
      'Balão robusto carmesim-ouro com borda hidráulica reforçada.',
    bannerDesc:
      'Bunker reforçado guardando a armadura pesada de resposta planetária.',
    sampleMessage: 'Protocolo de contenção pesada ativado. Impacto absorvido.',
    archetype: 'armor',
  },
  {
    key: 'satelite-orbital',
    setTitle: 'Conjunto Satélite Orbital',
    frameTitle: 'Satélite Orbital',
    bubbleTitle: 'Link Orbital',
    bannerTitle: 'ESTAÇÃO ORBITAL',
    bannerSubtitle: 'Defesa Planetária · Feixe Arc',
    rarity: 'Épico',
    edition: 'Expansão Geek · Orbital',
    styleTag: 'Rede Satélite',
    palette: ['#38BDF8', '#F5D061', '#091426'],
    frameVariant: 'satelite-orbital',
    bubbleVariant: 'link-orbital',
    bannerVariant: 'estacao-orbital',
    setDesc:
      'Módulos de satélite tático em órbita baixa transmitindo energia e dados criptografados.',
    frameDesc:
      'Aro de precisão orbital com painéis solares dourados e antena de rastreio.',
    bubbleDesc:
      'Balão aeroespacial escuro com sinal de uplink ciano.',
    bannerDesc:
      'Plataforma orbital acima da curvatura terrestre iluminada pelo sol.',
    sampleMessage: 'Satélite de defesa posicionado sobre o hemisfério sul.',
    archetype: 'armor',
  },
  {
    key: 'manto-astral',
    setTitle: 'Conjunto Manto Astral',
    frameTitle: 'Manto Astral',
    bubbleTitle: 'Sutra Astral',
    bannerTitle: 'BIBLIOTECA ASTRAL',
    bannerSubtitle: 'Plano Etéreo · Selos Ancestrais',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Místico',
    styleTag: 'Artes Astrais',
    palette: ['#A855F7', '#F5D061', '#1D0E33'],
    frameVariant: 'manto-astral',
    bubbleVariant: 'sutra-astral',
    bannerVariant: 'biblioteca-astral',
    setDesc:
      'Projeção astral em violeta luminoso entrelaçada por mandalas douradas flutuantes.',
    frameDesc:
      'Aura etérea em espiral rúnica com colar cerimonial dourado.',
    bubbleDesc:
      'Balão translúcido violeta com selo místico em levitação.',
    bannerDesc:
      'Salão infinito de tomos suspensos no plano astral entre portais dourados.',
    sampleMessage: 'Minha forma física descansa, mas a vigilância astral continua.',
    archetype: 'arcane',
  },
  {
    key: 'espelho-dimensional',
    setTitle: 'Conjunto Espelho Dimensional',
    frameTitle: 'Espelho Dimensional',
    bubbleTitle: 'Fenda Espelho',
    bannerTitle: 'DIMENSÃO ESPELHO',
    bannerSubtitle: 'Geometria Fraturada · Portais',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Dimensional',
    styleTag: 'Geometria Arcana',
    palette: ['#22D3EE', '#F97316', '#101828'],
    frameVariant: 'espelho-dimensional',
    bubbleVariant: 'fenda-espelho',
    bannerVariant: 'dimensao-espelho',
    setDesc:
      'Prismas espelhados que dobram a realidade com bordas caleidoscópicas em ciano e fogo.',
    frameDesc:
      'Polígonos cristalinos espelhados girando em eixos opostos.',
    bubbleDesc:
      'Balão geométrico facetado com prisma de fenda dimensional.',
    bannerDesc:
      'Arranha-céus invertidos e dobrados em cacos espelhados de outra realidade.',
    sampleMessage: 'O combate foi movido para a dimensão espelho — civis a salvo.',
    archetype: 'arcane',
  },
  {
    key: 'chama-faltine',
    setTitle: 'Conjunto Chama de Faltine',
    frameTitle: 'Chama de Faltine',
    bubbleTitle: 'Pacto de Faltine',
    bannerTitle: 'REINO DE FALTINE',
    bannerSubtitle: 'Fogo Místico · Dimensão Negra',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Sombrio',
    styleTag: 'Fogo Dimensional',
    palette: ['#F97316', '#C084FC', '#1E091A'],
    frameVariant: 'chama-faltine',
    bubbleVariant: 'pacto-faltine',
    bannerVariant: 'reino-faltine',
    setDesc:
      'Chamas dimensionais violeta e âmbar invocadas de reinos além do véu cósmico.',
    frameDesc:
      'Anel flamejante com coroa rúnica incandescente em shader de calor.',
    bubbleDesc:
      'Balão obscuro com brasas dimensionais violeta e fogo místico.',
    bannerDesc:
      'Asteroides flutuantes cortados por fendas de energia violeta e laranja.',
    sampleMessage: 'As chamas ancestrais respondem apenas a quem domina o pacto.',
    archetype: 'arcane',
  },
  {
    key: 'toxina-abissal',
    setTitle: 'Conjunto Toxina Abissal',
    frameTitle: 'Toxina Abissal',
    bubbleTitle: 'Veneno Abissal',
    bannerTitle: 'LABORATÓRIO SIMBIOSE',
    bannerSubtitle: 'Contenção Orgânica · Mutação',
    rarity: 'Épico',
    edition: 'Expansão Geek · Simbionte',
    styleTag: 'Bio-Simbiose',
    palette: ['#10B981', '#E2E8F0', '#061410'],
    frameVariant: 'toxina-abissal',
    bubbleVariant: 'veneno-abissal',
    bannerVariant: 'laboratorio-simbiose',
    setDesc:
      'Simbionte bio-luminescente esmeralda com gavinhas líquidas sob filtro orgânico.',
    frameDesc:
      'Tentáculos esmeralda-negro contornando o avatar com distorção fluida.',
    bubbleDesc:
      'Balão abissal verde-escuro com presas brancas estilizadas.',
    bannerDesc:
      'Cápsulas de contenção rompidas liberando matéria simbiótica verde.',
    sampleMessage: 'A contenção falhou. O hospedeiro e o simbionte agora são um.',
    archetype: 'symbiote',
  },
  {
    key: 'carnificina-rubra',
    setTitle: 'Conjunto Carnificina Rubra',
    frameTitle: 'Carnificina Rubra',
    bubbleTitle: 'Fúria Carmesim',
    bannerTitle: 'CELA CARMESIM',
    bannerSubtitle: 'Caos Simbiótico · Lâminas Vivas',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Caos',
    styleTag: 'Simbionte Carmesim',
    palette: ['#E11D48', '#090A0F', '#FCA5A5'],
    frameVariant: 'carnificina-rubra',
    bubbleVariant: 'furia-carmesim',
    bannerVariant: 'cela-carmesim',
    setDesc:
      'Gavinhas carmesim afiadas sobre obsidiana pura com shader de plasma sombrio.',
    frameDesc:
      'Espinhas orgânicas vermelhas entrelaçadas a olhos brancos serrilhados.',
    bubbleDesc:
      'Balão vermelho-abissal com borda fluida em distorção orgânica.',
    bannerDesc:
      'Câmara de segurança máxima rasgada por tentáculos carmesins.',
    sampleMessage: 'Caos absoluto no corredor central. Ninguém fecha essa cela.',
    archetype: 'symbiote',
  },
  {
    key: 'fenix-sombria',
    setTitle: 'Conjunto Fênix Sombria',
    frameTitle: 'Fênix Sombria',
    bubbleTitle: 'Cinza da Fênix',
    bannerTitle: 'NINHO DA FÊNIX',
    bannerSubtitle: 'Força Ômega · Renascimento',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Ômega',
    styleTag: 'Entidade Ômega',
    palette: ['#F97316', '#FACC15', '#2A080C'],
    frameVariant: 'fenix-sombria',
    bubbleVariant: 'cinza-fenix',
    bannerVariant: 'ninho-fenix',
    setDesc:
      'Asas de fogo cósmico e ouro solar envolvendo um núcleo psíquico classe Ômega.',
    frameDesc:
      'Plumas incandescentes e chama dourada da Fênix com shader solar.',
    bubbleDesc:
      'Balão carmesim-fogo com emblema alado flamejante e brilho de brasas.',
    bannerDesc:
      'Ave cósmica em chamas sobrevoando um sol partido no espaço profundo.',
    sampleMessage: 'Das cinzas estelares, o poder Ômega desperta sem limites.',
    archetype: 'cosmic',
  },
  {
    key: 'cavaleiro-lunar',
    setTitle: 'Conjunto Cavaleiro Lunar',
    frameTitle: 'Cavaleiro Lunar',
    bubbleTitle: 'Voto Lunar',
    bannerTitle: 'TEMPLO DE KHONSHU',
    bannerSubtitle: 'Justiça Noturna · Prata & Areia',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Mistério',
    styleTag: 'Avatar da Lua',
    palette: ['#F8FAFC', '#D4AF37', '#111827'],
    frameVariant: 'cavaleiro-lunar',
    bubbleVariant: 'voto-lunar',
    bannerVariant: 'templo-khonshu',
    setDesc:
      'Manto lunar branco-prata com crescentes dourados e estética de santuário ancestral.',
    frameDesc:
      'Aro em prata lunar coroado por crescente egípcia dourada.',
    bubbleDesc:
      'Balão obsidiana-prata com crescente sagrada luminosa.',
    bannerDesc:
      'Templo noturno iluminado por lua cheia gigante acima das colunas.',
    sampleMessage: 'Aqueles que caminham na noite prestam contas à lua crescente.',
    archetype: 'vigilante',
  },
  {
    key: 'guarda-atlante',
    setTitle: 'Conjunto Guarda Atlante',
    frameTitle: 'Guarda Atlante',
    bubbleTitle: 'Chamado Atlante',
    bannerTitle: 'MURALHA ATLANTE',
    bannerSubtitle: 'Fossa Oceânica · Bronze & Água',
    rarity: 'Épico',
    edition: 'Expansão Geek · Oceânico',
    styleTag: 'Legião Submersa',
    palette: ['#06B6D4', '#F5D061', '#071D26'],
    frameVariant: 'guarda-atlante',
    bubbleVariant: 'chamado-atlante',
    bannerVariant: 'muralha-atlante',
    setDesc:
      'Escamas de bronze real e lanças de energia hidro-cinética da guarda submarina.',
    frameDesc:
      'Elmo atlante com nadadeiras douradas e partículas bioluminescentes.',
    bubbleDesc:
      'Balão azul-abissal com tridente gravado e aura aquática.',
    bannerDesc:
      'Portões gigantes de Atlântida guardados por estátuas douradas.',
    sampleMessage: 'Portões da fossa selados. A guarda real assume a linha frontal.',
    archetype: 'atlante',
  },
  {
    key: 'coroa-das-mares',
    setTitle: 'Conjunto Coroa das Marés',
    frameTitle: 'Coroa das Marés',
    bubbleTitle: 'Abismo das Marés',
    bannerTitle: 'TRONO DAS MARÉS',
    bannerSubtitle: 'Soberania Abissal · Ouro & Pérola',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Realeza',
    styleTag: 'Império Submerso',
    palette: ['#10B981', '#38BDF8', '#F5D061'],
    frameVariant: 'coroa-das-mares',
    bubbleVariant: 'abismo-das-mares',
    bannerVariant: 'trono-das-mares',
    setDesc:
      'Coroa imperial dos sete oceanos unindo ouro atlante, esmeralda profunda e espuma brilhante.',
    frameDesc:
      'Coroa de coral dourado com pérolas abissais e ondas em shader arcano.',
    bubbleDesc:
      'Balão turquesa real com brasão oceânico em ouro antigo.',
    bannerDesc:
      'Câmara do trono submerso cercada por corais luminosos e correntes douradas.',
    sampleMessage: 'As marés obedecem apenas à coroa forjada no fundo do abismo.',
    archetype: 'atlante',
  },
];

export const GEEK20_SET_ITEMS: CatalogItem[] = GEEK20_PACKS.map((p, idx) => ({
  id: `set-geek20-${p.key}`,
  title: p.setTitle,
  romanNumeral: toRomanNumeral(61 + idx),
  category: 'sets',
  niche: 'Expansão Geek',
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

export const GEEK20_FRAME_ITEMS: CatalogItem[] = GEEK20_PACKS.map((p, idx) => ({
  id: `frame-geek20-${p.key}`,
  title: p.frameTitle,
  romanNumeral: toRomanNumeral(61 + idx),
  category: 'frames',
  niche: 'Expansão Geek',
  rarity: p.rarity,
  edition: p.edition,
  description: p.frameDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  frameVariant: p.frameVariant,
}));

export const GEEK20_BUBBLE_ITEMS: CatalogItem[] = GEEK20_PACKS.map((p, idx) => ({
  id: `bubble-geek20-${p.key}`,
  title: p.bubbleTitle,
  romanNumeral: toRomanNumeral(61 + idx),
  category: 'bubbles',
  niche: 'Expansão Geek',
  rarity: p.rarity,
  edition: p.edition,
  description: p.bubbleDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  bubbleVariant: p.bubbleVariant,
  sampleMessage: p.sampleMessage,
}));

export const GEEK20_BANNER_ITEMS: CatalogItem[] = GEEK20_PACKS.map((p, idx) => ({
  id: `banner-geek20-${p.key}`,
  title: p.bannerTitle,
  romanNumeral: toRomanNumeral(61 + idx),
  category: 'banners',
  niche: 'Expansão Geek',
  rarity: p.rarity,
  edition: p.edition,
  description: p.bannerDesc,
  palette: p.palette,
  styleTag: p.styleTag,
  bannerVariant: p.bannerVariant,
}));

interface Geek20StickerSpec {
  variant: Geek20StickerVariant;
  title: string;
  rarity: Rarity;
  edition: string;
  styleTag: string;
  description: string;
  palette: [string, string, string];
}

const GEEK20_STICKER_SPECS: Geek20StickerSpec[] = [
  { variant: 'asa-noturna', title: 'Asa Noturna', rarity: 'Lendário', edition: 'Expansão Geek · Noir', styleTag: 'Vigilante Azul', description: 'Insígnia alada em azul elétrico sobre grafite noturno.', palette: ['#38BDF8', '#0F172A', '#94A3B8'] },
  { variant: 'batarang-dourado', title: 'Lâmina da Vigília', rarity: 'Mítico', edition: 'Expansão Geek · Noir', styleTag: 'Artefato Tático', description: 'Bumerangue alado forjado em liga dourada de precisão.', palette: ['#F5D061', '#1E293B', '#FFFBEB'] },
  { variant: 'capacete-escarlate', title: 'Elmo Escarlate', rarity: 'Lendário', edition: 'Expansão Geek · Anti-Herói', styleTag: 'Blindagem Rubi', description: 'Capacete tático carmesim de linhas angulares sombrias.', palette: ['#DC2626', '#94A3B8', '#0B0C10'] },
  { variant: 'emblema-solar', title: 'Brasão Solar', rarity: 'Mítico', edition: 'Expansão Geek · Estelar', styleTag: 'Selo Krypton', description: 'Escudo pentagonal escarlate e ouro simbolizando esperança.', palette: ['#DC2626', '#F5D061', '#1D4ED8'] },
  { variant: 'estrela-nova', title: 'Estrela Nova Prime', rarity: 'Épico', edition: 'Expansão Geek · Galáctico', styleTag: 'Tropa Estelar', description: 'Estrela dourada de oito pontas da guarda intergaláctica.', palette: ['#FACC15', '#2563EB', '#FFFBEB'] },
  { variant: 'asas-cineticas', title: 'Asas Cinéticas', rarity: 'Lendário', edition: 'Expansão Geek · Velocista', styleTag: 'Força Cinética', description: 'Par de asas relâmpago em ouro sólido supersônico.', palette: ['#FACC15', '#E11D48', '#FFFBEB'] },
  { variant: 'cronometro-quantico', title: 'Cronômetro Quântico', rarity: 'Épico', edition: 'Expansão Geek · Ciência', styleTag: 'Salto Temporal', description: 'Relógio subatômico com anéis de energia violeta e ciano.', palette: ['#A855F7', '#22D3EE', '#1E1B4B'] },
  { variant: 'modulo-titanio', title: 'Módulo Titânio', rarity: 'Mítico', edition: 'Expansão Geek · Engenharia', styleTag: 'Reator Avançado', description: 'Núcleo hexagonal em titânio polido alimentado por plasma ciano.', palette: ['#CBD5E1', '#22D3EE', '#B91C1C'] },
  { variant: 'punho-colosso', title: 'Punho Blindado', rarity: 'Lendário', edition: 'Expansão Geek · Blindado', styleTag: 'Impacto Pesado', description: 'Manopla pesada em carmesim e ouro pronta para impacto orbital.', palette: ['#DC2626', '#F5D061', '#1E1110'] },
  { variant: 'satelite-arc', title: 'Satélite Arc', rarity: 'Épico', edition: 'Expansão Geek · Orbital', styleTag: 'Uplink Tático', description: 'Unidade orbital com painéis solares dourados e feixe ciano.', palette: ['#38BDF8', '#F5D061', '#091426'] },
  { variant: 'anel-astral', title: 'Anel Astral', rarity: 'Mítico', edition: 'Expansão Geek · Místico', styleTag: 'Mandala Dupla', description: 'Selo duplo giratório invocado por mestres das artes místicas.', palette: ['#F97316', '#FDE68A', '#7C2D12'] },
  { variant: 'prisma-espelho', title: 'Prisma Espelho', rarity: 'Lendário', edition: 'Expansão Geek · Dimensional', styleTag: 'Fenda Prismática', description: 'Cristal fraturado refletindo múltiplas realidades paralelas.', palette: ['#22D3EE', '#F97316', '#E0F2FE'] },
  { variant: 'chama-mistica', title: 'Chama Mística', rarity: 'Mítico', edition: 'Expansão Geek · Sombrio', styleTag: 'Fogo Faltine', description: 'Labareda violeta e âmbar invocada da dimensão obscura.', palette: ['#C084FC', '#F97316', '#1E091A'] },
  { variant: 'presa-simbionte', title: 'Presa Simbionte', rarity: 'Épico', edition: 'Expansão Geek · Simbionte', styleTag: 'Bio-Toxina', description: 'Brasão orgânico esmeralda com olhos serrilhados luminosos.', palette: ['#10B981', '#F8FAFC', '#061410'] },
  { variant: 'lamina-carmesim', title: 'Lâmina Carmesim', rarity: 'Lendário', edition: 'Expansão Geek · Caos', styleTag: 'Fúria Viva', description: 'Lâmina orgânica formada por matéria simbiótica vermelha.', palette: ['#E11D48', '#090A0F', '#FCA5A5'] },
  { variant: 'pena-fenix', title: 'Pena da Fênix', rarity: 'Mítico', edition: 'Expansão Geek · Ômega', styleTag: 'Chama Ômega', description: 'Pluma solar incandescente irradiando energia cósmica infinita.', palette: ['#F97316', '#FACC15', '#FFFBEB'] },
  { variant: 'crescente-lunar', title: 'Crescente Lunar', rarity: 'Lendário', edition: 'Expansão Geek · Mistério', styleTag: 'Khonshu', description: 'Dardo cerimonial em forma de lua crescente prateada e ouro.', palette: ['#F8FAFC', '#D4AF37', '#1E293B'] },
  { variant: 'lanca-atlante', title: 'Lança Atlante', rarity: 'Épico', edition: 'Expansão Geek · Oceânico', styleTag: 'Guarda Real', description: 'Ponta de lança em bronze atlante envolta por corrente ciano.', palette: ['#06B6D4', '#F5D061', '#071D26'] },
  { variant: 'coroa-abissal', title: 'Coroa Abissal', rarity: 'Lendário', edition: 'Expansão Geek · Realeza', styleTag: 'Sete Mares', description: 'Diadema real dos oceanos cravejado com esmeralda abissal.', palette: ['#10B981', '#F5D061', '#38BDF8'] },
  { variant: 'bussola-multiverso', title: 'Bússola Multiversal', rarity: 'Mítico', edition: 'Expansão Geek · Cósmico', styleTag: 'Ponto Zero', description: 'Relíquia estelar que aponta entre todas as terras do multiverso.', palette: ['#F5D061', '#A855F7', '#22D3EE'] },
];

export const GEEK20_STICKER_ITEMS: CatalogItem[] = GEEK20_STICKER_SPECS.map((s, idx) => ({
  id: `sticker-geek20-${s.variant}`,
  title: s.title,
  romanNumeral: toRomanNumeral(61 + idx),
  category: 'stickers',
  niche: 'Expansão Geek',
  rarity: s.rarity,
  edition: s.edition,
  description: s.description,
  palette: s.palette,
  styleTag: s.styleTag,
  stickerVariant: s.variant,
}));

export const GEEK20_BANNER_MAP = Object.fromEntries(
  GEEK20_PACKS.map((p, idx) => [
    p.bannerVariant,
    {
      title: p.bannerTitle,
      subtitle: p.bannerSubtitle,
      salaLabel: `Sala ${toRomanNumeral(61 + idx)}`,
      palette: p.palette,
      archetype: p.archetype,
    },
  ])
) as Record<
  Geek20BannerVariant,
  {
    title: string;
    subtitle: string;
    salaLabel: string;
    palette: [string, string, string];
    archetype: Geek20PackSpec['archetype'];
  }
>;

export const GEEK20_PACK_BY_FRAME = Object.fromEntries(
  GEEK20_PACKS.map((p) => [p.frameVariant, p])
) as Record<Geek20FrameVariant, Geek20PackSpec>;

export const GEEK20_PACK_BY_BUBBLE = Object.fromEntries(
  GEEK20_PACKS.map((p) => [p.bubbleVariant, p])
) as Record<Geek20BubbleVariant, Geek20PackSpec>;
