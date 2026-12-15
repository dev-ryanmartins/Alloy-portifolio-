import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { FrameVariant } from '../../data/catalog';
import {
  EXTRA_FRAME_DESIGNS,
  ExtraFrameVariant,
  FrameDesignSpec,
} from '../../data/catalogDesigns';
import { GeekFrameVariant } from '../../data/catalogGeekItems';
import { Geek20FrameVariant } from '../../data/catalogGeekExpansion20';
import { getFrameFxConfig } from '../../data/graphicsFxConfig';
import { getFrameMaterialPbr } from '../../data/materialPbrConfig';
import { ParticleAuraCanvas } from '../fx/ParticleAuraCanvas';
import { ShaderAuraCanvas } from '../fx/ShaderAuraCanvas';
import { GeekFrameArt } from './GeekFrameArt';
import { GEEK20_FRAME_BG, Geek20FrameArt } from './GeekExpansionArt';

interface FrameArtProps {
  variant: FrameVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  initials?: string;
  animate?: boolean;
  showParticles?: boolean;
  showShader?: boolean;
  sweepActive?: boolean;
  mouseNorm?: { x: number; y: number };
}

const SIZE_MAP = {
  xs: 46,
  sm: 72,
  md: 112,
  lg: 148,
  xl: 188,
};

function renderExtraFrameVector(
  design: FrameDesignSpec,
  uid: string,
  animate: boolean,
  isCompact: boolean
) {
  const { rim, motif, crown, primary, secondary, accent } = design;

  return (
    <g>
      {/* 1. Rim Architecture */}
      {rim === 'double-ring' && (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke={primary} strokeWidth="4.8" opacity="0.92" />
          <circle cx="100" cy="100" r="66" fill="none" stroke={secondary} strokeWidth="1.8" strokeDasharray="5 4" opacity="0.82" />
        </g>
      )}

      {rim === 'octagon-hud' && (
        <g>
          <polygon
            points="100,21 156,44 179,100 156,156 100,179 44,156 21,100 44,44"
            fill="none"
            stroke={primary}
            strokeWidth="3.6"
            opacity="0.92"
          />
          <circle cx="100" cy="100" r="67" fill="none" stroke={secondary} strokeWidth="1.6" strokeDasharray="10 5" opacity="0.85" />
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="14"
              x2="100"
              y2="25"
              stroke={accent}
              strokeWidth="2.4"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      )}

      {rim === 'scallop-petal' && (
        <g>
          <circle cx="100" cy="100" r="72" fill="none" stroke={primary} strokeWidth="4.2" opacity="0.9" />
          {Array.from({ length: 16 }).map((_, idx) => (
            <circle
              key={idx}
              cx="100"
              cy="24"
              r="5.2"
              fill={idx % 2 === 0 ? secondary : primary}
              opacity="0.85"
              transform={`rotate(${idx * 22.5} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="66" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        </g>
      )}

      {rim === 'spiked-crown' && (
        <g>
          <circle cx="100" cy="100" r="72" fill="none" stroke="#11131A" strokeWidth="9" />
          <circle cx="100" cy="100" r="76" fill="none" stroke={primary} strokeWidth="2.2" />
          <circle cx="100" cy="100" r="67" fill="none" stroke={secondary} strokeWidth="2" />
          {Array.from({ length: 12 }).map((_, idx) => (
            <polygon
              key={idx}
              points="100,11 104,24 96,24"
              fill={idx % 2 === 0 ? primary : accent}
              transform={`rotate(${idx * 30} 100 100)`}
            />
          ))}
        </g>
      )}

      {rim === 'meander-band' && (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke={secondary} strokeWidth="9" opacity="0.28" />
          <circle cx="100" cy="100" r="78" fill="none" stroke={primary} strokeWidth="2.2" />
          <circle cx="100" cy="100" r="68" fill="none" stroke={primary} strokeWidth="2.2" />
          {Array.from({ length: 12 }).map((_, idx) => (
            <path
              key={idx}
              d="M94 24 H106 V30 H99 V27 H103"
              fill="none"
              stroke={accent}
              strokeWidth="1.6"
              transform={`rotate(${idx * 30} 100 100)`}
            />
          ))}
        </g>
      )}

      {rim === 'pearl-beads' && (
        <g>
          <circle cx="100" cy="100" r="72" fill="none" stroke={secondary} strokeWidth="2.2" opacity="0.65" />
          {Array.from({ length: 24 }).map((_, idx) => (
            <circle
              key={idx}
              cx="100"
              cy="28"
              r={idx % 2 === 0 ? 4.4 : 3.2}
              fill={idx % 2 === 0 ? accent : primary}
              stroke={secondary}
              strokeWidth="0.9"
              transform={`rotate(${idx * 15} 100 100)`}
            />
          ))}
        </g>
      )}

      {rim === 'rune-ring' && (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#11131C" strokeWidth="10" />
          <circle cx="100" cy="100" r="78" fill="none" stroke={primary} strokeWidth="2" />
          <circle cx="100" cy="100" r="67" fill="none" stroke={secondary} strokeWidth="1.6" />
          {Array.from({ length: 8 }).map((_, idx) => (
            <polygon
              key={idx}
              points="100,22 104,27 100,32 96,27"
              fill={idx % 2 === 0 ? secondary : accent}
              transform={`rotate(${idx * 45} 100 100)`}
            />
          ))}
        </g>
      )}

      {rim === 'velvet-shield' && (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke={primary} strokeWidth="4.8" />
          <circle cx="100" cy="100" r="67" fill="none" stroke={secondary} strokeWidth="1.8" />
          <path
            d="M72 165 Q100 186 128 165 L120 153 Q100 165 80 153 Z"
            fill={primary}
            stroke={secondary}
            strokeWidth="2"
          />
          <polygon points="100,162 106,170 100,178 94,170" fill={accent} />
        </g>
      )}

      {/* 2. Ornament Motif */}
      {(motif === 'laurel' || motif === 'leaves') && (
        <g>
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              {[35, 58, 82, 106, 128].map((deg, idx) => (
                <path
                  key={deg}
                  d="M100 26 C91 16, 82 21, 84 30 C91 33, 96 31, 100 26 Z"
                  fill={idx % 2 === 0 ? primary : secondary}
                  stroke="#0B0C10"
                  strokeWidth="0.7"
                  transform={`rotate(${-deg} 100 100)`}
                />
              ))}
            </g>
          ))}
        </g>
      )}

      {(motif === 'wings' || motif === 'feathers') && (
        <g>
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path
                d="M34 92 C12 72, 14 48, 36 42 C24 62, 26 78, 42 86 Z"
                fill={primary}
                stroke={accent}
                strokeWidth="1.1"
              />
              <path
                d="M32 106 C14 96, 14 78, 30 70 C24 85, 28 96, 40 104 Z"
                fill={secondary}
                opacity="0.9"
              />
            </g>
          ))}
        </g>
      )}

      {motif === 'bat-wings' && (
        <g>
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path
                d="M34 96 L12 66 L26 60 L20 44 L44 58 L38 82 Z"
                fill={primary}
                stroke={secondary}
                strokeWidth="1.2"
              />
            </g>
          ))}
        </g>
      )}

      {motif === 'cat-ears' && (
        <g>
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path
                d="M42 52 L34 16 L66 36 Z"
                fill={primary}
                stroke={accent}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M45 45 L40 25 L58 37 Z" fill={secondary} opacity="0.85" />
            </g>
          ))}
        </g>
      )}

      {motif === 'butterflies' && (
        <g>
          {[
            { x: 42, y: 48, rot: -26, s: 0.94 },
            { x: 158, y: 150, rot: 145, s: 0.88 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.rot}) scale(${b.s})`}>
              <g className={animate && !isCompact ? 'animate-flutter' : ''} style={{ transformOrigin: '0px 2px' }}>
                <path d="M0,0 C-14,-17 -24,-6 -13,4 C-21,12 -9,19 0,6 Z" fill={primary} stroke={accent} strokeWidth="1.1" />
                <path d="M0,0 C14,-17 24,-6 13,4 C21,12 9,19 0,6 Z" fill={secondary} stroke={accent} strokeWidth="1.1" />
                <path d="M-4,-2 C-10,-8 -13,-2 -6,3 M4,-2 C10,-8 13,-2 6,3" fill="none" stroke="#FFFBEB" strokeWidth="0.7" opacity="0.7" />
                <ellipse cx="0" cy="2" rx="1.4" ry="6.2" fill={accent} />
              </g>
            </g>
          ))}
        </g>
      )}

      {motif === 'sakura' && (
        <g>
          {[
            { x: 40, y: 48, s: 0.92 },
            { x: 160, y: 150, s: 0.85 },
          ].map((fl, i) => (
            <g key={i} transform={`translate(${fl.x},${fl.y}) scale(${fl.s})`} data-gsap-float={i % 2 === 0 ? 'up' : 'down'}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx="0" cy="-8" rx="4.5" ry="7" fill={secondary} stroke={primary} strokeWidth="0.9" transform={`rotate(${a})`} />
              ))}
              <circle cx="0" cy="0" r="3.4" fill={accent} />
            </g>
          ))}
        </g>
      )}

      {motif === 'hearts' && (
        <g>
          {[
            { x: 38, y: 50, rot: -20 },
            { x: 162, y: 148, rot: 22 },
          ].map((h, i) => (
            <g key={i} transform={`translate(${h.x},${h.y}) rotate(${h.rot})`} data-gsap-pulse="1">
              <path
                d="M0,6 C-10,-2 -12,-12 -4,-12 C0,-12 0,-7 0,-7 C0,-7 0,-12 4,-12 C12,-12 10,-2 0,6 Z"
                fill={primary}
                stroke={secondary}
                strokeWidth="1.2"
              />
              <path d="M-5,-7 C-6,-9 -3,-9 -2,-7" fill="none" stroke="#FFFBEB" strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
            </g>
          ))}
        </g>
      )}

      {(motif === 'crystals' || motif === 'thorns') && (
        <g>
          {[42, 138, 222, 318].map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <polygon
                points="100,11 108,26 100,39 92,26"
                fill={idx % 2 === 0 ? primary : secondary}
                stroke={accent}
                strokeWidth="1.2"
              />
              <polygon points="100,11 104,26 100,39 96,26" fill="#FFFFFF" opacity="0.32" />
            </g>
          ))}
        </g>
      )}

      {motif === 'stars' && (
        <g>
          {[
            { x: 36, y: 48, c: accent },
            { x: 166, y: 52, c: secondary },
            { x: 34, y: 148, c: primary },
            { x: 164, y: 150, c: accent },
          ].map((st, idx) => (
            <g
              key={idx}
              transform={`translate(${st.x},${st.y})`}
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ animationDelay: `${idx * 0.4}s` }}
            >
              <path
                d="M0,-8.5 L2.4,-2.4 L8.5,0 L2.4,2.4 L0,8.5 L-2.4,2.4 L-8.5,0 L-2.4,-2.4 Z"
                fill={st.c}
                stroke="#FFFBEB"
                strokeWidth="0.7"
              />
              <circle cx="0" cy="0" r="1.8" fill="#FFFFFF" />
            </g>
          ))}
        </g>
      )}

      {motif === 'flames' && (
        <g>
          {[36, 144, 216, 324].map((deg, idx) => (
            <path
              key={deg}
              d="M100,12 C108,22 106,32 100,35 C94,32 92,22 100,12 Z"
              fill={idx % 2 === 0 ? primary : secondary}
              stroke={accent}
              strokeWidth="0.9"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      )}

      {motif === 'waves' && (
        <g>
          {[
            { x: 32, y: 66, r: 4.2 },
            { x: 168, y: 72, r: 3.8 },
            { x: 36, y: 138, r: 3.6 },
            { x: 164, y: 136, r: 4.5 },
          ].map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={accent} stroke={primary} strokeWidth="1.4" />
          ))}
        </g>
      )}

      {motif === 'gears' && (
        <g>
          {[45, 135, 225, 315].map((deg) => (
            <rect
              key={deg}
              x="95"
              y="18"
              width="10"
              height="10"
              rx="2"
              fill={secondary}
              stroke={accent}
              strokeWidth="1.2"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      )}

      {/* 3. Top Crown / Focal Emblem */}
      {crown === 'crescent' && (
        <path
          d="M94 12 A13 13 0 1 0 112 32 A10 10 0 1 1 94 12 Z"
          fill={accent}
          stroke={primary}
          strokeWidth="1.2"
        />
      )}
      {crown === 'sun' && (
        <g>
          <circle cx="100" cy="24" r="9" fill="#0B0C10" stroke={primary} strokeWidth="2.4" />
          <circle cx="100" cy="24" r="4.5" fill={accent} />
        </g>
      )}
      {crown === 'gem' && (
        <polygon points="100,12 109,24 100,36 91,24" fill={secondary} stroke={accent} strokeWidth="2" />
      )}
      {crown === 'crown' && (
        <path
          d="M84 32 L82 18 L92 25 L100 13 L108 25 L118 18 L116 32 Z"
          fill={primary}
          stroke={accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
      {crown === 'ribbon' && (
        <g transform="translate(100,25)">
          <path d="M0,0 L-16,-9 L-14,7 Z M0,0 L16,-9 L14,7 Z" fill={primary} stroke={secondary} strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4.2" fill={accent} />
        </g>
      )}
      {crown === 'visor' && (
        <path
          d="M82 22 L92 14 H108 L118 22 L108 28 H92 Z"
          fill="#0B0C10"
          stroke={secondary}
          strokeWidth="2.2"
        />
      )}
      {crown === 'trident' && (
        <path
          d="M90 28 V16 M100 32 V12 M110 28 V16 M90 25 Q100 31 110 25"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
      {crown === 'lotus' && (
        <g transform="translate(100,24)">
          <path d="M0,-12 C6,-4 6,6 0,9 C-6,6 -6,-4 0,-12 Z" fill={secondary} />
          <path d="M-2,6 C-12,2 -14,-6 -6,-8 C-4,-2 -2,2 -2,6 Z" fill={primary} />
          <path d="M2,6 C12,2 14,-6 6,-8 C4,-2 2,2 2,6 Z" fill={primary} />
        </g>
      )}
      {crown === 'rose' && (
        <g transform="translate(100,24)">
          <circle cx="0" cy="0" r="10" fill={primary} stroke={secondary} strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4.5" fill={accent} />
        </g>
      )}
      {crown === 'owl' && (
        <g transform="translate(100,24)">
          <circle cx="-5" cy="0" r="4.5" fill="#0B0C10" stroke={primary} strokeWidth="1.6" />
          <circle cx="5" cy="0" r="4.5" fill="#0B0C10" stroke={primary} strokeWidth="1.6" />
          <circle cx="-5" cy="0" r="2" fill={secondary} />
          <circle cx="5" cy="0" r="2" fill={secondary} />
        </g>
      )}
      {(crown === 'halo' || crown === 'star') && (
        <ellipse
          cx="100"
          cy="19"
          rx="22"
          ry="6"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          opacity="0.92"
        />
      )}

      {/* Keep reference to uid valid */}
      <defs>
        <linearGradient id={`ex-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
      </defs>
    </g>
  );
}

const GEEK_INNER_BG: Partial<Record<GeekFrameVariant, string>> = {
  'vigilia-gargula': 'linear-gradient(145deg, #1E293B 0%, #090B10 100%)',
  'filho-do-sol': 'linear-gradient(145deg, #172554 0%, #090D18 100%)',
  'forca-cinetica': 'linear-gradient(145deg, #3F0A18 0%, #0E070A 100%)',
  'mago-santuario': 'linear-gradient(145deg, #2D1510 0%, #0B0D14 100%)',
  'linhagem-omega': 'linear-gradient(145deg, #172554 0%, #0B0F1B 100%)',
  'armadura-centuriao': 'linear-gradient(145deg, #3B0D0C 0%, #0A0C12 100%)',
  'simbionte-abissal': 'linear-gradient(145deg, #111827 0%, #050608 100%)',
  'trono-infinito': 'linear-gradient(145deg, #2A1642 0%, #0B0814 100%)',
  'soberano-abissalia': 'linear-gradient(145deg, #072923 0%, #050E0E 100%)',
  'pacto-penumbra': 'linear-gradient(145deg, #241016 0%, #090A0F 100%)',
};

function isGeekFrame(variant: FrameVariant): variant is GeekFrameVariant {
  return variant in GEEK_INNER_BG;
}

function isGeek20Frame(variant: FrameVariant): variant is Geek20FrameVariant {
  return variant in GEEK20_FRAME_BG;
}

export function FrameArt({
  variant,
  size = 'md',
  initials = 'AL',
  animate = true,
  showParticles,
  showShader = false,
  sweepActive = false,
  mouseNorm,
}: FrameArtProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const px = SIZE_MAP[size];
  const isCompact = size === 'xs' || size === 'sm';
  const fx = getFrameFxConfig(variant);
  const pbr = getFrameMaterialPbr(variant);
  const particlesEnabled = showParticles ?? (animate && !isCompact);
  const specX = Math.round((mouseNorm?.x ?? 0.34) * 100);
  const specY = Math.round((mouseNorm?.y ?? 0.28) * 100);

  const extraDesign =
    variant in EXTRA_FRAME_DESIGNS
      ? EXTRA_FRAME_DESIGNS[variant as ExtraFrameVariant]
      : undefined;
  const geekInner = isGeekFrame(variant)
    ? GEEK_INNER_BG[variant]
    : isGeek20Frame(variant)
      ? GEEK20_FRAME_BG[variant]
      : undefined;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !animate || size === 'xs') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const spinTargets = el.querySelectorAll('[data-gsap-spin]');
      spinTargets.forEach((node) => {
        const mode = node.getAttribute('data-gsap-spin');
        gsap.to(node, {
          rotation: 360,
          duration: mode === 'fast' ? 14 : 28,
          repeat: -1,
          ease: 'none',
          transformOrigin: '100px 100px',
        });
      });

      const floatTargets = el.querySelectorAll('[data-gsap-float]');
      floatTargets.forEach((node, idx) => {
        gsap.to(node, {
          y: node.getAttribute('data-gsap-float') === 'down' ? 3 : -3,
          duration: 2.4 + (idx % 3) * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      const pulseTargets = el.querySelectorAll('[data-gsap-pulse]');
      pulseTargets.forEach((node, idx) => {
        gsap.to(node, {
          scale: 1.12,
          opacity: 1,
          duration: 1.8 + (idx % 2) * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, el);

    return () => ctx.revert();
  }, [variant, animate, size]);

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
          xPercent: 140,
          opacity: 0.75,
          duration: 0.75,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(beam, { opacity: 0 });
          },
        }
      );
    }, beam);

    return () => ctx.revert();
  }, [sweepActive]);

  return (
    <div
      ref={rootRef}
      className="relative inline-flex items-center justify-center select-none shrink-0"
      style={{ width: px, height: px }}
    >
      {/* Subtle volumetric aura behind frame */}
      <div
        className="absolute inset-2 rounded-full blur-md opacity-60 pointer-events-none"
        style={{
          background: geekInner
            ? `radial-gradient(circle, ${fx.colorPrimary}55 0%, ${fx.colorSecondary}22 45%, transparent 74%)`
            : extraDesign
              ? `radial-gradient(circle, ${extraDesign.aura} 0%, transparent 72%)`
              : variant === 'coroa-de-apolo' || variant === 'sol-de-ouro'
                ? 'radial-gradient(circle, rgba(245,208,97,0.38) 0%, transparent 72%)'
                : variant === 'marmore-do-olimpo'
                  ? 'radial-gradient(circle, rgba(59,130,246,0.34) 0%, transparent 72%)'
                  : variant === 'noite-imperial' || variant === 'rosa-gotica'
                    ? 'radial-gradient(circle, rgba(225,29,72,0.42) 0%, transparent 72%)'
                    : variant === 'borboletas-de-luz'
                      ? 'radial-gradient(circle, rgba(186,230,253,0.38) 0%, transparent 72%)'
                      : variant === 'folha-esmeralda'
                        ? 'radial-gradient(circle, rgba(16,185,129,0.36) 0%, transparent 72%)'
                        : variant === 'cyber-oraculo' || variant === 'mar-de-poseidon'
                          ? 'radial-gradient(circle, rgba(34,211,238,0.38) 0%, transparent 72%)'
                          : variant === 'doce-cerejeira'
                            ? 'radial-gradient(circle, rgba(249,168,212,0.38) 0%, transparent 72%)'
                            : 'radial-gradient(circle, rgba(168,85,247,0.42) 0%, transparent 72%)',
        }}
      />

      {/* WebGL Custom GLSL Shader Ring (Hero, PreviewModal, Sandbox & Hovered Cards) */}
      {showShader && size !== 'xs' && (
        <ShaderAuraCanvas
          mode={fx.shader}
          colorPrimary={fx.colorPrimary}
          colorSecondary={fx.colorSecondary}
          size={px}
          mouseNorm={mouseNorm}
          className="absolute inset-0 z-0"
        />
      )}

      {/* Viewport-Gated HTML5 Canvas Reactive Particle System */}
      {particlesEnabled && size !== 'xs' && (
        <ParticleAuraCanvas
          preset={fx.particles}
          colorPrimary={fx.colorPrimary}
          colorSecondary={fx.colorSecondary}
          shape="ring"
          density={size === 'xl' ? 24 : size === 'sm' ? 10 : 16}
          className="absolute inset-0 w-full h-full z-10"
        />
      )}

      {/* Inner Avatar Portrait Circle with PBR Specular & Houdini Fresnel Rim */}
      <div
        className="relative rounded-full overflow-hidden flex items-center justify-center z-10"
        style={{
          width: px * 0.64,
          height: px * 0.64,
          boxShadow: `inset 0 1.5px 3px ${pbr.specularTint}52, inset 0 -5px 12px ${pbr.bevelShadow}, 0 0 14px ${pbr.fresnelRim}`,
          border: `1.2px solid ${pbr.specularTint}38`,
          background: geekInner
            ? geekInner
            : extraDesign
              ? extraDesign.innerBg
              : variant === 'marmore-do-olimpo'
                ? 'linear-gradient(145deg, #1E293B 0%, #0F172A 100%)'
                : variant === 'noite-imperial' || variant === 'rosa-gotica'
                  ? 'linear-gradient(145deg, #2B0B14 0%, #0B0C10 100%)'
                  : variant === 'borboletas-de-luz'
                    ? 'linear-gradient(145deg, #1E293B 0%, #172554 100%)'
                    : variant === 'folha-esmeralda'
                      ? 'linear-gradient(145deg, #0E2B20 0%, #071510 100%)'
                      : variant === 'cyber-oraculo' || variant === 'mar-de-poseidon'
                        ? 'linear-gradient(145deg, #0D2234 0%, #07101A 100%)'
                        : variant === 'doce-cerejeira'
                          ? 'linear-gradient(145deg, #351828 0%, #160C12 100%)'
                          : variant === 'sinfonia-estelar' || variant === 'nevoa-roxa'
                            ? 'linear-gradient(145deg, #251B47 0%, #0F0D1D 100%)'
                            : 'linear-gradient(145deg, #211D15 0%, #0D0E14 100%)',
        }}
      >
        {/* CSS Houdini Animated Conic Metallic Fresnel Bevel */}
        {size !== 'xs' && (
          <div
            className={`absolute inset-0 rounded-full pointer-events-none ${animate ? 'pbr-conic-bevel' : ''}`}
            style={{
              padding: '2px',
              background: `conic-gradient(from var(--alloy-conic-angle), ${pbr.conicStops[0]} 0deg, ${pbr.conicStops[1]} 85deg, ${pbr.conicStops[2]} 185deg, ${pbr.conicStops[3]} 285deg, ${pbr.conicStops[0]} 360deg)`,
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              opacity: 0.72,
            }}
            aria-hidden="true"
          />
        )}
        {/* Cursor-Reactive PBR Blinn-Phong Specular Glint + Translucent Glass Coat */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${specX}% ${specY}%, ${pbr.specularTint}42 0%, ${pbr.fresnelRim} 26%, transparent 62%)`,
            opacity: pbr.glassOpacity + 0.55,
          }}
          aria-hidden="true"
        />
        {/* GSAP Hover Metallic Light-Sweep Beam */}
        <div
          ref={sweepRef}
          className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 opacity-0 pointer-events-none"
          aria-hidden="true"
        />
        {/* Stylized classical bust / profile silhouette */}
        <svg
          viewBox="0 0 80 80"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`bust-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8F9FA" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="39" fill="none" stroke="rgba(255,255,255,0.08)" />
          <path
            d="M22 72 C24 56, 31 50, 40 50 C49 50, 56 56, 58 72 Z"
            fill={`url(#bust-${uid})`}
            opacity="0.22"
          />
          <circle
            cx="40"
            cy="33"
            r="13"
            fill={`url(#bust-${uid})`}
            opacity="0.24"
          />
          <text
            x="40"
            y="45"
            textAnchor="middle"
            fill="#F8F9FA"
            fontFamily="Cinzel, serif"
            fontWeight="700"
            fontSize="19"
            letterSpacing="1.5"
          >
            {initials.slice(0, 2).toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Ornate Frame Vector Overlay */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-20"
        style={{
          filter: `drop-shadow(0 6px 14px ${pbr.bevelShadow})`,
        }}
        aria-hidden="true"
      >
        <defs>
          <filter id={`fr-fluid-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={`fr-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`fr-pbr-${uid}`} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="bump" />
            <feSpecularLighting
              in="bump"
              surfaceScale="3.2"
              specularConstant="0.85"
              specularExponent="22"
              lightingColor={pbr.specularTint}
              result="spec"
            >
              <fePointLight x={specX * 2} y={specY * 2} z="120" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specMask" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="specMask" />
            </feMerge>
          </filter>
          <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="38%" stopColor="#F5D061" />
            <stop offset="72%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7214" />
          </linearGradient>
          <linearGradient id={`silver-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id={`crimson-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="50%" stopColor="#BE123C" />
            <stop offset="100%" stopColor="#4C0519" />
          </linearGradient>
          <linearGradient id={`violet-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5D061" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>

        {variant === 'coroa-de-apolo' && (
          <g>
            {/* Outer solar rays */}
            <g className={animate && !isCompact ? 'origin-center animate-slow-orbit' : ''}>
              {Array.from({ length: 16 }).map((_, idx) => {
                const angle = (idx * 360) / 16;
                return (
                  <polygon
                    key={idx}
                    points="100,6 103,20 97,20"
                    fill={`url(#gold-${uid})`}
                    opacity={idx % 2 === 0 ? 0.92 : 0.48}
                    transform={`rotate(${angle} 100 100)`}
                  />
                );
              })}
            </g>

            {/* Double Imperial Gold Ring */}
            <circle
              cx="100"
              cy="100"
              r="72"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="5"
            />
            <circle
              cx="100"
              cy="100"
              r="65"
              fill="none"
              stroke="#FFF3C4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.7"
            />

            {/* Left & Right Laurel Leaves */}
            {[-1, 1].map((side) => (
              <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
                {[28, 46, 66, 86, 106, 126, 144].map((deg, i) => (
                  <path
                    key={i}
                    d="M100 26 C92 18, 84 20, 82 28 C90 31, 96 30, 100 26 Z"
                    fill={`url(#gold-${uid})`}
                    stroke="#785609"
                    strokeWidth="0.6"
                    transform={`rotate(${-deg} 100 100)`}
                  />
                ))}
              </g>
            ))}

            {/* Top Sun Medallion */}
            <circle cx="100" cy="24" r="9" fill="#0B0C10" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
            <circle cx="100" cy="24" r="4.5" fill="#FFF3C4" />

            {/* Floating particles */}
            {!isCompact && (
              <g className={animate ? 'animate-float-particle' : ''}>
                <circle cx="34" cy="48" r="2.5" fill="#F5D061" />
                <circle cx="168" cy="52" r="2" fill="#FFF3C4" />
                <circle cx="28" cy="140" r="2" fill="#F5D061" />
                <circle cx="172" cy="144" r="2.8" fill="#FFF3C4" />
              </g>
            )}
          </g>
        )}

        {variant === 'marmore-do-olimpo' && (
          <g>
            {/* Carved marble outer band */}
            <circle
              cx="100"
              cy="100"
              r="73"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="10"
            />
            <circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.2"
            />
            <circle
              cx="100"
              cy="100"
              r="68"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.2"
            />
            {/* Greek Meander Key Blocks around the ring */}
            {Array.from({ length: 12 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 30} 100 100)`}>
                <path
                  d="M93 24 H107 V30 H99 V27 H103"
                  fill="none"
                  stroke="#9A7214"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />
              </g>
            ))}
            {/* Four Sapphire Cardinal Gems */}
            {[0, 90, 180, 270].map((deg, idx) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <polygon
                  points="100,15 108,27 100,39 92,27"
                  fill="#2563EB"
                  stroke={`url(#gold-${uid})`}
                  strokeWidth="2.2"
                />
                <polygon
                  points="100,19 104,27 100,35 96,27"
                  fill="#93C5FD"
                  className={animate && !isCompact ? 'animate-twinkle' : ''}
                  style={{
                    transformOrigin: '100px 27px',
                    animationDelay: `${idx * 0.45}s`,
                  }}
                />
              </g>
            ))}
          </g>
        )}

        {variant === 'noite-imperial' && (
          <g>
            {/* Obsidian base ring */}
            <circle
              cx="100"
              cy="100"
              r="73"
              fill="none"
              stroke="#12141C"
              strokeWidth="11"
            />
            <circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.4"
            />
            <circle
              cx="100"
              cy="100"
              r="67"
              fill="none"
              stroke={`url(#crimson-${uid})`}
              strokeWidth="3.2"
            />
            {/* Roman Spearheads at 8 points */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <polygon
                  points="100,10 104,24 100,28 96,24"
                  fill={`url(#gold-${uid})`}
                />
              </g>
            ))}
            {/* Crimson Imperial Crest at bottom */}
            <path
              d="M72 166 Q100 186 128 166 L120 154 Q100 166 80 154 Z"
              fill={`url(#crimson-${uid})`}
              stroke={`url(#gold-${uid})`}
              strokeWidth="2"
            />
            <circle
              cx="100"
              cy="171"
              r="6"
              fill={`url(#gold-${uid})`}
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ transformOrigin: '100px 171px' }}
            />
          </g>
        )}

        {variant === 'borboletas-de-luz' && (
          <g>
            {/* Ethereal Pearl & Stardust Ring */}
            <circle
              cx="100"
              cy="100"
              r="71"
              fill="none"
              stroke={`url(#silver-${uid})`}
              strokeWidth="3.5"
              opacity="0.92"
            />
            <circle
              cx="100"
              cy="100"
              r="77"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              strokeDasharray="2 7"
              opacity="0.75"
            />
            {/* Top-left & Bottom-right Glowing Butterflies */}
            {[
              { x: 42, y: 48, rot: -28, scale: 1.05 },
              { x: 158, y: 150, rot: 145, scale: 0.95 },
              { x: 156, y: 46, rot: 35, scale: 0.72 },
            ].map((b, i) => (
              <g
                key={i}
                transform={`translate(${b.x},${b.y}) rotate(${b.rot}) scale(${b.scale})`}
              >
                <g
                  className={animate && !isCompact ? 'animate-flutter' : ''}
                  style={{
                    transformOrigin: '0px 2px',
                    animationDelay: `${i * 0.55}s`,
                  }}
                >
                  <path
                    d="M0,0 C-14,-18 -24,-8 -14,4 C-22,12 -10,20 0,6 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.9"
                    stroke="#BAE6FD"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M0,0 C14,-18 24,-8 14,4 C22,12 10,20 0,6 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.9"
                    stroke="#FFFFFF"
                    strokeWidth="1.1"
                  />
                  <path d="M-4,-3 C-10,-8 -14,-2 -6,3 M4,-3 C10,-8 14,-2 6,3" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.7" />
                  <ellipse cx="0" cy="2" rx="1.6" ry="7" fill="#38BDF8" />
                </g>
              </g>
            ))}
            {/* Sparkle Stars */}
            <path
              d="M40 144 L43 151 L50 154 L43 157 L40 164 L37 157 L30 154 L37 151 Z"
              fill="#FFFFFF"
              stroke="#BAE6FD"
              strokeWidth="0.7"
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ transformOrigin: '40px 154px' }}
            />
            <path
              d="M100 18 L102 24 L108 26 L102 28 L100 34 L98 28 L92 26 L98 24 Z"
              fill="#BAE6FD"
              stroke="#FFFFFF"
              strokeWidth="0.7"
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ transformOrigin: '100px 26px', animationDelay: '1.1s' }}
            />
          </g>
        )}

        {variant === 'sinfonia-estelar' && (
          <g>
            {/* Glowing Pastel-Gold Ring */}
            <circle
              cx="100"
              cy="100"
              r="72"
              fill="none"
              stroke={`url(#violet-${uid})`}
              strokeWidth="4.5"
            />
            <circle
              cx="100"
              cy="100"
              r="79"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.3"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            {/* Hanging Star Charms at bottom */}
            <g
              className={animate && !isCompact ? 'animate-charm-sway' : ''}
              style={{ transformOrigin: '72px 167px' }}
            >
              <line x1="72" y1="167" x2="72" y2="181" stroke="#F5D061" strokeWidth="1.5" />
              <polygon points="72,178 75,184 81,185 76,189 77,195 72,192 67,195 68,189 63,185 69,184" fill="#FDE68A" stroke="#FFFBEB" strokeWidth="0.6" />
            </g>
            <g
              className={animate && !isCompact ? 'animate-charm-sway' : ''}
              style={{ transformOrigin: '128px 167px', animationDelay: '0.8s' }}
            >
              <line x1="128" y1="167" x2="128" y2="181" stroke="#F5D061" strokeWidth="1.5" />
              <polygon points="128,178 131,184 137,185 132,189 133,195 128,192 123,195 124,189 119,185 125,184" fill="#C4B5FD" stroke="#FFFBEB" strokeWidth="0.6" />
            </g>
            {/* Precision Layered Musical Note Emblem Top Right */}
            <g
              transform="translate(148,28)"
              data-gsap-float="up"
              className={animate && !isCompact ? 'animate-gentle-float' : ''}
            >
              <circle cx="0" cy="14" r="5.2" fill="#F5D061" stroke="#FFFBEB" strokeWidth="1" />
              <circle cx="14" cy="10" r="5.2" fill="#C4B5FD" stroke="#FFFBEB" strokeWidth="1" />
              <path d="M4,14 V-4 L18,-8 V10" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4,1 L18,-3" fill="none" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            {/* Starry Crown Top */}
            <path
              d="M100 14 L104 24 L114 28 L104 32 L100 42 L96 32 L86 28 L96 24 Z"
              fill="#FDE68A"
              stroke="#FFFBEB"
              strokeWidth="0.8"
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ transformOrigin: '100px 28px' }}
            />
          </g>
        )}

        {variant === 'nevoa-roxa' && (
          <g>
            {/* Twilight Ring */}
            <circle
              cx="100"
              cy="100"
              r="72"
              fill="none"
              stroke="#A855F7"
              strokeWidth="5"
              opacity="0.88"
            />
            <circle
              cx="100"
              cy="100"
              r="66"
              fill="none"
              stroke="#F472B6"
              strokeWidth="1.5"
              opacity="0.7"
            />
            {/* Crescent Moon Top Left */}
            <path
              d="M44 26 A16 16 0 1 0 60 54 A12 12 0 1 1 44 26 Z"
              fill="#F5D061"
              stroke="#FFF3C4"
              strokeWidth="1.2"
            />
            {/* Multi-Faceted Amethyst Crystals */}
            {[
              { x: 158, y: 48, rot: 22 },
              { x: 162, y: 148, rot: 140 },
              { x: 38, y: 150, rot: -135 },
            ].map((c, idx) => (
              <g key={idx} transform={`translate(${c.x},${c.y}) rotate(${c.rot})`}>
                <g
                  className={animate && !isCompact ? 'animate-twinkle' : ''}
                  style={{ transformOrigin: '0px 0px', animationDelay: `${idx * 0.65}s` }}
                >
                  <polygon
                    points="0,-14 8.5,0 0,14 -8.5,0"
                    fill="#C084FC"
                    stroke="#F5D061"
                    strokeWidth="1.4"
                  />
                  <polygon points="0,-14 4.2,0 0,14 -2.2,0" fill="#FFFBEB" opacity="0.4" />
                  <line x1="-8" y1="0" x2="8" y2="0" stroke="#F5D061" strokeWidth="0.8" opacity="0.75" />
                </g>
              </g>
            ))}
          </g>
        )}

        {variant === 'folha-esmeralda' && (
          <g>
            <circle cx="100" cy="100" r="71" fill="none" stroke="#10B981" strokeWidth="4.5" opacity="0.88" />
            <circle cx="100" cy="100" r="77" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="1.6" strokeDasharray="8 5" />
            {/* Botanical Emerald & Gold Vines */}
            {[35, 65, 95, 125, 215, 245, 275, 305].map((deg, idx) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <path
                  d="M100 28 C91 16, 82 22, 85 32 C91 34, 96 32, 100 28 Z"
                  fill={idx % 2 === 0 ? '#10B981' : `url(#gold-${uid})`}
                  stroke="#064E3B"
                  strokeWidth="0.8"
                />
              </g>
            ))}
            {/* Top Emerald Gem */}
            <polygon
              points="100,15 110,27 100,39 90,27"
              fill="#10B981"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.2"
            />
            <circle
              cx="100"
              cy="27"
              r="3"
              fill="#D1FAE5"
              className={animate && !isCompact ? 'animate-twinkle' : ''}
              style={{ transformOrigin: '100px 27px' }}
            />
          </g>
        )}

        {variant === 'cyber-oraculo' && (
          <g>
            {/* Octagonal Tech Ring */}
            <polygon
              points="100,22 155,45 178,100 155,155 100,178 45,155 22,100 45,45"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="3.5"
              opacity="0.9"
            />
            <circle cx="100" cy="100" r="68" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="1.8" strokeDasharray="10 6" />
            {/* HUD Corner Brackets */}
            {[0, 90, 180, 270].map((deg, idx) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <path d="M84 18 H116 M100 12 V24" stroke={`url(#gold-${uid})`} strokeWidth="2.4" strokeLinecap="square" />
                <circle
                  cx="100"
                  cy="14"
                  r="3.2"
                  fill="#22D3EE"
                  className={animate && !isCompact ? 'animate-twinkle' : ''}
                  style={{ transformOrigin: '100px 14px', animationDelay: `${idx * 0.4}s` }}
                />
              </g>
            ))}
          </g>
        )}

        {variant === 'doce-cerejeira' && (
          <g>
            <circle cx="100" cy="100" r="71" fill="none" stroke="#F9A8D4" strokeWidth="4.5" />
            <circle cx="100" cy="100" r="77" fill="none" stroke="#FCE7F3" strokeWidth="1.4" strokeDasharray="3 6" />
            {/* Sakura 5-petal Blossoms */}
            {[
              { x: 42, y: 46, scale: 1 },
              { x: 158, y: 152, scale: 0.95 },
              { x: 154, y: 44, scale: 0.72 },
            ].map((fl, i) => (
              <g key={i} transform={`translate(${fl.x},${fl.y}) scale(${fl.scale})`}>
                <g
                  className={animate && !isCompact ? 'animate-gentle-float' : ''}
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse
                      key={a}
                      cx="0"
                      cy="-9"
                      rx="5.5"
                      ry="8"
                      fill="#FBCFE8"
                      stroke="#F472B6"
                      strokeWidth="0.9"
                      transform={`rotate(${a})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="4" fill="#FDE047" />
                </g>
              </g>
            ))}
            {/* Floating Pink Petal Bottom Left */}
            <path d="M38 148 C44 140, 54 144, 48 156 C42 156, 36 152, 38 148 Z" fill="#F9A8D4" />
          </g>
        )}

        {variant === 'rosa-gotica' && (
          <g>
            <circle cx="100" cy="100" r="72" fill="none" stroke="#1F1219" strokeWidth="9" />
            <circle cx="100" cy="100" r="76" fill="none" stroke="#CBD5E1" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="67" fill="none" stroke="#E11D48" strokeWidth="2.4" />
            {/* Gothic Silver Thorns */}
            {Array.from({ length: 12 }).map((_, idx) => (
              <polygon
                key={idx}
                points="100,14 103,24 97,24"
                fill="#CBD5E1"
                transform={`rotate(${idx * 30} 100 100)`}
              />
            ))}
            {/* Crimson Rose Emblem at Top */}
            <g transform="translate(100,25)">
              <circle cx="0" cy="0" r="12" fill="#881337" stroke="#CBD5E1" strokeWidth="1.6" />
              <path d="M-6,-2 Q0,-10 6,-2 Q8,6 0,8 Q-8,6 -6,-2 Z" fill="#E11D48" />
              <circle
                cx="0"
                cy="0"
                r="3"
                fill="#FDA4AF"
                className={animate && !isCompact ? 'animate-twinkle' : ''}
                style={{ transformOrigin: '0px 0px' }}
              />
            </g>
          </g>
        )}

        {variant === 'mar-de-poseidon' && (
          <g>
            <circle cx="100" cy="100" r="72" fill="none" stroke="#06B6D4" strokeWidth="5.5" opacity="0.9" />
            <circle cx="100" cy="100" r="66" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="1.6" />
            {/* Golden Trident Crown Top */}
            <g transform="translate(100, 22)">
              <path d="M-12,6 V-6 M0,10 V-10 M12,6 V-6 M-12,4 Q0,10 12,4" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="2.6" strokeLinecap="round" />
              <polygon points="0,-13 3,-7 -3,-7" fill="#FFF3C4" />
            </g>
            {/* Pearl Bubbles */}
            {[
              { x: 32, y: 68, r: 4.5 },
              { x: 168, y: 74, r: 4 },
              { x: 36, y: 138, r: 3.5 },
              { x: 164, y: 136, r: 5 },
            ].map((b, i) => (
              <circle
                key={i}
                cx={b.x}
                cy={b.y}
                r={b.r}
                fill="#ECFEFF"
                stroke="#22D3EE"
                strokeWidth="1.4"
                className={animate && !isCompact ? 'animate-gentle-float' : ''}
                style={{ animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </g>
        )}

        {variant === 'sol-de-ouro' && (
          <g>
            <circle cx="100" cy="100" r="72" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="6" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            {/* Baroque Solar Spikes */}
            <g className={animate && !isCompact ? 'origin-center animate-slow-orbit' : ''}>
              {Array.from({ length: 12 }).map((_, idx) => (
                <polygon
                  key={idx}
                  points="100,10 106,23 94,23"
                  fill={idx % 2 === 0 ? '#F59E0B' : '#FFF3C4'}
                  transform={`rotate(${idx * 30} 100 100)`}
                />
              ))}
            </g>
            {/* Amber Gems */}
            {[0, 90, 180, 270].map((deg) => (
              <circle
                key={deg}
                cx="100"
                cy="28"
                r="5.5"
                fill="#D97706"
                stroke="#FFFBEB"
                strokeWidth="1.8"
                transform={`rotate(${deg} 100 100)`}
              />
            ))}
          </g>
        )}

        {extraDesign && renderExtraFrameVector(extraDesign, uid, animate, isCompact)}
        {isGeekFrame(variant) && <GeekFrameArt variant={variant} uid={uid} />}
        {isGeek20Frame(variant) && <Geek20FrameArt variant={variant} uid={uid} />}
      </svg>
    </div>
  );
}
