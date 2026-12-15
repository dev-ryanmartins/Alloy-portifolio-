import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { BubbleVariant } from '../../data/catalog';
import {
  BubbleCornerOrnament,
  EXTRA_BUBBLE_DESIGNS,
  ExtraBubbleVariant,
} from '../../data/catalogDesigns';
import { GeekBubbleVariant } from '../../data/catalogGeekItems';
import { Geek20BubbleVariant } from '../../data/catalogGeekExpansion20';
import { getBubbleFxConfig } from '../../data/graphicsFxConfig';
import { getBubbleMaterialPbr } from '../../data/materialPbrConfig';
import { ParticleAuraCanvas } from '../fx/ParticleAuraCanvas';
import { GEEK20_BUBBLE_STYLES, Geek20BubbleCorner } from './GeekExpansionArt';

interface BubbleArtProps {
  variant: BubbleVariant;
  message: string;
  sender?: string;
  compact?: boolean;
  animateParticles?: boolean;
  sweepActive?: boolean;
}

interface BubbleStyleSpec {
  bg: string;
  border: string;
  text: string;
  senderColor: string;
  shadow: string;
  radiusClass?: string;
}

const GEEK_BUBBLE_STYLES: Record<GeekBubbleVariant, BubbleStyleSpec> = {
  'sinal-noturno': {
    bg: 'linear-gradient(135deg, #161C29 0%, #090C12 100%)',
    border: '1.5px solid rgba(148, 163, 184, 0.65)',
    text: '#F1F5F9',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(15, 23, 42, 0.55), inset 0 0 18px rgba(245, 208, 97, 0.08)',
    radiusClass: 'rounded-xl',
  },
  'cristal-fortaleza': {
    bg: 'linear-gradient(135deg, #152547 0%, #0B1224 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.72)',
    text: '#F0F9FF',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(56, 189, 248, 0.2), inset 0 0 16px rgba(220, 38, 38, 0.08)',
    radiusClass: 'rounded-2xl',
  },
  'pulso-velocista': {
    bg: 'linear-gradient(135deg, #3A0817 0%, #16060B 100%)',
    border: '1.5px solid rgba(250, 204, 21, 0.78)',
    text: '#FFF1F2',
    senderColor: '#FACC15',
    shadow: '0 8px 26px rgba(225, 29, 72, 0.25), inset 0 0 18px rgba(250, 204, 21, 0.09)',
    radiusClass: 'rounded-2xl',
  },
  'mandala-arcana': {
    bg: 'linear-gradient(135deg, #281311 0%, #100C14 100%)',
    border: '1.5px solid rgba(249, 115, 22, 0.76)',
    text: '#FEF3C7',
    senderColor: '#FB923C',
    shadow: '0 8px 26px rgba(249, 115, 22, 0.22), inset 0 0 18px rgba(16, 185, 129, 0.09)',
    radiusClass: 'rounded-2xl',
  },
  'protocolo-mutante': {
    bg: 'linear-gradient(135deg, #15213B 0%, #0B111E 100%)',
    border: '1.5px solid rgba(59, 130, 246, 0.72)',
    text: '#EFF6FF',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(37, 99, 235, 0.2)',
    radiusClass: 'rounded-xl',
  },
  'reator-tatico': {
    bg: 'linear-gradient(135deg, #350B0D 0%, #11141E 100%)',
    border: '1.5px solid rgba(34, 211, 238, 0.76)',
    text: '#ECFEFF',
    senderColor: '#22D3EE',
    shadow: '0 8px 28px rgba(34, 211, 238, 0.2), inset 0 0 16px rgba(220, 38, 38, 0.14)',
    radiusClass: 'rounded-xl',
  },
  'manto-simbionte': {
    bg: 'linear-gradient(135deg, #13161E 0%, #050608 100%)',
    border: '1.5px solid rgba(226, 232, 240, 0.62)',
    text: '#F8FAFC',
    senderColor: '#E2E8F0',
    shadow: '0 10px 28px rgba(0, 0, 0, 0.7), inset 0 0 20px rgba(255, 255, 255, 0.06)',
    radiusClass: 'rounded-2xl',
  },
  'decreto-cosmico': {
    bg: 'linear-gradient(135deg, #271440 0%, #10081B 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.78)',
    text: '#FAF5FF',
    senderColor: '#F5D061',
    shadow: '0 8px 28px rgba(168, 85, 247, 0.25), inset 0 0 20px rgba(245, 208, 97, 0.08)',
    radiusClass: 'rounded-2xl',
  },
  'juramento-abissal': {
    bg: 'linear-gradient(135deg, #092622 0%, #061213 100%)',
    border: '1.5px solid rgba(16, 185, 129, 0.74)',
    text: '#ECFDF5',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(16, 185, 129, 0.2)',
    radiusClass: 'rounded-2xl',
  },
  'codigo-penumbra': {
    bg: 'linear-gradient(135deg, #220E15 0%, #0A0B10 100%)',
    border: '1.5px solid rgba(225, 29, 72, 0.74)',
    text: '#F8FAFC',
    senderColor: '#FDA4AF',
    shadow: '0 8px 26px rgba(225, 29, 72, 0.22)',
    radiusClass: 'rounded-xl',
  },
};

function isGeekBubble(variant: BubbleVariant): variant is GeekBubbleVariant {
  return variant in GEEK_BUBBLE_STYLES;
}

function isGeek20Bubble(variant: BubbleVariant): variant is Geek20BubbleVariant {
  return variant in GEEK20_BUBBLE_STYLES;
}

function renderGeekCorner(variant: GeekBubbleVariant, uid: string) {
  switch (variant) {
    case 'sinal-noturno':
      return (
        <svg viewBox="0 0 36 22" className="absolute -top-2.5 -right-2 w-7 h-4.5 pointer-events-none" aria-hidden="true">
          <path d="M18 18 L3 5 L8 13 L2 15 L12 19 L18 16 L24 19 L34 15 L28 13 L33 5 Z" fill="#0B0D14" stroke="#F5D061" strokeWidth="1.4" />
        </svg>
      );
    case 'cristal-fortaleza':
      return (
        <svg viewBox="0 0 28 24" className="absolute -top-2.5 -right-2 w-6 h-5 pointer-events-none" aria-hidden="true">
          <polygon points="8,4 20,4 25,11 14,22 3,11" fill="#DC2626" stroke="#F5D061" strokeWidth="1.6" />
          <polygon points="10,7 18,7 14,17" fill="#F5D061" opacity="0.88" />
        </svg>
      );
    case 'pulso-velocista':
      return (
        <svg viewBox="0 0 28 28" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" fill="#7F1D1D" stroke="#FACC15" strokeWidth="1.6" />
          <polygon points="16,5 9,15 14,15 12,23 19,13 14,13" fill="#FACC15" />
        </svg>
      );
    case 'mandala-arcana':
      return (
        <svg viewBox="0 0 28 28" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" fill="#1C100B" stroke="#F97316" strokeWidth="1.6" />
          <rect x="8.5" y="8.5" width="11" height="11" fill="none" stroke="#FDE68A" strokeWidth="1.1" transform="rotate(45 14 14)" />
          <circle cx="14" cy="14" r="3.2" fill="#10B981" />
        </svg>
      );
    case 'protocolo-mutante':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2 -right-2 w-5.5 h-5.5 pointer-events-none" aria-hidden="true">
          <circle cx="13" cy="13" r="10" fill="#0B111E" stroke="#F5D061" strokeWidth="1.8" />
          <path d="M8 8 L18 18 M18 8 L8 18" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'reator-tatico':
      return (
        <svg viewBox="0 0 28 28" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" fill="#0B0F19" stroke="#F5D061" strokeWidth="1.8" />
          <polygon points="14,7 20,18 8,18" fill="#22D3EE" stroke="#E0F2FE" strokeWidth="1.1" />
        </svg>
      );
    case 'manto-simbionte':
      return (
        <svg viewBox="0 0 32 24" className="absolute -top-2.5 -right-2 w-7 h-5 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id={`sym-b-${uid}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
            </filter>
          </defs>
          <path d="M3 18 C10 6, 22 4, 29 14 C23 18, 13 19, 3 18 Z" fill="#050608" stroke="#E2E8F0" strokeWidth="1.3" filter={`url(#sym-b-${uid})`} />
          <path d="M10 13 Q15 9 18 14 Q14 15 10 13 Z" fill="#FFFFFF" />
          <path d="M20 13 Q23 9 26 14 Q23 15 20 13 Z" fill="#FFFFFF" />
        </svg>
      );
    case 'decreto-cosmico':
      return (
        <svg viewBox="0 0 46 14" className="absolute -top-2 right-3 w-11 h-3.5 pointer-events-none" aria-hidden="true">
          <rect x="1" y="2" width="44" height="10" rx="5" fill="#180D29" stroke="#F5D061" strokeWidth="1.1" />
          {['#F59E0B', '#A855F7', '#3B82F6', '#E11D48', '#10B981', '#FDE047'].map((c, idx) => (
            <circle key={idx} cx={7 + idx * 6.4} cy="7" r="2.3" fill={c} />
          ))}
        </svg>
      );
    case 'juramento-abissal':
      return (
        <svg viewBox="0 0 28 24" className="absolute -top-2.5 -right-2 w-6 h-5 pointer-events-none" aria-hidden="true">
          <path d="M6 16 V6 M14 19 V3 M22 16 V6 M6 14 Q14 19 22 14" fill="none" stroke="#F5D061" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14" cy="15" r="2.4" fill="#10B981" />
        </svg>
      );
    case 'codigo-penumbra':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none" aria-hidden="true">
          <path d="M5 10 C5 4, 21 4, 21 10 C21 15, 18 17, 17 22 H9 C8 17, 5 15, 5 10 Z" fill="#E2E8F0" stroke="#E11D48" strokeWidth="1.4" />
          <circle cx="10" cy="11" r="2" fill="#0B0C10" />
          <circle cx="16" cy="11" r="2" fill="#0B0C10" />
        </svg>
      );
  }
}

function renderCornerOrnament(
  ornament: BubbleCornerOrnament,
  accent: string,
  accent2: string
) {
  switch (ornament) {
    case 'laurel':
      return (
        <svg viewBox="0 0 32 32" className="absolute -top-2 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <path d="M4,26 C8,14 14,8 26,4 C22,12 18,16 14,18 C18,18 22,16 27,13 C20,22 14,25 4,26 Z" fill={accent} />
        </svg>
      );
    case 'meander':
      return (
        <svg viewBox="0 0 40 14" className="absolute -top-2 left-4 w-9 h-3 pointer-events-none" aria-hidden="true">
          <path d="M2 10 H12 V4 H6 V7 H9 M18 10 H28 V4 H22 V7 H25" fill="none" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'seal':
      return (
        <svg viewBox="0 0 28 28" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" fill={accent2} stroke={accent} strokeWidth="2" />
          <path d="M14 8 L16 12 L20 14 L16 16 L14 20 L12 16 L8 14 L12 12 Z" fill={accent} />
        </svg>
      );
    case 'wings':
      return (
        <svg viewBox="0 0 32 24" className="absolute -top-2.5 -right-2.5 w-6 h-5 pointer-events-none" aria-hidden="true">
          <path d="M4,20 C16,20 24,14 30,4 C20,6 12,10 4,20 Z" fill={accent} stroke={accent2} strokeWidth="1.2" />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none animate-twinkle" aria-hidden="true">
          <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill={accent} stroke="#FFFBEB" strokeWidth="0.7" />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 28 28" className="absolute -top-2 -right-2 w-5.5 h-5.5 pointer-events-none animate-rune-float" aria-hidden="true">
          <path d="M6,22 C8,10 14,6 24,4 C20,14 16,18 6,22 Z" fill={accent} stroke={accent2} strokeWidth="1.2" />
          <path d="M8 20 L20 8" stroke="#FFFBEB" strokeWidth="0.8" opacity="0.65" />
        </svg>
      );
    case 'circuit':
      return (
        <svg viewBox="0 0 28 20" className="absolute -top-1.5 -right-1.5 w-6 h-4 pointer-events-none" aria-hidden="true">
          <path d="M2 4 H18 L24 10 V18" fill="none" stroke={accent} strokeWidth="2.4" className="animate-stroke-draw" />
          <circle cx="24" cy="17" r="2.5" fill={accent2} className="animate-symbol-pulse" />
        </svg>
      );
    case 'sakura':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none animate-rune-float" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="12" cy="6" rx="2.6" ry="4" fill={accent} transform={`rotate(${a} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="2.4" fill={accent2} />
        </svg>
      );
    case 'gem':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2 -right-2 w-5.5 h-5.5 pointer-events-none animate-symbol-pulse" aria-hidden="true">
          <polygon points="12,2 21,12 12,22 3,12" fill={accent} stroke={accent2} strokeWidth="1.8" />
          <polygon points="12,5 16,12 12,19 8,12" fill="#FFFFFF" opacity="0.32" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 28 20" className="absolute -bottom-2 -right-1.5 w-6 h-4 pointer-events-none" aria-hidden="true">
          <path d="M2 14 Q9 4 16 12 T26 8" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="22" cy="6" r="2.4" fill={accent2} />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          <path d="M14 3 A9 9 0 1 0 21 15 A7 7 0 1 1 14 3 Z" fill={accent} stroke={accent2} strokeWidth="1" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          <path d="M12 20 C6 15, 3 11, 3 7.5 C3 4.8, 5.2 3, 7.8 3 C9.5 3, 11 4, 12 5.5 C13 4, 14.5 3, 16.2 3 C18.8 3, 21 4.8, 21 7.5 C21 11, 18 15, 12 20 Z" fill={accent} stroke={accent2} strokeWidth="1.1" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          <path d="M12 2 C17 8, 19 13, 16 18 C14 21, 10 21, 8 18 C5 14, 7 8, 12 2 Z" fill={accent} stroke={accent2} strokeWidth="1.1" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 28 22" className="absolute -top-2.5 -right-2 w-6 h-4.5 pointer-events-none" aria-hidden="true">
          <polygon points="3,18 2,6 9,12 14,3 19,12 26,6 25,18" fill={accent} stroke={accent2} strokeWidth="1.2" />
        </svg>
      );
    case 'cat-paw':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          <ellipse cx="12" cy="15" rx="5" ry="4" fill={accent} />
          <circle cx="7" cy="9" r="2" fill={accent2} />
          <circle cx="12" cy="7" r="2" fill={accent2} />
          <circle cx="17" cy="9" r="2" fill={accent2} />
        </svg>
      );
    case 'bat':
      return (
        <svg viewBox="0 0 28 20" className="absolute -top-2.5 -right-2 w-6 h-4.5 pointer-events-none" aria-hidden="true">
          <path d="M14 14 L4 6 L7 12 L2 14 L10 17 L14 15 L18 17 L26 14 L21 12 L24 6 Z" fill={accent} stroke={accent2} strokeWidth="1" />
        </svg>
      );
  }
}

export function BubbleArt({
  variant,
  message,
  sender,
  compact = false,
  animateParticles = false,
  sweepActive = false,
}: BubbleArtProps) {
  const uid = useId().replace(/:/g, '');
  const sweepRef = useRef<HTMLDivElement>(null);

  const fx = getBubbleFxConfig(variant);

  useEffect(() => {
    const beam = sweepRef.current;
    if (!beam || !sweepActive) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        beam,
        { xPercent: -120, opacity: 0 },
        {
          xPercent: 160,
          opacity: 0.65,
          duration: 0.7,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(beam, { opacity: 0 });
          },
        }
      );
    }, beam);
    return () => ctx.revert();
  }, [sweepActive]);

  const baseStyles: Record<
    Exclude<
      BubbleVariant,
      ExtraBubbleVariant | GeekBubbleVariant | Geek20BubbleVariant
    >,
    BubbleStyleSpec
  > = {
    'edito-de-apolo': {
      bg: 'linear-gradient(135deg, #1E1A12 0%, #14151D 100%)',
      border: '1.5px solid rgba(212, 175, 55, 0.72)',
      text: '#F8F9FA',
      senderColor: '#F5D061',
      shadow: '0 8px 24px rgba(212, 175, 55, 0.14)',
    },
    'pilar-do-olimpo': {
      bg: 'linear-gradient(135deg, #1A2234 0%, #121722 100%)',
      border: '1.5px solid rgba(96, 165, 250, 0.58)',
      text: '#F8F9FA',
      senderColor: '#93C5FD',
      shadow: '0 8px 24px rgba(37, 99, 235, 0.16)',
    },
    'vela-imperial': {
      bg: 'linear-gradient(135deg, #2A0F18 0%, #140B10 100%)',
      border: '1.5px solid rgba(212, 175, 55, 0.65)',
      text: '#FDF2F4',
      senderColor: '#FDA4AF',
      shadow: '0 8px 24px rgba(190, 18, 60, 0.2)',
    },
    'asas-de-cristal': {
      bg: 'linear-gradient(135deg, #1D2536 0%, #141926 100%)',
      border: '1.5px solid rgba(226, 232, 240, 0.55)',
      text: '#F8FAFC',
      senderColor: '#BAE6FD',
      shadow: '0 8px 24px rgba(186, 230, 253, 0.12)',
    },
    'nebulosa-sonora': {
      bg: 'linear-gradient(135deg, #231A3F 0%, #141226 100%)',
      border: '1.5px solid rgba(167, 139, 250, 0.65)',
      text: '#F5F3FF',
      senderColor: '#DDD6FE',
      shadow: '0 8px 24px rgba(139, 92, 246, 0.18)',
    },
    'trevo-botanico': {
      bg: 'linear-gradient(135deg, #0E251B 0%, #091711 100%)',
      border: '1.5px solid rgba(16, 185, 129, 0.65)',
      text: '#ECFDF5',
      senderColor: '#6EE7B7',
      shadow: '0 8px 24px rgba(16, 185, 129, 0.16)',
    },
    'circuito-gamer': {
      bg: 'linear-gradient(135deg, #0E1B2E 0%, #09111E 100%)',
      border: '1.5px solid rgba(34, 211, 238, 0.68)',
      text: '#ECFEFF',
      senderColor: '#67E8F9',
      shadow: '0 8px 24px rgba(34, 211, 238, 0.16)',
    },
    'nuvem-sakura': {
      bg: 'linear-gradient(135deg, #2D1825 0%, #190E16 100%)',
      border: '1.5px solid rgba(249, 168, 212, 0.65)',
      text: '#FFF1F2',
      senderColor: '#FBCFE8',
      shadow: '0 8px 24px rgba(244, 114, 182, 0.16)',
    },
    'pergaminho-sombrio': {
      bg: 'linear-gradient(135deg, #22101A 0%, #110A10 100%)',
      border: '1.5px solid rgba(225, 29, 72, 0.65)',
      text: '#F8FAFC',
      senderColor: '#FDA4AF',
      shadow: '0 8px 24px rgba(225, 29, 72, 0.18)',
    },
    'onda-celeste': {
      bg: 'linear-gradient(135deg, #0E2336 0%, #091522 100%)',
      border: '1.5px solid rgba(6, 182, 212, 0.65)',
      text: '#F0FDFA',
      senderColor: '#67E8F9',
      shadow: '0 8px 24px rgba(6, 182, 212, 0.16)',
    },
  };

  const extra =
    variant in EXTRA_BUBBLE_DESIGNS
      ? EXTRA_BUBBLE_DESIGNS[variant as ExtraBubbleVariant]
      : undefined;
  const geek = isGeekBubble(variant) ? GEEK_BUBBLE_STYLES[variant] : undefined;
  const geek20 = isGeek20Bubble(variant)
    ? GEEK20_BUBBLE_STYLES[variant]
    : undefined;
  const s =
    geek ??
    geek20 ??
    extra ??
    baseStyles[
      variant as Exclude<
        BubbleVariant,
        ExtraBubbleVariant | GeekBubbleVariant | Geek20BubbleVariant
      >
    ];
  const radiusClass =
    geek?.radiusClass ?? geek20?.radiusClass ?? extra?.radiusClass ?? 'rounded-2xl';
  const pbr = getBubbleMaterialPbr(variant);

  return (
    <div
      className={`relative pbr-bubble-glass ${radiusClass} ${compact ? 'px-3.5 py-2.5' : 'px-4 py-3'} max-w-full`}
      style={{
        background: s.bg,
        border: s.border,
        boxShadow: `${s.shadow}, inset 0 1px 0 ${pbr.specularTint}2e`,
      }}
    >
      {/* Clipped FX surface: PBR Fresnel corner sheen + GSAP light sweep + viewport-gated Canvas particles */}
      <div
        className={`absolute inset-0 ${radiusClass} overflow-hidden pointer-events-none`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 88% 12%, ${pbr.fresnelRim} 0%, transparent 48%), linear-gradient(180deg, ${pbr.specularTint}12 0%, transparent 42%)`,
            opacity: 0.72,
          }}
        />
        {animateParticles && (
          <ParticleAuraCanvas
            preset={fx.particles}
            colorPrimary={fx.colorPrimary}
            colorSecondary={fx.colorSecondary}
            shape="rect"
            density={compact ? 8 : 14}
            className="absolute inset-0 w-full h-full opacity-85"
          />
        )}
        <div
          ref={sweepRef}
          className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 opacity-0"
        />
      </div>

      {/* Geek Corner Crests */}
      {geek && renderGeekCorner(variant as GeekBubbleVariant, uid)}
      {geek20 && <Geek20BubbleCorner variant={variant as Geek20BubbleVariant} uid={uid} />}

      {/* Parametric Corner Ornament for 40 Extra Bubbles */}
      {extra && renderCornerOrnament(extra.ornament, extra.accent, extra.accent2)}

      {/* Preserved Bespoke Ornaments for the 10 Original Bubbles */}
      {variant === 'edito-de-apolo' && (
        <>
          <svg viewBox="0 0 32 32" className="absolute -top-2 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
            <path d="M4,26 C8,14 14,8 26,4 C22,12 18,16 14,18 C18,18 22,16 27,13 C20,22 14,25 4,26 Z" fill="#F5D061" />
          </svg>
          <svg viewBox="0 0 32 32" className="absolute -bottom-1.5 -left-1.5 w-4 h-4 pointer-events-none" aria-hidden="true">
            <polygon points="16,2 28,16 16,30 4,16" fill="#D4AF37" />
          </svg>
        </>
      )}

      {variant === 'pilar-do-olimpo' && (
        <>
          <svg viewBox="0 0 40 14" className="absolute -top-2 left-4 w-9 h-3 pointer-events-none" aria-hidden="true">
            <path d="M2 10 H12 V4 H6 V7 H9 M18 10 H28 V4 H22 V7 H25" fill="none" stroke="#D4AF37" strokeWidth="2" />
          </svg>
          <svg viewBox="0 0 20 20" className="absolute -bottom-2 -right-1.5 w-5 h-5 pointer-events-none" aria-hidden="true">
            <polygon points="10,1 18,10 10,19 2,10" fill="#2563EB" stroke="#F5D061" strokeWidth="1.8" />
          </svg>
        </>
      )}

      {variant === 'vela-imperial' && (
        <svg viewBox="0 0 28 28" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill="#9F1239" stroke="#F5D061" strokeWidth="2" />
          <path d="M14 7 L16 12 L21 14 L16 16 L14 21 L12 16 L7 14 L12 12 Z" fill="#F5D061" />
        </svg>
      )}

      {variant === 'asas-de-cristal' && (
        <>
          <svg viewBox="0 0 32 24" className="absolute -top-2.5 -left-2.5 w-6 h-5 pointer-events-none" aria-hidden="true">
            <path d="M28,20 C16,20 8,14 2,4 C12,6 20,10 28,20 Z" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
          <svg viewBox="0 0 32 24" className="absolute -bottom-2 -right-2.5 w-6 h-5 pointer-events-none" aria-hidden="true">
            <path d="M4,4 C16,4 24,10 30,20 C20,18 12,14 4,4 Z" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
        </>
      )}

      {variant === 'nebulosa-sonora' && (
        <>
          <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none animate-twinkle" aria-hidden="true">
            <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="#FDE68A" stroke="#FFFBEB" strokeWidth="0.7" />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute -bottom-2 left-3 w-4.5 h-4.5 pointer-events-none animate-rune-float" aria-hidden="true">
            <circle cx="8" cy="17" r="3" fill="#A78BFA" />
            <path d="M10.5 17 V7 L18 5 V14" fill="none" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </>
      )}

      {variant === 'trevo-botanico' && (
        <>
          <svg viewBox="0 0 28 28" className="absolute -top-2 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
            <path d="M6,22 C8,10 14,6 24,4 C20,14 16,18 6,22 Z" fill="#10B981" stroke="#F5D061" strokeWidth="1.2" />
          </svg>
          <svg viewBox="0 0 16 16" className="absolute -bottom-1.5 left-3 w-3.5 h-3.5 pointer-events-none" aria-hidden="true">
            <circle cx="8" cy="8" r="5" fill="#F5D061" />
          </svg>
        </>
      )}

      {variant === 'circuito-gamer' && (
        <>
          <svg viewBox="0 0 28 20" className="absolute -top-1.5 -right-1.5 w-6 h-4 pointer-events-none" aria-hidden="true">
            <path d="M2 4 H18 L24 10 V18" fill="none" stroke="#22D3EE" strokeWidth="2.5" />
            <circle cx="24" cy="17" r="2.5" fill="#F5D061" />
          </svg>
          <svg viewBox="0 0 24 16" className="absolute -bottom-1.5 -left-1.5 w-5 h-3.5 pointer-events-none" aria-hidden="true">
            <path d="M22 12 H6 L2 8 V2" fill="none" stroke="#F5D061" strokeWidth="2.2" />
          </svg>
        </>
      )}

      {variant === 'nuvem-sakura' && (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="12" cy="6" rx="2.6" ry="4" fill="#FBCFE8" transform={`rotate(${a} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="2.4" fill="#FDE047" />
        </svg>
      )}

      {variant === 'pergaminho-sombrio' && (
        <svg viewBox="0 0 24 24" className="absolute -top-2 -right-2 w-5 h-5 pointer-events-none" aria-hidden="true">
          <polygon points="12,2 21,12 12,22 3,12" fill="#E11D48" stroke="#CBD5E1" strokeWidth="1.8" />
        </svg>
      )}

      {variant === 'onda-celeste' && (
        <svg viewBox="0 0 28 20" className="absolute -bottom-2 -right-1.5 w-6 h-4 pointer-events-none" aria-hidden="true">
          <path d="M2 14 Q9 4 16 12 T26 8" fill="none" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="22" cy="6" r="2.5" fill="#F8FAFC" />
        </svg>
      )}

      <div className="relative z-10">
        {sender && (
          <div
            className="text-[11px] font-semibold tracking-wide mb-0.5"
            style={{ color: s.senderColor }}
          >
            {sender}
          </div>
        )}
        <p
          className={`${compact ? 'text-xs' : 'text-sm'} leading-relaxed`}
          style={{ color: s.text }}
        >
          {message}
        </p>
      </div>
    </div>
  );
}
