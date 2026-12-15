import { useId } from 'react';
import { LevelStickerVariant } from '../../data/catalogTypes';
import { LEVEL_STICKER_SPEC_MAP } from '../../data/catalogBordersAndLevels';
import { LevelBadgeShape } from '../../data/profileCosmeticsConfig';

interface LevelBadgeArtProps {
  variant?: LevelStickerVariant;
  level?: number;
  shape?: LevelBadgeShape;
  rankTitle?: string;
  primary?: string;
  secondary?: string;
  accent?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export function LevelBadgeArt({
  variant,
  shape,
  primary,
  secondary,
  accent,
  size = 'sm',
  animate = true,
}: LevelBadgeArtProps) {
  const uid = useId().replace(/:/g, '');
  const spec = variant ? LEVEL_STICKER_SPEC_MAP[variant] : undefined;
  const resolvedShape = shape ?? spec?.shape ?? 'seal';
  const resolvedPrimary = primary ?? spec?.primary ?? '#F5D061';
  const resolvedSecondary = secondary ?? spec?.secondary ?? '#D4AF37';
  const resolvedAccent = accent ?? spec?.accent ?? '#FFFBEB';

  const px =
    size === 'xs'
      ? 22
      : size === 'sm'
        ? 28
        : size === 'md'
          ? 36
          : 48;

  return (
    <span
      className="inline-flex items-center justify-center select-none shrink-0"
      title="Emblema de Nível"
    >
      <svg
        viewBox="0 0 36 36"
        width={px}
        height={px}
        className="overflow-visible drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)]"
        aria-label="Emblema circular de nível"
      >
        <defs>
          <linearGradient id={`cb-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#181C28" />
            <stop offset="60%" stopColor="#0B0D14" />
            <stop offset="100%" stopColor="#141822" />
          </linearGradient>
          <linearGradient id={`cb-rim-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={resolvedAccent} />
            <stop offset="50%" stopColor={resolvedPrimary} />
            <stop offset="100%" stopColor={resolvedSecondary} />
          </linearGradient>
        </defs>

        {/* Centered Circular Emblem with Progress Ring */}
        <g transform="translate(18, 18)">
          {/* Outer circle base */}
          <circle
            cx="0"
            cy="0"
            r="16.5"
            fill="#090B10"
            stroke={`url(#cb-rim-${uid})`}
            strokeWidth="2.2"
          />
          <circle cx="0" cy="0" r="13" fill={`url(#cb-bg-${uid})`} />

          {/* Progress Arc Ring */}
          <circle
            cx="0"
            cy="0"
            r="14.5"
            fill="none"
            stroke={resolvedPrimary}
            strokeWidth="2.2"
            strokeDasharray="91.1"
            strokeDashoffset="22"
            strokeLinecap="round"
            className={animate ? 'animate-pulse' : ''}
          />

          {/* Micro Specular Glint */}
          {animate && (
            <circle cx="7.5" cy="-9" r="1.1" fill={resolvedAccent}>
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </circle>
          )}

          {/* Center Shape / Icon Glyph (No Numbers, No Capsule Banner) */}
          <g transform="translate(0, 0)">
            {(resolvedShape === 'diamond' || resolvedShape === 'star-charm') && (
              <polygon points="0,-6.5 5.5,0 0,6.5 -5.5,0" fill={resolvedPrimary} stroke={resolvedAccent} strokeWidth="0.8" />
            )}
            {resolvedShape === 'hex' && (
              <polygon points="0,-6.5 5.8,-3.2 5.8,3.2 0,6.5 -5.8,3.2 -5.8,-3.2" fill={resolvedPrimary} stroke={resolvedAccent} strokeWidth="0.8" />
            )}
            {resolvedShape === 'shield' && (
              <path d="M-5,-5.5 H5 V1 C5,4.5 0,7 0,7 C0,7 -5,4.5 -5,1 Z" fill={resolvedSecondary} stroke={resolvedAccent} strokeWidth="0.8" />
            )}
            {resolvedShape === 'trident-crest' && (
              <path d="M-4,3 V-2 M0,5 V-5 M4,3 V-2 M-4,1 Q0,4 4,1" fill="none" stroke={resolvedSecondary} strokeWidth="1.5" strokeLinecap="round" />
            )}
            {resolvedShape === 'symbiote-crest' && (
              <path d="M-5,-2 Q-1,-5 0,2 Q1,-5 5,-2 Q2,3 0,4 Q-2,3 -5,-2 Z" fill="#F8FAFC" />
            )}
            {(resolvedShape === 'seal' || resolvedShape === 'crest' || !resolvedShape) && (
              <circle cx="0" cy="0" r="5" fill={resolvedPrimary} stroke={resolvedAccent} strokeWidth="1" />
            )}
          </g>
        </g>
      </svg>
    </span>
  );
}
