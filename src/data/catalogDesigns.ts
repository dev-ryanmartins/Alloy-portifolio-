import { BannerVariant, BubbleVariant, FrameVariant } from './catalogTypes';
import type {
  GeekBannerVariant,
  GeekBubbleVariant,
  GeekFrameVariant,
} from './catalogGeekItems';
import type {
  Geek20BannerVariant,
  Geek20BubbleVariant,
  Geek20FrameVariant,
} from './catalogGeekExpansion20';

export type FrameRimStyle =
  | 'double-ring'
  | 'octagon-hud'
  | 'scallop-petal'
  | 'spiked-crown'
  | 'meander-band'
  | 'pearl-beads'
  | 'rune-ring'
  | 'velvet-shield';

export type FrameMotif =
  | 'laurel'
  | 'wings'
  | 'butterflies'
  | 'sakura'
  | 'thorns'
  | 'crystals'
  | 'flames'
  | 'stars'
  | 'leaves'
  | 'waves'
  | 'gears'
  | 'hearts'
  | 'cat-ears'
  | 'halo'
  | 'feathers'
  | 'bat-wings';

export type FrameCrown =
  | 'sun'
  | 'gem'
  | 'crescent'
  | 'trident'
  | 'crown'
  | 'ribbon'
  | 'rose'
  | 'visor'
  | 'owl'
  | 'lotus'
  | 'halo'
  | 'star';

export interface FrameDesignSpec {
  rim: FrameRimStyle;
  motif: FrameMotif;
  crown: FrameCrown;
  primary: string;
  secondary: string;
  accent: string;
  innerBg: string;
  aura: string;
}

export type ExtraFrameVariant = Exclude<
  FrameVariant,
  | GeekFrameVariant
  | Geek20FrameVariant
  | 'coroa-de-apolo'
  | 'marmore-do-olimpo'
  | 'noite-imperial'
  | 'borboletas-de-luz'
  | 'sinfonia-estelar'
  | 'nevoa-roxa'
  | 'folha-esmeralda'
  | 'cyber-oraculo'
  | 'doce-cerejeira'
  | 'rosa-gotica'
  | 'mar-de-poseidon'
  | 'sol-de-ouro'
>;

export const EXTRA_FRAME_DESIGNS: Record<ExtraFrameVariant, FrameDesignSpec> = {
  // Greco-Romano (+6)
  'luar-de-artemis': {
    rim: 'double-ring',
    motif: 'stars',
    crown: 'crescent',
    primary: '#E2E8F0',
    secondary: '#93C5FD',
    accent: '#F5D061',
    innerBg: 'linear-gradient(145deg, #172033 0%, #0A0E17 100%)',
    aura: 'rgba(147,197,253,0.36)',
  },
  'forja-de-hefesto': {
    rim: 'spiked-crown',
    motif: 'gears',
    crown: 'sun',
    primary: '#EA580C',
    secondary: '#D4AF37',
    accent: '#FDE047',
    innerBg: 'linear-gradient(145deg, #2A140B 0%, #0D0908 100%)',
    aura: 'rgba(234,88,12,0.38)',
  },
  'elmo-de-atena': {
    rim: 'meander-band',
    motif: 'feathers',
    crown: 'owl',
    primary: '#D4AF37',
    secondary: '#3B82F6',
    accent: '#FFF3C4',
    innerBg: 'linear-gradient(145deg, #1B2336 0%, #0B0E17 100%)',
    aura: 'rgba(212,175,55,0.35)',
  },
  'asas-de-hermes': {
    rim: 'double-ring',
    motif: 'wings',
    crown: 'halo',
    primary: '#F5D061',
    secondary: '#E2E8F0',
    accent: '#38BDF8',
    innerBg: 'linear-gradient(145deg, #1F1D18 0%, #0C0E14 100%)',
    aura: 'rgba(245,208,97,0.36)',
  },
  'escudo-espartano': {
    rim: 'velvet-shield',
    motif: 'laurel',
    crown: 'crown',
    primary: '#B45309',
    secondary: '#BE123C',
    accent: '#F5D061',
    innerBg: 'linear-gradient(145deg, #291215 0%, #0B0B0F 100%)',
    aura: 'rgba(190,18,60,0.36)',
  },
  'chamas-de-hestia': {
    rim: 'scallop-petal',
    motif: 'flames',
    crown: 'sun',
    primary: '#F59E0B',
    secondary: '#FB7185',
    accent: '#FEF3C4',
    innerBg: 'linear-gradient(145deg, #2B170D 0%, #100A09 100%)',
    aura: 'rgba(245,158,11,0.4)',
  },

  // App Clássico & Fofo (+7)
  'gatinho-kawaii': {
    rim: 'pearl-beads',
    motif: 'cat-ears',
    crown: 'ribbon',
    primary: '#F9A8D4',
    secondary: '#FFF1F2',
    accent: '#FDE047',
    innerBg: 'linear-gradient(145deg, #311A28 0%, #140D13 100%)',
    aura: 'rgba(249,168,212,0.4)',
  },
  'nuvem-algodao': {
    rim: 'scallop-petal',
    motif: 'stars',
    crown: 'halo',
    primary: '#BAE6FD',
    secondary: '#FBCFE8',
    accent: '#FFFFFF',
    innerBg: 'linear-gradient(145deg, #1C273D 0%, #0F1523 100%)',
    aura: 'rgba(186,230,253,0.4)',
  },
  'morango-doce': {
    rim: 'pearl-beads',
    motif: 'hearts',
    crown: 'ribbon',
    primary: '#FB7185',
    secondary: '#FFF1F2',
    accent: '#4ADE80',
    innerBg: 'linear-gradient(145deg, #33131E 0%, #14090E 100%)',
    aura: 'rgba(251,113,133,0.4)',
  },
  'fada-dos-sonhos': {
    rim: 'double-ring',
    motif: 'butterflies',
    crown: 'star',
    primary: '#DDD6FE',
    secondary: '#F9A8D4',
    accent: '#FEF08A',
    innerBg: 'linear-gradient(145deg, #261C42 0%, #100D1E 100%)',
    aura: 'rgba(196,181,253,0.42)',
  },
  'ursinho-mel': {
    rim: 'scallop-petal',
    motif: 'cat-ears',
    crown: 'crown',
    primary: '#FBBF24',
    secondary: '#FEF3C7',
    accent: '#FB923C',
    innerBg: 'linear-gradient(145deg, #2D1E0E 0%, #140E08 100%)',
    aura: 'rgba(251,191,36,0.38)',
  },
  'laco-de-perola': {
    rim: 'pearl-beads',
    motif: 'hearts',
    crown: 'ribbon',
    primary: '#F8FAFC',
    secondary: '#FDA4AF',
    accent: '#F5D061',
    innerBg: 'linear-gradient(145deg, #281B24 0%, #120D11 100%)',
    aura: 'rgba(248,250,252,0.34)',
  },
  'chuvinha-de-estrelas': {
    rim: 'double-ring',
    motif: 'stars',
    crown: 'star',
    primary: '#7DD3FC',
    secondary: '#FDE047',
    accent: '#E0F2FE',
    innerBg: 'linear-gradient(145deg, #13243B 0%, #09111E 100%)',
    aura: 'rgba(125,211,252,0.38)',
  },

  // Gamer & Tech (+9)
  'neko-cyber': {
    rim: 'octagon-hud',
    motif: 'cat-ears',
    crown: 'visor',
    primary: '#EC4899',
    secondary: '#22D3EE',
    accent: '#F8FAFC',
    innerBg: 'linear-gradient(145deg, #21102B 0%, #090C16 100%)',
    aura: 'rgba(236,72,153,0.42)',
  },
  'nucleo-quantico': {
    rim: 'octagon-hud',
    motif: 'crystals',
    crown: 'visor',
    primary: '#38BDF8',
    secondary: '#818CF8',
    accent: '#E0F2FE',
    innerBg: 'linear-gradient(145deg, #0D1E3A 0%, #060B16 100%)',
    aura: 'rgba(56,189,248,0.42)',
  },
  'glitch-arcade': {
    rim: 'octagon-hud',
    motif: 'stars',
    crown: 'visor',
    primary: '#4ADE80',
    secondary: '#E879F9',
    accent: '#22D3EE',
    innerBg: 'linear-gradient(145deg, #131B24 0%, #07090F 100%)',
    aura: 'rgba(74,222,128,0.36)',
  },
  'mecha-titan': {
    rim: 'spiked-crown',
    motif: 'gears',
    crown: 'visor',
    primary: '#94A3B8',
    secondary: '#F59E0B',
    accent: '#38BDF8',
    innerBg: 'linear-gradient(145deg, #1E242E 0%, #0B0D12 100%)',
    aura: 'rgba(245,158,11,0.34)',
  },
  'matrix-esmeralda': {
    rim: 'octagon-hud',
    motif: 'gears',
    crown: 'gem',
    primary: '#10B981',
    secondary: '#34D399',
    accent: '#ECFDF5',
    innerBg: 'linear-gradient(145deg, #092418 0%, #040F0A 100%)',
    aura: 'rgba(16,185,129,0.4)',
  },
  'synthwave-retro': {
    rim: 'double-ring',
    motif: 'stars',
    crown: 'sun',
    primary: '#F472B6',
    secondary: '#22D3EE',
    accent: '#FACC15',
    innerBg: 'linear-gradient(145deg, #2B123B 0%, #0E091A 100%)',
    aura: 'rgba(244,114,182,0.42)',
  },
  'valquiria-laser': {
    rim: 'velvet-shield',
    motif: 'wings',
    crown: 'visor',
    primary: '#A855F7',
    secondary: '#E2E8F0',
    accent: '#22D3EE',
    innerBg: 'linear-gradient(145deg, #1F1538 0%, #0A0816 100%)',
    aura: 'rgba(168,85,247,0.42)',
  },
  'ranked-mestre': {
    rim: 'velvet-shield',
    motif: 'wings',
    crown: 'crown',
    primary: '#38BDF8',
    secondary: '#F5D061',
    accent: '#FFFFFF',
    innerBg: 'linear-gradient(145deg, #12253E 0%, #080E1A 100%)',
    aura: 'rgba(56,189,248,0.4)',
  },
  'overclock-rubi': {
    rim: 'spiked-crown',
    motif: 'flames',
    crown: 'visor',
    primary: '#EF4444',
    secondary: '#F59E0B',
    accent: '#FCA5A5',
    innerBg: 'linear-gradient(145deg, #2D0F12 0%, #0C0708 100%)',
    aura: 'rgba(239,68,68,0.4)',
  },

  // Botânico & Oceânico (+8)
  'flor-de-lotus': {
    rim: 'scallop-petal',
    motif: 'sakura',
    crown: 'lotus',
    primary: '#34D399',
    secondary: '#F9A8D4',
    accent: '#FEF3C4',
    innerBg: 'linear-gradient(145deg, #102A24 0%, #081310 100%)',
    aura: 'rgba(52,211,153,0.36)',
  },
  'coral-abissal': {
    rim: 'scallop-petal',
    motif: 'waves',
    crown: 'trident',
    primary: '#FB7185',
    secondary: '#22D3EE',
    accent: '#FEF08A',
    innerBg: 'linear-gradient(145deg, #0D2234 0%, #07101B 100%)',
    aura: 'rgba(34,211,238,0.36)',
  },
  'bosque-elfico': {
    rim: 'double-ring',
    motif: 'leaves',
    crown: 'gem',
    primary: '#D97706',
    secondary: '#10B981',
    accent: '#FDE68A',
    innerBg: 'linear-gradient(145deg, #1D2514 0%, #0A0E08 100%)',
    aura: 'rgba(217,119,6,0.35)',
  },
  'concha-sereia': {
    rim: 'pearl-beads',
    motif: 'waves',
    crown: 'lotus',
    primary: '#67E8F9',
    secondary: '#F9A8D4',
    accent: '#F8FAFC',
    innerBg: 'linear-gradient(145deg, #112A36 0%, #07121A 100%)',
    aura: 'rgba(103,232,249,0.38)',
  },
  'girassol-radiante': {
    rim: 'scallop-petal',
    motif: 'leaves',
    crown: 'sun',
    primary: '#FACC15',
    secondary: '#65A30D',
    accent: '#FEF9C3',
    innerBg: 'linear-gradient(145deg, #27220D 0%, #0F0D06 100%)',
    aura: 'rgba(250,204,21,0.38)',
  },
  'cristal-glacial': {
    rim: 'spiked-crown',
    motif: 'crystals',
    crown: 'gem',
    primary: '#BAE6FD',
    secondary: '#38BDF8',
    accent: '#FFFFFF',
    innerBg: 'linear-gradient(145deg, #12283E 0%, #08121E 100%)',
    aura: 'rgba(186,230,253,0.4)',
  },
  'orquidea-real': {
    rim: 'double-ring',
    motif: 'sakura',
    crown: 'lotus',
    primary: '#C084FC',
    secondary: '#34D399',
    accent: '#FDE68A',
    innerBg: 'linear-gradient(145deg, #211630 0%, #0D0A14 100%)',
    aura: 'rgba(192,132,252,0.36)',
  },
  'bambu-sereno': {
    rim: 'meander-band',
    motif: 'leaves',
    crown: 'halo',
    primary: '#4ADE80',
    secondary: '#D4AF37',
    accent: '#ECFDF5',
    innerBg: 'linear-gradient(145deg, #10271B 0%, #07120C 100%)',
    aura: 'rgba(74,222,128,0.34)',
  },

  // Noturno & Gótico (+8)
  'asas-de-morcego': {
    rim: 'spiked-crown',
    motif: 'bat-wings',
    crown: 'crescent',
    primary: '#9F1239',
    secondary: '#CBD5E1',
    accent: '#FB7185',
    innerBg: 'linear-gradient(145deg, #240B15 0%, #09060B 100%)',
    aura: 'rgba(159,18,57,0.42)',
  },
  'trono-de-hades': {
    rim: 'rune-ring',
    motif: 'flames',
    crown: 'crown',
    primary: '#64748B',
    secondary: '#38BDF8',
    accent: '#E2E8F0',
    innerBg: 'linear-gradient(145deg, #111827 0%, #05070B 100%)',
    aura: 'rgba(56,189,248,0.36)',
  },
  'corvo-sombrio': {
    rim: 'rune-ring',
    motif: 'feathers',
    crown: 'crescent',
    primary: '#94A3B8',
    secondary: '#8B5CF6',
    accent: '#F5D061',
    innerBg: 'linear-gradient(145deg, #171524 0%, #08070D 100%)',
    aura: 'rgba(139,92,246,0.36)',
  },
  'eclipse-carmesim': {
    rim: 'double-ring',
    motif: 'flames',
    crown: 'crescent',
    primary: '#E11D48',
    secondary: '#F59E0B',
    accent: '#FFE4E6',
    innerBg: 'linear-gradient(145deg, #260C12 0%, #090507 100%)',
    aura: 'rgba(225,29,72,0.44)',
  },
  'vampiro-nobre': {
    rim: 'velvet-shield',
    motif: 'bat-wings',
    crown: 'rose',
    primary: '#BE123C',
    secondary: '#D4AF37',
    accent: '#FDA4AF',
    innerBg: 'linear-gradient(145deg, #2B0B14 0%, #0C0609 100%)',
    aura: 'rgba(190,18,60,0.42)',
  },
  'bruxa-astral': {
    rim: 'rune-ring',
    motif: 'stars',
    crown: 'crescent',
    primary: '#A855F7',
    secondary: '#F5D061',
    accent: '#E9D5FF',
    innerBg: 'linear-gradient(145deg, #201236 0%, #0A0614 100%)',
    aura: 'rgba(168,85,247,0.42)',
  },
  'espectro-prateado': {
    rim: 'double-ring',
    motif: 'crystals',
    crown: 'halo',
    primary: '#99F6E4',
    secondary: '#CBD5E1',
    accent: '#F8FAFC',
    innerBg: 'linear-gradient(145deg, #14262A 0%, #070E10 100%)',
    aura: 'rgba(153,246,228,0.36)',
  },
  'corrente-abissal': {
    rim: 'rune-ring',
    motif: 'thorns',
    crown: 'gem',
    primary: '#6366F1',
    secondary: '#CBD5E1',
    accent: '#C4B5FD',
    innerBg: 'linear-gradient(145deg, #161730 0%, #070812 100%)',
    aura: 'rgba(99,102,241,0.4)',
  },
};

export type BubbleCornerOrnament =
  | 'laurel'
  | 'meander'
  | 'seal'
  | 'wings'
  | 'stars'
  | 'leaf'
  | 'circuit'
  | 'sakura'
  | 'gem'
  | 'wave'
  | 'moon'
  | 'heart'
  | 'flame'
  | 'crown'
  | 'cat-paw'
  | 'bat';

export interface BubbleDesignSpec {
  bg: string;
  border: string;
  text: string;
  senderColor: string;
  shadow: string;
  ornament: BubbleCornerOrnament;
  accent: string;
  accent2: string;
  radiusClass?: string;
}

export type ExtraBubbleVariant = Exclude<
  BubbleVariant,
  | GeekBubbleVariant
  | Geek20BubbleVariant
  | 'edito-de-apolo'
  | 'pilar-do-olimpo'
  | 'vela-imperial'
  | 'asas-de-cristal'
  | 'nebulosa-sonora'
  | 'trevo-botanico'
  | 'circuito-gamer'
  | 'nuvem-sakura'
  | 'pergaminho-sombrio'
  | 'onda-celeste'
>;

export const EXTRA_BUBBLE_DESIGNS: Record<ExtraBubbleVariant, BubbleDesignSpec> = {
  // Greco-Romano (+7)
  'arco-de-artemis': {
    bg: 'linear-gradient(135deg, #141E2E 0%, #0D121D 100%)',
    border: '1.5px solid rgba(147, 197, 253, 0.65)',
    text: '#F8FAFC',
    senderColor: '#BAE6FD',
    shadow: '0 8px 24px rgba(59, 130, 246, 0.16)',
    ornament: 'moon',
    accent: '#E2E8F0',
    accent2: '#F5D061',
  },
  'bronze-espartano': {
    bg: 'linear-gradient(135deg, #261412 0%, #140B0C 100%)',
    border: '1.5px solid rgba(217, 119, 6, 0.72)',
    text: '#FEF3C7',
    senderColor: '#FBBF24',
    shadow: '0 8px 24px rgba(180, 83, 9, 0.2)',
    ornament: 'crown',
    accent: '#F59E0B',
    accent2: '#BE123C',
  },
  'pergaminho-atena': {
    bg: 'linear-gradient(135deg, #1A2233 0%, #101521 100%)',
    border: '1.5px solid rgba(212, 175, 55, 0.68)',
    text: '#F8F9FA',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(37, 99, 235, 0.16)',
    ornament: 'meander',
    accent: '#D4AF37',
    accent2: '#60A5FA',
  },
  'brasa-de-hestia': {
    bg: 'linear-gradient(135deg, #2B170E 0%, #170D09 100%)',
    border: '1.5px solid rgba(245, 158, 11, 0.68)',
    text: '#FFFBEB',
    senderColor: '#FDE68A',
    shadow: '0 8px 24px rgba(245, 158, 11, 0.18)',
    ornament: 'flame',
    accent: '#F59E0B',
    accent2: '#FB7185',
  },
  'caduceu-dourado': {
    bg: 'linear-gradient(135deg, #1D1A12 0%, #111218 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.68)',
    text: '#F8F9FA',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(212, 175, 55, 0.15)',
    ornament: 'wings',
    accent: '#F5D061',
    accent2: '#38BDF8',
  },
  'agora-marmore': {
    bg: 'linear-gradient(135deg, #1F242E 0%, #13161F 100%)',
    border: '1.5px solid rgba(226, 232, 240, 0.58)',
    text: '#F8FAFC',
    senderColor: '#FDE68A',
    shadow: '0 8px 24px rgba(226, 232, 240, 0.12)',
    ornament: 'laurel',
    accent: '#F8FAFC',
    accent2: '#D4AF37',
  },
  'laurel-vitoria': {
    bg: 'linear-gradient(135deg, #241A0E 0%, #12100B 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.78)',
    text: '#FFFBEB',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(245, 208, 97, 0.18)',
    ornament: 'seal',
    accent: '#F5D061',
    accent2: '#BE123C',
  },

  // App Clássico & Fofo (+7)
  'miau-pastel': {
    bg: 'linear-gradient(135deg, #2E1927 0%, #181018 100%)',
    border: '1.5px solid rgba(249, 168, 212, 0.72)',
    text: '#FFF1F2',
    senderColor: '#FBCFE8',
    shadow: '0 8px 24px rgba(249, 168, 212, 0.16)',
    ornament: 'cat-paw',
    accent: '#F9A8D4',
    accent2: '#FDE047',
  },
  'algodao-doce': {
    bg: 'linear-gradient(135deg, #1A2438 0%, #141928 100%)',
    border: '1.5px solid rgba(186, 230, 253, 0.68)',
    text: '#F0F9FF',
    senderColor: '#BAE6FD',
    shadow: '0 8px 24px rgba(186, 230, 253, 0.16)',
    ornament: 'stars',
    accent: '#BAE6FD',
    accent2: '#FBCFE8',
  },
  'chantilly-morango': {
    bg: 'linear-gradient(135deg, #32131E 0%, #1A0C12 100%)',
    border: '1.5px solid rgba(251, 113, 133, 0.72)',
    text: '#FFF1F2',
    senderColor: '#FDA4AF',
    shadow: '0 8px 24px rgba(251, 113, 133, 0.18)',
    ornament: 'heart',
    accent: '#FB7185',
    accent2: '#4ADE80',
  },
  'po-de-fada': {
    bg: 'linear-gradient(135deg, #24193D 0%, #141024 100%)',
    border: '1.5px solid rgba(221, 214, 254, 0.68)',
    text: '#F5F3FF',
    senderColor: '#DDD6FE',
    shadow: '0 8px 24px rgba(167, 139, 250, 0.18)',
    ornament: 'wings',
    accent: '#DDD6FE',
    accent2: '#FDE047',
  },
  'favo-de-mel': {
    bg: 'linear-gradient(135deg, #2D1E0D 0%, #181108 100%)',
    border: '1.5px solid rgba(251, 191, 36, 0.7)',
    text: '#FFFBEB',
    senderColor: '#FDE68A',
    shadow: '0 8px 24px rgba(251, 191, 36, 0.18)',
    ornament: 'heart',
    accent: '#FBBF24',
    accent2: '#FEF3C7',
  },
  'cetim-perolado': {
    bg: 'linear-gradient(135deg, #241B23 0%, #141016 100%)',
    border: '1.5px solid rgba(248, 250, 252, 0.62)',
    text: '#F8FAFC',
    senderColor: '#FDA4AF',
    shadow: '0 8px 24px rgba(248, 250, 252, 0.12)',
    ornament: 'sakura',
    accent: '#F8FAFC',
    accent2: '#F9A8D4',
  },
  'estrela-bebe': {
    bg: 'linear-gradient(135deg, #122238 0%, #0B1422 100%)',
    border: '1.5px solid rgba(125, 211, 252, 0.7)',
    text: '#F0F9FF',
    senderColor: '#7DD3FC',
    shadow: '0 8px 24px rgba(125, 211, 252, 0.16)',
    ornament: 'stars',
    accent: '#FDE047',
    accent2: '#7DD3FC',
  },

  // Gamer & Tech (+9)
  'hud-neko': {
    bg: 'linear-gradient(135deg, #23102E 0%, #0D0D18 100%)',
    border: '1.5px solid rgba(236, 72, 153, 0.72)',
    text: '#FDF4FF',
    senderColor: '#F472B6',
    shadow: '0 8px 24px rgba(236, 72, 153, 0.2)',
    ornament: 'cat-paw',
    accent: '#EC4899',
    accent2: '#22D3EE',
    radiusClass: 'rounded-xl',
  },
  'plasma-core': {
    bg: 'linear-gradient(135deg, #0D1E3B 0%, #081020 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.75)',
    text: '#F0F9FF',
    senderColor: '#38BDF8',
    shadow: '0 8px 24px rgba(56, 189, 248, 0.2)',
    ornament: 'circuit',
    accent: '#38BDF8',
    accent2: '#818CF8',
    radiusClass: 'rounded-xl',
  },
  'pixel-glitch': {
    bg: 'linear-gradient(135deg, #111B21 0%, #090C12 100%)',
    border: '1.5px solid rgba(74, 222, 128, 0.72)',
    text: '#ECFDF5',
    senderColor: '#4ADE80',
    shadow: '0 8px 24px rgba(74, 222, 128, 0.16)',
    ornament: 'circuit',
    accent: '#4ADE80',
    accent2: '#E879F9',
    radiusClass: 'rounded-lg',
  },
  'blindagem-mecha': {
    bg: 'linear-gradient(135deg, #1C212B 0%, #0E1117 100%)',
    border: '1.5px solid rgba(245, 158, 11, 0.72)',
    text: '#F8FAFC',
    senderColor: '#FBBF24',
    shadow: '0 8px 24px rgba(245, 158, 11, 0.16)',
    ornament: 'circuit',
    accent: '#F59E0B',
    accent2: '#94A3B8',
    radiusClass: 'rounded-xl',
  },
  'codigo-matrix': {
    bg: 'linear-gradient(135deg, #092216 0%, #05110B 100%)',
    border: '1.5px solid rgba(16, 185, 129, 0.75)',
    text: '#ECFDF5',
    senderColor: '#34D399',
    shadow: '0 8px 24px rgba(16, 185, 129, 0.18)',
    ornament: 'circuit',
    accent: '#10B981',
    accent2: '#A7F3D0',
    radiusClass: 'rounded-lg',
  },
  'vapor-synthwave': {
    bg: 'linear-gradient(135deg, #291138 0%, #120B21 100%)',
    border: '1.5px solid rgba(244, 114, 182, 0.72)',
    text: '#FDF2F8',
    senderColor: '#22D3EE',
    shadow: '0 8px 24px rgba(244, 114, 182, 0.2)',
    ornament: 'stars',
    accent: '#F472B6',
    accent2: '#22D3EE',
  },
  'visor-valquiria': {
    bg: 'linear-gradient(135deg, #1E1438 0%, #0D0A1A 100%)',
    border: '1.5px solid rgba(168, 85, 247, 0.72)',
    text: '#F5F3FF',
    senderColor: '#C4B5FD',
    shadow: '0 8px 24px rgba(168, 85, 247, 0.2)',
    ornament: 'wings',
    accent: '#A855F7',
    accent2: '#22D3EE',
  },
  'badge-diamante': {
    bg: 'linear-gradient(135deg, #10233C 0%, #091220 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.75)',
    text: '#F0F9FF',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(56, 189, 248, 0.2)',
    ornament: 'gem',
    accent: '#38BDF8',
    accent2: '#F5D061',
  },
  'overclock-nitro': {
    bg: 'linear-gradient(135deg, #2B0F13 0%, #12080A 100%)',
    border: '1.5px solid rgba(239, 68, 68, 0.75)',
    text: '#FEF2F2',
    senderColor: '#FCA5A5',
    shadow: '0 8px 24px rgba(239, 68, 68, 0.2)',
    ornament: 'flame',
    accent: '#EF4444',
    accent2: '#F59E0B',
    radiusClass: 'rounded-xl',
  },

  // Botânico & Oceânico (+8)
  'laguna-lotus': {
    bg: 'linear-gradient(135deg, #0F2721 0%, #081512 100%)',
    border: '1.5px solid rgba(52, 211, 153, 0.68)',
    text: '#ECFDF5',
    senderColor: '#F9A8D4',
    shadow: '0 8px 24px rgba(52, 211, 153, 0.16)',
    ornament: 'sakura',
    accent: '#F9A8D4',
    accent2: '#34D399',
  },
  'recife-luminoso': {
    bg: 'linear-gradient(135deg, #0E2336 0%, #081420 100%)',
    border: '1.5px solid rgba(251, 113, 133, 0.65)',
    text: '#ECFEFF',
    senderColor: '#67E8F9',
    shadow: '0 8px 24px rgba(34, 211, 238, 0.18)',
    ornament: 'wave',
    accent: '#FB7185',
    accent2: '#22D3EE',
  },
  'clareira-elfica': {
    bg: 'linear-gradient(135deg, #1E2412 0%, #0E1209 100%)',
    border: '1.5px solid rgba(217, 119, 6, 0.68)',
    text: '#FEFCE8',
    senderColor: '#FDE68A',
    shadow: '0 8px 24px rgba(217, 119, 6, 0.16)',
    ornament: 'leaf',
    accent: '#D97706',
    accent2: '#10B981',
  },
  'canto-sereia': {
    bg: 'linear-gradient(135deg, #102834 0%, #09161E 100%)',
    border: '1.5px solid rgba(103, 232, 249, 0.68)',
    text: '#ECFEFF',
    senderColor: '#F9A8D4',
    shadow: '0 8px 24px rgba(103, 232, 249, 0.16)',
    ornament: 'wave',
    accent: '#67E8F9',
    accent2: '#F9A8D4',
  },
  'petala-girassol': {
    bg: 'linear-gradient(135deg, #27210D 0%, #141108 100%)',
    border: '1.5px solid rgba(250, 204, 21, 0.7)',
    text: '#FEFCE8',
    senderColor: '#FDE047',
    shadow: '0 8px 24px rgba(250, 204, 21, 0.16)',
    ornament: 'leaf',
    accent: '#FACC15',
    accent2: '#65A30D',
  },
  'geada-cristal': {
    bg: 'linear-gradient(135deg, #11263B 0%, #091522 100%)',
    border: '1.5px solid rgba(186, 230, 253, 0.72)',
    text: '#F0F9FF',
    senderColor: '#BAE6FD',
    shadow: '0 8px 24px rgba(186, 230, 253, 0.18)',
    ornament: 'gem',
    accent: '#BAE6FD',
    accent2: '#38BDF8',
  },
  'estufa-orquidea': {
    bg: 'linear-gradient(135deg, #211630 0%, #110C19 100%)',
    border: '1.5px solid rgba(192, 132, 252, 0.65)',
    text: '#FAF5FF',
    senderColor: '#E9D5FF',
    shadow: '0 8px 24px rgba(192, 132, 252, 0.16)',
    ornament: 'sakura',
    accent: '#C084FC',
    accent2: '#34D399',
  },
  'jardim-bambu': {
    bg: 'linear-gradient(135deg, #0F251A 0%, #08130D 100%)',
    border: '1.5px solid rgba(74, 222, 128, 0.65)',
    text: '#ECFDF5',
    senderColor: '#86EFAC',
    shadow: '0 8px 24px rgba(74, 222, 128, 0.16)',
    ornament: 'leaf',
    accent: '#4ADE80',
    accent2: '#D4AF37',
  },

  // Noturno & Gótico (+9)
  'voo-noturno': {
    bg: 'linear-gradient(135deg, #230C16 0%, #10070C 100%)',
    border: '1.5px solid rgba(159, 18, 57, 0.72)',
    text: '#FFF1F2',
    senderColor: '#FDA4AF',
    shadow: '0 8px 24px rgba(159, 18, 57, 0.2)',
    ornament: 'bat',
    accent: '#9F1239',
    accent2: '#CBD5E1',
  },
  'chama-hades': {
    bg: 'linear-gradient(135deg, #121A28 0%, #090C14 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.6)',
    text: '#F0F9FF',
    senderColor: '#7DD3FC',
    shadow: '0 8px 24px rgba(56, 189, 248, 0.16)',
    ornament: 'flame',
    accent: '#38BDF8',
    accent2: '#94A3B8',
  },
  'pena-corvo': {
    bg: 'linear-gradient(135deg, #191626 0%, #0D0B14 100%)',
    border: '1.5px solid rgba(139, 92, 246, 0.65)',
    text: '#F5F3FF',
    senderColor: '#C4B5FD',
    shadow: '0 8px 24px rgba(139, 92, 246, 0.16)',
    ornament: 'wings',
    accent: '#94A3B8',
    accent2: '#8B5CF6',
  },
  'halo-eclipse': {
    bg: 'linear-gradient(135deg, #270C12 0%, #120709 100%)',
    border: '1.5px solid rgba(225, 29, 72, 0.75)',
    text: '#FFE4E6',
    senderColor: '#F59E0B',
    shadow: '0 8px 24px rgba(225, 29, 72, 0.2)',
    ornament: 'moon',
    accent: '#E11D48',
    accent2: '#F59E0B',
  },
  'salao-vampiro': {
    bg: 'linear-gradient(135deg, #2B0B14 0%, #14070B 100%)',
    border: '1.5px solid rgba(212, 175, 55, 0.68)',
    text: '#FFF1F2',
    senderColor: '#FDA4AF',
    shadow: '0 8px 24px rgba(190, 18, 60, 0.22)',
    ornament: 'bat',
    accent: '#BE123C',
    accent2: '#D4AF37',
  },
  'grimorio-bruxa': {
    bg: 'linear-gradient(135deg, #201234 0%, #10091B 100%)',
    border: '1.5px solid rgba(168, 85, 247, 0.7)',
    text: '#FAF5FF',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(168, 85, 247, 0.2)',
    ornament: 'moon',
    accent: '#A855F7',
    accent2: '#F5D061',
  },
  'bruma-espectral': {
    bg: 'linear-gradient(135deg, #132529 0%, #091316 100%)',
    border: '1.5px solid rgba(153, 246, 228, 0.62)',
    text: '#F0FDFA',
    senderColor: '#99F6E4',
    shadow: '0 8px 24px rgba(153, 246, 228, 0.14)',
    ornament: 'gem',
    accent: '#99F6E4',
    accent2: '#CBD5E1',
  },
  'elo-arcano': {
    bg: 'linear-gradient(135deg, #16172F 0%, #0B0C1A 100%)',
    border: '1.5px solid rgba(99, 102, 241, 0.7)',
    text: '#EEF2FF',
    senderColor: '#A5B4FC',
    shadow: '0 8px 24px rgba(99, 102, 241, 0.18)',
    ornament: 'gem',
    accent: '#6366F1',
    accent2: '#CBD5E1',
  },
  'catedral-rubi': {
    bg: 'linear-gradient(135deg, #260D17 0%, #12080D 100%)',
    border: '1.5px solid rgba(225, 29, 72, 0.72)',
    text: '#FFF1F2',
    senderColor: '#FDA4AF',
    shadow: '0 8px 24px rgba(225, 29, 72, 0.2)',
    ornament: 'crown',
    accent: '#E11D48',
    accent2: '#F5D061',
  },
};

export type BannerMotif =
  | 'moon-laurel'
  | 'columns'
  | 'arch-crest'
  | 'crossed-spears'
  | 'lyre-eq'
  | 'cyber-grid'
  | 'compass-art'
  | 'coffee-cup'
  | 'sakura-shrine'
  | 'cathedral-gothic'
  | 'ocean-trident'
  | 'crystal-observatory'
  | 'emerald-sanctuary'
  | 'cat-club'
  | 'arcane-book'
  | 'trophy-crown';

export interface BannerDesignSpec {
  title: string;
  subtitle: string;
  salaLabel: string;
  bg: string;
  border: string;
  accent: string;
  accent2: string;
  motif: BannerMotif;
}

export type ExtraBannerVariant = Exclude<
  BannerVariant,
  | GeekBannerVariant
  | Geek20BannerVariant
  | 'chat-off'
  | 'chat-principal'
  | 'boas-vindas'
  | 'eventos-torneios'
  | 'musica-call'
  | 'sala-gamer'
  | 'galeria-arte'
  | 'cafe-lounge'
>;

export const EXTRA_BANNER_DESIGNS: Record<ExtraBannerVariant, BannerDesignSpec> = {
  // Greco-Romano (+7)
  'templo-artemis': {
    title: 'TEMPLO DE ÁRTEMIS',
    subtitle: 'Santuário Lunar · Vigília & Arte',
    salaLabel: 'Sala IX',
    bg: 'linear-gradient(135deg, #101929 0%, #182338 55%, #0B101B 100%)',
    border: 'rgba(147, 197, 253, 0.38)',
    accent: '#BAE6FD',
    accent2: '#F5D061',
    motif: 'moon-laurel',
  },
  'senado-imperial': {
    title: 'SENADO IMPERIAL',
    subtitle: 'Conselho da Moderação · Decretos',
    salaLabel: 'Sala X',
    bg: 'linear-gradient(135deg, #241216 0%, #1A0E12 55%, #0D090B 100%)',
    border: 'rgba(212, 175, 55, 0.48)',
    accent: '#F5D061',
    accent2: '#BE123C',
    motif: 'columns',
  },
  'academia-atena': {
    title: 'ACADEMIA DE ATENA',
    subtitle: 'Estudos, Tutoriais & Debates',
    salaLabel: 'Sala XI',
    bg: 'linear-gradient(135deg, #141D2E 0%, #1C273D 55%, #0B1018 100%)',
    border: 'rgba(96, 165, 250, 0.42)',
    accent: '#93C5FD',
    accent2: '#D4AF37',
    motif: 'arch-crest',
  },
  'forja-olimpica': {
    title: 'FORJA OLÍMPICA',
    subtitle: 'Criação de Itens · Oficina Criativa',
    salaLabel: 'Sala XII',
    bg: 'linear-gradient(135deg, #24130C 0%, #1B100B 55%, #0E0A08 100%)',
    border: 'rgba(245, 158, 11, 0.45)',
    accent: '#F59E0B',
    accent2: '#FDE68A',
    motif: 'crossed-spears',
  },
  'oraculo-delfos': {
    title: 'ORÁCULO DE DELFOS',
    subtitle: 'Previsões, Sorteios & Mistérios',
    salaLabel: 'Sala XIII',
    bg: 'linear-gradient(135deg, #171628 0%, #231D3A 55%, #0D0C16 100%)',
    border: 'rgba(212, 175, 55, 0.42)',
    accent: '#F5D061',
    accent2: '#A78BFA',
    motif: 'crystal-observatory',
  },
  'teatro-dioniso': {
    title: 'TEATRO & DRAMA',
    subtitle: 'Roleplay, Histórias & Cena Aberta',
    salaLabel: 'Sala XIV',
    bg: 'linear-gradient(135deg, #24101B 0%, #190D16 55%, #0D080C 100%)',
    border: 'rgba(244, 114, 182, 0.38)',
    accent: '#F5D061',
    accent2: '#FB7185',
    motif: 'lyre-eq',
  },
  'panteao-dourado': {
    title: 'PANTEÃO REAL',
    subtitle: 'Hall VIP · Membros Lendários',
    salaLabel: 'Sala XV',
    bg: 'linear-gradient(135deg, #211B0F 0%, #18140C 55%, #0C0B09 100%)',
    border: 'rgba(245, 208, 97, 0.52)',
    accent: '#F5D061',
    accent2: '#FFF3C4',
    motif: 'trophy-crown',
  },

  // App Clássico & Fofo (+8)
  'cantinho-kawaii': {
    title: 'CANTINHO KAWAII',
    subtitle: 'Amizades, Figurinhas & Fofura',
    salaLabel: 'Sala XVI',
    bg: 'linear-gradient(135deg, #291622 0%, #1E111B 55%, #110B10 100%)',
    border: 'rgba(249, 168, 212, 0.45)',
    accent: '#F9A8D4',
    accent2: '#FDE047',
    motif: 'sakura-shrine',
  },
  'doceria-sakura': {
    title: 'DOCERIA SAKURA',
    subtitle: 'Receitas, Sobremesas & Conversas',
    salaLabel: 'Sala XVII',
    bg: 'linear-gradient(135deg, #2E1520 0%, #221019 55%, #120A0E 100%)',
    border: 'rgba(251, 113, 133, 0.42)',
    accent: '#FDA4AF',
    accent2: '#FFF1F2',
    motif: 'coffee-cup',
  },
  'clube-gatinhos': {
    title: 'CLUBE DOS GATINHOS',
    subtitle: 'Pets, Memes & Humor Diário',
    salaLabel: 'Sala XVIII',
    bg: 'linear-gradient(135deg, #231829 0%, #1B1322 55%, #0F0B14 100%)',
    border: 'rgba(249, 168, 212, 0.42)',
    accent: '#F9A8D4',
    accent2: '#BAE6FD',
    motif: 'cat-club',
  },
  'ceu-de-nuvens': {
    title: 'CÉU DE NUVENS',
    subtitle: 'Desabafo Leve & Boas Energias',
    salaLabel: 'Sala XIX',
    bg: 'linear-gradient(135deg, #132033 0%, #1A2B42 55%, #0B121D 100%)',
    border: 'rgba(186, 230, 253, 0.4)',
    accent: '#BAE6FD',
    accent2: '#FBCFE8',
    motif: 'crystal-observatory',
  },
  'radio-lofi': {
    title: 'RÁDIO LO-FI',
    subtitle: 'Estudos, Beats Calmos & Madrugada',
    salaLabel: 'Sala XX',
    bg: 'linear-gradient(135deg, #19152E 0%, #221B3D 55%, #0E0C1B 100%)',
    border: 'rgba(196, 181, 253, 0.42)',
    accent: '#C4B5FD',
    accent2: '#FDE68A',
    motif: 'lyre-eq',
  },
  'festa-pijama': {
    title: 'NOITE DO PIJAMA',
    subtitle: 'Filmes, Séries & Maratonas',
    salaLabel: 'Sala XXI',
    bg: 'linear-gradient(135deg, #1E1833 0%, #27182E 55%, #100D1B 100%)',
    border: 'rgba(249, 168, 212, 0.38)',
    accent: '#FDE68A',
    accent2: '#F9A8D4',
    motif: 'moon-laurel',
  },
  'jardim-fadas': {
    title: 'BOSQUE DAS FADAS',
    subtitle: 'Fantasia Suave & Poesia',
    salaLabel: 'Sala XXII',
    bg: 'linear-gradient(135deg, #191E33 0%, #221936 55%, #0E101D 100%)',
    border: 'rgba(221, 214, 254, 0.42)',
    accent: '#DDD6FE',
    accent2: '#F9A8D4',
    motif: 'sakura-shrine',
  },
  'diario-estrelas': {
    title: 'DIÁRIO ESTELAR',
    subtitle: 'Metas, Signos & Boas Lembranças',
    salaLabel: 'Sala XXIII',
    bg: 'linear-gradient(135deg, #111F36 0%, #192A45 55%, #0A111F 100%)',
    border: 'rgba(125, 211, 252, 0.42)',
    accent: '#7DD3FC',
    accent2: '#FDE047',
    motif: 'crystal-observatory',
  },

  // Gamer & Tech (+9)
  'lobby-ranqueada': {
    title: 'LOBBY RANQUEADA',
    subtitle: 'Duo, Trio & Formação de Squad',
    salaLabel: 'Sala XXIV',
    bg: 'linear-gradient(135deg, #0D1C33 0%, #132A4A 55%, #080F1D 100%)',
    border: 'rgba(56, 189, 248, 0.48)',
    accent: '#38BDF8',
    accent2: '#F5D061',
    motif: 'trophy-crown',
  },
  'fliperama-retro': {
    title: 'FLIPERAMA RETRÔ',
    subtitle: 'Pixel Art, Nostalgia & Arcade',
    salaLabel: 'Sala XXV',
    bg: 'linear-gradient(135deg, #210F2E 0%, #131B26 55%, #090C12 100%)',
    border: 'rgba(74, 222, 128, 0.45)',
    accent: '#4ADE80',
    accent2: '#E879F9',
    motif: 'cyber-grid',
  },
  'estacao-cyber': {
    title: 'ESTAÇÃO CYBER',
    subtitle: 'Sci-Fi, Setup & Tecnologia',
    salaLabel: 'Sala XXVI',
    bg: 'linear-gradient(135deg, #091826 0%, #0E263B 55%, #060D16 100%)',
    border: 'rgba(34, 211, 238, 0.48)',
    accent: '#22D3EE',
    accent2: '#EC4899',
    motif: 'cyber-grid',
  },
  'hangar-mecha': {
    title: 'HANGAR MECHA',
    subtitle: 'Estratégia, Simuladores & Robôs',
    salaLabel: 'Sala XXVII',
    bg: 'linear-gradient(135deg, #181D26 0%, #222936 55%, #0B0E14 100%)',
    border: 'rgba(245, 158, 11, 0.45)',
    accent: '#F59E0B',
    accent2: '#38BDF8',
    motif: 'crossed-spears',
  },
  'servidor-dev': {
    title: 'CLUBE TECH & DEV',
    subtitle: 'Código, Design UI & Projetos',
    salaLabel: 'Sala XXVIII',
    bg: 'linear-gradient(135deg, #071C13 0%, #0C291C 55%, #050E09 100%)',
    border: 'rgba(16, 185, 129, 0.45)',
    accent: '#10B981',
    accent2: '#A7F3D0',
    motif: 'cyber-grid',
  },
  'arena-fps': {
    title: 'ARENA TÁTICA',
    subtitle: 'Campeonatos FPS & Clutches',
    salaLabel: 'Sala XXIX',
    bg: 'linear-gradient(135deg, #260D11 0%, #1A0B0E 55%, #0C0607 100%)',
    border: 'rgba(239, 68, 68, 0.48)',
    accent: '#EF4444',
    accent2: '#F59E0B',
    motif: 'crossed-spears',
  },
  'camarote-stream': {
    title: 'CAMAROTE STREAM',
    subtitle: 'Lives, Clipes & Bastidores',
    salaLabel: 'Sala XXX',
    bg: 'linear-gradient(135deg, #1B102E 0%, #271542 55%, #0E091A 100%)',
    border: 'rgba(168, 85, 247, 0.45)',
    accent: '#A855F7',
    accent2: '#22D3EE',
    motif: 'lyre-eq',
  },
  'laboratorio-ia': {
    title: 'NÚCLEO QUÂNTICO',
    subtitle: 'Futuro, Ciência & Experimentos',
    salaLabel: 'Sala XXXI',
    bg: 'linear-gradient(135deg, #0B1933 0%, #10254A 55%, #060D1A 100%)',
    border: 'rgba(56, 189, 248, 0.48)',
    accent: '#38BDF8',
    accent2: '#818CF8',
    motif: 'crystal-observatory',
  },
  'guilda-mmorpg': {
    title: 'GUILDA & RAIDS',
    subtitle: 'Dungeons, Loot & Alianças',
    salaLabel: 'Sala XXXII',
    bg: 'linear-gradient(135deg, #1A172B 0%, #251B38 55%, #0C0B16 100%)',
    border: 'rgba(245, 208, 97, 0.45)',
    accent: '#F5D061',
    accent2: '#38BDF8',
    motif: 'trophy-crown',
  },

  // Botânico & Oceânico (+9)
  'santuario-verde': {
    title: 'SANTUÁRIO VERDE',
    subtitle: 'Natureza, Plantas & Calmaria',
    salaLabel: 'Sala XXXIII',
    bg: 'linear-gradient(135deg, #0B2118 0%, #123325 55%, #06120D 100%)',
    border: 'rgba(16, 185, 129, 0.45)',
    accent: '#10B981',
    accent2: '#F5D061',
    motif: 'emerald-sanctuary',
  },
  'recife-atlantida': {
    title: 'RECIFE ATLÂNTIDA',
    subtitle: 'Reino Submarino & Exploração',
    salaLabel: 'Sala XXXIV',
    bg: 'linear-gradient(135deg, #091E2E 0%, #0E2C42 55%, #05101A 100%)',
    border: 'rgba(6, 182, 212, 0.45)',
    accent: '#06B6D4',
    accent2: '#F5D061',
    motif: 'ocean-trident',
  },
  'jardim-zen': {
    title: 'JARDIM ZEN',
    subtitle: 'Foco, Meditação & Bambu',
    salaLabel: 'Sala XXXV',
    bg: 'linear-gradient(135deg, #0E2116 0%, #152E20 55%, #07110C 100%)',
    border: 'rgba(74, 222, 128, 0.42)',
    accent: '#4ADE80',
    accent2: '#D4AF37',
    motif: 'emerald-sanctuary',
  },
  'observatorio-solar': {
    title: 'SOLÁRIO REAL',
    subtitle: 'Clube do Sol & Boas-Vindas',
    salaLabel: 'Sala XXXVI',
    bg: 'linear-gradient(135deg, #241D0B 0%, #2E240E 55%, #110E06 100%)',
    border: 'rgba(250, 204, 21, 0.48)',
    accent: '#FACC15',
    accent2: '#65A30D',
    motif: 'arch-crest',
  },
  'palacio-gelo': {
    title: 'PALÁCIO GLACIAL',
    subtitle: 'Inverno, Cristais & Neve',
    salaLabel: 'Sala XXXVII',
    bg: 'linear-gradient(135deg, #0E2133 0%, #16314A 55%, #07111C 100%)',
    border: 'rgba(186, 230, 253, 0.48)',
    accent: '#BAE6FD',
    accent2: '#38BDF8',
    motif: 'crystal-observatory',
  },
  'enseada-sereias': {
    title: 'ENSEADA MARINHA',
    subtitle: 'Pérolas, Brisa & Litoral',
    salaLabel: 'Sala XXXVIII',
    bg: 'linear-gradient(135deg, #0E2430 0%, #143242 55%, #07131A 100%)',
    border: 'rgba(103, 232, 249, 0.42)',
    accent: '#67E8F9',
    accent2: '#F9A8D4',
    motif: 'ocean-trident',
  },
  'estufa-real': {
    title: 'ESTUFA BOTÂNICA',
    subtitle: 'Flores Raras & Jardinagem',
    salaLabel: 'Sala XXXIX',
    bg: 'linear-gradient(135deg, #1C1329 0%, #142620 55%, #0B0D12 100%)',
    border: 'rgba(192, 132, 252, 0.42)',
    accent: '#C084FC',
    accent2: '#34D399',
    motif: 'sakura-shrine',
  },
  'vale-outono': {
    title: 'VALE DE OUTONO',
    subtitle: 'Histórias Élficas & Colheita',
    salaLabel: 'Sala XL',
    bg: 'linear-gradient(135deg, #211B0E 0%, #1A2414 55%, #0B0E09 100%)',
    border: 'rgba(217, 119, 6, 0.45)',
    accent: '#D97706',
    accent2: '#FDE68A',
    motif: 'emerald-sanctuary',
  },
  'lago-lotus': {
    title: 'LAGO DE LÓTUS',
    subtitle: 'Sossego Noturno & Flores D’água',
    salaLabel: 'Sala XLI',
    bg: 'linear-gradient(135deg, #0C211D 0%, #122E29 55%, #06120F 100%)',
    border: 'rgba(52, 211, 153, 0.42)',
    accent: '#F9A8D4',
    accent2: '#34D399',
    motif: 'ocean-trident',
  },

  // Noturno & Gótico (+9)
  'conselho-meia-noite': {
    title: 'CONSELHO NOTURNO',
    subtitle: 'Pactos, Clãs & Alta Cúpula',
    salaLabel: 'Sala XLII',
    bg: 'linear-gradient(135deg, #210A13 0%, #16080E 55%, #090407 100%)',
    border: 'rgba(225, 29, 72, 0.45)',
    accent: '#E11D48',
    accent2: '#CBD5E1',
    motif: 'cathedral-gothic',
  },
  'cripta-hades': {
    title: 'CRIPTA DE HADES',
    subtitle: 'Submundo, Desafios & Sombras',
    salaLabel: 'Sala XLIII',
    bg: 'linear-gradient(135deg, #0E1421 0%, #141C2E 55%, #06090F 100%)',
    border: 'rgba(56, 189, 248, 0.38)',
    accent: '#38BDF8',
    accent2: '#94A3B8',
    motif: 'cathedral-gothic',
  },
  'catedral-rubi-sala': {
    title: 'CATEDRAL RUBI',
    subtitle: 'Vitrais Carmesim & Roleplay',
    salaLabel: 'Sala XLIV',
    bg: 'linear-gradient(135deg, #260B15 0%, #1A0810 55%, #0B0508 100%)',
    border: 'rgba(225, 29, 72, 0.48)',
    accent: '#E11D48',
    accent2: '#F5D061',
    motif: 'cathedral-gothic',
  },
  'torre-alquimia': {
    title: 'TORRE DE ALQUIMIA',
    subtitle: 'Poções, Magia & RPG de Mesa',
    salaLabel: 'Sala XLV',
    bg: 'linear-gradient(135deg, #1B102E 0%, #24143B 55%, #0D0717 100%)',
    border: 'rgba(168, 85, 247, 0.45)',
    accent: '#A855F7',
    accent2: '#F5D061',
    motif: 'arcane-book',
  },
  'baile-mascaras': {
    title: 'BAILE DE MÁSCARAS',
    subtitle: 'Gala Noturna & Enigmas',
    salaLabel: 'Sala XLVI',
    bg: 'linear-gradient(135deg, #260D16 0%, #1D0B14 55%, #0C0609 100%)',
    border: 'rgba(212, 175, 55, 0.45)',
    accent: '#D4AF37',
    accent2: '#BE123C',
    motif: 'arch-crest',
  },
  'observatorio-eclipse': {
    title: 'ECLIPSE TOTAL',
    subtitle: 'Eventos Raros & Lua de Sangue',
    salaLabel: 'Sala XLVII',
    bg: 'linear-gradient(135deg, #240B10 0%, #19080B 55%, #090405 100%)',
    border: 'rgba(225, 29, 72, 0.5)',
    accent: '#E11D48',
    accent2: '#F59E0B',
    motif: 'moon-laurel',
  },
  'biblioteca-arcana': {
    title: 'BIBLIOTECA ARCANA',
    subtitle: 'Lore, Grimórios & Leituras',
    salaLabel: 'Sala XLVIII',
    bg: 'linear-gradient(135deg, #14152B 0%, #1B1C38 55%, #090A16 100%)',
    border: 'rgba(99, 102, 241, 0.45)',
    accent: '#818CF8',
    accent2: '#F5D061',
    motif: 'arcane-book',
  },
  'cla-sombras': {
    title: 'CLÃ DAS SOMBRAS',
    subtitle: 'Táticas Ocultas & Espionagem',
    salaLabel: 'Sala XLIX',
    bg: 'linear-gradient(135deg, #12111D 0%, #1A1729 55%, #08070D 100%)',
    border: 'rgba(139, 92, 246, 0.4)',
    accent: '#A78BFA',
    accent2: '#94A3B8',
    motif: 'cathedral-gothic',
  },
  'taverna-misterio': {
    title: 'TAVERNA MÍSTICA',
    subtitle: 'Contos Noturnos & Dados RPG',
    salaLabel: 'Sala L',
    bg: 'linear-gradient(135deg, #122124 0%, #192B2E 55%, #080F11 100%)',
    border: 'rgba(153, 246, 228, 0.4)',
    accent: '#99F6E4',
    accent2: '#CBD5E1',
    motif: 'compass-art',
  },
};
