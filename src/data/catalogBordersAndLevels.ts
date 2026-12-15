import {
  CatalogItem,
  LevelStickerVariant,
  NicheKey,
  ProfileBorderVariant,
  Rarity,
  toRomanNumeral,
} from './catalogTypes';

export type LevelBadgeShape =
  | 'shield'
  | 'diamond'
  | 'crest'
  | 'hex'
  | 'seal'
  | 'star-charm'
  | 'trident-crest'
  | 'symbiote-crest';

export type OrnamentSymbolKind =
  | 'laurel'
  | 'crystal'
  | 'star'
  | 'note'
  | 'butterfly'
  | 'bolt'
  | 'eye'
  | 'reactor'
  | 'bat'
  | 'trident'
  | 'crown'
  | 'gem';

export interface ProfileBorderSpec {
  variant: ProfileBorderVariant;
  title: string;
  niche: NicheKey;
  rarity: Rarity;
  edition: string;
  styleTag: string;
  description: string;
  primary: string;
  secondary: string;
  accent: string;
  symbolKind: OrnamentSymbolKind;
}

export const PROFILE_BORDER_SPECS: ProfileBorderSpec[] = [
  // Greco-Romano (4)
  {
    variant: 'imperial-laurel',
    title: 'Borda Louros Imperiais',
    niche: 'Greco-Romano',
    rarity: 'Lendário',
    edition: 'Série Ágora',
    styleTag: 'Ouro & Louros',
    description: 'Moldura de cartão envolvida por ramos de louros dourados e cantoneiras solares.',
    primary: '#F5D061',
    secondary: '#D4AF37',
    accent: '#FFF3C4',
    symbolKind: 'laurel',
  },
  {
    variant: 'olympus-meander',
    title: 'Borda Meandro Olímpico',
    niche: 'Greco-Romano',
    rarity: 'Épico',
    edition: 'Série Templo',
    styleTag: 'Mármore & Safira',
    description: 'Contorno arquitetônico com grega clássica e gemas safira nos quatro vértices.',
    primary: '#93C5FD',
    secondary: '#D4AF37',
    accent: '#E2E8F0',
    symbolKind: 'crystal',
  },
  {
    variant: 'artemis-silver',
    title: 'Borda Luar de Ártemis',
    niche: 'Greco-Romano',
    rarity: 'Épico',
    edition: 'Série Caça Celestial',
    styleTag: 'Prata Lunar',
    description: 'Filigrana prateada com crescentes lunares nos cantos e brilho estrelado.',
    primary: '#E2E8F0',
    secondary: '#60A5FA',
    accent: '#FFFBEB',
    symbolKind: 'star',
  },
  {
    variant: 'spartan-bronze',
    title: 'Borda Escudo Espartano',
    niche: 'Greco-Romano',
    rarity: 'Lendário',
    edition: 'Série Falange',
    styleTag: 'Bronze Forjado',
    description: 'Borda maciça em bronze imperial com rebites e faixas carmesim.',
    primary: '#F59E0B',
    secondary: '#BE123C',
    accent: '#FFF3C4',
    symbolKind: 'crown',
  },

  // App Clássico & Fofo (4)
  {
    variant: 'kawaii-pearl',
    title: 'Borda Pérola & Luz',
    niche: 'App Clássico & Fofo',
    rarity: 'Exclusivo',
    edition: 'Série Celestial',
    styleTag: 'Borboletas & Pérolas',
    description: 'Contorno perolado suave decorado com estrelas e asas translúcidas.',
    primary: '#F9A8D4',
    secondary: '#BAE6FD',
    accent: '#FFFBEB',
    symbolKind: 'butterfly',
  },
  {
    variant: 'sakura-ribbon',
    title: 'Borda Laço de Cerejeira',
    niche: 'App Clássico & Fofo',
    rarity: 'Exclusivo',
    edition: 'Série Doce Primavera',
    styleTag: 'Sakura Pastel',
    description: 'Pétalas de cerejeira nos cantos com traçado de fita de cetim rosa.',
    primary: '#FBCFE8',
    secondary: '#F472B6',
    accent: '#FEF08A',
    symbolKind: 'star',
  },
  {
    variant: 'velvet-cloud',
    title: 'Borda Nuvem Estelar',
    niche: 'App Clássico & Fofo',
    rarity: 'Épico',
    edition: 'Série Sonhos',
    styleTag: 'Nuvem & Melodia',
    description: 'Borda acolhedora azul-lavanda com notas e estrelas brilhantes.',
    primary: '#DDD6FE',
    secondary: '#93C5FD',
    accent: '#FDE68A',
    symbolKind: 'note',
  },
  {
    variant: 'botanical-vine',
    title: 'Borda Botânica & Oceano',
    niche: 'Botânico & Oceânico',
    rarity: 'Épico',
    edition: 'Série Jardim Vivo',
    styleTag: 'Esmeralda & Orvalho',
    description: 'Ramos esmeralda entrelaçados a gotas de ouro e cristais naturais.',
    primary: '#10B981',
    secondary: '#38BDF8',
    accent: '#F5D061',
    symbolKind: 'crystal',
  },

  // Gamer & Tech (4)
  {
    variant: 'cyber-hud',
    title: 'Borda HUD Tática',
    niche: 'Gamer & Tech',
    rarity: 'Lendário',
    edition: 'Série eSports',
    styleTag: 'Telemetria Neon',
    description: 'Cantoneiras chanfradas de interface tática com rastreio em ciano e ouro.',
    primary: '#22D3EE',
    secondary: '#F5D061',
    accent: '#A855F7',
    symbolKind: 'reactor',
  },
  {
    variant: 'synthwave-grid',
    title: 'Borda Synthwave 84',
    niche: 'Gamer & Tech',
    rarity: 'Épico',
    edition: 'Série Arcade Retrô',
    styleTag: 'Laser Magenta',
    description: 'Contorno retrô-futurista em neon magenta e ciano de alto contraste.',
    primary: '#E879F9',
    secondary: '#22D3EE',
    accent: '#FDE047',
    symbolKind: 'bolt',
  },
  {
    variant: 'quantum-matrix',
    title: 'Borda Matriz Quântica',
    niche: 'Gamer & Tech',
    rarity: 'Mítico',
    edition: 'Série Núcleo Zero',
    styleTag: 'Circuito Esmeralda',
    description: 'Linhas de circuito quântico animadas por pulsos de energia verde-ciano.',
    primary: '#34D399',
    secondary: '#22D3EE',
    accent: '#ECFDF5',
    symbolKind: 'reactor',
  },

  // Botânico & Oceânico (3 mais + botanical-vine = 4)
  {
    variant: 'coral-lagoon',
    title: 'Borda Recife Bioluminescente',
    niche: 'Botânico & Oceânico',
    rarity: 'Épico',
    edition: 'Série Atlântida',
    styleTag: 'Turquesa & Pérola',
    description: 'Ondas oceânicas estilizadas com brilho turquesa e pérolas nos cantos.',
    primary: '#06B6D4',
    secondary: '#A5F3FC',
    accent: '#F5D061',
    symbolKind: 'trident',
  },
  {
    variant: 'glacial-prism',
    title: 'Borda Prisma Glacial',
    niche: 'Botânico & Oceânico',
    rarity: 'Lendário',
    edition: 'Série Ártico',
    styleTag: 'Gelo Lapidado',
    description: 'Facetas glaciais translúcidas com reflexos prismáticos azul-celeste.',
    primary: '#BAE6FD',
    secondary: '#38BDF8',
    accent: '#FFFFFF',
    symbolKind: 'crystal',
  },

  // Noturno & Gótico (4)
  {
    variant: 'gothic-thorns',
    title: 'Borda Filigrana Noturna',
    niche: 'Noturno & Gótico',
    rarity: 'Lendário',
    edition: 'Série Meia-Noite',
    styleTag: 'Rosa & Espinhos',
    description: 'Aço escuro ornamentado com espinhos prateados e rubis góticos.',
    primary: '#E11D48',
    secondary: '#F5D061',
    accent: '#CBD5E1',
    symbolKind: 'gem',
  },
  {
    variant: 'crimson-eclipse',
    title: 'Borda Eclipse Carmesim',
    niche: 'Noturno & Gótico',
    rarity: 'Mítico',
    edition: 'Série Eclipse',
    styleTag: 'Lua de Sangue',
    description: 'Anel obscuro atravessado por aura escarlate e selo lunar em brasa.',
    primary: '#BE123C',
    secondary: '#FB7185',
    accent: '#FDE68A',
    symbolKind: 'eye',
  },
  {
    variant: 'astral-witch',
    title: 'Borda Grimório Astral',
    niche: 'Noturno & Gótico',
    rarity: 'Épico',
    edition: 'Série Alquimia',
    styleTag: 'Ametista & Runas',
    description: 'Cantoneiras de pergaminho arcano com ametistas flutuantes.',
    primary: '#A855F7',
    secondary: '#F5D061',
    accent: '#E9D5FF',
    symbolKind: 'crystal',
  },

  // Heróis & Multiverso (10)
  {
    variant: 'geek-vigilante',
    title: 'Borda Vigília Noir',
    niche: 'Heróis & Multiverso',
    rarity: 'Mítico',
    edition: 'Heróis · Noir',
    styleTag: 'Vigilante Sombrio',
    description: 'Blindagem em grafite escuro com asas de gárgula nos cantos e brilho dourado.',
    primary: '#94A3B8',
    secondary: '#F5D061',
    accent: '#0F172A',
    symbolKind: 'bat',
  },
  {
    variant: 'geek-solar',
    title: 'Borda Cidadela Solar',
    niche: 'Heróis & Multiverso',
    rarity: 'Mítico',
    edition: 'Heróis · Solar',
    styleTag: 'Cristal Polar',
    description: 'Moldura de perfil em safira polar coroada pelo diamante solar escarlate.',
    primary: '#38BDF8',
    secondary: '#F5D061',
    accent: '#DC2626',
    symbolKind: 'crystal',
  },
  {
    variant: 'geek-speedster',
    title: 'Borda Força Cinética',
    niche: 'Heróis & Multiverso',
    rarity: 'Lendário',
    edition: 'Heróis · Relâmpago',
    styleTag: 'Velocista Escarlate',
    description: 'Contorno escarlate percorrido por descargas elétricas douradas em loop.',
    primary: '#FACC15',
    secondary: '#E11D48',
    accent: '#FFFBEB',
    symbolKind: 'bolt',
  },
  {
    variant: 'geek-arcane',
    title: 'Borda Santuário Arcano',
    niche: 'Heróis & Multiverso',
    rarity: 'Mítico',
    edition: 'Heróis · Místico',
    styleTag: 'Mago Supremo',
    description: 'Runas de fogo laranja e selos esmeralda girando em torno do cartão de perfil.',
    primary: '#F97316',
    secondary: '#10B981',
    accent: '#FDE68A',
    symbolKind: 'eye',
  },
  {
    variant: 'geek-omega',
    title: 'Borda Protocolo Ômega',
    niche: 'Heróis & Multiverso',
    rarity: 'Épico',
    edition: 'Heróis · Mutante',
    styleTag: 'Classe Ômega',
    description: 'Aço cobalto escovado com cantos em X dourado e pulso psíquico rubi.',
    primary: '#3B82F6',
    secondary: '#F5D061',
    accent: '#E11D48',
    symbolKind: 'star',
  },
  {
    variant: 'geek-centurion',
    title: 'Borda Titânio Mark VII',
    niche: 'Heróis & Multiverso',
    rarity: 'Mítico',
    edition: 'Heróis · Engenharia',
    styleTag: 'Reator Arc',
    description: 'Chassi vermelho-ouro com interface HUD ciano e parafusos de precisão.',
    primary: '#22D3EE',
    secondary: '#F5D061',
    accent: '#DC2626',
    symbolKind: 'reactor',
  },
  {
    variant: 'geek-symbiote',
    title: 'Borda Matéria Negra',
    niche: 'Heróis & Multiverso',
    rarity: 'Lendário',
    edition: 'Heróis · Sombrio',
    styleTag: 'Simbionte Vivo',
    description: 'Gavinhas orgânicas prateadas com filtro SVG de distorção fluida viva.',
    primary: '#F8FAFC',
    secondary: '#94A3B8',
    accent: '#090A0F',
    symbolKind: 'gem',
  },
  {
    variant: 'geek-infinity',
    title: 'Borda Trono Cósmico',
    niche: 'Heróis & Multiverso',
    rarity: 'Mítico',
    edition: 'Heróis · Cósmico',
    styleTag: 'Seis Relíquias',
    description: 'Ouro estelar cravejado com gemas multiversais brilhando nos vértices.',
    primary: '#F5D061',
    secondary: '#A855F7',
    accent: '#22D3EE',
    symbolKind: 'gem',
  },
  {
    variant: 'geek-abyssal',
    title: 'Borda Abissália Real',
    niche: 'Heróis & Multiverso',
    rarity: 'Épico',
    edition: 'Heróis · Atlante',
    styleTag: 'Reino Submerso',
    description: 'Escamas douradas com bioluminescência esmeralda e tridentes nos cantos.',
    primary: '#10B981',
    secondary: '#F5D061',
    accent: '#A7F3D0',
    symbolKind: 'trident',
  },
  {
    variant: 'geek-penumbra',
    title: 'Borda Correntes Sombrias',
    niche: 'Heróis & Multiverso',
    rarity: 'Lendário',
    edition: 'Heróis · Anti-Herói',
    styleTag: 'Correntes & Aço',
    description: 'Elos metálicos entrelaçados a filetes carmesim e aço implacável.',
    primary: '#E11D48',
    secondary: '#E2E8F0',
    accent: '#1E293B',
    symbolKind: 'crown',
  },

  // Expansão Geek (4 dedicadas completando 30!)
  {
    variant: 'noir-tower',
    title: 'Borda Torre do Morcego',
    niche: 'Expansão Geek',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Noir',
    styleTag: 'Vigilância Gótica',
    description: 'Cantoneiras góticas blindadas sob chuva de partículas douradas noturnas.',
    primary: '#64748B',
    secondary: '#F5D061',
    accent: '#E2E8F0',
    symbolKind: 'bat',
  },
  {
    variant: 'krypton-bastion',
    title: 'Borda Bastião de Krypton',
    niche: 'Expansão Geek',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Estelar',
    styleTag: 'Arquitetura Solar',
    description: 'Cristais de energia estelar azul-celeste com selo solar escarlate.',
    primary: '#38BDF8',
    secondary: '#DC2626',
    accent: '#F5D061',
    symbolKind: 'crystal',
  },
  {
    variant: 'mirror-dimension',
    title: 'Borda Dimensão Espelho',
    niche: 'Expansão Geek',
    rarity: 'Lendário',
    edition: 'Expansão Geek · Dimensional',
    styleTag: 'Prisma Fraturado',
    description: 'Arestas geométricas espelhadas dobrando feixes em ciano e fogo.',
    primary: '#22D3EE',
    secondary: '#F97316',
    accent: '#FFFBEB',
    symbolKind: 'eye',
  },
  {
    variant: 'phoenix-ember',
    title: 'Borda Brasas da Fênix',
    niche: 'Expansão Geek',
    rarity: 'Mítico',
    edition: 'Expansão Geek · Ômega',
    styleTag: 'Fogo Cósmico',
    description: 'Plumas incandescentes e aura solar envolvendo todo o perfil em ouro vivo.',
    primary: '#F97316',
    secondary: '#FACC15',
    accent: '#FFFBEB',
    symbolKind: 'star',
  },
];

export interface LevelStickerSpec {
  variant: LevelStickerVariant;
  title: string;
  rankTitle: string;
  niche: NicheKey;
  rarity: Rarity;
  edition: string;
  styleTag: string;
  description: string;
  levelNumber: number;
  shape: LevelBadgeShape;
  primary: string;
  secondary: string;
  accent: string;
  symbolKind: OrnamentSymbolKind;
}

export const LEVEL_STICKER_SPECS: LevelStickerSpec[] = [
  { variant: 'lvl-apolo-99', title: 'Selo Solar NV 99', rankTitle: 'Soberano', niche: 'Greco-Romano', rarity: 'Lendário', edition: 'Coleção Imperial', styleTag: 'Nível Soberano', description: 'Adesivo imperial com louros dourados para perfis veteranos.', levelNumber: 99, shape: 'seal', primary: '#F5D061', secondary: '#D4AF37', accent: '#FFF3C4', symbolKind: 'laurel' },
  { variant: 'lvl-olimpo-85', title: 'Diamante Olímpico NV 85', rankTitle: 'Olímpico', niche: 'Greco-Romano', rarity: 'Épico', edition: 'Série Templo', styleTag: 'Safira Clássica', description: 'Selo lapidado em safira e ouro antigo.', levelNumber: 85, shape: 'diamond', primary: '#93C5FD', secondary: '#D4AF37', accent: '#E2E8F0', symbolKind: 'crystal' },
  { variant: 'lvl-artemis-75', title: 'Crescente Prata NV 75', rankTitle: 'Lunar', niche: 'Greco-Romano', rarity: 'Épico', edition: 'Série Lunar', styleTag: 'Prata & Safira', description: 'Adesivo prateado com gema lunar cintilante.', levelNumber: 75, shape: 'crest', primary: '#E2E8F0', secondary: '#60A5FA', accent: '#FFFBEB', symbolKind: 'star' },
  { variant: 'lvl-esparta-80', title: 'Escudo Falange NV 80', rankTitle: 'Espartano', niche: 'Greco-Romano', rarity: 'Lendário', edition: 'Série Falange', styleTag: 'Bronze Imperial', description: 'Escudo compacto em bronze espartano e carmesim.', levelNumber: 80, shape: 'shield', primary: '#F59E0B', secondary: '#BE123C', accent: '#FFF3C4', symbolKind: 'crown' },
  { variant: 'lvl-imperial-90', title: 'Édito Romano NV 90', rankTitle: 'Senador', niche: 'Greco-Romano', rarity: 'Lendário', edition: 'Senado Imperial', styleTag: 'Ouro Antigo', description: 'Insígnia senatorial dourada para líderes de comunidade.', levelNumber: 90, shape: 'seal', primary: '#D4AF37', secondary: '#9F1239', accent: '#FFF3C4', symbolKind: 'laurel' },

  { variant: 'lvl-sakura-45', title: 'Broche Sakura NV 45', rankTitle: 'Sakura', niche: 'App Clássico & Fofo', rarity: 'Exclusivo', edition: 'Série Primavera', styleTag: 'Sakura Pastel', description: 'Adesivo rosado com estrela brilhante e borda acetinada.', levelNumber: 45, shape: 'star-charm', primary: '#FBCFE8', secondary: '#F472B6', accent: '#FEF08A', symbolKind: 'star' },
  { variant: 'lvl-kawaii-30', title: 'Estrela Miau NV 30', rankTitle: 'Novato', niche: 'App Clássico & Fofo', rarity: 'Exclusivo', edition: 'Série Kawaii', styleTag: 'Doce Pastel', description: 'Adesivo fofo em creme e rosa para iniciantes estilosos.', levelNumber: 30, shape: 'star-charm', primary: '#F9A8D4', secondary: '#BAE6FD', accent: '#FFFBEB', symbolKind: 'butterfly' },
  { variant: 'lvl-fada-55', title: 'Asa Etérea NV 55', rankTitle: 'Etéreo', niche: 'App Clássico & Fofo', rarity: 'Épico', edition: 'Série Celestial', styleTag: 'Borboleta Luz', description: 'Adesivo perolado com brilho de asas cristalinas.', levelNumber: 55, shape: 'star-charm', primary: '#BAE6FD', secondary: '#F9A8D4', accent: '#FFFFFF', symbolKind: 'butterfly' },
  { variant: 'lvl-perola-65', title: 'Nota Melódica NV 65', rankTitle: 'Harmonia', niche: 'App Clássico & Fofo', rarity: 'Épico', edition: 'Série Harmonia', styleTag: 'Sinfonia Pastel', description: 'Insígnia musical em lavanda e ouro suave.', levelNumber: 65, shape: 'crest', primary: '#DDD6FE', secondary: '#F5D061', accent: '#FFFBEB', symbolKind: 'note' },

  { variant: 'lvl-cyber-88', title: 'Tag Cyber NV 88', rankTitle: 'Cyber', niche: 'Gamer & Tech', rarity: 'Lendário', edition: 'Série eSports', styleTag: 'HUD Neon', description: 'Adesivo hexagonal de interface tática ciano e ouro.', levelNumber: 88, shape: 'hex', primary: '#22D3EE', secondary: '#F5D061', accent: '#ECFEFF', symbolKind: 'reactor' },
  { variant: 'lvl-quantum-92', title: 'Núcleo Quântico NV 92', rankTitle: 'Quântico', niche: 'Gamer & Tech', rarity: 'Mítico', edition: 'Série Quântica', styleTag: 'Plasma Ciano', description: 'Hexágono energizado com traçado digital animado.', levelNumber: 92, shape: 'hex', primary: '#34D399', secondary: '#22D3EE', accent: '#ECFDF5', symbolKind: 'reactor' },
  { variant: 'lvl-synth-70', title: 'Arcade Retrô NV 70', rankTitle: 'Arcade', niche: 'Gamer & Tech', rarity: 'Épico', edition: 'Série Synthwave', styleTag: 'Neon 80s', description: 'Insígnia arcade em magenta e ciano para salas gamers.', levelNumber: 70, shape: 'hex', primary: '#E879F9', secondary: '#22D3EE', accent: '#FDE047', symbolKind: 'bolt' },
  { variant: 'lvl-ranked-95', title: 'Mestre Ranqueado NV 95', rankTitle: 'Mestre', niche: 'Gamer & Tech', rarity: 'Mítico', edition: 'Série Campeonato', styleTag: 'Diamante Rank', description: 'Adesivo competitivo de diamante com aura dourada.', levelNumber: 95, shape: 'diamond', primary: '#38BDF8', secondary: '#F5D061', accent: '#FFFFFF', symbolKind: 'gem' },

  { variant: 'lvl-lotus-60', title: 'Lótus Sereno NV 60', rankTitle: 'Sereno', niche: 'Botânico & Oceânico', rarity: 'Épico', edition: 'Série Jardim', styleTag: 'Esmeralda Viva', description: 'Selo botânico verde-esmeralda com borda dourada.', levelNumber: 60, shape: 'seal', primary: '#10B981', secondary: '#F5D061', accent: '#D1FAE5', symbolKind: 'crystal' },
  { variant: 'lvl-atlante-84', title: 'Tridente Real NV 84', rankTitle: 'Atlante', niche: 'Botânico & Oceânico', rarity: 'Lendário', edition: 'Série Atlântida', styleTag: 'Ouro Oceânico', description: 'Adesivo atlante com ponta de tridente em esmeralda.', levelNumber: 84, shape: 'trident-crest', primary: '#10B981', secondary: '#F5D061', accent: '#A7F3D0', symbolKind: 'trident' },
  { variant: 'lvl-glacial-72', title: 'Cristal Polar NV 72', rankTitle: 'Glacial', niche: 'Botânico & Oceânico', rarity: 'Épico', edition: 'Série Ártico', styleTag: 'Gelo Lapidado', description: 'Diamante glacial em azul-celeste e prata pura.', levelNumber: 72, shape: 'diamond', primary: '#BAE6FD', secondary: '#38BDF8', accent: '#FFFFFF', symbolKind: 'crystal' },
  { variant: 'lvl-bosque-50', title: 'Folha Élfica NV 50', rankTitle: 'Élfico', niche: 'Botânico & Oceânico', rarity: 'Exclusivo', edition: 'Série Floresta', styleTag: 'Verde Antigo', description: 'Selo botânico leve com filete em ouro velho.', levelNumber: 50, shape: 'seal', primary: '#4ADE80', secondary: '#D4AF37', accent: '#ECFDF5', symbolKind: 'laurel' },

  { variant: 'lvl-hades-90', title: 'Trono Noturno NV 90', rankTitle: 'Noturno', niche: 'Noturno & Gótico', rarity: 'Lendário', edition: 'Série Submundo', styleTag: 'Rubi & Obsidiana', description: 'Escudo gótico escuro com rubi central brilhante.', levelNumber: 90, shape: 'shield', primary: '#E11D48', secondary: '#F5D061', accent: '#CBD5E1', symbolKind: 'gem' },
  { variant: 'lvl-eclipse-86', title: 'Eclipse Rubi NV 86', rankTitle: 'Eclipse', niche: 'Noturno & Gótico', rarity: 'Mítico', edition: 'Série Eclipse', styleTag: 'Sangue & Ouro', description: 'Insígnia noturna com aura carmesim pulsante.', levelNumber: 86, shape: 'crest', primary: '#BE123C', secondary: '#F5D061', accent: '#FDA4AF', symbolKind: 'eye' },
  { variant: 'lvl-arcano-96', title: 'Selo Arcano NV 96', rankTitle: 'Arcano', niche: 'Noturno & Gótico', rarity: 'Mítico', edition: 'Série Santuário', styleTag: 'Místico Supremo', description: 'Selo circular de fogo laranja e esmeralda arcana.', levelNumber: 96, shape: 'seal', primary: '#F97316', secondary: '#10B981', accent: '#FDE68A', symbolKind: 'eye' },

  // Heróis & Multiverso + Expansão Geek (10)
  { variant: 'lvl-vigilante-95', title: 'Vigília Noir NV 95', rankTitle: 'Vigilante', niche: 'Heróis & Multiverso', rarity: 'Mítico', edition: 'Heróis · Noir', styleTag: 'Detetive Sombrio', description: 'Escudo blindado em grafite tático e ouro de alerta.', levelNumber: 95, shape: 'shield', primary: '#94A3B8', secondary: '#F5D061', accent: '#E2E8F0', symbolKind: 'bat' },
  { variant: 'lvl-solar-99', title: 'Filho do Sol NV 99', rankTitle: 'Solar', niche: 'Heróis & Multiverso', rarity: 'Mítico', edition: 'Heróis · Solar', styleTag: 'Cristal Krypton', description: 'Diamante estelar azul e escarlate para guardiões solares.', levelNumber: 99, shape: 'diamond', primary: '#38BDF8', secondary: '#F5D061', accent: '#DC2626', symbolKind: 'crystal' },
  { variant: 'lvl-cinetica-88', title: 'Pulso Cinético NV 88', rankTitle: 'Velocista', niche: 'Heróis & Multiverso', rarity: 'Lendário', edition: 'Heróis · Velocista', styleTag: 'Relâmpago Ouro', description: 'Emblema escarlate energizado com relâmpagos dourados.', levelNumber: 88, shape: 'crest', primary: '#FACC15', secondary: '#E11D48', accent: '#FFFBEB', symbolKind: 'bolt' },
  { variant: 'lvl-omega-82', title: 'Classe Ômega NV 82', rankTitle: 'Ômega', niche: 'Heróis & Multiverso', rarity: 'Épico', edition: 'Heróis · Mutante', styleTag: 'Instituto Ômega', description: 'Insígnia hexagonal cobalto com destaque rubi-ouro.', levelNumber: 82, shape: 'hex', primary: '#3B82F6', secondary: '#F5D061', accent: '#E11D48', symbolKind: 'star' },
  { variant: 'lvl-centuriao-94', title: 'Reator Mark VII NV 94', rankTitle: 'Titânio', niche: 'Heróis & Multiverso', rarity: 'Mítico', edition: 'Heróis · Titânio', styleTag: 'Núcleo Arc', description: 'Hexágono de armadura alimentado por reator ciano.', levelNumber: 94, shape: 'hex', primary: '#22D3EE', secondary: '#F5D061', accent: '#DC2626', symbolKind: 'reactor' },
  { variant: 'lvl-simbionte-89', title: 'Hospedeiro NV 89', rankTitle: 'Simbionte', niche: 'Expansão Geek', rarity: 'Lendário', edition: 'Expansão Geek · Sombrio', styleTag: 'Matéria Negra', description: 'Adesivo serrilhado de simbionte em obsidiana e branco puro.', levelNumber: 89, shape: 'symbiote-crest', primary: '#F8FAFC', secondary: '#94A3B8', accent: '#090A0F', symbolKind: 'gem' },
  { variant: 'lvl-infinito-100', title: 'Trono Infinito NV 100', rankTitle: 'Cósmico', niche: 'Expansão Geek', rarity: 'Mítico', edition: 'Expansão Geek · Cósmico', styleTag: 'Relíquias Máximas', description: 'Nível máximo em ouro cósmico e ametista estelar.', levelNumber: 100, shape: 'diamond', primary: '#F5D061', secondary: '#A855F7', accent: '#22D3EE', symbolKind: 'gem' },
  { variant: 'lvl-fenix-97', title: 'Fênix Ômega NV 97', rankTitle: 'Fênix', niche: 'Expansão Geek', rarity: 'Mítico', edition: 'Expansão Geek · Ômega', styleTag: 'Chama Estelar', description: 'Selo incandescente em laranja solar e ouro cósmico.', levelNumber: 97, shape: 'diamond', primary: '#F97316', secondary: '#FACC15', accent: '#FFFBEB', symbolKind: 'star' },
  { variant: 'lvl-lunar-91', title: 'Voto Lunar NV 91', rankTitle: 'Khonshu', niche: 'Expansão Geek', rarity: 'Lendário', edition: 'Expansão Geek · Mistério', styleTag: 'Prata Lunar', description: 'Escudo cerimonial branco-prata com filete em ouro antigo.', levelNumber: 91, shape: 'shield', primary: '#F8FAFC', secondary: '#D4AF37', accent: '#1E293B', symbolKind: 'crown' },
  { variant: 'lvl-penumbra-93', title: 'Pacto Penumbra NV 93', rankTitle: 'Penumbra', niche: 'Expansão Geek', rarity: 'Lendário', edition: 'Expansão Geek · Anti-Herói', styleTag: 'Aço & Carmesim', description: 'Escudo de anti-herói com elos prateados e marca escarlate.', levelNumber: 93, shape: 'shield', primary: '#E11D48', secondary: '#E2E8F0', accent: '#1E293B', symbolKind: 'crown' },
];

export const BORDER_CATALOG_ITEMS: CatalogItem[] = PROFILE_BORDER_SPECS.map(
  (b, idx) => ({
    id: `border-${b.variant}`,
    title: b.title,
    romanNumeral: toRomanNumeral(idx + 1),
    category: 'borders',
    niche: b.niche,
    rarity: b.rarity,
    edition: b.edition,
    description: b.description,
    palette: [b.primary, b.secondary, b.accent],
    styleTag: b.styleTag,
    borderVariant: b.variant,
  })
);

export const LEVEL_CATALOG_ITEMS: CatalogItem[] = LEVEL_STICKER_SPECS.map(
  (l, idx) => ({
    id: `level-${l.variant}`,
    title: l.title,
    romanNumeral: toRomanNumeral(idx + 1),
    category: 'levels',
    niche: l.niche,
    rarity: l.rarity,
    edition: l.edition,
    description: l.description,
    palette: [l.primary, l.secondary, l.accent],
    styleTag: l.styleTag,
    levelStickerVariant: l.variant,
  })
);

export const PROFILE_BORDER_SPEC_MAP = Object.fromEntries(
  PROFILE_BORDER_SPECS.map((s) => [s.variant, s])
) as Record<ProfileBorderVariant, ProfileBorderSpec>;

export const LEVEL_STICKER_SPEC_MAP = Object.fromEntries(
  LEVEL_STICKER_SPECS.map((s) => [s.variant, s])
) as Record<LevelStickerVariant, LevelStickerSpec>;
