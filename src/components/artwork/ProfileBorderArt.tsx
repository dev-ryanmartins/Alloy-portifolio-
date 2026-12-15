import { ReactNode, useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ProfileBorderVariant } from '../../data/profileCosmeticsConfig';
import { ParticlePreset } from '../../data/graphicsFxConfig';
import { getBorderMaterialPbr } from '../../data/materialPbrConfig';
import { ParticleAuraCanvas } from '../fx/ParticleAuraCanvas';

interface ProfileBorderArtProps {
  variant: ProfileBorderVariant;
  primary: string;
  secondary: string;
  accent?: string;
  particlePreset?: ParticlePreset;
  animate?: boolean;
  sweepActive?: boolean;
  showCornerParticles?: boolean;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}

type BorderArchetype =
  | 'bat-gothic'
  | 'symbiote-void'
  | 'tech-hud'
  | 'crystal-prism'
  | 'imperial-wing'
  | 'sakura-kawaii'
  | 'arcane-flame'
  | 'abyssal-ocean';

function resolveBorderArchetype(variant: ProfileBorderVariant): BorderArchetype {
  switch (variant) {
    case 'gothic-thorns':
    case 'crimson-eclipse':
    case 'geek-vigilante':
    case 'noir-tower':
    case 'geek-penumbra':
      return 'bat-gothic';
    case 'geek-symbiote':
      return 'symbiote-void';
    case 'cyber-hud':
    case 'synthwave-grid':
    case 'quantum-matrix':
    case 'geek-centurion':
    case 'geek-omega':
    case 'geek-speedster':
      return 'tech-hud';
    case 'krypton-bastion':
    case 'mirror-dimension':
    case 'glacial-prism':
    case 'olympus-meander':
      return 'crystal-prism';
    case 'kawaii-pearl':
    case 'sakura-ribbon':
    case 'velvet-cloud':
      return 'sakura-kawaii';
    case 'astral-witch':
    case 'geek-arcane':
    case 'phoenix-ember':
      return 'arcane-flame';
    case 'botanical-vine':
    case 'coral-lagoon':
    case 'geek-abyssal':
      return 'abyssal-ocean';
    case 'imperial-laurel':
    case 'artemis-silver':
    case 'spartan-bronze':
    case 'geek-solar':
    case 'geek-infinity':
    default:
      return 'imperial-wing';
  }
}

function CornerWingOrnament({
  archetype,
  primary,
  secondary,
  accent,
  mirrored,
  compact,
  uid,
}: {
  archetype: BorderArchetype;
  primary: string;
  secondary: string;
  accent: string;
  mirrored?: boolean;
  compact?: boolean;
  uid: string;
}) {
  const sizeClass = compact ? 'w-[74px] h-[74px]' : 'w-[104px] h-[104px]';
  const posClass = mirrored
    ? compact
      ? '-top-2.5 -right-2.5'
      : '-top-3.5 -right-3.5'
    : compact
      ? '-top-2.5 -left-2.5'
      : '-top-3.5 -left-3.5';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`absolute ${posClass} ${sizeClass} pointer-events-none z-20 overflow-visible`}
      style={{
        transform: mirrored ? 'scaleX(-1)' : undefined,
        filter: `drop-shadow(0 4px 12px ${primary}66)`,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cw-${uid}-${mirrored ? 'r' : 'l'}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor={primary} />
          <stop offset="100%" stopColor="#090B11" />
        </linearGradient>
      </defs>

      {archetype === 'bat-gothic' && (
        <g>
          {/* Sculpted Swept Horn */}
          <path
            d="M38 14 C62 12, 72 32, 62 56 C46 50, 34 38, 38 14 Z"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#090A0F"
            strokeWidth="2.2"
          />
          <path
            d="M42 18 C54 19, 60 32, 56 48"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Glossy Layered Bat Wing */}
          <path
            d="M48 44 C26 42, 12 58, 12 88 C22 80, 31 82, 36 92 C44 82, 54 83, 60 92 C66 76, 62 58, 48 44 Z"
            fill="#140D15"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M46 48 C30 48, 20 60, 18 80"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path d="M46 48 L36 86 M48 50 L54 84" stroke={secondary} strokeWidth="1.2" opacity="0.65" />
          <circle cx="48" cy="44" r="3.4" fill={primary} stroke="#FFFFFF" strokeWidth="1" />
        </g>
      )}

      {archetype === 'symbiote-void' && (
        <g>
          <path
            d="M12 72 C14 34, 34 14, 72 12 C52 24, 42 36, 34 54 C28 66, 20 74, 12 72 Z"
            fill="#07080D"
            stroke="#F8FAFC"
            strokeWidth="2"
          />
          <path
            d="M18 86 C20 56, 36 38, 66 28 C48 44, 36 58, 30 78 Z"
            fill="#11131C"
            stroke={secondary}
            strokeWidth="1.4"
          />
          <path d="M24 44 C32 30, 44 22, 60 18" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
        </g>
      )}

      {archetype === 'tech-hud' && (
        <g>
          <path
            d="M12 84 V26 L26 12 H84 L70 24 H32 L24 32 V70 Z"
            fill="#0C1322"
            stroke={primary}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M16 74 V29 L29 16 H74" fill="none" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.7" />
          <polygon points="28,28 52,28 42,40 28,52" fill={secondary} opacity="0.88" />
          <circle cx="20" cy="20" r="4" fill={accent} stroke="#FFFFFF" strokeWidth="1.1" />
        </g>
      )}

      {archetype === 'crystal-prism' && (
        <g>
          <polygon
            points="16,74 12,30 34,12 76,16 50,34 34,50"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="18,62 18,32 36,18 58,20 38,38" fill="#FFFFFF" opacity="0.28" />
          <polygon points="34,12 46,30 30,44 18,30" fill={secondary} opacity="0.82" />
        </g>
      )}

      {archetype === 'imperial-wing' && (
        <g>
          {/* Sculpted Imperial Wing & Laurel Arch */}
          <path
            d="M72 16 C42 14, 16 34, 14 78 C24 68, 32 66, 38 74 C40 60, 48 56, 56 62 C56 46, 62 34, 72 16 Z"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#785609"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M64 22 C42 22, 24 38, 20 66" fill="none" stroke="#FFFBEB" strokeWidth="1.6" strokeLinecap="round" opacity="0.78" />
          <polygon points="28,28 38,20 42,32 32,40" fill={secondary} stroke="#FFFBEB" strokeWidth="1.2" />
        </g>
      )}

      {archetype === 'sakura-kawaii' && (
        <g>
          {/* Feathered Pastel Ribbon Wing + Blossom */}
          <path
            d="M68 18 C38 16, 16 36, 14 76 C24 68, 32 68, 38 74 C40 62, 48 58, 56 62 C58 46, 62 32, 68 18 Z"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <g transform="translate(30, 30)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-8"
                rx="4.8"
                ry="7"
                fill={primary}
                stroke="#FFFFFF"
                strokeWidth="0.9"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="3.8" fill={accent} />
          </g>
        </g>
      )}

      {archetype === 'arcane-flame' && (
        <g>
          {/* Rising Arcane Phoenix/Sorcerer Plume */}
          <path
            d="M66 16 C40 16, 16 38, 16 80 C28 66, 36 66, 44 74 C46 56, 56 44, 66 16 Z"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#FFFBEB"
            strokeWidth="1.5"
          />
          <circle cx="34" cy="34" r="14" fill="#0B0D14" stroke={primary} strokeWidth="1.8" />
          <polygon points="34,22 44,34 34,46 24,34" fill="none" stroke={secondary} strokeWidth="1.4" />
          <circle cx="34" cy="34" r="4" fill={accent} />
        </g>
      )}

      {archetype === 'abyssal-ocean' && (
        <g>
          {/* Coral / Botanical Fin Crest */}
          <path
            d="M68 16 C42 18, 16 40, 14 78 C24 66, 36 64, 44 70 C44 54, 54 38, 68 16 Z"
            fill={`url(#cw-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#ECFDF5"
            strokeWidth="1.5"
          />
          <circle cx="28" cy="30" r="6" fill={secondary} stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="44" cy="22" r="3.8" fill={accent} />
        </g>
      )}
    </svg>
  );
}

function CornerBottomSprite({
  archetype,
  primary,
  secondary,
  accent,
  mirrored,
  compact,
  animate,
  uid,
}: {
  archetype: BorderArchetype;
  primary: string;
  secondary: string;
  accent: string;
  mirrored?: boolean;
  compact?: boolean;
  animate?: boolean;
  uid: string;
}) {
  const sizeClass = compact ? 'w-[48px] h-[48px]' : 'w-[68px] h-[68px]';
  const posClass = mirrored
    ? compact
      ? '-bottom-2 -right-1.5'
      : '-bottom-2.5 -right-2'
    : compact
      ? '-bottom-2 -left-1.5'
      : '-bottom-2.5 -left-2';

  return (
    <svg
      viewBox="0 0 80 80"
      className={`absolute ${posClass} ${sizeClass} pointer-events-none z-20 overflow-visible ${animate ? 'animate-gentle-float' : ''}`}
      style={{
        transform: mirrored ? 'scaleX(-1)' : undefined,
        animationDelay: mirrored ? '0.85s' : '0s',
        filter: `drop-shadow(0 4px 10px ${primary}77)`,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cb-${uid}-${mirrored ? 'r' : 'l'}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="50%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
      </defs>

      {archetype === 'bat-gothic' || archetype === 'arcane-flame' ? (
        /* Cute Glowing Flame/Wisp Spirits flanking bottom corners (matching reference!) */
        <g>
          <path
            d="M40 12 C52 26, 62 38, 60 54 C58 66, 48 72, 38 72 C24 72, 16 62, 18 48 C20 34, 30 24, 40 12 Z"
            fill={`url(#cb-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#16090D"
            strokeWidth="2"
          />
          <path
            d="M36 22 C30 32, 24 40, 24 50"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Secondary little side wisp */}
          <path
            d="M16 48 C21 52, 23 60, 18 68 C11 68, 8 61, 16 48 Z"
            fill={primary}
            stroke="#16090D"
            strokeWidth="1.6"
          />
          {/* Cute expressive eyes & smile */}
          <ellipse cx="33" cy="50" rx="2.6" ry="3.2" fill="#0B0C10" />
          <ellipse cx="45" cy="50" rx="2.6" ry="3.2" fill="#0B0C10" />
          <circle cx="32.3" cy="49" r="0.9" fill="#FFFFFF" />
          <circle cx="44.3" cy="49" r="0.9" fill="#FFFFFF" />
          <path d="M36.5 54 Q39 56.8 41.5 54" fill="none" stroke="#0B0C10" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ) : archetype === 'tech-hud' ? (
        /* Compact Cyber Drone Sentinel */
        <g>
          <polygon points="40,14 64,34 58,64 22,64 16,34" fill="#0B111E" stroke={primary} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="25" y="37" width="30" height="12" rx="6" fill={primary} opacity="0.22" stroke={primary} strokeWidth="1.4" />
          <circle cx="33" cy="43" r="2.8" fill={accent} />
          <circle cx="47" cy="43" r="2.8" fill={accent} />
          <path d="M40 14 V6" stroke={secondary} strokeWidth="2.2" />
          <circle cx="40" cy="6" r="3" fill={accent} />
        </g>
      ) : archetype === 'crystal-prism' ? (
        /* Sculpted Crystal Cluster Guardian */
        <g>
          <polygon points="38,10 56,36 48,68 24,68 18,38" fill={`url(#cb-${uid}-${mirrored ? 'r' : 'l'})`} stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="38,10 46,36 38,68 28,38" fill="#FFFFFF" opacity="0.3" />
          <polygon points="56,30 70,46 62,68 48,68" fill={secondary} stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      ) : archetype === 'symbiote-void' ? (
        /* Coiled Symbiote Tendril Burst */
        <g>
          <path d="M16 68 C16 40, 28 24, 48 18 C36 34, 44 44, 60 44 C46 54, 48 64, 62 70 Z" fill="#07080D" stroke="#F8FAFC" strokeWidth="1.8" />
          <path d="M24 52 C28 42, 34 38, 40 36 Q34 48 24 52 Z" fill="#FFFFFF" />
        </g>
      ) : (
        /* Cozy Star / Crest Mascot Spirit (Kawaii, Imperial, Abyssal) */
        <g>
          <path
            d="M40 16 C54 16, 64 28, 64 46 C64 62, 54 70, 40 70 C26 70, 16 62, 16 46 C16 28, 26 16, 40 16 Z"
            fill={`url(#cb-${uid}-${mirrored ? 'r' : 'l'})`}
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <circle cx="33" cy="45" r="2.6" fill="#0B0C10" />
          <circle cx="47" cy="45" r="2.6" fill="#0B0C10" />
          <circle cx="32.2" cy="44" r="0.9" fill="#FFFFFF" />
          <circle cx="46.2" cy="44" r="0.9" fill="#FFFFFF" />
          <path d="M37 49.5 Q40 52 43 49.5" fill="none" stroke="#0B0C10" strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="40,4 44,14 54,16 44,20 40,28 36,20 26,16 36,14" fill={accent} stroke="#FFFFFF" strokeWidth="0.9" />
        </g>
      )}
    </svg>
  );
}

export function ProfileBorderArt({
  variant,
  primary,
  secondary,
  accent = '#FFF3C4',
  particlePreset = 'gold-sparks',
  animate = true,
  sweepActive = false,
  showCornerParticles = false,
  compact = false,
  className = '',
  children,
}: ProfileBorderArtProps) {
  const uid = useId().replace(/:/g, '');
  const sweepRef = useRef<HTMLDivElement>(null);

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
          opacity: 0.55,
          duration: 0.85,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(beam, { opacity: 0 });
          },
        }
      );
    }, beam);
    return () => ctx.revert();
  }, [sweepActive]);

  const archetype = resolveBorderArchetype(variant);
  const pbr = getBorderMaterialPbr(variant);
  const isFluidSymbiote = archetype === 'symbiote-void';
  const radiusClass = archetype === 'tech-hud' ? 'rounded-xl' : 'rounded-2xl';
  const innerRadiusClass = archetype === 'tech-hud' ? 'rounded-[10px]' : 'rounded-[13px]';

  return (
    <div
      className={`relative ${radiusClass} ${className}`}
      style={{
        boxShadow: `0 0 0 1.5px ${primary}88, 0 0 22px ${primary}38, 0 14px 32px ${pbr.bevelShadow}, inset 0 1px 0 ${pbr.specularTint}44, inset 0 -12px 28px ${primary}1a`,
      }}
    >
      {/* LAYER 1: Ambient Canvas Particles + CSS Houdini PBR Animated Conic Trim + GSAP Light Sweep */}
      <div
        className={`absolute inset-0 ${radiusClass} overflow-hidden pointer-events-none z-0`}
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${radiusClass} pointer-events-none ${animate ? 'pbr-border-sheen' : ''}`}
          style={{
            padding: '2px',
            background: `conic-gradient(from var(--alloy-conic-angle), ${pbr.conicStops[0]}88 0deg, transparent 70deg, ${pbr.conicStops[1]}aa 180deg, transparent 250deg, ${pbr.conicStops[3]}99 360deg)`,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: 'var(--alloy-rim-glow)',
          }}
        />
        {showCornerParticles && animate && (
          <ParticleAuraCanvas
            preset={particlePreset}
            colorPrimary={primary}
            colorSecondary={secondary}
            shape="rect"
            density={compact ? 10 : 18}
            className="absolute inset-0 w-full h-full opacity-80"
          />
        )}
        <div
          ref={sweepRef}
          className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 opacity-0"
        />
      </div>

      {/* LAYER 2: Double Glowing Neon/Metallic Perimeter Rails (Pointer-Events-None) */}
      <div
        className={`absolute inset-[3px] ${radiusClass} pointer-events-none z-20`}
        style={{
          border: `1.5px solid ${primary}cc`,
          boxShadow: `0 0 12px ${primary}66, inset 0 0 10px ${primary}33`,
          filter: isFluidSymbiote ? 'contrast(1.15)' : undefined,
        }}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-[7px] ${innerRadiusClass} pointer-events-none z-20`}
        style={{
          border: `1px solid ${secondary}99`,
          boxShadow: `inset 0 0 6px ${accent}25`,
        }}
        aria-hidden="true"
      />

      {/* LAYER 3: Top Draped Chain / Garland with Hanging Charms */}
      <svg
        viewBox="0 0 320 44"
        preserveAspectRatio="xMidYMin meet"
        className={`absolute ${compact ? '-top-1.5' : '-top-2'} inset-x-6 mx-auto w-[calc(100%-3rem)] ${compact ? 'h-7' : 'h-10'} pointer-events-none z-20 overflow-visible`}
        aria-hidden="true"
      >
        <path
          d="M12 6 Q160 28 308 6"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth={compact ? '2.2' : '2.8'}
          strokeDasharray="6 3"
          strokeLinecap="round"
        />
        <path
          d="M12 6 Q160 28 308 6"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          opacity="0.65"
        />
        {/* 3 Hanging Charms along the Draped Chain */}
        {[
          { x: 96, y: 15.5 },
          { x: 160, y: 18 },
          { x: 224, y: 15.5 },
        ].map((charm, idx) => (
          <g
            key={idx}
            transform={`translate(${charm.x}, ${charm.y})`}
            className={animate ? 'animate-charm-sway' : ''}
            style={{ transformOrigin: '0px 0px', animationDelay: `${idx * 0.4}s` }}
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#E2E8F0" strokeWidth="1.2" />
            {archetype === 'bat-gothic' || archetype === 'sakura-kawaii' ? (
              <path
                d="M0 15 C-6 11, -7 6, -3 5 C-1 5, 0 7, 0 7 C0 7, 1 5, 3 5 C7 6, 6 11, 0 15 Z"
                fill={idx === 1 ? primary : '#16111B'}
                stroke={idx === 1 ? '#FFFBEB' : primary}
                strokeWidth="1.2"
              />
            ) : archetype === 'tech-hud' ? (
              <polygon
                points="0,5 5,10 0,16 -5,10"
                fill={idx === 1 ? primary : secondary}
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            ) : (
              <polygon
                points="0,4 5,10 0,16 -5,10"
                fill={idx === 1 ? accent : primary}
                stroke={secondary}
                strokeWidth="1.1"
              />
            )}
          </g>
        ))}
      </svg>

      {/* LAYER 4: Upper Left & Right Sculpted Wings / Horns / Crests */}
      <CornerWingOrnament
        archetype={archetype}
        primary={primary}
        secondary={secondary}
        accent={accent}
        compact={compact}
        uid={uid}
      />
      <CornerWingOrnament
        archetype={archetype}
        primary={primary}
        secondary={secondary}
        accent={accent}
        mirrored
        compact={compact}
        uid={uid}
      />

      {/* LAYER 5: Side Floating Sparks & Miniature Charms */}
      {!compact && (
        <svg
          viewBox="0 0 24 120"
          className="absolute left-[-9px] top-1/2 -translate-y-1/2 w-5 h-24 pointer-events-none z-20 overflow-visible"
          aria-hidden="true"
        >
          <path d="M12 10 L14 15 L19 17 L14 19 L12 24 L10 19 L5 17 L10 15 Z" fill={accent} />
          <circle cx="12" cy="60" r="3.4" fill={primary} stroke="#FFFFFF" strokeWidth="0.9" />
          <path d="M12 96 L13.5 100 L17.5 101.5 L13.5 103 L12 107 L10.5 103 L6.5 101.5 L10.5 100 Z" fill={primary} />
        </svg>
      )}
      {!compact && (
        <svg
          viewBox="0 0 24 120"
          className="absolute right-[-9px] top-1/2 -translate-y-1/2 w-5 h-24 pointer-events-none z-20 overflow-visible"
          aria-hidden="true"
        >
          <path d="M12 16 L14 21 L19 23 L14 25 L12 30 L10 25 L5 23 L10 21 Z" fill={primary} />
          <circle cx="12" cy="60" r="3.4" fill={secondary} stroke="#FFFFFF" strokeWidth="0.9" />
          <path d="M12 90 L13.5 94 L17.5 95.5 L13.5 97 L12 101 L10.5 97 L6.5 95.5 L10.5 94 Z" fill={accent} />
        </svg>
      )}

      {/* LAYER 6: Bottom Left & Right Miniature Thematic Sprites / Guardians */}
      <CornerBottomSprite
        archetype={archetype}
        primary={primary}
        secondary={secondary}
        accent={accent}
        compact={compact}
        animate={animate}
        uid={uid}
      />
      <CornerBottomSprite
        archetype={archetype}
        primary={primary}
        secondary={secondary}
        accent={accent}
        mirrored
        compact={compact}
        animate={animate}
        uid={uid}
      />

      {/* LAYER 7: Bottom-Center Ribbon Bow / Imperial Seal Clasp */}
      <svg
        viewBox="0 0 140 36"
        className={`absolute ${compact ? '-bottom-3 w-24 h-6' : '-bottom-4 w-32 h-8'} left-1/2 -translate-x-1/2 pointer-events-none z-20 overflow-visible`}
        style={{ filter: `drop-shadow(0 3px 10px ${primary}66)` }}
        aria-hidden="true"
      >
        {archetype === 'tech-hud' || archetype === 'crystal-prism' ? (
          <g>
            <polygon points="36,18 56,11 84,11 104,18 84,25 56,25" fill="#0B111E" stroke={primary} strokeWidth="2" />
            <polygon points="70,8 80,18 70,28 60,18" fill={secondary} stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="24" cy="18" r="3" fill={accent} />
            <circle cx="116" cy="18" r="3" fill={accent} />
          </g>
        ) : (
          /* Sculpted Satin Ribbon Bow + Central Heart/Gem Clasp (matching reference bottom bow!) */
          <g>
            <path d="M70 18 L52 31 L58 21 Z M70 18 L88 31 L82 21 Z" fill="#18121E" stroke={primary} strokeWidth="1.4" />
            <path
              d="M70 18 C54 6, 40 8, 42 18 C44 27, 56 26, 70 18 Z"
              fill="#1E1420"
              stroke={primary}
              strokeWidth="1.8"
            />
            <path
              d="M70 18 C86 6, 100 8, 98 18 C96 27, 84 26, 70 18 Z"
              fill="#1E1420"
              stroke={primary}
              strokeWidth="1.8"
            />
            <circle cx="70" cy="18" r="5.5" fill={primary} stroke="#FFFFFF" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="2.6" fill={secondary} />
            <circle cx="108" cy="18" r="2.6" fill={secondary} />
          </g>
        )}
      </svg>

      {/* LAYER 8: Interactive Children Surface (Guaranteed Clickable Above Background FX) */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
