import { useId } from 'react';
import { Rarity } from '../../data/catalogTypes';
import { OrnamentSymbolKind } from '../../data/profileCosmeticsConfig';

interface RaritySymbolIconProps {
  rarity: Rarity;
  size?: number;
  animate?: boolean;
}

export function RaritySymbolIcon({
  rarity,
  size = 15,
  animate = true,
}: RaritySymbolIconProps) {
  const uid = useId().replace(/:/g, '');

  const stops =
    rarity === 'Mítico'
      ? ['#FDE68A', '#C084FC', '#7E22CE']
      : rarity === 'Lendário'
        ? ['#FFFBEB', '#F5D061', '#B45309']
        : rarity === 'Épico'
          ? ['#E0F2FE', '#60A5FA', '#1D4ED8']
          : ['#FFF1F2', '#FDA4AF', '#BE123C'];

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${animate ? 'animate-symbol-pulse' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`rar-${uid}`} gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="50%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </linearGradient>
      </defs>

      {rarity === 'Mítico' && (
        <g>
          <circle
            cx="12"
            cy="12"
            r="9.8"
            fill="none"
            stroke={stops[1]}
            strokeWidth="0.9"
            strokeDasharray="3 3"
            opacity="0.7"
          />
          <polygon
            points="12,2.5 20,12 12,21.5 4,12"
            fill={`url(#rar-${uid})`}
            stroke="#FFFBEB"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <polygon points="12,5.5 16.5,12 12,18.5 7.5,12" fill="#FFFFFF" opacity="0.28" />
          <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="#FFFBEB" strokeWidth="0.75" opacity="0.65" />
          <line x1="4" y1="12" x2="20" y2="12" stroke="#FFFBEB" strokeWidth="0.75" opacity="0.65" />
        </g>
      )}

      {rarity === 'Lendário' && (
        <g>
          <polygon
            points="12,2 19.5,12 12,22 4.5,12"
            fill={`url(#rar-${uid})`}
            stroke="#FFF3C4"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <polygon points="12,5 16,12 12,19 8,12" fill="#FFFBEB" opacity="0.34" />
          <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="none" stroke="#FFF3C4" strokeWidth="0.7" opacity="0.55" />
        </g>
      )}

      {rarity === 'Épico' && (
        <g>
          <polygon
            points="12,2.5 19,8 17,18.5 12,21.5 7,18.5 5,8"
            fill={`url(#rar-${uid})`}
            stroke="#E0F2FE"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <polygon points="12,5.5 16,9.5 14.5,16.5 12,18.5 9.5,16.5 8,9.5" fill="#FFFFFF" opacity="0.28" />
        </g>
      )}

      {rarity === 'Exclusivo' && (
        <g>
          <path
            d="M12 2.2 L14.5 9.2 L21.8 12 L14.5 14.8 L12 21.8 L9.5 14.8 L2.2 12 L9.5 9.2 Z"
            fill={`url(#rar-${uid})`}
            stroke="#FFF1F2"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFBEB" />
        </g>
      )}
    </svg>
  );
}

interface PrecisionSymbolGlyphProps {
  kind: OrnamentSymbolKind;
  primary: string;
  secondary: string;
  size?: number;
  animate?: boolean;
}

export function PrecisionSymbolGlyph({
  kind,
  primary,
  secondary,
  size = 16,
  animate = true,
}: PrecisionSymbolGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${animate ? 'animate-rune-float' : ''}`}
      aria-hidden="true"
    >
      {kind === 'note' && (
        <g>
          <circle cx="7" cy="17.5" r="3" fill={primary} stroke={secondary} strokeWidth="1" />
          <circle cx="17" cy="14.5" r="3" fill={secondary} stroke="#FFFBEB" strokeWidth="0.9" />
          <path d="M9.5 17.5 V6 L19.5 3.8 V14.5" fill="none" stroke={secondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 9.2 L19.5 7" stroke={primary} strokeWidth="1.5" />
        </g>
      )}
      {kind === 'butterfly' && (
        <g>
          <path d="M12 11 C5 3, 1 9, 6 14 C2 18, 7 21, 12 15 Z" fill={primary} stroke={secondary} strokeWidth="1" />
          <path d="M12 11 C19 3, 23 9, 18 14 C22 18, 17 21, 12 15 Z" fill={secondary} stroke="#FFFBEB" strokeWidth="1" />
          <ellipse cx="12" cy="12.5" rx="1.2" ry="5" fill="#FFFBEB" />
        </g>
      )}
      {kind === 'crystal' && (
        <g>
          <polygon points="12,2 19,10 15.5,21 8.5,21 5,10" fill={primary} stroke={secondary} strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="12,2 15.5,10 12,21 8.5,10" fill="#FFFFFF" opacity="0.34" />
          <line x1="5" y1="10" x2="19" y2="10" stroke="#FFFBEB" strokeWidth="0.95" opacity="0.78" />
          {animate && (
            <circle cx="12" cy="6.5" r="1.3" fill="#FFFBEB">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="2.2s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      )}
      {kind === 'star' && (
        <g>
          <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill={primary} stroke={secondary} strokeWidth="1.1" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.3" fill="#FFFBEB">
            {animate && (
              <animate attributeName="r" values="1.8;2.7;1.8" dur="2.4s" repeatCount="indefinite" />
            )}
          </circle>
        </g>
      )}
      {kind === 'bolt' && (
        <polygon points="14,2 5,13 11,13 9,22 19,10 13,10" fill={primary} stroke={secondary} strokeWidth="1.2" strokeLinejoin="round" />
      )}
      {kind === 'eye' && (
        <g>
          <path d="M2.5 12 Q12 4.5 21.5 12 Q12 19.5 2.5 12 Z" fill="#064E3B" stroke={primary} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3.8" fill={secondary} />
          <circle cx="12" cy="12" r="1.5" fill="#FFFBEB" />
        </g>
      )}
      {kind === 'reactor' && (
        <g>
          <circle cx="12" cy="12" r="9.5" fill="#0B0F19" stroke={secondary} strokeWidth="1.4" />
          <polygon points="12,5.5 17.5,15.5 6.5,15.5" fill={primary} stroke="#FFFBEB" strokeWidth="1" strokeLinejoin="round" />
          <circle cx="12" cy="12.5" r="2" fill="#FFFFFF" />
        </g>
      )}
      {kind === 'bat' && (
        <path d="M12 16 L2 7 L6 13 L2 15 L8.5 17.5 L12 15.5 L15.5 17.5 L22 15 L18 13 L22 7 Z" fill={primary} stroke={secondary} strokeWidth="1.2" strokeLinejoin="round" />
      )}
      {kind === 'trident' && (
        <g>
          <path d="M6 12 V5 M12 18 V3 M18 12 V5 M6 11 Q12 15 18 11" fill="none" stroke={secondary} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="13" r="2" fill={primary} />
        </g>
      )}
      {kind === 'crown' && (
        <path d="M3 18 L2 7 L8 12 L12 4 L16 12 L22 7 L21 18 Z" fill={primary} stroke={secondary} strokeWidth="1.2" strokeLinejoin="round" />
      )}
      {kind === 'gem' && (
        <g>
          <polygon points="12,2.5 20.5,12 12,21.5 3.5,12" fill={primary} stroke={secondary} strokeWidth="1.3" />
          <polygon points="12,6.5 16.5,12 12,17.5 7.5,12" fill="#FFFFFF" opacity="0.28" />
        </g>
      )}
      {kind === 'laurel' && (
        <g>
          <path d="M12 20 C6 17, 4 11, 7 5 C10 8, 11 12, 12 20 Z" fill={primary} stroke={secondary} strokeWidth="1" />
          <path d="M12 20 C18 17, 20 11, 17 5 C14 8, 13 12, 12 20 Z" fill={secondary} stroke={primary} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
