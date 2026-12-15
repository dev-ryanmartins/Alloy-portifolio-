import {
  CatalogItem,
  FrameVariant,
  LevelStickerVariant,
  NicheKey,
  ProfileBorderVariant,
  Rarity,
} from './catalogTypes';
import {
  LEVEL_STICKER_SPEC_MAP,
  LevelBadgeShape,
  OrnamentSymbolKind,
  PROFILE_BORDER_SPEC_MAP,
  PROFILE_BORDER_SPECS,
} from './catalogBordersAndLevels';
import { GEEK20_PACK_BY_FRAME, Geek20FrameVariant } from './catalogGeekExpansion20';
import { GraphicsFxConfig, getFrameFxConfig } from './graphicsFxConfig';

export type {
  LevelBadgeShape,
  OrnamentSymbolKind,
  ProfileBorderVariant,
};

export interface CosmeticBundleConfig {
  borderVariant: ProfileBorderVariant;
  borderLabel: string;
  levelStickerVariant: LevelStickerVariant;
  levelNumber: number;
  badgeLabel: string;
  rankTitle?: string;
  badgeShape: LevelBadgeShape;
  symbolLabel: string;
  symbolKind: OrnamentSymbolKind;
  primary: string;
  secondary: string;
  accent: string;
  fx: GraphicsFxConfig;
}

const GEEK_BUNDLES: Partial<Record<FrameVariant, Omit<CosmeticBundleConfig, 'fx'>>> = {
  'vigilia-gargula': {
    borderVariant: 'geek-vigilante',
    borderLabel: 'Borda Vigília Noir',
    levelStickerVariant: 'lvl-vigilante-95',
    levelNumber: 95,
    badgeLabel: 'NV 95',
    badgeShape: 'shield',
    symbolLabel: 'Farol da Vigília',
    symbolKind: 'bat',
    primary: '#94A3B8',
    secondary: '#F5D061',
    accent: '#0F172A',
  },
  'filho-do-sol': {
    borderVariant: 'geek-solar',
    borderLabel: 'Borda Cidadela Solar',
    levelStickerVariant: 'lvl-solar-99',
    levelNumber: 99,
    badgeLabel: 'NV 99',
    badgeShape: 'diamond',
    symbolLabel: 'Brasão Estelar',
    symbolKind: 'crystal',
    primary: '#38BDF8',
    secondary: '#F5D061',
    accent: '#DC2626',
  },
  'forca-cinetica': {
    borderVariant: 'geek-speedster',
    borderLabel: 'Borda Força Cinética',
    levelStickerVariant: 'lvl-cinetica-88',
    levelNumber: 88,
    badgeLabel: 'NV 88',
    badgeShape: 'crest',
    symbolLabel: 'Raio Temporal',
    symbolKind: 'bolt',
    primary: '#FACC15',
    secondary: '#E11D48',
    accent: '#FFFBEB',
  },
  'mago-santuario': {
    borderVariant: 'geek-arcane',
    borderLabel: 'Borda Santuário Arcano',
    levelStickerVariant: 'lvl-arcano-96',
    levelNumber: 96,
    badgeLabel: 'NV 96',
    badgeShape: 'seal',
    symbolLabel: 'Olho do Mago',
    symbolKind: 'eye',
    primary: '#F97316',
    secondary: '#10B981',
    accent: '#FDE68A',
  },
  'linhagem-omega': {
    borderVariant: 'geek-omega',
    borderLabel: 'Borda Protocolo Ômega',
    levelStickerVariant: 'lvl-omega-82',
    levelNumber: 82,
    badgeLabel: 'NV 82',
    badgeShape: 'hex',
    symbolLabel: 'Insígnia Ômega',
    symbolKind: 'star',
    primary: '#3B82F6',
    secondary: '#F5D061',
    accent: '#E11D48',
  },
  'armadura-centuriao': {
    borderVariant: 'geek-centurion',
    borderLabel: 'Borda Titânio Mark VII',
    levelStickerVariant: 'lvl-centuriao-94',
    levelNumber: 94,
    badgeLabel: 'NV 94',
    badgeShape: 'hex',
    symbolLabel: 'Núcleo Arc',
    symbolKind: 'reactor',
    primary: '#22D3EE',
    secondary: '#F5D061',
    accent: '#DC2626',
  },
  'simbionte-abissal': {
    borderVariant: 'geek-symbiote',
    borderLabel: 'Borda Matéria Negra',
    levelStickerVariant: 'lvl-simbionte-89',
    levelNumber: 89,
    badgeLabel: 'NV 89',
    badgeShape: 'symbiote-crest',
    symbolLabel: 'Gavinha Abissal',
    symbolKind: 'gem',
    primary: '#F8FAFC',
    secondary: '#94A3B8',
    accent: '#090A0F',
  },
  'trono-infinito': {
    borderVariant: 'geek-infinity',
    borderLabel: 'Borda Trono Cósmico',
    levelStickerVariant: 'lvl-infinito-100',
    levelNumber: 100,
    badgeLabel: 'NV 100',
    badgeShape: 'diamond',
    symbolLabel: 'Seis Relíquias',
    symbolKind: 'gem',
    primary: '#F5D061',
    secondary: '#A855F7',
    accent: '#22D3EE',
  },
  'soberano-abissalia': {
    borderVariant: 'geek-abyssal',
    borderLabel: 'Borda Abissália Real',
    levelStickerVariant: 'lvl-atlante-84',
    levelNumber: 84,
    badgeLabel: 'NV 84',
    badgeShape: 'trident-crest',
    symbolLabel: 'Tridente Real',
    symbolKind: 'trident',
    primary: '#10B981',
    secondary: '#F5D061',
    accent: '#A7F3D0',
  },
  'pacto-penumbra': {
    borderVariant: 'geek-penumbra',
    borderLabel: 'Borda Correntes Sombrias',
    levelStickerVariant: 'lvl-penumbra-93',
    levelNumber: 93,
    badgeLabel: 'NV 93',
    badgeShape: 'shield',
    symbolLabel: 'Elos da Penumbra',
    symbolKind: 'crown',
    primary: '#E11D48',
    secondary: '#E2E8F0',
    accent: '#1E293B',
  },
};

function getGeek20Bundle(frame: Geek20FrameVariant, fx: GraphicsFxConfig): CosmeticBundleConfig {
  const pack = GEEK20_PACK_BY_FRAME[frame];
  const [p, s, a] = pack.palette;
  switch (pack.archetype) {
    case 'vigilante':
      return {
        borderVariant: frame === 'cavaleiro-lunar' ? 'artemis-silver' : 'noir-tower',
        borderLabel: frame === 'cavaleiro-lunar' ? 'Borda Luar Sagrado' : 'Borda Torre do Morcego',
        levelStickerVariant: frame === 'cavaleiro-lunar' ? 'lvl-lunar-91' : 'lvl-vigilante-95',
        levelNumber: frame === 'cavaleiro-lunar' ? 91 : 95,
        badgeLabel: frame === 'cavaleiro-lunar' ? 'NV 91' : 'NV 95',
        rankTitle: frame === 'cavaleiro-lunar' ? 'Khonshu' : frame === 'capuz-escarlate' ? 'Escarlate' : 'Vigilante',
        badgeShape: 'shield',
        symbolLabel: pack.styleTag,
        symbolKind: frame === 'oraculo-da-torre' ? 'reactor' : 'bat',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'solar':
      return {
        borderVariant: 'krypton-bastion',
        borderLabel: 'Borda Bastião de Krypton',
        levelStickerVariant: 'lvl-solar-99',
        levelNumber: 99,
        badgeLabel: 'NV 99',
        rankTitle: frame === 'arauto-solar' ? 'Arauto' : 'Solar',
        badgeShape: 'diamond',
        symbolLabel: pack.styleTag,
        symbolKind: 'crystal',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'speedster':
      return {
        borderVariant: 'geek-speedster',
        borderLabel: 'Borda Força Cinética',
        levelStickerVariant: 'lvl-cinetica-88',
        levelNumber: 88,
        badgeLabel: 'NV 88',
        rankTitle: frame === 'impulso-quantico' ? 'Quântico' : 'Velocista',
        badgeShape: 'crest',
        symbolLabel: pack.styleTag,
        symbolKind: 'bolt',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'armor':
      return {
        borderVariant: 'geek-centurion',
        borderLabel: 'Borda Titânio Mark XL',
        levelStickerVariant: 'lvl-centuriao-94',
        levelNumber: 94,
        badgeLabel: 'NV 94',
        rankTitle: frame === 'armadura-colosso' ? 'Colosso' : frame === 'satelite-orbital' ? 'Orbital' : 'Titânio',
        badgeShape: 'hex',
        symbolLabel: pack.styleTag,
        symbolKind: 'reactor',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'arcane':
      return {
        borderVariant: frame === 'espelho-dimensional' ? 'mirror-dimension' : 'geek-arcane',
        borderLabel: frame === 'espelho-dimensional' ? 'Borda Dimensão Espelho' : 'Borda Santuário Arcano',
        levelStickerVariant: 'lvl-arcano-96',
        levelNumber: 96,
        badgeLabel: 'NV 96',
        rankTitle: frame === 'espelho-dimensional' ? 'Espelho' : frame === 'chama-faltine' ? 'Faltine' : 'Arcano',
        badgeShape: 'seal',
        symbolLabel: pack.styleTag,
        symbolKind: 'eye',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'symbiote':
      return {
        borderVariant: 'geek-symbiote',
        borderLabel: 'Borda Matéria Negra',
        levelStickerVariant: 'lvl-simbionte-89',
        levelNumber: 89,
        badgeLabel: 'NV 89',
        rankTitle: frame === 'carnificina-rubra' ? 'Carmesim' : 'Simbionte',
        badgeShape: 'symbiote-crest',
        symbolLabel: pack.styleTag,
        symbolKind: 'gem',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'cosmic':
      return {
        borderVariant: frame === 'fenix-sombria' ? 'phoenix-ember' : 'geek-infinity',
        borderLabel: frame === 'fenix-sombria' ? 'Borda Brasas da Fênix' : 'Borda Trono Cósmico',
        levelStickerVariant: frame === 'fenix-sombria' ? 'lvl-fenix-97' : 'lvl-infinito-100',
        levelNumber: frame === 'fenix-sombria' ? 97 : 100,
        badgeLabel: frame === 'fenix-sombria' ? 'NV 97' : 'NV 100',
        rankTitle: frame === 'fenix-sombria' ? 'Fênix' : frame === 'sentinela-nova' ? 'Nova' : 'Cósmico',
        badgeShape: 'diamond',
        symbolLabel: pack.styleTag,
        symbolKind: 'star',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
    case 'atlante':
      return {
        borderVariant: 'geek-abyssal',
        borderLabel: 'Borda Abissália Real',
        levelStickerVariant: 'lvl-atlante-84',
        levelNumber: 84,
        badgeLabel: 'NV 84',
        rankTitle: frame === 'coroa-das-mares' ? 'Abissal' : 'Atlante',
        badgeShape: 'trident-crest',
        symbolLabel: pack.styleTag,
        symbolKind: 'trident',
        primary: p,
        secondary: s,
        accent: a,
        fx,
      };
  }
}

export function getCosmeticBundleForFrame(
  frame: FrameVariant,
  rarity?: Rarity,
  niche?: NicheKey
): CosmeticBundleConfig {
  const resolved = resolveBundleWithoutRank(frame, rarity, niche);
  if (resolved.rankTitle) return resolved;
  const spec = LEVEL_STICKER_SPEC_MAP[resolved.levelStickerVariant];
  return {
    ...resolved,
    rankTitle: spec?.rankTitle ?? 'Lenda',
  };
}

function resolveBundleWithoutRank(
  frame: FrameVariant,
  rarity?: Rarity,
  niche?: NicheKey
): CosmeticBundleConfig {
  const fx = getFrameFxConfig(frame);
  const geek = GEEK_BUNDLES[frame];
  if (geek) return { ...geek, fx };

  if (frame in GEEK20_PACK_BY_FRAME) {
    return getGeek20Bundle(frame as Geek20FrameVariant, fx);
  }

  if (
    frame === 'cyber-oraculo' ||
    frame === 'neko-cyber' ||
    frame === 'nucleo-quantico' ||
    frame === 'glitch-arcade' ||
    frame === 'mecha-titan' ||
    frame === 'matrix-esmeralda' ||
    frame === 'synthwave-retro' ||
    frame === 'valquiria-laser' ||
    frame === 'ranked-mestre' ||
    frame === 'overclock-rubi' ||
    niche === 'Gamer & Tech'
  ) {
    const lvl = frame === 'ranked-mestre' ? 95 : frame === 'nucleo-quantico' ? 92 : 88;
    return {
      borderVariant: frame === 'synthwave-retro' ? 'synthwave-grid' : frame === 'matrix-esmeralda' ? 'quantum-matrix' : 'cyber-hud',
      borderLabel: frame === 'synthwave-retro' ? 'Borda Synthwave 84' : 'Borda HUD Tática',
      levelStickerVariant: frame === 'ranked-mestre' ? 'lvl-ranked-95' : 'lvl-cyber-88',
      levelNumber: lvl,
      badgeLabel: `NV ${lvl}`,
      badgeShape: frame === 'ranked-mestre' ? 'diamond' : 'hex',
      symbolLabel: 'Núcleo Quântico',
      symbolKind: 'reactor',
      primary: '#22D3EE',
      secondary: '#F5D061',
      accent: '#A855F7',
      fx,
    };
  }

  if (
    frame === 'noite-imperial' ||
    frame === 'rosa-gotica' ||
    frame === 'asas-de-morcego' ||
    frame === 'trono-de-hades' ||
    frame === 'corvo-sombrio' ||
    frame === 'eclipse-carmesim' ||
    frame === 'vampiro-nobre' ||
    frame === 'bruxa-astral' ||
    frame === 'espectro-prateado' ||
    frame === 'corrente-abissal' ||
    niche === 'Noturno & Gótico'
  ) {
    return {
      borderVariant: frame === 'eclipse-carmesim' ? 'crimson-eclipse' : frame === 'bruxa-astral' ? 'astral-witch' : 'gothic-thorns',
      borderLabel: frame === 'eclipse-carmesim' ? 'Borda Eclipse Carmesim' : 'Borda Filigrana Noturna',
      levelStickerVariant: frame === 'eclipse-carmesim' ? 'lvl-eclipse-86' : 'lvl-hades-90',
      levelNumber: frame === 'eclipse-carmesim' ? 86 : 90,
      badgeLabel: frame === 'eclipse-carmesim' ? 'NV 86' : 'NV 90',
      badgeShape: 'shield',
      symbolLabel: 'Rosa & Espinhos',
      symbolKind: 'gem',
      primary: '#E11D48',
      secondary: '#F5D061',
      accent: '#CBD5E1',
      fx,
    };
  }

  if (
    frame === 'borboletas-de-luz' ||
    frame === 'doce-cerejeira' ||
    frame === 'gatinho-kawaii' ||
    frame === 'nuvem-algodao' ||
    frame === 'morango-doce' ||
    frame === 'fada-dos-sonhos' ||
    frame === 'ursinho-mel' ||
    frame === 'laco-de-perola' ||
    frame === 'chuvinha-de-estrelas' ||
    niche === 'App Clássico & Fofo'
  ) {
    return {
      borderVariant: frame === 'doce-cerejeira' ? 'sakura-ribbon' : 'kawaii-pearl',
      borderLabel: frame === 'doce-cerejeira' ? 'Borda Laço de Cerejeira' : 'Borda Pérola & Luz',
      levelStickerVariant: frame === 'borboletas-de-luz' ? 'lvl-fada-55' : frame === 'gatinho-kawaii' ? 'lvl-kawaii-30' : 'lvl-sakura-45',
      levelNumber: frame === 'borboletas-de-luz' ? 55 : frame === 'gatinho-kawaii' ? 30 : 45,
      badgeLabel: frame === 'borboletas-de-luz' ? 'NV 55' : frame === 'gatinho-kawaii' ? 'NV 30' : 'NV 45',
      badgeShape: 'star-charm',
      symbolLabel: frame === 'borboletas-de-luz' ? 'Borboleta Etérea' : 'Estrela Pérola',
      symbolKind: frame === 'borboletas-de-luz' ? 'butterfly' : 'star',
      primary: '#F9A8D4',
      secondary: '#BAE6FD',
      accent: '#FFFBEB',
      fx,
    };
  }

  if (
    frame === 'folha-esmeralda' ||
    frame === 'mar-de-poseidon' ||
    frame === 'flor-de-lotus' ||
    frame === 'coral-abissal' ||
    frame === 'bosque-elfico' ||
    frame === 'concha-sereia' ||
    frame === 'girassol-radiante' ||
    frame === 'cristal-glacial' ||
    frame === 'orquidea-real' ||
    frame === 'bambu-sereno' ||
    niche === 'Botânico & Oceânico'
  ) {
    return {
      borderVariant: frame === 'cristal-glacial' ? 'glacial-prism' : frame === 'coral-abissal' ? 'coral-lagoon' : 'botanical-vine',
      borderLabel: frame === 'cristal-glacial' ? 'Borda Prisma Glacial' : 'Borda Botânica & Oceano',
      levelStickerVariant: frame === 'mar-de-poseidon' ? 'lvl-atlante-84' : 'lvl-lotus-60',
      levelNumber: frame === 'mar-de-poseidon' ? 84 : 60,
      badgeLabel: frame === 'mar-de-poseidon' ? 'NV 84' : 'NV 60',
      badgeShape: frame === 'mar-de-poseidon' ? 'trident-crest' : 'seal',
      symbolLabel: frame === 'mar-de-poseidon' ? 'Tridente Celeste' : 'Folha Esmeralda',
      symbolKind: frame === 'mar-de-poseidon' ? 'trident' : 'crystal',
      primary: '#10B981',
      secondary: '#38BDF8',
      accent: '#F5D061',
      fx,
    };
  }

  if (frame === 'sinfonia-estelar' || frame === 'nevoa-roxa') {
    return {
      borderVariant: 'velvet-cloud',
      borderLabel: 'Borda Melodia Estelar',
      levelStickerVariant: 'lvl-perola-65',
      levelNumber: 65,
      badgeLabel: 'NV 65',
      badgeShape: 'crest',
      symbolLabel: frame === 'sinfonia-estelar' ? 'Nota Sinfônica' : 'Cristal Ametista',
      symbolKind: frame === 'sinfonia-estelar' ? 'note' : 'crystal',
      primary: '#A78BFA',
      secondary: '#F5D061',
      accent: '#DDD6FE',
      fx,
    };
  }

  if (frame === 'marmore-do-olimpo' || frame === 'elmo-de-atena' || frame === 'luar-de-artemis') {
    return {
      borderVariant: frame === 'luar-de-artemis' ? 'artemis-silver' : 'olympus-meander',
      borderLabel: frame === 'luar-de-artemis' ? 'Borda Luar de Ártemis' : 'Borda Meandro Olímpico',
      levelStickerVariant: frame === 'luar-de-artemis' ? 'lvl-artemis-75' : 'lvl-olimpo-85',
      levelNumber: frame === 'luar-de-artemis' ? 75 : 85,
      badgeLabel: frame === 'luar-de-artemis' ? 'NV 75' : 'NV 85',
      badgeShape: 'diamond',
      symbolLabel: 'Safira do Olimpo',
      symbolKind: 'crystal',
      primary: '#93C5FD',
      secondary: '#D4AF37',
      accent: '#E2E8F0',
      fx,
    };
  }

  const defaultLvl = frame === 'coroa-de-apolo' ? 99 : rarity === 'Mítico' ? 92 : 90;
  return {
    borderVariant: frame === 'escudo-espartano' ? 'spartan-bronze' : 'imperial-laurel',
    borderLabel: frame === 'escudo-espartano' ? 'Borda Escudo Espartano' : 'Borda Louros Imperiais',
    levelStickerVariant: frame === 'escudo-espartano' ? 'lvl-esparta-80' : 'lvl-apolo-99',
    levelNumber: defaultLvl,
    badgeLabel: `NV ${defaultLvl}`,
    badgeShape: frame === 'escudo-espartano' ? 'shield' : 'seal',
    symbolLabel: 'Louro & Sol',
    symbolKind: 'laurel',
    primary: '#F5D061',
    secondary: '#D4AF37',
    accent: '#FFF3C4',
    fx,
  };
}

export function getCosmeticBundleForItem(
  item: CatalogItem,
  fallbackFrame: FrameVariant = 'coroa-de-apolo'
): CosmeticBundleConfig {
  if (item.borderVariant) {
    const spec = PROFILE_BORDER_SPEC_MAP[item.borderVariant];
    const base = getCosmeticBundleForFrame(fallbackFrame, item.rarity, item.niche);
    return {
      ...base,
      borderVariant: item.borderVariant,
      borderLabel: spec.title,
      primary: spec.primary,
      secondary: spec.secondary,
      accent: spec.accent,
      symbolKind: spec.symbolKind,
      symbolLabel: spec.styleTag,
    };
  }

  if (item.levelStickerVariant) {
    const spec = LEVEL_STICKER_SPEC_MAP[item.levelStickerVariant];
    const base = getCosmeticBundleForFrame(fallbackFrame, item.rarity, item.niche);
    return {
      ...base,
      levelStickerVariant: item.levelStickerVariant,
      levelNumber: spec.levelNumber,
      badgeLabel: `NV ${spec.levelNumber}`,
      rankTitle: spec.rankTitle,
      badgeShape: spec.shape,
      primary: spec.primary,
      secondary: spec.secondary,
      accent: spec.accent,
      symbolKind: spec.symbolKind,
      symbolLabel: spec.styleTag,
    };
  }

  const frameToUse = item.frameVariant ?? inferFrameFromItem(item, fallbackFrame);
  return getCosmeticBundleForFrame(frameToUse, item.rarity, item.niche);
}

function inferFrameFromItem(item: CatalogItem, fallbackFrame: FrameVariant): FrameVariant {
  if (item.niche === 'Expansão Geek') {
    const match = Object.values(GEEK20_PACK_BY_FRAME).find(
      (p) => p.bubbleVariant === item.bubbleVariant || p.bannerVariant === item.bannerVariant
    );
    if (match) return match.frameVariant;
    return 'guardiao-krypton';
  }
  if (item.niche === 'Heróis & Multiverso') {
    if (item.bubbleVariant === 'sinal-noturno' || item.bannerVariant === 'distrito-penumbra' || item.stickerVariant === 'sinal-morcego') return 'vigilia-gargula';
    if (item.bubbleVariant === 'cristal-fortaleza' || item.bannerVariant === 'cidadela-solar') return 'filho-do-sol';
    if (item.bubbleVariant === 'pulso-velocista' || item.bannerVariant === 'corredor-temporal' || item.stickerVariant === 'martelo-trovao') return 'forca-cinetica';
    if (item.bubbleVariant === 'mandala-arcana' || item.bannerVariant === 'santuario-supremo' || item.stickerVariant === 'olho-arcano') return 'mago-santuario';
    if (item.bubbleVariant === 'protocolo-mutante' || item.bannerVariant === 'instituto-omega' || item.stickerVariant === 'garras-titanio') return 'linhagem-omega';
    if (item.bubbleVariant === 'reator-tatico' || item.bannerVariant === 'hangar-mark-vii' || item.stickerVariant === 'reator-arco') return 'armadura-centuriao';
    if (item.bubbleVariant === 'manto-simbionte' || item.bannerVariant === 'abismo-simbiotico' || item.stickerVariant === 'simbionte-olhos') return 'simbionte-abissal';
    if (item.bubbleVariant === 'decreto-cosmico' || item.bannerVariant === 'observatorio-multiversal' || item.stickerVariant === 'manopla-reliquias') return 'trono-infinito';
    if (item.bubbleVariant === 'juramento-abissal' || item.bannerVariant === 'trono-abissalia' || item.stickerVariant === 'anel-esmeralda') return 'soberano-abissalia';
    if (item.bubbleVariant === 'codigo-penumbra' || item.bannerVariant === 'beco-redencao' || item.stickerVariant === 'laco-verdade') return 'pacto-penumbra';
    return 'trono-infinito';
  }
  return fallbackFrame;
}

export const PROFILE_BORDER_LABELS: Record<ProfileBorderVariant, string> = Object.fromEntries(
  PROFILE_BORDER_SPECS.map((s) => [s.variant, s.title.replace('Borda ', '')])
) as Record<ProfileBorderVariant, string>;
