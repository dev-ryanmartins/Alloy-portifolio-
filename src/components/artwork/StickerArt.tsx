import { useId } from 'react';
import { StickerVariant } from '../../data/catalog';
import { Geek20StickerVariant } from '../../data/catalogGeekExpansion20';
import { Geek20StickerArt } from './GeekExpansionArt';

const GEEK20_STICKER_KEYS = new Set<string>([
  'asa-noturna',
  'batarang-dourado',
  'capacete-escarlate',
  'emblema-solar',
  'estrela-nova',
  'asas-cineticas',
  'cronometro-quantico',
  'modulo-titanio',
  'punho-colosso',
  'satelite-arc',
  'anel-astral',
  'prisma-espelho',
  'chama-mistica',
  'presa-simbionte',
  'lamina-carmesim',
  'pena-fenix',
  'crescente-lunar',
  'lanca-atlante',
  'coroa-abissal',
  'bussola-multiverso',
]);

interface StickerArtProps {
  variant: StickerVariant;
  size?: number;
  animate?: boolean;
}

export function StickerArt({
  variant,
  size = 84,
  animate = false,
}: StickerArtProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`select-none shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] ${
        animate ? 'animate-gentle-float' : ''
      }`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`st-gold-${uid}`}
          gradientUnits="userSpaceOnUse"
          x1="18"
          y1="18"
          x2="102"
          y2="102"
        >
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="45%" stopColor="#F5D061" />
          <stop offset="100%" stopColor="#9A7214" />
        </linearGradient>
        <linearGradient
          id={`st-sapphire-${uid}`}
          gradientUnits="userSpaceOnUse"
          x1="18"
          y1="18"
          x2="102"
          y2="102"
        >
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient
          id={`st-crimson-${uid}`}
          gradientUnits="userSpaceOnUse"
          x1="18"
          y1="18"
          x2="102"
          y2="102"
        >
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="50%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#4C0519" />
        </linearGradient>
      </defs>

      {/* === 10 ORIGINAIS PRESERVADOS === */}
      {variant === 'anfora-imperial' && (
        <g>
          <path d="M44 30 C24 30, 24 58, 38 62" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <path d="M76 30 C96 30, 96 58, 82 62" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <rect x="44" y="18" width="32" height="7" rx="3" fill={`url(#st-gold-${uid})`} />
          <rect x="49" y="25" width="22" height="14" fill="#1F2433" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <path d="M49 39 C30 48, 30 82, 48 96 H72 C90 82, 90 48, 71 39 Z" fill="#1B2030" stroke={`url(#st-gold-${uid})`} strokeWidth="2.5" />
          <path d="M39 62 H81 M39 72 H81" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <path d="M44 69 H51 V64 H47 M57 69 H64 V64 H60 M70 69 H77 V64 H73" fill="none" stroke="#F5D061" strokeWidth="1.6" />
          <rect x="44" y="96" width="32" height="7" rx="2" fill={`url(#st-gold-${uid})`} />
        </g>
      )}

      {variant === 'coruja-de-atena' && (
        <g>
          <path d="M32 42 C24 62, 30 92, 60 100 C90 92, 96 62, 88 42 L78 24 L60 32 L42 24 Z" fill="#171B26" stroke={`url(#st-gold-${uid})`} strokeWidth="3" />
          <path d="M44 64 Q60 76 76 64 M47 76 Q60 87 73 76" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <circle cx="48" cy="46" r="10" fill="#0B0C10" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <circle cx="72" cy="46" r="10" fill="#0B0C10" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <circle cx="48" cy="46" r="5" fill={`url(#st-sapphire-${uid})`} />
          <circle cx="72" cy="46" r="5" fill={`url(#st-sapphire-${uid})`} />
          <circle cx="46" cy="44" r="1.8" fill="#FFFFFF" />
          <circle cx="70" cy="44" r="1.8" fill="#FFFFFF" />
          <polygon points="56,52 64,52 60,61" fill={`url(#st-gold-${uid})`} />
        </g>
      )}

      {variant === 'raio-de-zeus' && (
        <g>
          <circle cx="60" cy="60" r="42" fill="#2563EB" opacity="0.16" />
          <polygon points="68,14 34,62 56,62 46,106 88,54 64,54" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 34 L27 40 L33 43 L27 46 L24 52 L21 46 L15 43 L21 40 Z" fill="#93C5FD" />
          <path d="M94 74 L96 79 L101 81 L96 83 L94 88 L92 83 L87 81 L92 79 Z" fill="#FFF3C4" />
        </g>
      )}

      {variant === 'medalha-de-louros' && (
        <g>
          <polygon points="44,74 36,108 50,100 58,108 58,74" fill={`url(#st-crimson-${uid})`} />
          <polygon points="76,74 84,108 70,100 62,108 62,74" fill={`url(#st-crimson-${uid})`} />
          <circle cx="60" cy="54" r="34" fill="#181A24" stroke={`url(#st-gold-${uid})`} strokeWidth="4" />
          <circle cx="60" cy="54" r="26" fill="none" stroke="#F5D061" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="60" y="64" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="28" fill={`url(#st-gold-${uid})`}>I</text>
        </g>
      )}

      {variant === 'coroa-soberana' && (
        <g>
          <path d="M20 82 L16 38 L42 58 L60 26 L78 58 L104 38 L100 82 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="20" y="82" width="80" height="14" rx="4" fill="#1F2433" stroke={`url(#st-gold-${uid})`} strokeWidth="2.5" />
          <circle cx="60" cy="64" r="6" fill={`url(#st-crimson-${uid})`} stroke="#FFF3C4" strokeWidth="1.2" />
          <circle cx="38" cy="70" r="4.5" fill={`url(#st-sapphire-${uid})`} stroke="#FFF3C4" strokeWidth="1" />
          <circle cx="82" cy="70" r="4.5" fill={`url(#st-sapphire-${uid})`} stroke="#FFF3C4" strokeWidth="1" />
          <circle cx="60" cy="24" r="4" fill="#FFF3C4" />
        </g>
      )}

      {variant === 'mascote-nuvem' && (
        <g>
          <path d="M32 82 C20 82, 16 66, 26 58 C24 44, 38 32, 52 38 C58 26, 78 28, 82 42 C96 42, 102 60, 92 72 C94 82, 84 88, 72 86 H32 Z" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="2.5" />
          <circle cx="48" cy="58" r="3.4" fill="#1E293B" />
          <circle cx="70" cy="58" r="3.4" fill="#1E293B" />
          <ellipse cx="42" cy="64" rx="4.5" ry="2.4" fill="#F472B6" opacity="0.6" />
          <ellipse cx="76" cy="64" rx="4.5" ry="2.4" fill="#F472B6" opacity="0.6" />
          <path d="M55 63 Q59 68 63 63" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="92,22 95,29 102,30 97,35 98,42 92,38 86,42 87,35 82,30 89,29" fill={`url(#st-gold-${uid})`} />
        </g>
      )}

      {variant === 'lira-dourada' && (
        <g>
          <path d="M36 28 C22 44, 24 88, 60 98 C96 88, 98 44, 84 28" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="6" strokeLinecap="round" />
          <rect x="32" y="24" width="56" height="7" rx="3.5" fill={`url(#st-gold-${uid})`} />
          <rect x="46" y="92" width="28" height="10" rx="3" fill="#1F2433" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          {[46, 53, 60, 67, 74].map((x) => (
            <line key={x} x1={x} y1="31" x2={60 + (x - 60) * 0.6} y2="92" stroke="#EDE9FE" strokeWidth="1.6" />
          ))}
        </g>
      )}

      {variant === 'selo-aloy' && (
        <g>
          <circle cx="60" cy="60" r="40" fill={`url(#st-crimson-${uid})`} stroke={`url(#st-gold-${uid})`} strokeWidth="3" />
          <circle cx="60" cy="60" r="30" fill="none" stroke="#F5D061" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="60" y="67" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="22" letterSpacing="2" fill="#FFF3C4">AL</text>
        </g>
      )}

      {variant === 'controle-arcade' && (
        <g>
          <path d="M28 46 H92 L102 78 C104 88, 92 94, 84 86 L74 74 H46 L36 86 C28 94, 16 88, 18 78 Z" fill="#0F172A" stroke="#22D3EE" strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 58 H48 M42 52 V64" stroke={`url(#st-gold-${uid})`} strokeWidth="4" strokeLinecap="round" />
          <circle cx="78" cy="54" r="3.8" fill="#22D3EE" />
          <circle cx="86" cy="61" r="3.8" fill="#F5D061" />
          <circle cx="70" cy="61" r="3.8" fill="#A78BFA" />
          <circle cx="78" cy="68" r="3.8" fill="#F472B6" />
        </g>
      )}

      {variant === 'pocao-estelar' && (
        <g>
          <rect x="51" y="18" width="18" height="10" rx="2" fill={`url(#st-gold-${uid})`} />
          <rect x="47" y="28" width="26" height="9" rx="3" fill="#1E1B4B" stroke="#C4B5FD" strokeWidth="2" />
          <path d="M52 37 V46 L28 74 C22 82, 26 98, 40 98 H80 C94 98, 98 82, 92 74 L68 46 V37 Z" fill="#1E1B4B" stroke="#C4B5FD" strokeWidth="2.5" />
          <path d="M34 74 C29 82, 33 93, 42 93 H78 C87 93, 91 82, 86 74 Z" fill="#A855F7" opacity="0.82" />
          <polygon points="60,58 63,66 71,69 63,72 60,80 57,72 49,69 57,66" fill="#FDE68A" />
        </g>
      )}

      {/* === +4 GRECO-ROMANO === */}
      {variant === 'espada-romana' && (
        <g>
          <polygon points="60,14 68,28 66,72 54,72 52,28" fill="#E2E8F0" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <line x1="60" y1="22" x2="60" y2="70" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="38" y="72" width="44" height="7" rx="3" fill={`url(#st-gold-${uid})`} />
          <rect x="56" y="79" width="8" height="17" fill="#9F1239" stroke={`url(#st-gold-${uid})`} strokeWidth="1.5" />
          <circle cx="60" cy="99" r="6" fill={`url(#st-gold-${uid})`} />
        </g>
      )}

      {variant === 'escudo-pretoriano' && (
        <g>
          <path d="M26 24 H94 V64 C94 86, 76 98, 60 104 C44 98, 26 86, 26 64 Z" fill={`url(#st-crimson-${uid})`} stroke={`url(#st-gold-${uid})`} strokeWidth="3.5" />
          <polygon points="60,40 74,60 60,80 46,60" fill={`url(#st-gold-${uid})`} />
          <circle cx="60" cy="60" r="5" fill="#FFF3C4" />
        </g>
      )}

      {variant === 'elmo-espartano' && (
        <g>
          <path d="M36 42 C36 22, 84 22, 84 42 L80 26 L60 16 L40 26 Z" fill={`url(#st-crimson-${uid})`} />
          <path d="M34 48 C34 32, 86 32, 86 48 V86 L68 96 V66 H52 V96 L34 86 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.5" />
          <rect x="44" y="54" width="32" height="8" rx="2" fill="#0B0C10" />
        </g>
      )}

      {variant === 'bussola-imperial' && (
        <g>
          <circle cx="60" cy="60" r="38" fill="#0F172A" stroke={`url(#st-gold-${uid})`} strokeWidth="3.2" />
          <polygon points="60,22 68,52 98,60 68,68 60,98 52,68 22,60 52,52" fill={`url(#st-gold-${uid})`} />
          <circle cx="60" cy="60" r="7" fill={`url(#st-sapphire-${uid})`} stroke="#FFF3C4" strokeWidth="1.5" />
        </g>
      )}

      {/* === +8 APP CLÁSSICO & FOFO === */}
      {variant === 'gatinho-kawaii' && (
        <g>
          <polygon points="30,44 26,18 50,34" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="90,44 94,18 70,34" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="60" cy="64" rx="34" ry="28" fill="#FFF1F2" stroke="#F9A8D4" strokeWidth="2.6" />
          <circle cx="46" cy="60" r="4" fill="#1E293B" />
          <circle cx="74" cy="60" r="4" fill="#1E293B" />
          <ellipse cx="38" cy="68" rx="5" ry="2.5" fill="#FB7185" opacity="0.65" />
          <ellipse cx="82" cy="68" rx="5" ry="2.5" fill="#FB7185" opacity="0.65" />
          <path d="M55 68 Q60 73 65 68" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="60,26 62,31 67,32 63,35 64,40 60,37 56,40 57,35 53,32 58,31" fill="#FDE047" />
        </g>
      )}

      {variant === 'morango-doce' && (
        <g>
          <path d="M40 34 C46 22, 74 22, 80 34 L68 40 H52 Z" fill="#4ADE80" />
          <path d="M32 46 C32 32, 88 32, 88 46 C88 74, 70 96, 60 100 C50 96, 32 74, 32 46 Z" fill="#FB7185" stroke="#FFF1F2" strokeWidth="2.2" />
          <circle cx="48" cy="54" r="2" fill="#FEF08A" />
          <circle cx="64" cy="52" r="2" fill="#FEF08A" />
          <circle cx="56" cy="68" r="2" fill="#FEF08A" />
          <circle cx="72" cy="66" r="2" fill="#FEF08A" />
          <circle cx="60" cy="82" r="2" fill="#FEF08A" />
        </g>
      )}

      {variant === 'coracao-alado' && (
        <g>
          <path d="M36 56 C14 48, 12 30, 30 30 C24 42, 32 48, 42 50 Z" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.5" />
          <path d="M84 56 C106 48, 108 30, 90 30 C96 42, 88 48, 78 50 Z" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.5" />
          <path d="M60 92 C34 74, 28 54, 36 42 C44 32, 56 36, 60 46 C64 36, 76 32, 84 42 C92 54, 86 74, 60 92 Z" fill="#F472B6" stroke="#FFF1F2" strokeWidth="2.2" />
        </g>
      )}

      {variant === 'estrela-cadente' && (
        <g>
          <path d="M18 92 Q42 66 64 56" fill="none" stroke="#BAE6FD" strokeWidth="6" strokeLinecap="round" opacity="0.7" className={animate ? 'animate-stroke-draw' : ''} />
          <path d="M26 98 Q48 76 70 64" fill="none" stroke="#F9A8D4" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <polygon points="74,20 81,38 100,40 85,52 90,70 74,60 58,70 63,52 48,40 67,38" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.8" />
          <circle cx="74" cy="46" r="4" fill="#FFFFFF" opacity="0.75" />
        </g>
      )}

      {variant === 'borboleta-cristal' && (
        <g>
          <path d="M60 54 C36 22, 14 34, 28 58 C16 74, 38 92, 60 68 Z" fill="#E0F2FE" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="2" />
          <path d="M60 54 C84 22, 106 34, 92 58 C104 74, 82 92, 60 68 Z" fill="#BAE6FD" fillOpacity="0.92" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M52 50 C38 34, 28 42, 36 56 M68 50 C82 34, 92 42, 84 56" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.78" />
          <ellipse cx="60" cy="60" rx="3.5" ry="18" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1" />
        </g>
      )}

      {variant === 'xicara-cha' && (
        <g>
          <path d="M32 52 H84 C84 82, 72 92, 58 92 C44 92, 32 82, 32 52 Z" fill="#2D1B22" stroke="#F9A8D4" strokeWidth="2.8" />
          <path d="M84 58 C98 58, 98 78, 82 78" fill="none" stroke="#F9A8D4" strokeWidth="2.8" />
          <ellipse cx="58" cy="96" rx="34" ry="5" fill={`url(#st-gold-${uid})`} />
          <path d="M46 42 Q42 30 48 22 M60 40 Q64 28 58 20 M72 42 Q76 30 70 22" fill="none" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'bolo-festivo' && (
        <g>
          <rect x="57" y="18" width="6" height="16" fill="#FDE047" />
          <circle cx="60" cy="14" r="4" fill="#FB7185" />
          <rect x="30" y="34" width="60" height="22" rx="6" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2" />
          <rect x="24" y="56" width="72" height="36" rx="6" fill="#3B1D2A" stroke="#F9A8D4" strokeWidth="2.2" />
          <path d="M30 56 Q40 66 50 56 T70 56 T90 56" fill="none" stroke="#FFF1F2" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {variant === 'laco-perola' && (
        <g>
          <path d="M60 56 L22 32 C16 48, 18 68, 28 76 Z" fill="#FDA4AF" stroke="#FFF1F2" strokeWidth="2" />
          <path d="M60 56 L98 32 C104 48, 102 68, 92 76 Z" fill="#FDA4AF" stroke="#FFF1F2" strokeWidth="2" />
          <path d="M52 64 L36 96 L48 92 L58 66 M68 64 L84 96 L72 92 L62 66" fill="#FB7185" />
          <circle cx="60" cy="56" r="10" fill="#F8FAFC" stroke={`url(#st-gold-${uid})`} strokeWidth="2.5" />
        </g>
      )}

      {/* === +9 GAMER & TECH === */}
      {variant === 'headset-gamer' && (
        <g>
          <path d="M28 64 A32 32 0 0 1 92 64" fill="none" stroke="#22D3EE" strokeWidth="6" strokeLinecap="round" />
          <rect x="20" y="56" width="14" height="32" rx="6" fill="#0F172A" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <rect x="86" y="56" width="14" height="32" rx="6" fill="#0F172A" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <path d="M28 84 Q42 98 62 96" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
          <circle cx="64" cy="96" r="4" fill="#F5D061" />
        </g>
      )}

      {variant === 'trofeu-campeao' && (
        <g>
          <path d="M36 26 H84 V52 C84 68, 72 78, 60 78 C48 78, 36 68, 36 52 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="2" />
          <path d="M36 32 H24 C22 46, 28 54, 38 54 M84 32 H96 C98 46, 92 54, 82 54" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="3.5" />
          <rect x="54" y="78" width="12" height="14" fill={`url(#st-gold-${uid})`} />
          <rect x="38" y="92" width="44" height="10" rx="3" fill="#171A24" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <polygon points="60,36 63,44 71,45 65,50 67,58 60,54 53,58 55,50 49,45 57,44" fill="#FFF3C4" />
        </g>
      )}

      {variant === 'dado-rpg' && (
        <g>
          <polygon points="60,16 96,38 96,82 60,104 24,82 24,38" fill="#1E1B4B" stroke="#A855F7" strokeWidth="3" />
          <polygon points="60,16 88,68 32,68" fill="none" stroke="#C4B5FD" strokeWidth="1.6" />
          <text x="60" y="61" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="20" fill="#F5D061">20</text>
        </g>
      )}

      {variant === 'capacete-cyber' && (
        <g>
          <path d="M30 62 C30 30, 90 30, 90 62 V88 L60 98 L30 88 Z" fill="#0F172A" stroke="#94A3B8" strokeWidth="2.8" />
          <polygon points="36,52 84,52 78,70 42,70" fill="#22D3EE" opacity="0.88" stroke="#E0F2FE" strokeWidth="1.5" />
          <line x1="26" y1="36" x2="26" y2="62" stroke="#F5D061" strokeWidth="3" strokeLinecap="round" />
          <line x1="94" y1="36" x2="94" y2="62" stroke="#F5D061" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {variant === 'foguete-estelar' && (
        <g>
          <path d="M60 16 C76 34, 78 60, 72 78 H48 C42 60, 44 34, 60 16 Z" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="2.5" />
          <polygon points="48,64 32,82 48,78" fill="#38BDF8" />
          <polygon points="72,64 88,82 72,78" fill="#38BDF8" />
          <circle cx="60" cy="46" r="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <path d="M52 78 L60 102 L68 78 Z" fill="#F59E0B" />
        </g>
      )}

      {variant === 'diamante-rank' && (
        <g>
          <polygon points="38,26 82,26 100,48 60,96 20,48" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="2.5" />
          <polygon points="48,26 72,26 78,48 60,96 42,48" fill="#38BDF8" opacity="0.7" />
          <line x1="20" y1="48" x2="100" y2="48" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
        </g>
      )}

      {variant === 'microchip-neon' && (
        <g>
          <rect x="34" y="34" width="52" height="52" rx="8" fill="#091C14" stroke="#10B981" strokeWidth="3" />
          <rect x="46" y="46" width="28" height="28" rx="4" fill="#10B981" opacity="0.35" stroke="#22D3EE" strokeWidth="1.8" />
          {[44, 60, 76].map((p) => (
            <g key={p}>
              <line x1={p} y1="22" x2={p} y2="34" stroke="#22D3EE" strokeWidth="2.5" />
              <line x1={p} y1="86" x2={p} y2="98" stroke="#22D3EE" strokeWidth="2.5" />
              <line x1="22" y1={p} x2="34" y2={p} stroke="#10B981" strokeWidth="2.5" />
              <line x1="86" y1={p} x2="98" y2={p} stroke="#10B981" strokeWidth="2.5" />
            </g>
          ))}
        </g>
      )}

      {variant === 'espada-pixel' && (
        <g>
          <polygon points="88,20 98,20 98,32 54,76 44,66" fill="#4ADE80" stroke="#ECFDF5" strokeWidth="2" />
          <polygon points="34,58 62,86 56,92 28,64" fill="#E879F9" />
          <rect x="24" y="76" width="16" height="16" transform="rotate(-45 32 84)" fill="#F5D061" />
        </g>
      )}

      {variant === 'escudo-cyber' && (
        <g>
          <polygon points="60,16 94,32 88,74 60,102 32,74 26,32" fill="#0F172A" stroke="#22D3EE" strokeWidth="3" />
          <polygon points="60,30 80,40 76,68 60,86 44,68 40,40" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <circle cx="60" cy="56" r="7" fill="#22D3EE" />
        </g>
      )}

      {/* === +10 BOTÂNICO & OCEÂNICO === */}
      {variant === 'flor-de-lotus' && (
        <g>
          <path d="M60 22 C74 42, 74 68, 60 84 C46 68, 46 42, 60 22 Z" fill="#F9A8D4" stroke="#FFF1F2" strokeWidth="1.6" />
          <path d="M54 82 C28 74, 22 48, 38 40 C48 54, 52 68, 54 82 Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1.4" />
          <path d="M66 82 C92 74, 98 48, 82 40 C72 54, 68 68, 66 82 Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1.4" />
          <ellipse cx="60" cy="88" rx="34" ry="8" fill="#10B981" opacity="0.85" />
        </g>
      )}

      {variant === 'trevo-sorte' && (
        <g>
          <circle cx="46" cy="46" r="16" fill="#10B981" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <circle cx="74" cy="46" r="16" fill="#10B981" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <circle cx="46" cy="72" r="16" fill="#10B981" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <circle cx="74" cy="72" r="16" fill="#10B981" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <path d="M60 66 Q62 88 54 102" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {variant === 'tridente-ouro' && (
        <g>
          <line x1="60" y1="22" x2="60" y2="100" stroke={`url(#st-gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <path d="M36 28 V48 C36 60, 84 60, 84 48 V28" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <polygon points="60,14 66,26 54,26" fill="#ECFEFF" />
          <polygon points="36,20 41,30 31,30" fill="#22D3EE" />
          <polygon points="84,20 89,30 79,30" fill="#22D3EE" />
        </g>
      )}

      {variant === 'concha-perola' && (
        <g>
          <path d="M22 68 C22 36, 98 36, 98 68 L82 90 H38 Z" fill="#0E7490" stroke="#67E8F9" strokeWidth="2.5" />
          <line x1="60" y1="42" x2="60" y2="88" stroke="#A5F3FC" strokeWidth="1.5" />
          <line x1="42" y1="48" x2="48" y2="88" stroke="#A5F3FC" strokeWidth="1.5" />
          <line x1="78" y1="48" x2="72" y2="88" stroke="#A5F3FC" strokeWidth="1.5" />
          <circle cx="60" cy="68" r="12" fill="#F8FAFC" stroke="#F9A8D4" strokeWidth="2" />
        </g>
      )}

      {variant === 'folha-esmeralda' && (
        <g>
          <path d="M60 18 C92 34, 92 78, 60 98 C28 78, 28 34, 60 18 Z" fill="#10B981" stroke={`url(#st-gold-${uid})`} strokeWidth="2.6" />
          <path d="M60 24 V104 M60 44 L76 34 M60 58 L42 46 M60 72 L76 62" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'cristal-glacial' && (
        <g>
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="60" y1="18" x2="60" y2="102" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" transform={`rotate(${deg} 60 60)`} />
          ))}
          <polygon points="60,44 74,60 60,76 46,60" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      )}

      {variant === 'girassol-sol' && (
        <g>
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse key={i} cx="60" cy="28" rx="7" ry="15" fill="#FACC15" stroke="#CA8A04" strokeWidth="1" transform={`rotate(${i * 30} 60 60)`} />
          ))}
          <circle cx="60" cy="60" r="19" fill="#78350F" stroke="#FDE047" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="10" fill="#92400E" />
        </g>
      )}

      {variant === 'bambu-zen' && (
        <g>
          <rect x="40" y="22" width="12" height="76" rx="4" fill="#4ADE80" stroke="#064E3B" strokeWidth="1.5" />
          <rect x="66" y="34" width="12" height="64" rx="4" fill="#22C55E" stroke="#064E3B" strokeWidth="1.5" />
          <line x1="39" y1="48" x2="53" y2="48" stroke="#D4AF37" strokeWidth="2.5" />
          <line x1="39" y1="74" x2="53" y2="74" stroke="#D4AF37" strokeWidth="2.5" />
          <line x1="65" y1="64" x2="79" y2="64" stroke="#D4AF37" strokeWidth="2.5" />
          <path d="M52 38 C64 26, 76 28, 70 40 Z" fill="#86EFAC" />
        </g>
      )}

      {variant === 'onda-oceano' && (
        <g>
          <path d="M22 76 C22 44, 52 24, 78 36 C92 42, 86 60, 70 54 C58 50, 56 66, 72 72 L96 76 C90 92, 42 98, 22 76 Z" fill="#06B6D4" stroke="#ECFEFF" strokeWidth="2.4" />
          <circle cx="78" cy="40" r="4" fill="#FFFFFF" />
          <circle cx="92" cy="54" r="3" fill="#A5F3FC" />
        </g>
      )}

      {variant === 'cogumelo-magico' && (
        <g>
          <rect x="46" y="60" width="28" height="36" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <path d="M20 62 C20 26, 100 26, 100 62 Z" fill="#FB7185" stroke="#FFF1F2" strokeWidth="2.2" />
          <circle cx="44" cy="44" r="6" fill="#FEF3C7" />
          <circle cx="74" cy="42" r="5" fill="#FEF3C7" />
          <circle cx="60" cy="34" r="4.5" fill="#FEF3C4" />
        </g>
      )}

      {/* === +9 NOTURNO & GÓTICO === */}
      {variant === 'rosa-carmesim' && (
        <g>
          <path d="M60 66 V98" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60 82 L44 74 M60 88 L76 80" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="46" r="24" fill="#881337" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M46 42 Q60 24 74 42 Q76 62 60 66 Q44 62 46 42 Z" fill="#E11D48" />
          <circle cx="60" cy="46" r="6" fill="#FDA4AF" />
        </g>
      )}

      {variant === 'lua-crescente' && (
        <g>
          <circle cx="60" cy="60" r="38" fill="#1E1B4B" opacity="0.55" />
          <path d="M52 24 A32 32 0 1 0 88 76 A25 25 0 1 1 52 24 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.5" />
          <polygon points="82,30 85,37 92,38 87,43 88,50 82,46 76,50 77,43 72,38 79,37" fill="#A855F7" stroke="#FDE68A" strokeWidth="1" />
        </g>
      )}

      {variant === 'morcego-noturno' && (
        <g>
          <path d="M60 66 L18 38 L28 58 L14 68 L40 76 L60 70 L80 76 L106 68 L92 58 L102 38 Z" fill="#9F1239" stroke="#CBD5E1" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="60" cy="54" r="11" fill="#4C0519" stroke="#CBD5E1" strokeWidth="1.8" />
          <circle cx="56" cy="53" r="2.2" fill="#F5D061" />
          <circle cx="64" cy="53" r="2.2" fill="#F5D061" />
        </g>
      )}

      {variant === 'grimorio-antigo' && (
        <g>
          <rect x="28" y="22" width="64" height="76" rx="6" fill="#1E1B4B" stroke={`url(#st-gold-${uid})`} strokeWidth="3" />
          <line x1="40" y1="22" x2="40" y2="98" stroke={`url(#st-gold-${uid})`} strokeWidth="2.5" />
          <polygon points="66,44 76,60 66,76 56,60" fill="#A855F7" stroke="#F5D061" strokeWidth="2" />
        </g>
      )}

      {variant === 'cristal-arcano' && (
        <g>
          <polygon points="60,16 86,44 76,94 44,94 34,44" fill="#9333EA" stroke="#E9D5FF" strokeWidth="2.4" />
          <polygon points="60,16 74,48 60,94 46,48" fill="#C084FC" opacity="0.65" />
          <rect x="40" y="92" width="40" height="10" rx="3" fill={`url(#st-gold-${uid})`} />
        </g>
      )}

      {variant === 'caveira-dourada' && (
        <g>
          <path d="M34 52 C34 26, 86 26, 86 52 C86 68, 76 74, 74 88 H46 C44 74, 34 68, 34 52 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="2" />
          <circle cx="48" cy="56" r="7" fill="#0B0C10" />
          <circle cx="72" cy="56" r="7" fill="#0B0C10" />
          <circle cx="48" cy="56" r="3" fill="#E11D48" />
          <circle cx="72" cy="56" r="3" fill="#E11D48" />
          <polygon points="60,64 64,72 56,72" fill="#0B0C10" />
        </g>
      )}

      {variant === 'ampulheta-tempo' && (
        <g>
          <rect x="34" y="20" width="52" height="7" rx="3" fill={`url(#st-gold-${uid})`} />
          <rect x="34" y="93" width="52" height="7" rx="3" fill={`url(#st-gold-${uid})`} />
          <path d="M40 27 H80 C80 48, 64 56, 60 60 C64 64, 80 72, 80 93 H40 C40 72, 56 64, 60 60 C56 56, 40 48, 40 27 Z" fill="#1E1B4B" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <polygon points="46,89 74,89 60,72" fill="#A78BFA" />
        </g>
      )}

      {variant === 'fenix-chamas' && (
        <g>
          <path d="M60 16 C84 38, 92 68, 72 94 C64 82, 56 82, 48 94 C28 68, 36 38, 60 16 Z" fill="#E11D48" stroke="#F59E0B" strokeWidth="2.4" />
          <path d="M60 34 C72 50, 74 70, 60 88 C46 70, 48 50, 60 34 Z" fill="#F59E0B" />
          <circle cx="60" cy="68" r="7" fill="#FEF3C4" />
        </g>
      )}

      {variant === 'olho-oraculo' && (
        <g>
          <path d="M18 60 Q60 22 102 60 Q60 98 18 60 Z" fill="#1E1B4B" stroke={`url(#st-gold-${uid})`} strokeWidth="3" />
          <circle cx="60" cy="60" r="18" fill="#0E7490" stroke="#22D3EE" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="8" fill="#0B0C10" />
          <circle cx="64" cy="56" r="3" fill="#FFF3C4" />
        </g>
      )}

      {/* === +10 HERÓIS & MULTIVERSO (EXPANSÃO GEEK) === */}
      {variant === 'sinal-morcego' && (
        <g>
          <circle cx="60" cy="60" r="42" fill={`url(#st-gold-${uid})`} opacity="0.22" />
          <circle cx="60" cy="60" r="36" fill="#FDE047" stroke="#9A7214" strokeWidth="2.8" />
          <path
            d="M60 72 L26 48 L36 60 L24 64 L44 74 L60 66 L76 74 L96 64 L84 60 L94 48 L72 60 L66 44 L60 54 L54 44 L48 60 Z"
            fill="#0B0D14"
          />
        </g>
      )}

      {variant === 'reator-arco' && (
        <g>
          <circle cx="60" cy="60" r="40" fill="#0B0F19" stroke="#DC2626" strokeWidth="4" />
          <circle cx="60" cy="60" r="33" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="2" strokeDasharray="8 5" className={animate ? 'animate-stroke-draw' : ''} />
          <polygon points="60,26 88,78 32,78" fill="#083344" stroke="#22D3EE" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,36 78,72 42,72" fill="#22D3EE" opacity="0.88" />
          <circle cx="60" cy="61" r="7" fill="#ECFEFF" className={animate ? 'animate-symbol-pulse' : ''} style={{ transformOrigin: '60px 61px' }} />
        </g>
      )}

      {variant === 'martelo-trovao' && (
        <g>
          <rect x="26" y="24" width="68" height="40" rx="6" fill="#64748B" stroke="#E2E8F0" strokeWidth="2.8" />
          <line x1="36" y1="24" x2="36" y2="64" stroke="#38BDF8" strokeWidth="1.8" opacity="0.7" />
          <line x1="84" y1="24" x2="84" y2="64" stroke="#38BDF8" strokeWidth="1.8" opacity="0.7" />
          <rect x="54" y="64" width="12" height="36" rx="3" fill="#78350F" stroke={`url(#st-gold-${uid})`} strokeWidth="2" />
          <path d="M18 32 L28 42 L20 52 M102 32 L92 42 L100 52" fill="none" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" className={animate ? 'animate-stroke-draw' : ''} />
        </g>
      )}

      {variant === 'escudo-estelar' && (
        <g>
          <circle cx="60" cy="60" r="42" fill="#DC2626" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="60" cy="60" r="32" fill="#F8FAFC" />
          <circle cx="60" cy="60" r="23" fill="#DC2626" />
          <circle cx="60" cy="60" r="15" fill="#1D4ED8" />
          <polygon points="60,46 63.5,55 73,55 65.5,61 68.5,70 60,64.5 51.5,70 54.5,61 47,55 56.5,55" fill="#F8FAFC" />
        </g>
      )}

      {variant === 'olho-arcano' && (
        <g>
          <circle cx="60" cy="60" r="38" fill="#1C100B" stroke={`url(#st-gold-${uid})`} strokeWidth="3.5" />
          <circle cx="60" cy="60" r="32" fill="none" stroke="#F97316" strokeWidth="1.2" strokeDasharray="6 4" className={animate ? 'animate-stroke-draw' : ''} />
          <path d="M26 60 Q60 32 94 60 Q60 88 26 60 Z" fill="#064E3B" stroke={`url(#st-gold-${uid})`} strokeWidth="2.6" />
          <circle cx="60" cy="60" r="13" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.6" />
          <circle cx="60" cy="60" r="5" fill="#05080A" />
          <circle cx="63" cy="57" r="2" fill="#ECFDF5" />
          <path d="M60 14 L63 22 L60 26 L57 22 Z M60 94 L63 102 L60 106 L57 102 Z" fill="#F97316" />
        </g>
      )}

      {variant === 'anel-esmeralda' && (
        <g>
          <circle cx="60" cy="60" r="40" fill="#10B981" opacity="0.16" />
          <circle cx="60" cy="64" r="24" fill="none" stroke="#10B981" strokeWidth="8" />
          <circle cx="60" cy="64" r="24" fill="none" stroke="#A7F3D0" strokeWidth="1.6" />
          <circle cx="60" cy="36" r="16" fill="#064E3B" stroke="#34D399" strokeWidth="2.8" />
          <circle cx="60" cy="36" r="8" fill="none" stroke="#A7F3D0" strokeWidth="2.2" />
          <line x1="51" y1="27" x2="69" y2="27" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="51" y1="45" x2="69" y2="45" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'manopla-reliquias' && (
        <g>
          <path d="M40 50 L36 28 H46 L48 48 H53 L54 22 H64 L65 48 H70 L72 26 H82 L80 54 L88 64 L78 96 H42 L34 66 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="44" cy="56" r="4.2" fill="#A855F7" stroke="#FFFBEB" strokeWidth="1" />
          <circle cx="56" cy="52" r="4.2" fill="#3B82F6" stroke="#FFFBEB" strokeWidth="1" />
          <circle cx="68" cy="54" r="4.2" fill="#E11D48" stroke="#FFFBEB" strokeWidth="1" />
          <circle cx="78" cy="62" r="4.2" fill="#F97316" stroke="#FFFBEB" strokeWidth="1" />
          <circle cx="60" cy="70" r="6" fill="#FACC15" stroke="#FFFBEB" strokeWidth="1.2" />
          <circle cx="44" cy="72" r="3.8" fill="#10B981" stroke="#FFFBEB" strokeWidth="1" />
        </g>
      )}

      {variant === 'garras-titanio' && (
        <g>
          <path d="M36 96 L44 24 L50 32 L46 96 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M56 96 L62 16 L68 24 L66 96 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M76 96 L80 28 L86 36 L86 96 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
          <polygon points="28,64 42,58 34,74" fill="#F59E0B" />
          <polygon points="88,48 98,42 92,58" fill="#F59E0B" />
        </g>
      )}

      {variant === 'simbionte-olhos' && (
        <g>
          <path d="M60 18 C86 18, 98 42, 92 70 C88 88, 74 102, 60 102 C46 102, 32 88, 28 70 C22 42, 34 18, 60 18 Z" fill="#050608" stroke="#94A3B8" strokeWidth="2.4" />
          <path d="M32 48 Q50 38 56 64 Q40 70 32 48 Z" fill="#FFFFFF" />
          <path d="M88 48 Q70 38 64 64 Q80 70 88 48 Z" fill="#FFFFFF" />
          <path d="M40 82 L46 76 L52 84 L58 76 L64 84 L70 76 L76 82" fill="none" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'laco-verdade' && (
        <g>
          <ellipse cx="60" cy="68" rx="34" ry="20" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="5.5" />
          <ellipse cx="60" cy="68" rx="28" ry="15" fill="none" stroke="#FFFBEB" strokeWidth="1.4" opacity="0.75" />
          <path d="M24 44 L44 36 L60 22 L76 36 L96 44 L88 52 L60 40 L32 52 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="60,26 63,33 70,34 65,39 66,46 60,42 54,46 55,39 50,34 57,33" fill="#E11D48" />
        </g>
      )}
      {GEEK20_STICKER_KEYS.has(variant) && (
        <Geek20StickerArt
          variant={variant as Geek20StickerVariant}
          uid={uid}
          animate={animate}
        />
      )}
    </svg>
  );
}
