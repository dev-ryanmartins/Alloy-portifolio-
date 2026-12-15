import { useId } from 'react';
import { BannerVariant } from '../../data/catalog';
import {
  BannerDesignSpec,
  EXTRA_BANNER_DESIGNS,
  ExtraBannerVariant,
} from '../../data/catalogDesigns';
import { GEEK_BANNER_MAP, GeekBannerVariant } from '../../data/catalogGeekItems';
import {
  GEEK20_BANNER_MAP,
  Geek20BannerVariant,
  Geek20PackSpec,
} from '../../data/catalogGeekExpansion20';

interface BannerArtProps {
  variant: BannerVariant;
  compact?: boolean;
}

function renderGeekBannerMotif(variant: GeekBannerVariant, uid: string) {
  switch (variant) {
    case 'distrito-penumbra':
      return (
        <g>
          {/* Gothic Skyline & Searchlight */}
          <polygon points="338,118 278,8 398,8" fill="#F5D061" opacity="0.14" />
          <g fill="#07090F" stroke="#334155" strokeWidth="0.9">
            <rect x="260" y="66" width="22" height="74" />
            <rect x="286" y="48" width="26" height="92" />
            <rect x="318" y="72" width="24" height="68" />
            <rect x="350" y="42" width="28" height="98" />
            <rect x="382" y="64" width="26" height="76" />
          </g>
          <circle cx="338" cy="40" r="22" fill="#F5D061" fillOpacity="0.2" stroke="#F5D061" strokeWidth="1.2" />
          <path d="M338 45 L322 33 L327 41 L320 43 L331 47 L338 44 L345 47 L356 43 L349 41 L354 33 Z" fill="#07090F" />
        </g>
      );
    case 'cidadela-solar':
      return (
        <g>
          <circle cx="358" cy="44" r="26" fill="#F5D061" opacity="0.22" />
          <circle cx="358" cy="44" r="14" fill="#FDE047" opacity="0.88" />
          {[
            '282,140 296,60 310,140',
            '308,140 326,34 344,140',
            '340,140 362,54 382,140',
            '374,140 392,70 408,140',
          ].map((pts, idx) => (
            <polygon key={idx} points={pts} fill="#38BDF8" fillOpacity={0.28 + idx * 0.06} stroke="#BAE6FD" strokeWidth="1.2" />
          ))}
        </g>
      );
    case 'corredor-temporal':
      return (
        <g>
          {[28, 46, 66].map((rx, i) => (
            <ellipse
              key={i}
              cx="342"
              cy="70"
              rx={rx}
              ry={rx * 0.62}
              fill="none"
              stroke={i % 2 === 0 ? '#E11D48' : '#FACC15'}
              strokeWidth="1.8"
              opacity={0.75 - i * 0.16}
            />
          ))}
          <polygon points="350,24 322,72 342,72 332,116 368,64 346,64" fill="#FACC15" stroke="#FFFBEB" strokeWidth="1.4" />
        </g>
      );
    case 'santuario-supremo':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="42" fill="#1C0E0A" stroke="#F97316" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="34" fill="none" stroke="#FDE68A" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M-24,-24 L24,24 M24,-24 L-24,24 M0,-38 V38 M-38,0 H38" stroke="#F97316" strokeWidth="2.4" opacity="0.8" />
          <rect x="-20" y="-20" width="40" height="40" fill="none" stroke="#FDBA74" strokeWidth="1.4" transform="rotate(45)" />
          <circle cx="0" cy="0" r="9" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
        </g>
      );
    case 'instituto-omega':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="38" fill="#0B1324" stroke="#3B82F6" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="38" ry="15" fill="none" stroke="#60A5FA" strokeWidth="1.2" opacity="0.65" />
          <ellipse cx="0" cy="0" rx="15" ry="38" fill="none" stroke="#60A5FA" strokeWidth="1.2" opacity="0.65" />
          <circle cx="0" cy="0" r="20" fill="none" stroke="#F5D061" strokeWidth="2" />
          <path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'hangar-mark-vii':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="40" fill="none" stroke="#22D3EE" strokeWidth="1.4" strokeDasharray="8 5" opacity="0.7" />
          <circle cx="0" cy="0" r="28" fill="#0A1424" stroke="#F5D061" strokeWidth="2.4" />
          <polygon points="0,-17 16,13 -16,13" fill="#083344" stroke="#22D3EE" strokeWidth="2.5" />
          <circle cx="0" cy="2" r="5.5" fill="#ECFEFF" />
        </g>
      );
    case 'abismo-simbiotico':
      return (
        <g>
          <path d="M270 120 Q305 60 340 96 T412 40" fill="none" stroke="#334155" strokeWidth="5" opacity="0.6" />
          <path d="M265 40 Q315 80 360 32 T414 110" fill="none" stroke="#475569" strokeWidth="3.5" opacity="0.55" />
          <g transform="translate(342, 72)">
            <path d="M-28,-8 Q-12,-24 -4,2 Q-18,12 -28,-8 Z" fill="#FFFFFF" />
            <path d="M28,-8 Q12,-24 4,2 Q18,12 28,-8 Z" fill="#FFFFFF" />
          </g>
        </g>
      );
    case 'observatorio-multiversal':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="42" fill="#A855F7" opacity="0.14" />
          <ellipse cx="0" cy="0" rx="42" ry="18" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="1.8" transform="rotate(-18)" />
          {['#F59E0B', '#A855F7', '#3B82F6', '#E11D48', '#10B981', '#FDE047'].map((c, idx) => {
            const rad = (idx * Math.PI) / 3;
            return (
              <circle
                key={idx}
                cx={Math.cos(rad) * 28}
                cy={Math.sin(rad) * 24}
                r="5.5"
                fill={c}
                stroke="#FFFBEB"
                strokeWidth="1.2"
              />
            );
          })}
          <polygon points="0,-10 7,0 0,10 -7,0" fill="#FFFBEB" />
        </g>
      );
    case 'trono-abissalia':
      return (
        <g transform="translate(342, 70)">
          <path d="M-40,38 V-8 A40,40 0 0,1 40,-8 V38" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="2.4" opacity="0.72" />
          <path d="M-16,6 V-14 M0,16 V-24 M16,6 V-14 M-16,4 Q0,14 16,4" fill="none" stroke="#F5D061" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-26" cy="-16" r="3" fill="#34D399" />
          <circle cx="28" cy="-12" r="2.5" fill="#A7F3D0" />
        </g>
      );
    case 'beco-redencao':
      return (
        <g>
          <circle cx="342" cy="64" r="30" fill="#9F1239" opacity="0.45" stroke="#E11D48" strokeWidth="1.4" />
          <line x1="274" y1="16" x2="408" y2="124" stroke="#CBD5E1" strokeWidth="2.4" strokeDasharray="8 5" opacity="0.7" />
          <line x1="408" y1="16" x2="274" y2="124" stroke="#CBD5E1" strokeWidth="2.4" strokeDasharray="8 5" opacity="0.7" />
          <g transform="translate(342, 66)">
            <path d="M-15,-8 C-15,-22 15,-22 15,-8 C15,4 9,10 8,20 H-8 C-9,10 -15,4 -15,-8 Z" fill="#E2E8F0" stroke="#E11D48" strokeWidth="1.6" />
            <circle cx="-5" cy="-4" r="2.8" fill="#0B0C10" />
            <circle cx="5" cy="-4" r="2.8" fill="#0B0C10" />
          </g>
        </g>
      );
  }
}

function renderGeek20BannerMotif(
  variant: Geek20BannerVariant,
  uid: string,
  spec: {
    palette: [string, string, string];
    archetype: Geek20PackSpec['archetype'];
  }
) {
  const [p, s] = spec.palette;
  switch (variant) {
    case 'torre-do-morcego':
    case 'central-oraculo':
    case 'distrito-escarlate':
      return (
        <g>
          <polygon points="342,126 276,6 408,6" fill={s} opacity="0.12" />
          <g fill="#07090F" stroke={p} strokeWidth="0.9">
            <rect x="262" y="64" width="22" height="76" />
            <rect x="290" y="42" width="24" height="98" />
            <rect x="322" y="54" width="28" height="86" />
            <rect x="356" y="38" width="26" height="102" />
            <rect x="386" y="62" width="22" height="78" />
          </g>
          <circle cx="342" cy="40" r="21" fill={p} fillOpacity="0.22" stroke={s} strokeWidth="1.4" />
          <path d="M342 46 L325 33 L330 41 L322 44 L334 48 L342 45 L350 48 L362 44 L354 41 L359 33 Z" fill="#07090F" stroke={p} strokeWidth="0.9" />
        </g>
      );
    case 'orbita-krypton':
    case 'observatorio-solar-geek':
      return (
        <g>
          <circle cx="344" cy="52" r="34" fill={s} opacity="0.22" />
          <circle cx="344" cy="52" r="18" fill={p} opacity="0.82" />
          <polygon points="282,140 302,62 322,140" fill="#38BDF8" fillOpacity="0.32" stroke="#BAE6FD" strokeWidth="1.2" />
          <polygon points="326,140 348,40 370,140" fill="#38BDF8" fillOpacity="0.4" stroke="#F5D061" strokeWidth="1.2" />
          <polygon points="366,140 388,68 408,140" fill="#38BDF8" fillOpacity="0.3" stroke="#BAE6FD" strokeWidth="1.2" />
        </g>
      );
    case 'nova-prime':
    case 'ninho-fenix':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="40" fill={p} opacity="0.16" />
          <ellipse cx="0" cy="0" rx="44" ry="18" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="1.8" transform="rotate(-16)" />
          <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" fill={s} stroke="#FFFBEB" strokeWidth="1.2" />
        </g>
      );
    case 'pista-velocidade':
    case 'camara-quantica':
      return (
        <g>
          {[28, 46, 66].map((rx, i) => (
            <ellipse
              key={i}
              cx="342"
              cy="70"
              rx={rx}
              ry={rx * 0.58}
              fill="none"
              stroke={i % 2 === 0 ? p : s}
              strokeWidth="1.9"
              opacity={0.78 - i * 0.16}
            />
          ))}
          <polygon points="350,24 322,72 342,72 332,116 368,64 346,64" fill={p} stroke="#FFFBEB" strokeWidth="1.4" />
        </g>
      );
    case 'forja-titanio':
    case 'bastiao-colosso':
    case 'estacao-orbital':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="40" fill="none" stroke={s} strokeWidth="1.5" strokeDasharray="8 5" opacity="0.72" />
          <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill="#0B111E" stroke={p} strokeWidth="2.4" />
          <polygon points="0,-15 14,10 -14,10" fill={s} opacity="0.88" />
          <circle cx="0" cy="2" r="4.5" fill="#ECFEFF" />
        </g>
      );
    case 'biblioteca-astral':
    case 'dimensao-espelho':
    case 'reino-faltine':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="40" fill="#180D29" stroke={p} strokeWidth="2.2" />
          <rect x="-20" y="-20" width="40" height="40" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="-20" y="-20" width="40" height="40" fill="none" stroke={p} strokeWidth="1.5" transform="rotate(45)" />
          <circle cx="0" cy="0" r="8" fill={s} />
        </g>
      );
    case 'laboratorio-simbiose':
    case 'cela-carmesim':
      return (
        <g>
          <path d="M268 118 Q304 62 342 94 T412 42" fill="none" stroke={p} strokeWidth="4.5" opacity="0.6" />
          <path d="M266 42 Q314 82 360 32 T414 108" fill="none" stroke={s} strokeWidth="3" opacity="0.55" />
          <g transform="translate(342, 70)">
            <path d="M-26,-8 Q-12,-24 -4,2 Q-16,12 -26,-8 Z" fill="#F8FAFC" />
            <path d="M26,-8 Q12,-24 4,2 Q16,12 26,-8 Z" fill="#F8FAFC" />
          </g>
        </g>
      );
    case 'templo-khonshu':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="36" fill="#1E293B" opacity="0.55" />
          <path d="M-6,-24 A26,26 0 1,0 24,16 A20,20 0 1,1 -6,-24 Z" fill="#F8FAFC" stroke="#D4AF37" strokeWidth="1.5" />
          <path d="M-34,34 H34" stroke="#D4AF37" strokeWidth="1.8" opacity="0.65" />
        </g>
      );
    case 'muralha-atlante':
    case 'trono-das-mares':
      return (
        <g transform="translate(342, 70)">
          <path d="M-40,38 V-8 A40,40 0 0,1 40,-8 V38" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="2.4" opacity="0.72" />
          <path d="M-16,6 V-14 M0,16 V-24 M16,6 V-14 M-16,4 Q0,14 16,4" fill="none" stroke={s} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-26" cy="-16" r="3.2" fill={p} />
          <circle cx="28" cy="-12" r="2.8" fill={p} />
        </g>
      );
  }
}

function renderExtraBannerMotif(spec: BannerDesignSpec, uid: string) {
  const { motif, accent, accent2 } = spec;

  switch (motif) {
    case 'moon-laurel':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="35" fill={accent} opacity="0.12" />
          <path
            d="M4,-24 C-14,-22 -24,-8 -24,6 C-24,22 -10,32 8,30 C20,28 28,20 30,14 C16,22 0,16 -4,2 C-8,-10 -2,-20 4,-24 Z"
            fill={accent2}
            stroke={accent}
            strokeWidth="1.4"
          />
          <polygon
            points="16,-20 19,-13 26,-10 19,-7 16,0 13,-7 6,-10 13,-13"
            fill={accent}
          />
          <path d="M-24,24 Q0,38 24,24" fill="none" stroke={accent} strokeWidth="1.8" opacity="0.82" />
        </g>
      );
    case 'columns':
      return (
        <g>
          {[295, 335, 375].map((x) => (
            <g key={x} transform={`translate(${x}, 18)`} opacity="0.82">
              <rect x="-9" y="0" width="18" height="6" rx="1" fill={accent} />
              <rect x="-7" y="6" width="14" height="94" fill="#171418" stroke={accent} strokeWidth="1" />
              <line x1="0" y1="10" x2="0" y2="96" stroke={accent2} strokeWidth="0.8" opacity="0.65" />
              <rect x="-10" y="100" width="20" height="6" rx="1" fill={accent} />
            </g>
          ))}
        </g>
      );
    case 'arch-crest':
      return (
        <g>
          <path d="M278,134 V62 A58,58 0 0,1 394,62 V134" fill="none" stroke={accent} strokeWidth="2" opacity="0.45" />
          <g transform="translate(336, 72)">
            <circle cx="0" cy="0" r="26" fill={accent2} opacity="0.16" stroke={accent} strokeWidth="1.5" />
            <polygon points="0,-13 4,-4 13,0 4,4 0,13 -4,4 -13,0 -4,-4" fill={accent} />
          </g>
        </g>
      );
    case 'crossed-spears':
      return (
        <g transform="translate(342, 70)">
          <line x1="-40" y1="40" x2="40" y2="-40" stroke={accent} strokeWidth="2.4" />
          <line x1="-40" y1="-40" x2="40" y2="40" stroke={accent} strokeWidth="2.4" />
          <circle cx="0" cy="0" r="23" fill="#12141C" stroke={accent} strokeWidth="2.8" />
          <polygon points="0,-10 9,0 0,10 -9,0" fill={accent2} />
        </g>
      );
    case 'lyre-eq':
      return (
        <g>
          {[268, 280, 292, 376, 388, 400].map((x, idx) => {
            const h = [26, 46, 62, 54, 38, 24][idx] ?? 32;
            return (
              <rect
                key={x}
                x={x}
                y={70 - h / 2}
                width="5.5"
                height={h}
                rx="2.5"
                fill={idx % 2 === 0 ? accent : accent2}
                opacity="0.72"
              />
            );
          })}
          <g transform="translate(338, 70)">
            <path d="M-15,-22 C-20,-8 -18,16 0,23 C18,16 20,-8 15,-22" fill="none" stroke={accent} strokeWidth="2.8" />
            <line x1="-16" y1="-20" x2="16" y2="-20" stroke={accent2} strokeWidth="2.8" />
          </g>
        </g>
      );
    case 'cyber-grid':
      return (
        <g>
          {[250, 290, 330, 370].map((x) => (
            <line key={x} x1={x} y1="140" x2={x + 28} y2="10" stroke={accent} strokeWidth="0.9" opacity="0.24" />
          ))}
          <line x1="230" y1="95" x2="414" y2="95" stroke={accent} strokeWidth="0.9" opacity="0.24" />
          <g transform="translate(342, 70)">
            <polygon points="0,-30 28,-14 28,14 0,30 -28,14 -28,-14" fill="#0B111C" stroke={accent} strokeWidth="2.4" />
            <polygon points="0,-16 14,-7 14,7 0,16 -14,7 -14,-7" fill="none" stroke={accent2} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="4" fill={accent2} />
          </g>
        </g>
      );
    case 'compass-art':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="34" fill="#0F172A" fillOpacity="0.6" stroke={accent} strokeWidth="1.8" />
          <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" fill={accent2} />
          <circle cx="0" cy="0" r="5" fill={accent} />
        </g>
      );
    case 'coffee-cup':
      return (
        <g transform="translate(344, 78)">
          <path d="M-20,-10 H20 C20,12 12,20 0,20 C-12,20 -20,12 -20,-10 Z" fill="#21131A" stroke={accent} strokeWidth="2.2" />
          <path d="M20,-5 C29,-5 29,9 18,9" fill="none" stroke={accent} strokeWidth="2.2" />
          <ellipse cx="0" cy="23" rx="26" ry="3.5" fill={accent2} opacity="0.7" />
          <path d="M-7,-18 Q-11,-28 -5,-36 M3,-20 Q7,-30 1,-38" fill="none" stroke={accent2} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'sakura-shrine':
      return (
        <g transform="translate(342, 72)">
          <circle cx="0" cy="0" r="32" fill={accent} opacity="0.12" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-14" rx="8" ry="12" fill={accent} stroke={accent2} strokeWidth="1" transform={`rotate(${a})`} opacity="0.88" />
          ))}
          <circle cx="0" cy="0" r="6" fill={accent2} />
        </g>
      );
    case 'cathedral-gothic':
      return (
        <g transform="translate(342, 70)">
          <path d="M-28,46 V-6 Q-28,-34 0,-46 Q28,-34 28,-6 V46" fill="#0B0910" fillOpacity="0.65" stroke={accent2} strokeWidth="2" />
          <polygon points="0,-24 14,0 0,24 -14,0" fill={accent} opacity="0.88" />
          <circle cx="0" cy="0" r="5" fill={accent2} />
        </g>
      );
    case 'ocean-trident':
      return (
        <g transform="translate(342, 70)">
          <path d="M-36,24 Q-18,8 0,24 T36,24" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.8" />
          <path d="M-14,8 V-12 M0,16 V-20 M14,8 V-12 M-14,4 Q0,14 14,4" fill="none" stroke={accent2} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 'crystal-observatory':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="34" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
          <polygon points="0,-28 18,0 0,28 -18,0" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2.2" />
          <polygon points="0,-16 9,0 0,16 -9,0" fill={accent2} />
        </g>
      );
    case 'emerald-sanctuary':
      return (
        <g transform="translate(342, 70)">
          <circle cx="0" cy="0" r="30" fill={accent} opacity="0.14" stroke={accent2} strokeWidth="1.4" />
          <path d="M0,-24 C14,-10 14,12 0,24 C-14,12 -14,-10 0,-24 Z" fill={accent} opacity="0.86" />
          <line x1="0" y1="-22" x2="0" y2="24" stroke={accent2} strokeWidth="1.8" />
        </g>
      );
    case 'cat-club':
      return (
        <g transform="translate(342, 74)">
          <polygon points="-24,-10 -28,-32 -8,-18" fill={accent} />
          <polygon points="24,-10 28,-32 8,-18" fill={accent} />
          <ellipse cx="0" cy="2" rx="26" ry="20" fill="#1E1424" stroke={accent} strokeWidth="2.4" />
          <circle cx="-9" cy="-1" r="3" fill={accent2} />
          <circle cx="9" cy="-1" r="3" fill={accent2} />
          <path d="M-4,6 Q0,10 4,6" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'arcane-book':
      return (
        <g transform="translate(342, 70)">
          <rect x="-24" y="-26" width="48" height="52" rx="4" fill="#141028" stroke={accent2} strokeWidth="2.2" />
          <line x1="-14" y1="-26" x2="-14" y2="26" stroke={accent} strokeWidth="2" />
          <polygon points="6,-10 14,0 6,10 -2,0" fill={accent} />
        </g>
      );
    case 'trophy-crown':
      return (
        <g transform="translate(342, 72)">
          <path d="M-26,18 L-28,-14 L-10,0 L0,-22 L10,0 L28,-14 L26,18 Z" fill={`url(#b-gold-${uid})`} stroke={accent2} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="0" cy="6" r="4" fill={accent2} />
        </g>
      );
  }
}

export function BannerArt({ variant, compact = false }: BannerArtProps) {
  const uid = useId().replace(/:/g, '');

  const baseConfig: Record<
    Exclude<
      BannerVariant,
      ExtraBannerVariant | GeekBannerVariant | Geek20BannerVariant
    >,
    {
      title: string;
      subtitle: string;
      salaLabel: string;
      bg: string;
      border: string;
    }
  > = {
    'chat-off': {
      title: 'CHAT OFF',
      subtitle: 'Lounge Noturno · Conversa Livre',
      salaLabel: 'Sala I',
      bg: 'linear-gradient(135deg, #0D111C 0%, #161C2E 55%, #0B0D14 100%)',
      border: 'rgba(147, 197, 253, 0.25)',
    },
    'chat-principal': {
      title: 'ÁGORA PRINCIPAL',
      subtitle: 'Saguão Nobre · Templo da Comunidade',
      salaLabel: 'Sala II',
      bg: 'linear-gradient(135deg, #17130C 0%, #241D11 50%, #0E1016 100%)',
      border: 'rgba(212, 175, 55, 0.45)',
    },
    'boas-vindas': {
      title: 'BOAS-VINDAS',
      subtitle: 'Recepção Imperial · Novos Membros',
      salaLabel: 'Sala III',
      bg: 'linear-gradient(135deg, #161924 0%, #232018 55%, #12141C 100%)',
      border: 'rgba(245, 208, 97, 0.38)',
    },
    'eventos-torneios': {
      title: 'EVENTOS & TORNEIOS',
      subtitle: 'Arena Romana · Desafios Oficiais',
      salaLabel: 'Sala IV',
      bg: 'linear-gradient(135deg, #270D16 0%, #1B0B11 55%, #0D0E14 100%)',
      border: 'rgba(190, 18, 60, 0.48)',
    },
    'musica-call': {
      title: 'MÚSICA & CALL',
      subtitle: 'Anfiteatro Sonoro · Rádio & Voz',
      salaLabel: 'Sala V',
      bg: 'linear-gradient(135deg, #151228 0%, #1F183B 55%, #0E101A 100%)',
      border: 'rgba(167, 139, 250, 0.42)',
    },
    'sala-gamer': {
      title: 'ARENA CYBER / GAMES',
      subtitle: 'Sala Competitiva · Squads & Torneios',
      salaLabel: 'Sala VI',
      bg: 'linear-gradient(135deg, #081221 0%, #0E233A 55%, #090D16 100%)',
      border: 'rgba(34, 211, 238, 0.45)',
    },
    'galeria-arte': {
      title: 'ATELIÊ & ARTES',
      subtitle: 'Galeria de Criadores · Vitrine & Rascunhos',
      salaLabel: 'Sala VII',
      bg: 'linear-gradient(135deg, #111824 0%, #1B2432 55%, #0D1017 100%)',
      border: 'rgba(212, 175, 55, 0.4)',
    },
    'cafe-lounge': {
      title: 'CAFÉ & CONVERSA',
      subtitle: 'Espaço Cozy · Papo Leve & Chá',
      salaLabel: 'Sala VIII',
      bg: 'linear-gradient(135deg, #21141B 0%, #2B1A22 55%, #120D11 100%)',
      border: 'rgba(249, 168, 212, 0.4)',
    },
  };

  const extra =
    variant in EXTRA_BANNER_DESIGNS
      ? EXTRA_BANNER_DESIGNS[variant as ExtraBannerVariant]
      : undefined;
  const geekSpec =
    variant in GEEK_BANNER_MAP
      ? GEEK_BANNER_MAP[variant as GeekBannerVariant]
      : undefined;
  const geek20Spec =
    variant in GEEK20_BANNER_MAP
      ? GEEK20_BANNER_MAP[variant as Geek20BannerVariant]
      : undefined;

  const GEEK_BANNER_BG: Record<GeekBannerVariant, string> = {
    'distrito-penumbra': 'linear-gradient(135deg, #090C14 0%, #141B29 60%, #07090F 100%)',
    'cidadela-solar': 'linear-gradient(135deg, #09152E 0%, #13294B 58%, #0A101D 100%)',
    'corredor-temporal': 'linear-gradient(135deg, #1E070E 0%, #2C0B16 58%, #0D070A 100%)',
    'santuario-supremo': 'linear-gradient(135deg, #1C0E0A 0%, #2B150E 58%, #0D0A0B 100%)',
    'instituto-omega': 'linear-gradient(135deg, #0C162B 0%, #132240 58%, #090E1A 100%)',
    'hangar-mark-vii': 'linear-gradient(135deg, #24090B 0%, #141926 60%, #090C12 100%)',
    'abismo-simbiotico': 'linear-gradient(135deg, #090B10 0%, #151923 58%, #050608 100%)',
    'observatorio-multiversal': 'linear-gradient(135deg, #1A0E2B 0%, #26143E 58%, #0C0714 100%)',
    'trono-abissalia': 'linear-gradient(135deg, #051D1B 0%, #0A2E28 58%, #061212 100%)',
    'beco-redencao': 'linear-gradient(135deg, #1B0910 0%, #14141D 58%, #090A0F 100%)',
  };

  const c = geekSpec
    ? {
        title: geekSpec.title,
        subtitle: geekSpec.subtitle,
        salaLabel: geekSpec.salaLabel,
        bg: GEEK_BANNER_BG[variant as GeekBannerVariant],
        border: `${geekSpec.palette[0]}78`,
      }
    : geek20Spec
      ? {
          title: geek20Spec.title,
          subtitle: geek20Spec.subtitle,
          salaLabel: geek20Spec.salaLabel,
          bg: `linear-gradient(135deg, #090D16 0%, #141926 58%, ${geek20Spec.palette[0]}26 100%)`,
          border: `${geek20Spec.palette[0]}78`,
        }
      : extra ??
        baseConfig[
          variant as Exclude<
            BannerVariant,
            ExtraBannerVariant | GeekBannerVariant | Geek20BannerVariant
          >
        ];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl ${compact ? 'h-24' : 'h-36 sm:h-40'} flex items-center justify-between px-5`}
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
      }}
    >
      {/* Background Vector Illustration */}
      <svg
        viewBox="0 0 420 140"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`b-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="50%" stopColor="#F5D061" />
            <stop offset="100%" stopColor="#9A7214" />
          </linearGradient>
        </defs>

        {/* Subtle inner border frame */}
        <rect
          x="6"
          y="6"
          width="408"
          height="128"
          rx="10"
          fill="none"
          stroke={`url(#b-gold-${uid})`}
          strokeWidth="0.9"
          opacity="0.32"
        />

        {extra && renderExtraBannerMotif(extra, uid)}
        {geekSpec && renderGeekBannerMotif(variant as GeekBannerVariant, uid)}
        {geek20Spec &&
          renderGeek20BannerMotif(
            variant as Geek20BannerVariant,
            uid,
            geek20Spec
          )}

        {variant === 'chat-off' && (
          <g>
            <circle cx="52" cy="30" r="1.4" fill="#BAE6FD" className="animate-twinkle" style={{ transformOrigin: '52px 30px' }} />
            <circle cx="96" cy="22" r="1.1" fill="#FDE68A" className="animate-twinkle" style={{ transformOrigin: '96px 22px', animationDelay: '0.7s' }} />
            <circle cx="145" cy="38" r="1.3" fill="#FFFFFF" className="animate-twinkle" style={{ transformOrigin: '145px 38px', animationDelay: '1.4s' }} />
            <circle cx="240" cy="25" r="1.2" fill="#BAE6FD" className="animate-twinkle" style={{ transformOrigin: '240px 25px', animationDelay: '2.1s' }} />
            <g transform="translate(342, 70)">
              <circle cx="0" cy="0" r="38" fill="#1E293B" opacity="0.55" />
              <path d="M-6,-22 A24,24 0 1,0 22,14 A19,19 0 1,1 -6,-22 Z" fill={`url(#b-gold-${uid})`} />
              <path d="M-28,22 Q0,34 28,20" fill="none" stroke="#93C5FD" strokeWidth="1.5" opacity="0.7" />
              <ellipse cx="-14" cy="24" rx="5" ry="2.2" transform="rotate(-18 -14 24)" fill="#BAE6FD" opacity="0.7" />
              <ellipse cx="0" cy="27" rx="5" ry="2.2" fill="#F5D061" opacity="0.8" />
              <ellipse cx="14" cy="24" rx="5" ry="2.2" transform="rotate(18 14 24)" fill="#BAE6FD" opacity="0.7" />
            </g>
          </g>
        )}

        {variant === 'chat-principal' && (
          <g>
            <polygon points="335,0 265,140 315,140" fill="#F5D061" opacity="0.06" />
            <polygon points="355,0 325,140 385,140" fill="#F5D061" opacity="0.08" />
            {[295, 335, 375].map((x) => (
              <g key={x} transform={`translate(${x}, 18)`} opacity="0.78">
                <rect x="-9" y="0" width="18" height="6" rx="1" fill={`url(#b-gold-${uid})`} />
                <rect x="-7" y="6" width="14" height="94" fill="#1F1C18" stroke={`url(#b-gold-${uid})`} strokeWidth="0.9" />
                <line x1="-2" y1="10" x2="-2" y2="96" stroke="#D4AF37" strokeWidth="0.6" opacity="0.55" />
                <line x1="2" y1="10" x2="2" y2="96" stroke="#D4AF37" strokeWidth="0.6" opacity="0.55" />
                <rect x="-10" y="100" width="20" height="6" rx="1" fill={`url(#b-gold-${uid})`} />
              </g>
            ))}
          </g>
        )}

        {variant === 'boas-vindas' && (
          <g>
            <path d="M275,134 V60 A60,60 0 0,1 395,60 V134" fill="none" stroke="#E2E8F0" strokeWidth="2" opacity="0.35" />
            <g transform="translate(335, 72)">
              <circle cx="0" cy="0" r="30" fill="#D4AF37" opacity="0.12" />
              {[-1, 1].map((side) => (
                <g key={side} transform={side === 1 ? 'scale(-1,1)' : ''}>
                  {[15, 38, 62, 86, 110].map((deg, idx) => (
                    <ellipse key={idx} cx="0" cy="-26" rx="4.2" ry="8" fill={`url(#b-gold-${uid})`} transform={`rotate(${-deg})`} />
                  ))}
                </g>
              ))}
              <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="#FFF3C4" className="animate-twinkle" style={{ transformOrigin: '0px 0px' }} />
            </g>
          </g>
        )}

        {variant === 'eventos-torneios' && (
          <g>
            <polygon points="240,0 420,0 420,140 190,140" fill="#BE123C" opacity="0.16" />
            <g transform="translate(342, 70)">
              <line x1="-42" y1="42" x2="42" y2="-42" stroke={`url(#b-gold-${uid})`} strokeWidth="2.4" />
              <line x1="-42" y1="-42" x2="42" y2="42" stroke={`url(#b-gold-${uid})`} strokeWidth="2.4" />
              <polygon points="44,-44 33,-41 41,-33" fill="#FFF3C4" />
              <polygon points="-44,-44 -33,-41 -41,-33" fill="#FFF3C4" />
              <circle cx="0" cy="0" r="24" fill="#4C0519" stroke={`url(#b-gold-${uid})`} strokeWidth="3" />
              <circle cx="0" cy="0" r="14" fill="none" stroke="#FDA4AF" strokeWidth="1" opacity="0.6" />
              <polygon points="0,-9 8,0 0,9 -8,0" fill={`url(#b-gold-${uid})`} />
            </g>
          </g>
        )}

        {variant === 'musica-call' && (
          <g>
            {[265, 275, 285, 295, 305, 315, 375, 385, 395].map((x, idx) => {
              const heights = [22, 40, 56, 32, 64, 28, 36, 52, 24];
              const h = heights[idx] ?? 30;
              return (
                <rect
                  key={x}
                  x={x}
                  y={70 - h / 2}
                  width="5"
                  height={h}
                  rx="2.5"
                  fill={idx % 2 === 0 ? '#A78BFA' : '#F5D061'}
                  opacity="0.62"
                  className="animate-equalizer"
                  style={{ transformOrigin: `${x + 2.5}px 70px`, animationDelay: `${idx * 0.16}s` }}
                />
              );
            })}
            <g transform="translate(344, 70)">
              <path d="M-16,-24 C-22,-10 -20,16 0,24 C20,16 22,-10 16,-24" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="3" />
              <rect x="-17" y="-23.5" width="34" height="3" rx="1.5" fill={`url(#b-gold-${uid})`} />
              {[-8, -4, 0, 4, 8].map((sx) => (
                <line key={sx} x1={sx} y1="-21" x2={sx * 0.6} y2="21" stroke="#EDE9FE" strokeWidth="1" opacity="0.8" />
              ))}
            </g>
          </g>
        )}

        {variant === 'sala-gamer' && (
          <g>
            {[250, 290, 330, 370].map((x) => (
              <line key={x} x1={x} y1="140" x2={x + 28} y2="10" stroke="#22D3EE" strokeWidth="0.8" opacity="0.22" />
            ))}
            <line x1="230" y1="95" x2="414" y2="95" stroke="#22D3EE" strokeWidth="0.8" opacity="0.22" />
            <g transform="translate(342, 70)">
              <polygon points="-36,-18 36,-18 44,10 26,24 14,12 -14,12 -26,24 -44,10" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.4" />
              <path d="M-24,-4 H-14 M-19,-9 V1" stroke={`url(#b-gold-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="18" cy="-7" r="3" fill="#22D3EE" />
              <circle cx="25" cy="-1" r="3" fill="#F5D061" />
            </g>
          </g>
        )}

        {variant === 'galeria-arte' && (
          <g>
            <g transform="translate(342, 72)">
              <circle cx="0" cy="0" r="34" fill="#1E293B" opacity="0.6" stroke={`url(#b-gold-${uid})`} strokeWidth="1.5" />
              <path d="M-16,24 L0,-24 L16,24" fill="none" stroke={`url(#b-gold-${uid})`} strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="0" cy="-24" r="4" fill="#FFF3C4" />
              <path d="M-18,4 Q0,16 18,4" fill="none" stroke="#38BDF8" strokeWidth="2" />
            </g>
          </g>
        )}

        {variant === 'cafe-lounge' && (
          <g>
            <g transform="translate(344, 78)">
              <path d="M-20,-10 H20 C20,12 12,20 0,20 C-12,20 -20,12 -20,-10 Z" fill="#2D1B22" stroke="#F9A8D4" strokeWidth="2.2" />
              <path d="M20,-5 C29,-5 29,9 18,9" fill="none" stroke="#F9A8D4" strokeWidth="2.2" />
              <ellipse cx="0" cy="23" rx="26" ry="3.5" fill={`url(#b-gold-${uid})`} opacity="0.7" />
              <path d="M-8,-18 Q-12,-28 -6,-36 M0,-20 Q4,-30 -2,-38 M8,-18 Q12,-28 6,-36" fill="none" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" className="animate-gentle-float" />
            </g>
          </g>
        )}
      </svg>

      {/* Banner Typography Overlay */}
      <div className="relative z-10 max-w-[70%]">
        <div className="flex items-center gap-2 mb-1">
          <span className="h-[1px] w-4 bg-[#D4AF37]" />
          <span className="text-[10px] tracking-[0.18em] text-[#F5D061] font-medium uppercase">
            {c.salaLabel}
          </span>
        </div>
        <h4
          className={`font-classical font-bold tracking-wider text-[#F8F9FA] leading-tight ${
            compact ? 'text-sm' : 'text-base sm:text-lg'
          }`}
        >
          {c.title}
        </h4>
        <p className="text-[11px] sm:text-xs text-slate-300/90 mt-0.5 truncate">
          {c.subtitle}
        </p>
      </div>
    </div>
  );
}
