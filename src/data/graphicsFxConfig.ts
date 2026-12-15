import { BubbleVariant, FrameVariant } from './catalogTypes';
import { GEEK20_PACK_BY_BUBBLE, GEEK20_PACK_BY_FRAME, Geek20BubbleVariant, Geek20FrameVariant } from './catalogGeekExpansion20';

export type ParticlePreset =
  | 'gold-sparks'
  | 'kinetic-lightning'
  | 'shadow-mist'
  | 'incandescent-embers'
  | 'cosmic-dust'
  | 'arcane-sparks'
  | 'abyssal-bio';

export type ShaderMode = 'solar' | 'electric' | 'void' | 'cosmic' | 'arcane';

export interface GraphicsFxConfig {
  tier: 'legendary' | 'mythic' | 'epic' | 'exclusive';
  particles: ParticlePreset;
  shader: ShaderMode;
  colorPrimary: string;
  colorSecondary: string;
  svgFilter: 'metallic' | 'plasma-heat' | 'symbiote-fluid' | 'arcane-glow';
  gsapSpin: 'slow' | 'fast' | 'none';
}

const GEEK_FRAME_FX: Partial<Record<FrameVariant, GraphicsFxConfig>> = {
  'vigilia-gargula': { tier: 'mythic', particles: 'shadow-mist', shader: 'void', colorPrimary: '#94A3B8', colorSecondary: '#F5D061', svgFilter: 'metallic', gsapSpin: 'none' },
  'filho-do-sol': { tier: 'mythic', particles: 'gold-sparks', shader: 'solar', colorPrimary: '#F5D061', colorSecondary: '#38BDF8', svgFilter: 'metallic', gsapSpin: 'slow' },
  'forca-cinetica': { tier: 'legendary', particles: 'kinetic-lightning', shader: 'electric', colorPrimary: '#FACC15', colorSecondary: '#E11D48', svgFilter: 'plasma-heat', gsapSpin: 'fast' },
  'mago-santuario': { tier: 'mythic', particles: 'arcane-sparks', shader: 'arcane', colorPrimary: '#F97316', colorSecondary: '#10B981', svgFilter: 'arcane-glow', gsapSpin: 'slow' },
  'linhagem-omega': { tier: 'epic', particles: 'cosmic-dust', shader: 'electric', colorPrimary: '#3B82F6', colorSecondary: '#E11D48', svgFilter: 'metallic', gsapSpin: 'slow' },
  'armadura-centuriao': { tier: 'mythic', particles: 'incandescent-embers', shader: 'electric', colorPrimary: '#22D3EE', colorSecondary: '#DC2626', svgFilter: 'metallic', gsapSpin: 'slow' },
  'simbionte-abissal': { tier: 'legendary', particles: 'shadow-mist', shader: 'void', colorPrimary: '#F8FAFC', colorSecondary: '#475569', svgFilter: 'symbiote-fluid', gsapSpin: 'none' },
  'trono-infinito': { tier: 'mythic', particles: 'cosmic-dust', shader: 'cosmic', colorPrimary: '#F5D061', colorSecondary: '#A855F7', svgFilter: 'arcane-glow', gsapSpin: 'slow' },
  'soberano-abissalia': { tier: 'epic', particles: 'abyssal-bio', shader: 'arcane', colorPrimary: '#10B981', colorSecondary: '#F5D061', svgFilter: 'metallic', gsapSpin: 'slow' },
  'pacto-penumbra': { tier: 'legendary', particles: 'incandescent-embers', shader: 'void', colorPrimary: '#E11D48', colorSecondary: '#E2E8F0', svgFilter: 'plasma-heat', gsapSpin: 'none' },
};

function getGeek20Fx(frame: Geek20FrameVariant): GraphicsFxConfig {
  const pack = GEEK20_PACK_BY_FRAME[frame];
  const [p, s] = pack.palette;
  switch (pack.archetype) {
    case 'vigilante':
      return { tier: 'mythic', particles: 'shadow-mist', shader: 'void', colorPrimary: p, colorSecondary: s, svgFilter: 'metallic', gsapSpin: frame === 'oraculo-da-torre' ? 'slow' : 'none' };
    case 'solar':
      return { tier: 'mythic', particles: 'gold-sparks', shader: 'solar', colorPrimary: p, colorSecondary: s, svgFilter: 'metallic', gsapSpin: 'slow' };
    case 'speedster':
      return { tier: 'mythic', particles: 'kinetic-lightning', shader: 'electric', colorPrimary: p, colorSecondary: s, svgFilter: 'plasma-heat', gsapSpin: 'fast' };
    case 'armor':
      return { tier: 'mythic', particles: 'incandescent-embers', shader: 'electric', colorPrimary: p, colorSecondary: s, svgFilter: 'metallic', gsapSpin: 'slow' };
    case 'arcane':
      return { tier: 'mythic', particles: 'arcane-sparks', shader: 'arcane', colorPrimary: p, colorSecondary: s, svgFilter: 'arcane-glow', gsapSpin: 'slow' };
    case 'symbiote':
      return { tier: 'legendary', particles: 'shadow-mist', shader: 'void', colorPrimary: p, colorSecondary: s, svgFilter: 'symbiote-fluid', gsapSpin: 'none' };
    case 'cosmic':
      return { tier: 'mythic', particles: 'cosmic-dust', shader: 'cosmic', colorPrimary: p, colorSecondary: s, svgFilter: 'arcane-glow', gsapSpin: 'slow' };
    case 'atlante':
      return { tier: 'legendary', particles: 'abyssal-bio', shader: 'arcane', colorPrimary: p, colorSecondary: s, svgFilter: 'metallic', gsapSpin: 'slow' };
  }
}

export function getFrameFxConfig(variant: FrameVariant): GraphicsFxConfig {
  const geek = GEEK_FRAME_FX[variant];
  if (geek) return geek;

  if (variant in GEEK20_PACK_BY_FRAME) {
    return getGeek20Fx(variant as Geek20FrameVariant);
  }

  if (
    variant === 'coroa-de-apolo' ||
    variant === 'sol-de-ouro' ||
    variant === 'forja-de-hefesto' ||
    variant === 'chamas-de-hestia'
  ) {
    return { tier: 'legendary', particles: 'gold-sparks', shader: 'solar', colorPrimary: '#F5D061', colorSecondary: '#EA580C', svgFilter: 'metallic', gsapSpin: 'slow' };
  }

  if (
    variant === 'cyber-oraculo' ||
    variant === 'neko-cyber' ||
    variant === 'nucleo-quantico' ||
    variant === 'glitch-arcade' ||
    variant === 'mecha-titan' ||
    variant === 'valquiria-laser' ||
    variant === 'overclock-rubi'
  ) {
    return { tier: 'legendary', particles: 'kinetic-lightning', shader: 'electric', colorPrimary: '#22D3EE', colorSecondary: '#A855F7', svgFilter: 'plasma-heat', gsapSpin: 'fast' };
  }

  if (
    variant === 'noite-imperial' ||
    variant === 'rosa-gotica' ||
    variant === 'asas-de-morcego' ||
    variant === 'trono-de-hades' ||
    variant === 'corvo-sombrio' ||
    variant === 'eclipse-carmesim' ||
    variant === 'vampiro-nobre' ||
    variant === 'corrente-abissal'
  ) {
    return { tier: 'legendary', particles: 'shadow-mist', shader: 'void', colorPrimary: '#E11D48', colorSecondary: '#94A3B8', svgFilter: 'symbiote-fluid', gsapSpin: 'none' };
  }

  if (
    variant === 'sinfonia-estelar' ||
    variant === 'nevoa-roxa' ||
    variant === 'bruxa-astral' ||
    variant === 'espectro-prateado' ||
    variant === 'ranked-mestre'
  ) {
    return { tier: 'epic', particles: 'cosmic-dust', shader: 'cosmic', colorPrimary: '#A78BFA', colorSecondary: '#22D3EE', svgFilter: 'arcane-glow', gsapSpin: 'slow' };
  }

  if (
    variant === 'mar-de-poseidon' ||
    variant === 'folha-esmeralda' ||
    variant === 'coral-abissal' ||
    variant === 'concha-sereia' ||
    variant === 'bosque-elfico' ||
    variant === 'cristal-glacial'
  ) {
    return { tier: 'epic', particles: 'abyssal-bio', shader: 'arcane', colorPrimary: '#10B981', colorSecondary: '#38BDF8', svgFilter: 'metallic', gsapSpin: 'none' };
  }

  return { tier: 'exclusive', particles: 'gold-sparks', shader: 'solar', colorPrimary: '#F5D061', colorSecondary: '#F9A8D4', svgFilter: 'metallic', gsapSpin: 'none' };
}

export function getBubbleFxConfig(variant: BubbleVariant): GraphicsFxConfig {
  if (variant in GEEK20_PACK_BY_BUBBLE) {
    return getGeek20Fx(GEEK20_PACK_BY_BUBBLE[variant as Geek20BubbleVariant].frameVariant);
  }
  switch (variant) {
    case 'sinal-noturno':
      return getFrameFxConfig('vigilia-gargula');
    case 'cristal-fortaleza':
      return getFrameFxConfig('filho-do-sol');
    case 'pulso-velocista':
      return getFrameFxConfig('forca-cinetica');
    case 'mandala-arcana':
      return getFrameFxConfig('mago-santuario');
    case 'protocolo-mutante':
      return getFrameFxConfig('linhagem-omega');
    case 'reator-tatico':
      return getFrameFxConfig('armadura-centuriao');
    case 'manto-simbionte':
      return getFrameFxConfig('simbionte-abissal');
    case 'decreto-cosmico':
      return getFrameFxConfig('trono-infinito');
    case 'juramento-abissal':
      return getFrameFxConfig('soberano-abissalia');
    case 'codigo-penumbra':
      return getFrameFxConfig('pacto-penumbra');
    case 'edito-de-apolo':
    case 'laurel-vitoria':
      return getFrameFxConfig('coroa-de-apolo');
    case 'circuito-gamer':
    case 'plasma-core':
    case 'overclock-nitro':
      return getFrameFxConfig('cyber-oraculo');
    case 'vela-imperial':
    case 'pergaminho-sombrio':
    case 'chama-hades':
      return getFrameFxConfig('noite-imperial');
    default:
      return { tier: 'epic', particles: 'cosmic-dust', shader: 'solar', colorPrimary: '#D4AF37', colorSecondary: '#93C5FD', svgFilter: 'metallic', gsapSpin: 'none' };
  }
}
