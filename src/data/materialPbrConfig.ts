import {
  BubbleVariant,
  FrameVariant,
  ProfileBorderVariant,
  Rarity,
} from './catalogTypes';
import { GEEK20_PACK_BY_BUBBLE, GEEK20_PACK_BY_FRAME, Geek20BubbleVariant, Geek20FrameVariant } from './catalogGeekExpansion20';

export type MaterialSurfaceId =
  | 'gold-polished'
  | 'chrome-silver'
  | 'obsidian-forged'
  | 'sapphire-prism'
  | 'crimson-velvet'
  | 'emerald-jade'
  | 'quantum-plasma'
  | 'abyssal-bio'
  | 'sakura-pearl'
  | 'void-symbiote';

export interface PbrMaterialSpec {
  id: MaterialSurfaceId;
  label: string;
  ior: number;
  roughness: number;
  metallic: number;
  fresnelPower: number;
  specularTint: string;
  fresnelRim: string;
  bevelShadow: string;
  conicStops: [string, string, string, string];
  glassOpacity: number;
}

export const PBR_MATERIAL_LIBRARY: Record<MaterialSurfaceId, PbrMaterialSpec> = {
  'gold-polished': {
    id: 'gold-polished',
    label: 'Ouro Polido Imperial',
    ior: 0.47,
    roughness: 0.14,
    metallic: 0.96,
    fresnelPower: 3.4,
    specularTint: '#FFFBEB',
    fresnelRim: 'rgba(245, 208, 97, 0.55)',
    bevelShadow: 'rgba(120, 86, 9, 0.72)',
    conicStops: ['#FFF3C4', '#D4AF37', '#785609', '#F5D061'],
    glassOpacity: 0.22,
  },
  'chrome-silver': {
    id: 'chrome-silver',
    label: 'Prata Cromada Lunar',
    ior: 0.18,
    roughness: 0.11,
    metallic: 0.98,
    fresnelPower: 3.8,
    specularTint: '#FFFFFF',
    fresnelRim: 'rgba(226, 232, 240, 0.52)',
    bevelShadow: 'rgba(51, 65, 85, 0.75)',
    conicStops: ['#FFFFFF', '#BAE6FD', '#475569', '#E2E8F0'],
    glassOpacity: 0.2,
  },
  'obsidian-forged': {
    id: 'obsidian-forged',
    label: 'Obsidiana Forjada',
    ior: 1.54,
    roughness: 0.22,
    metallic: 0.68,
    fresnelPower: 4.5,
    specularTint: '#F5D061',
    fresnelRim: 'rgba(148, 163, 184, 0.44)',
    bevelShadow: 'rgba(2, 6, 23, 0.92)',
    conicStops: ['#94A3B8', '#1E293B', '#090B10', '#F5D061'],
    glassOpacity: 0.16,
  },
  'sapphire-prism': {
    id: 'sapphire-prism',
    label: 'Safira & Cristal',
    ior: 1.77,
    roughness: 0.08,
    metallic: 0.28,
    fresnelPower: 5.2,
    specularTint: '#E0F2FE',
    fresnelRim: 'rgba(56, 189, 248, 0.58)',
    bevelShadow: 'rgba(23, 37, 84, 0.8)',
    conicStops: ['#E0F2FE', '#38BDF8', '#1D4ED8', '#F5D061'],
    glassOpacity: 0.28,
  },
  'crimson-velvet': {
    id: 'crimson-velvet',
    label: 'Rubi & Veludo Carmesim',
    ior: 1.76,
    roughness: 0.19,
    metallic: 0.54,
    fresnelPower: 4.1,
    specularTint: '#FDA4AF',
    fresnelRim: 'rgba(225, 29, 72, 0.55)',
    bevelShadow: 'rgba(76, 5, 25, 0.85)',
    conicStops: ['#FFF1F2', '#E11D48', '#4C0519', '#F5D061'],
    glassOpacity: 0.21,
  },
  'emerald-jade': {
    id: 'emerald-jade',
    label: 'Esmeralda & Jade',
    ior: 1.58,
    roughness: 0.15,
    metallic: 0.36,
    fresnelPower: 4.6,
    specularTint: '#D1FAE5',
    fresnelRim: 'rgba(16, 185, 129, 0.52)',
    bevelShadow: 'rgba(6, 78, 59, 0.82)',
    conicStops: ['#ECFDF5', '#10B981', '#064E3B', '#F5D061'],
    glassOpacity: 0.24,
  },
  'quantum-plasma': {
    id: 'quantum-plasma',
    label: 'Plasma Quântico & HUD',
    ior: 1.33,
    roughness: 0.09,
    metallic: 0.72,
    fresnelPower: 4.9,
    specularTint: '#ECFEFF',
    fresnelRim: 'rgba(34, 211, 238, 0.62)',
    bevelShadow: 'rgba(14, 116, 144, 0.8)',
    conicStops: ['#ECFEFF', '#22D3EE', '#A855F7', '#FACC15'],
    glassOpacity: 0.26,
  },
  'abyssal-bio': {
    id: 'abyssal-bio',
    label: 'Oricalco & Bioluminescência',
    ior: 1.49,
    roughness: 0.13,
    metallic: 0.64,
    fresnelPower: 4.4,
    specularTint: '#CCFBF1',
    fresnelRim: 'rgba(20, 184, 166, 0.56)',
    bevelShadow: 'rgba(15, 23, 42, 0.85)',
    conicStops: ['#CCFBF1', '#06B6D4', '#0F766E', '#F5D061'],
    glassOpacity: 0.25,
  },
  'sakura-pearl': {
    id: 'sakura-pearl',
    label: 'Madrepérola & Quartzo Rosé',
    ior: 1.55,
    roughness: 0.12,
    metallic: 0.24,
    fresnelPower: 4.2,
    specularTint: '#FFF1F2',
    fresnelRim: 'rgba(249, 168, 212, 0.52)',
    bevelShadow: 'rgba(131, 24, 67, 0.65)',
    conicStops: ['#FFFBEB', '#F9A8D4', '#A78BFA', '#FCE7F3'],
    glassOpacity: 0.27,
  },
  'void-symbiote': {
    id: 'void-symbiote',
    label: 'Simbionte & Matéria Escura',
    ior: 1.62,
    roughness: 0.18,
    metallic: 0.48,
    fresnelPower: 5.4,
    specularTint: '#F8FAFC',
    fresnelRim: 'rgba(226, 232, 240, 0.48)',
    bevelShadow: 'rgba(0, 0, 0, 0.95)',
    conicStops: ['#F8FAFC', '#475569', '#050608', '#E11D48'],
    glassOpacity: 0.19,
  },
};

export function getFrameMaterialPbr(variant: FrameVariant): PbrMaterialSpec {
  if (variant in GEEK20_PACK_BY_FRAME) {
    const pack = GEEK20_PACK_BY_FRAME[variant as Geek20FrameVariant];
    switch (pack.archetype) {
      case 'vigilante':
        return variant === 'capuz-escarlate'
          ? PBR_MATERIAL_LIBRARY['crimson-velvet']
          : variant === 'oraculo-da-torre'
            ? PBR_MATERIAL_LIBRARY['quantum-plasma']
            : PBR_MATERIAL_LIBRARY['obsidian-forged'];
      case 'solar':
        return variant === 'guardiao-krypton'
          ? PBR_MATERIAL_LIBRARY['sapphire-prism']
          : PBR_MATERIAL_LIBRARY['gold-polished'];
      case 'speedster':
        return PBR_MATERIAL_LIBRARY['quantum-plasma'];
      case 'armor':
        return variant === 'protocolo-titanio'
          ? PBR_MATERIAL_LIBRARY['chrome-silver']
          : PBR_MATERIAL_LIBRARY['quantum-plasma'];
      case 'arcane':
        return variant === 'espelho-dimensional'
          ? PBR_MATERIAL_LIBRARY['sapphire-prism']
          : PBR_MATERIAL_LIBRARY['crimson-velvet'];
      case 'symbiote':
        return PBR_MATERIAL_LIBRARY['void-symbiote'];
      case 'cosmic':
        return PBR_MATERIAL_LIBRARY['gold-polished'];
      case 'atlante':
        return PBR_MATERIAL_LIBRARY['abyssal-bio'];
    }
  }

  switch (variant) {
    case 'coroa-de-apolo':
    case 'sol-de-ouro':
    case 'forja-de-hefesto':
    case 'escudo-espartano':
    case 'asas-de-hermes':
    case 'chamas-de-hestia':
    case 'filho-do-sol':
    case 'trono-infinito':
      return PBR_MATERIAL_LIBRARY['gold-polished'];

    case 'luar-de-artemis':
    case 'espectro-prateado':
    case 'vigilia-gargula':
    case 'borboletas-de-luz':
      return PBR_MATERIAL_LIBRARY['chrome-silver'];

    case 'marmore-do-olimpo':
    case 'elmo-de-atena':
    case 'cristal-glacial':
    case 'linhagem-omega':
      return PBR_MATERIAL_LIBRARY['sapphire-prism'];

    case 'noite-imperial':
    case 'rosa-gotica':
    case 'eclipse-carmesim':
    case 'vampiro-nobre':
    case 'forca-cinetica':
    case 'pacto-penumbra':
    case 'mago-santuario':
      return PBR_MATERIAL_LIBRARY['crimson-velvet'];

    case 'folha-esmeralda':
    case 'flor-de-lotus':
    case 'bosque-elfico':
    case 'bambu-sereno':
    case 'soberano-abissalia':
      return PBR_MATERIAL_LIBRARY['emerald-jade'];

    case 'cyber-oraculo':
    case 'neko-cyber':
    case 'nucleo-quantico':
    case 'glitch-arcade':
    case 'mecha-titan':
    case 'matrix-esmeralda':
    case 'synthwave-retro':
    case 'valquiria-laser':
    case 'ranked-mestre':
    case 'overclock-rubi':
    case 'armadura-centuriao':
      return PBR_MATERIAL_LIBRARY['quantum-plasma'];

    case 'mar-de-poseidon':
    case 'coral-abissal':
    case 'concha-sereia':
      return PBR_MATERIAL_LIBRARY['abyssal-bio'];

    case 'doce-cerejeira':
    case 'gatinho-kawaii':
    case 'nuvem-algodao':
    case 'morango-doce':
    case 'fada-dos-sonhos':
    case 'ursinho-mel':
    case 'laco-de-perola':
    case 'chuvinha-de-estrelas':
    case 'sinfonia-estelar':
    case 'girassol-radiante':
    case 'orquidea-real':
      return PBR_MATERIAL_LIBRARY['sakura-pearl'];

    case 'simbionte-abissal':
    case 'asas-de-morcego':
    case 'trono-de-hades':
    case 'corvo-sombrio':
    case 'bruxa-astral':
    case 'corrente-abissal':
    case 'nevoa-roxa':
      return PBR_MATERIAL_LIBRARY['void-symbiote'];

    default:
      return PBR_MATERIAL_LIBRARY['gold-polished'];
  }
}

export function getBorderMaterialPbr(variant: ProfileBorderVariant): PbrMaterialSpec {
  switch (variant) {
    case 'imperial-laurel':
    case 'spartan-bronze':
    case 'geek-solar':
    case 'geek-infinity':
      return PBR_MATERIAL_LIBRARY['gold-polished'];
    case 'artemis-silver':
    case 'krypton-bastion':
    case 'olympus-meander':
    case 'glacial-prism':
    case 'mirror-dimension':
      return variant === 'artemis-silver'
        ? PBR_MATERIAL_LIBRARY['chrome-silver']
        : PBR_MATERIAL_LIBRARY['sapphire-prism'];
    case 'cyber-hud':
    case 'geek-centurion':
    case 'geek-omega':
    case 'quantum-matrix':
    case 'synthwave-grid':
    case 'geek-speedster':
      return PBR_MATERIAL_LIBRARY['quantum-plasma'];
    case 'gothic-thorns':
    case 'crimson-eclipse':
    case 'geek-arcane':
    case 'phoenix-ember':
    case 'geek-penumbra':
      return PBR_MATERIAL_LIBRARY['crimson-velvet'];
    case 'botanical-vine':
      return PBR_MATERIAL_LIBRARY['emerald-jade'];
    case 'coral-lagoon':
    case 'geek-abyssal':
      return PBR_MATERIAL_LIBRARY['abyssal-bio'];
    case 'kawaii-pearl':
    case 'sakura-ribbon':
    case 'velvet-cloud':
      return PBR_MATERIAL_LIBRARY['sakura-pearl'];
    case 'geek-symbiote':
    case 'astral-witch':
      return PBR_MATERIAL_LIBRARY['void-symbiote'];
    case 'geek-vigilante':
    case 'noir-tower':
    default:
      return PBR_MATERIAL_LIBRARY['obsidian-forged'];
  }
}

export function getBubbleMaterialPbr(variant: BubbleVariant): PbrMaterialSpec {
  if (variant in GEEK20_PACK_BY_BUBBLE) {
    const pack = GEEK20_PACK_BY_BUBBLE[variant as Geek20BubbleVariant];
    return getFrameMaterialPbr(pack.frameVariant);
  }
  switch (variant) {
    case 'edito-de-apolo':
    case 'laurel-vitoria':
    case 'caduceu-dourado':
    case 'cristal-fortaleza':
    case 'decreto-cosmico':
      return PBR_MATERIAL_LIBRARY['gold-polished'];
    case 'pilar-do-olimpo':
    case 'arco-de-artemis':
    case 'agora-marmore':
    case 'asas-de-cristal':
    case 'geada-cristal':
      return PBR_MATERIAL_LIBRARY['sapphire-prism'];
    case 'circuito-gamer':
    case 'hud-neko':
    case 'plasma-core':
    case 'pixel-glitch':
    case 'blindagem-mecha':
    case 'codigo-matrix':
    case 'vapor-synthwave':
    case 'visor-valquiria':
    case 'badge-diamante':
    case 'overclock-nitro':
    case 'reator-tatico':
    case 'pulso-velocista':
    case 'protocolo-mutante':
      return PBR_MATERIAL_LIBRARY['quantum-plasma'];
    case 'onda-celeste':
    case 'recife-luminoso':
    case 'canto-sereia':
    case 'juramento-abissal':
      return PBR_MATERIAL_LIBRARY['abyssal-bio'];
    case 'trevo-botanico':
    case 'laguna-lotus':
    case 'clareira-elfica':
    case 'jardim-bambu':
      return PBR_MATERIAL_LIBRARY['emerald-jade'];
    case 'nuvem-sakura':
    case 'miau-pastel':
    case 'algodao-doce':
    case 'chantilly-morango':
    case 'po-de-fada':
    case 'cetim-perolado':
    case 'estrela-bebe':
    case 'nebulosa-sonora':
      return PBR_MATERIAL_LIBRARY['sakura-pearl'];
    case 'manto-simbionte':
    case 'grimorio-bruxa':
    case 'pena-corvo':
      return PBR_MATERIAL_LIBRARY['void-symbiote'];
    default:
      return PBR_MATERIAL_LIBRARY['crimson-velvet'];
  }
}

export function getRarityGlowOpacity(rarity: Rarity): number {
  switch (rarity) {
    case 'Mítico':
      return 0.92;
    case 'Lendário':
      return 0.78;
    case 'Épico':
      return 0.62;
    case 'Exclusivo':
      return 0.56;
  }
}
