import {
  Geek20BubbleVariant,
  Geek20FrameVariant,
  Geek20StickerVariant,
} from '../../data/catalogGeekExpansion20';

export const GEEK20_FRAME_BG: Record<Geek20FrameVariant, string> = {
  'cavaleiro-das-sombras': 'linear-gradient(145deg, #1E293B 0%, #070A12 100%)',
  'oraculo-da-torre': 'linear-gradient(145deg, #0E1D33 0%, #090C18 100%)',
  'capuz-escarlate': 'linear-gradient(145deg, #3B0910 0%, #0B0B10 100%)',
  'guardiao-krypton': 'linear-gradient(145deg, #102A54 0%, #080E1C 100%)',
  'arauto-solar': 'linear-gradient(145deg, #3D1F08 0%, #110B05 100%)',
  'sentinela-nova': 'linear-gradient(145deg, #10204A 0%, #090D1D 100%)',
  'espectro-velocidade': 'linear-gradient(145deg, #0C2342 0%, #070E1A 100%)',
  'impulso-quantico': 'linear-gradient(145deg, #241046 0%, #0B0816 100%)',
  'protocolo-titanio': 'linear-gradient(145deg, #27303F 0%, #0B0E14 100%)',
  'armadura-colosso': 'linear-gradient(145deg, #3E0F0F 0%, #0E0B0B 100%)',
  'satelite-orbital': 'linear-gradient(145deg, #0D203C 0%, #070D18 100%)',
  'manto-astral': 'linear-gradient(145deg, #291247 0%, #0E081A 100%)',
  'espelho-dimensional': 'linear-gradient(145deg, #0F2334 0%, #140D1A 100%)',
  'chama-faltine': 'linear-gradient(145deg, #2E0C29 0%, #0D060D 100%)',
  'toxina-abissal': 'linear-gradient(145deg, #09261D 0%, #040D0A 100%)',
  'carnificina-rubra': 'linear-gradient(145deg, #3B0813 0%, #070608 100%)',
  'fenix-sombria': 'linear-gradient(145deg, #42120B 0%, #120608 100%)',
  'cavaleiro-lunar': 'linear-gradient(145deg, #1E2430 0%, #0A0D14 100%)',
  'guarda-atlante': 'linear-gradient(145deg, #0A2A36 0%, #051117 100%)',
  'coroa-das-mares': 'linear-gradient(145deg, #092A24 0%, #051112 100%)',
};

export interface Geek20BubbleStyleSpec {
  bg: string;
  border: string;
  text: string;
  senderColor: string;
  shadow: string;
  radiusClass: string;
}

export const GEEK20_BUBBLE_STYLES: Record<Geek20BubbleVariant, Geek20BubbleStyleSpec> = {
  'ecos-da-torre': {
    bg: 'linear-gradient(135deg, #131A26 0%, #090C13 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.72)',
    text: '#F1F5F9',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(15, 23, 42, 0.58), inset 0 0 18px rgba(245, 208, 97, 0.08)',
    radiusClass: 'rounded-xl',
  },
  'codigo-oraculo': {
    bg: 'linear-gradient(135deg, #0D192D 0%, #090D1A 100%)',
    border: '1.5px solid rgba(34, 211, 238, 0.75)',
    text: '#ECFEFF',
    senderColor: '#22D3EE',
    shadow: '0 8px 26px rgba(34, 211, 238, 0.2)',
    radiusClass: 'rounded-xl',
  },
  'veredito-escarlate': {
    bg: 'linear-gradient(135deg, #2B0B11 0%, #0E090C 100%)',
    border: '1.5px solid rgba(220, 38, 38, 0.78)',
    text: '#FFF1F2',
    senderColor: '#FCA5A5',
    shadow: '0 8px 26px rgba(220, 38, 38, 0.24)',
    radiusClass: 'rounded-xl',
  },
  'selo-krypton': {
    bg: 'linear-gradient(135deg, #102448 0%, #091224 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.78)',
    text: '#F0F9FF',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(56, 189, 248, 0.22)',
    radiusClass: 'rounded-2xl',
  },
  'brilho-arauto': {
    bg: 'linear-gradient(135deg, #331908 0%, #120B05 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.82)',
    text: '#FFFBEB',
    senderColor: '#FDE047',
    shadow: '0 8px 28px rgba(249, 115, 22, 0.24)',
    radiusClass: 'rounded-2xl',
  },
  'pulso-nova': {
    bg: 'linear-gradient(135deg, #0F1D44 0%, #090E20 100%)',
    border: '1.5px solid rgba(250, 204, 21, 0.78)',
    text: '#EFF6FF',
    senderColor: '#FACC15',
    shadow: '0 8px 24px rgba(37, 99, 235, 0.24)',
    radiusClass: 'rounded-xl',
  },
  'rastro-cinetico': {
    bg: 'linear-gradient(135deg, #0D203B 0%, #08101C 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.8)',
    text: '#F0F9FF',
    senderColor: '#7DD3FC',
    shadow: '0 8px 28px rgba(56, 189, 248, 0.24)',
    radiusClass: 'rounded-2xl',
  },
  'salto-quantico': {
    bg: 'linear-gradient(135deg, #1F0F3B 0%, #0C091B 100%)',
    border: '1.5px solid rgba(168, 85, 247, 0.78)',
    text: '#FAF5FF',
    senderColor: '#22D3EE',
    shadow: '0 8px 26px rgba(168, 85, 247, 0.24)',
    radiusClass: 'rounded-xl',
  },
  'telemetria-titanio': {
    bg: 'linear-gradient(135deg, #1F2937 0%, #0B0F17 100%)',
    border: '1.5px solid rgba(203, 213, 225, 0.72)',
    text: '#F8FAFC',
    senderColor: '#22D3EE',
    shadow: '0 8px 26px rgba(34, 211, 238, 0.2)',
    radiusClass: 'rounded-xl',
  },
  'escudo-colosso': {
    bg: 'linear-gradient(135deg, #330E0E 0%, #120B0B 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.8)',
    text: '#FFF1F2',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(220, 38, 38, 0.24)',
    radiusClass: 'rounded-xl',
  },
  'link-orbital': {
    bg: 'linear-gradient(135deg, #0D1E38 0%, #08101C 100%)',
    border: '1.5px solid rgba(56, 189, 248, 0.72)',
    text: '#F0F9FF',
    senderColor: '#F5D061',
    shadow: '0 8px 24px rgba(56, 189, 248, 0.18)',
    radiusClass: 'rounded-xl',
  },
  'sutra-astral': {
    bg: 'linear-gradient(135deg, #25103F 0%, #10091E 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.76)',
    text: '#FAF5FF',
    senderColor: '#F5D061',
    shadow: '0 8px 28px rgba(168, 85, 247, 0.24)',
    radiusClass: 'rounded-2xl',
  },
  'fenda-espelho': {
    bg: 'linear-gradient(135deg, #122133 0%, #120D1A 100%)',
    border: '1.5px solid rgba(34, 211, 238, 0.76)',
    text: '#ECFEFF',
    senderColor: '#FB923C',
    shadow: '0 8px 26px rgba(34, 211, 238, 0.22)',
    radiusClass: 'rounded-xl',
  },
  'pacto-faltine': {
    bg: 'linear-gradient(135deg, #280B24 0%, #10060F 100%)',
    border: '1.5px solid rgba(249, 115, 22, 0.8)',
    text: '#FAF5FF',
    senderColor: '#C084FC',
    shadow: '0 8px 28px rgba(249, 115, 22, 0.24)',
    radiusClass: 'rounded-2xl',
  },
  'veneno-abissal': {
    bg: 'linear-gradient(135deg, #08231A 0%, #050E0B 100%)',
    border: '1.5px solid rgba(16, 185, 129, 0.76)',
    text: '#ECFDF5',
    senderColor: '#34D399',
    shadow: '0 8px 26px rgba(16, 185, 129, 0.24)',
    radiusClass: 'rounded-2xl',
  },
  'furia-carmesim': {
    bg: 'linear-gradient(135deg, #330812 0%, #090609 100%)',
    border: '1.5px solid rgba(225, 29, 72, 0.82)',
    text: '#FFF1F2',
    senderColor: '#FDA4AF',
    shadow: '0 8px 28px rgba(225, 29, 72, 0.28)',
    radiusClass: 'rounded-2xl',
  },
  'cinza-fenix': {
    bg: 'linear-gradient(135deg, #38100A 0%, #140709 100%)',
    border: '1.5px solid rgba(250, 204, 21, 0.82)',
    text: '#FFFBEB',
    senderColor: '#FDBA74',
    shadow: '0 8px 28px rgba(249, 115, 22, 0.28)',
    radiusClass: 'rounded-2xl',
  },
  'voto-lunar': {
    bg: 'linear-gradient(135deg, #1B2230 0%, #0B0E16 100%)',
    border: '1.5px solid rgba(248, 250, 252, 0.72)',
    text: '#F8FAFC',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(248, 250, 252, 0.16)',
    radiusClass: 'rounded-2xl',
  },
  'chamado-atlante': {
    bg: 'linear-gradient(135deg, #082430 0%, #051117 100%)',
    border: '1.5px solid rgba(6, 182, 212, 0.76)',
    text: '#ECFEFF',
    senderColor: '#F5D061',
    shadow: '0 8px 26px rgba(6, 182, 212, 0.22)',
    radiusClass: 'rounded-2xl',
  },
  'abismo-das-mares': {
    bg: 'linear-gradient(135deg, #082722 0%, #061214 100%)',
    border: '1.5px solid rgba(245, 208, 97, 0.78)',
    text: '#ECFDF5',
    senderColor: '#38BDF8',
    shadow: '0 8px 26px rgba(16, 185, 129, 0.22)',
    radiusClass: 'rounded-2xl',
  },
};

export function Geek20FrameArt({
  variant,
  uid,
}: {
  variant: Geek20FrameVariant;
  uid: string;
}) {
  switch (variant) {
    case 'cavaleiro-das-sombras':
      return (
        <g>
          <circle cx="100" cy="100" r="76" fill="none" stroke="#334155" strokeWidth="8.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="1.6" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="14 6" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path d="M32 104 L6 60 L24 54 L14 34 L44 52 L38 84 Z" fill="#0F172A" stroke="#F5D061" strokeWidth="1.4" strokeLinejoin="round" />
            </g>
          ))}
          <path d="M82 32 L87 9 L96 22 H104 L113 9 L118 32 Z" fill="#090D16" stroke="#F5D061" strokeWidth="1.8" />
          <polygon points="100,19 107,26 100,33 93,26" fill="#F5D061" data-gsap-pulse="1" style={{ transformOrigin: '100px 26px' }} />
        </g>
      );

    case 'oraculo-da-torre':
      return (
        <g>
          <g data-gsap-spin="slow" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="79" fill="none" stroke="#22D3EE" strokeWidth="2" strokeDasharray="14 6 4 6" />
          </g>
          <polygon points="100,22 154,46 178,100 154,154 100,178 46,154 22,100 46,46" fill="none" stroke="#A855F7" strokeWidth="2.8" />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <rect x="94" y="13" width="12" height="10" rx="2" fill="#0B1020" stroke="#22D3EE" strokeWidth="1.8" />
              <circle cx="100" cy="18" r="2.5" fill="#A855F7" />
            </g>
          ))}
        </g>
      );

    case 'capuz-escarlate':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#1E293B" strokeWidth="8.5" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#DC2626" strokeWidth="2.4" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path d="M26 70 L12 52 L28 46 L42 64 Z" fill="#DC2626" stroke="#94A3B8" strokeWidth="1.4" />
              <path d="M24 128 L10 144 L28 150 L40 132 Z" fill="#94A3B8" stroke="#DC2626" strokeWidth="1.2" />
            </g>
          ))}
          <path d="M82 28 L88 12 L100 19 L112 12 L118 28 L100 36 Z" fill="#DC2626" stroke="#F8FAFC" strokeWidth="1.5" />
          <path d="M90 24 L97 27 M110 24 L103 27" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'guardiao-krypton':
      return (
        <g>
          <circle cx="100" cy="100" r="75" fill="none" stroke="#1D4ED8" strokeWidth="6.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="2" />
          {[36, 144, 216, 324].map((deg) => (
            <polygon
              key={deg}
              points="100,9 107,26 100,36 93,26"
              fill="#38BDF8"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          <polygon points="82,16 118,16 124,28 100,45 76,28" fill="#DC2626" stroke="#F5D061" strokeWidth="2.4" data-gsap-pulse="1" style={{ transformOrigin: '100px 28px' }} />
          <polygon points="100,22 108,29 100,37 92,29" fill="#F5D061" />
        </g>
      );

    case 'arauto-solar':
      return (
        <g>
          <g data-gsap-spin="slow" style={{ transformOrigin: '100px 100px' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="100,7 107,24 93,24"
                fill={i % 2 === 0 ? '#F5D061' : '#F97316'}
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </g>
          <circle cx="100" cy="100" r="72" fill="none" stroke="#F5D061" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="66" fill="none" stroke="#F97316" strokeWidth="2" />
          <circle cx="100" cy="24" r="9.5" fill="#F97316" stroke="#FFFBEB" strokeWidth="2" data-gsap-pulse="1" style={{ transformOrigin: '100px 24px' }} />
        </g>
      );

    case 'sentinela-nova':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#2563EB" strokeWidth="7" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#FACC15" strokeWidth="2" />
          {[0, 120, 240].map((deg) => (
            <polygon
              key={deg}
              points="100,10 104,20 114,22 106,28 108,38 100,32 92,38 94,28 86,22 96,20"
              fill="#FACC15"
              stroke="#FFFBEB"
              strokeWidth="1"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      );

    case 'espectro-velocidade':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#0284C7" strokeWidth="6" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#E2E8F0" strokeWidth="1.8" strokeDasharray="16 6" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <polygon points="34,76 8,58 24,84 10,98 36,104" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.2" />
            </g>
          ))}
          <circle cx="100" cy="24" r="11" fill="#0A1628" stroke="#38BDF8" strokeWidth="2.2" />
          <polygon points="103,15 95,25 100,25 97,34 106,23 101,23" fill="#E0F2FE" />
        </g>
      );

    case 'impulso-quantico':
      return (
        <g>
          <g data-gsap-spin="fast" style={{ transformOrigin: '100px 100px' }}>
            <ellipse cx="100" cy="100" rx="84" ry="62" fill="none" stroke="#A855F7" strokeWidth="2" transform="rotate(24 100 100)" />
            <ellipse cx="100" cy="100" rx="84" ry="62" fill="none" stroke="#22D3EE" strokeWidth="2" transform="rotate(-24 100 100)" />
          </g>
          <circle cx="100" cy="100" r="71" fill="none" stroke="#22D3EE" strokeWidth="3.5" />
          <circle cx="100" cy="26" r="7" fill="#A855F7" stroke="#22D3EE" strokeWidth="2" data-gsap-pulse="1" style={{ transformOrigin: '100px 26px' }} />
        </g>
      );

    case 'protocolo-titanio':
      return (
        <g>
          <polygon points="100,20 158,44 180,100 158,156 100,180 42,156 20,100 42,44" fill="none" stroke="#CBD5E1" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#22D3EE" strokeWidth="2" strokeDasharray="10 5" />
          {[0, 90, 180, 270].map((deg) => (
            <rect key={deg} x="92" y="14" width="16" height="10" rx="2" fill="#B91C1C" stroke="#CBD5E1" strokeWidth="1.4" transform={`rotate(${deg} 100 100)`} />
          ))}
          <polygon points="100,16 108,30 92,30" fill="#22D3EE" stroke="#ECFEFF" strokeWidth="1.2" data-gsap-pulse="1" style={{ transformOrigin: '100px 24px' }} />
        </g>
      );

    case 'armadura-colosso':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#991B1B" strokeWidth="9.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="2.4" />
          <circle cx="100" cy="100" r="67" fill="none" stroke="#F5D061" strokeWidth="1.8" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect key={deg} x="93" y="16" width="14" height="14" rx="2" fill="#DC2626" stroke="#F5D061" strokeWidth="1.8" transform={`rotate(${deg} 100 100)`} />
          ))}
          <circle cx="100" cy="24" r="8" fill="#F5D061" stroke="#FFFBEB" strokeWidth="1.8" />
        </g>
      );

    case 'satelite-orbital':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="1.5" strokeDasharray="12 8" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <rect x="8" y="84" width="20" height="32" rx="3" fill="#091426" stroke="#F5D061" strokeWidth="1.8" />
              <line x1="8" y1="100" x2="28" y2="100" stroke="#38BDF8" strokeWidth="1.2" />
            </g>
          ))}
          <circle cx="100" cy="24" r="7" fill="#38BDF8" stroke="#FFFBEB" strokeWidth="1.5" />
        </g>
      );

    case 'manto-astral':
      return (
        <g>
          <g data-gsap-spin="slow" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="2" strokeDasharray="8 4" />
            <rect x="44" y="44" width="112" height="112" fill="none" stroke="#A855F7" strokeWidth="1.5" opacity="0.7" />
            <rect x="44" y="44" width="112" height="112" fill="none" stroke="#F5D061" strokeWidth="1.4" opacity="0.7" transform="rotate(45 100 100)" />
          </g>
          <circle cx="100" cy="100" r="70" fill="none" stroke="#A855F7" strokeWidth="4.5" />
          <circle cx="100" cy="26" r="8" fill="#1D0E33" stroke="#F5D061" strokeWidth="2" />
        </g>
      );

    case 'espelho-dimensional':
      return (
        <g>
          <polygon points="100,18 158,42 182,100 158,158 100,182 42,158 18,100 42,42" fill="none" stroke="#22D3EE" strokeWidth="2.8" />
          <polygon points="100,24 152,48 176,100 152,152 100,176 48,152 24,100 48,48" fill="none" stroke="#F97316" strokeWidth="2" transform="rotate(22.5 100 100)" />
          {[45, 135, 225, 315].map((deg) => (
            <polygon key={deg} points="100,12 107,26 100,38 93,26" fill="#22D3EE" stroke="#F97316" strokeWidth="1.1" transform={`rotate(${deg} 100 100)`} />
          ))}
        </g>
      );

    case 'chama-faltine':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#C084FC" strokeWidth="6" filter={`url(#fr-fluid-${uid})`} />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#F97316" strokeWidth="2.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
            <path
              key={deg}
              d="M100 10 C107 20, 105 29, 100 33 C95 29, 93 20, 100 10 Z"
              fill={idx % 2 === 0 ? '#F97316' : '#C084FC'}
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      );

    case 'toxina-abissal':
      return (
        <g>
          <g filter={`url(#fr-fluid-${uid})`}>
            <circle cx="100" cy="100" r="74" fill="none" stroke="#064E3B" strokeWidth="9" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#10B981" strokeWidth="2.2" />
          </g>
          {[32, 148, 212, 328].map((deg) => (
            <path
              key={deg}
              d="M94 26 Q100 10 106 26 Q102 34 94 26 Z"
              fill="#10B981"
              stroke="#ECFDF5"
              strokeWidth="1"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          <path d="M84 22 Q94 17 98 29 Q90 31 84 22 Z" fill="#F8FAFC" />
          <path d="M116 22 Q106 17 102 29 Q110 31 116 22 Z" fill="#F8FAFC" />
        </g>
      );

    case 'carnificina-rubra':
      return (
        <g>
          <g filter={`url(#fr-fluid-${uid})`}>
            <circle cx="100" cy="100" r="74" fill="none" stroke="#881337" strokeWidth="9.5" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#E11D48" strokeWidth="2.4" />
          </g>
          {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((deg) => (
            <polygon
              key={deg}
              points="100,8 104,25 96,25"
              fill="#E11D48"
              stroke="#090A0F"
              strokeWidth="1"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          <path d="M82 22 Q94 14 98 30 Q89 32 82 22 Z" fill="#F8FAFC" />
          <path d="M118 22 Q106 14 102 30 Q111 32 118 22 Z" fill="#F8FAFC" />
        </g>
      );

    case 'fenix-sombria':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#F97316" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#FACC15" strokeWidth="2" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path d="M36 108 C12 86, 10 50, 34 34 C24 58, 28 78, 44 92 Z" fill="#F97316" stroke="#FACC15" strokeWidth="1.2" />
              <path d="M34 126 C18 112, 16 90, 30 78 C26 94, 30 108, 42 118 Z" fill="#FACC15" />
            </g>
          ))}
          <path d="M100 11 C107 20, 105 30, 100 35 C95 30, 93 20, 100 11 Z" fill="#FACC15" stroke="#FFFBEB" strokeWidth="1.2" data-gsap-pulse="1" style={{ transformOrigin: '100px 24px' }} />
        </g>
      );

    case 'cavaleiro-lunar':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#CBD5E1" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#D4AF37" strokeWidth="1.8" />
          <circle cx="100" cy="100" r="67" fill="none" stroke="#F8FAFC" strokeWidth="1.2" strokeDasharray="6 6" />
          <path d="M90 12 A15 15 0 1 0 114 32 A11 11 0 1 1 90 12 Z" fill="#F8FAFC" stroke="#D4AF37" strokeWidth="1.4" />
        </g>
      );

    case 'guarda-atlante':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#06B6D4" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#F5D061" strokeWidth="2" />
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path d="M34 88 L14 68 L28 54 L42 74 Z" fill="#F5D061" stroke="#06B6D4" strokeWidth="1.2" />
            </g>
          ))}
          <path d="M90 29 V17 M100 33 V12 M110 29 V17 M90 26 Q100 32 110 26" fill="none" stroke="#F5D061" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'coroa-das-mares':
      return (
        <g>
          <circle cx="100" cy="100" r="73" fill="none" stroke="#10B981" strokeWidth="5.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="2" />
          <path d="M78 32 L75 16 L90 23 L100 10 L110 23 L125 16 L122 32 Z" fill="#F5D061" stroke="#FFFBEB" strokeWidth="1.3" strokeLinejoin="round" />
          {[42, 138, 222, 318].map((deg) => (
            <circle key={deg} cx="100" cy="24" r="4.2" fill="#38BDF8" stroke="#FFFBEB" strokeWidth="1.2" transform={`rotate(${deg} 100 100)`} />
          ))}
        </g>
      );
  }
}

export function Geek20BubbleCorner({
  variant,
  uid,
}: {
  variant: Geek20BubbleVariant;
  uid: string;
}) {
  switch (variant) {
    case 'ecos-da-torre':
    case 'codigo-oraculo':
      return (
        <svg viewBox="0 0 32 22" className="absolute -top-2.5 -right-2 w-7 h-4.5 pointer-events-none" aria-hidden="true">
          <path d="M16 17 L3 5 L8 13 L2 15 L11 19 L16 16 L21 19 L30 15 L24 13 L29 5 Z" fill="#0B0D14" stroke={variant === 'ecos-da-torre' ? '#F5D061' : '#22D3EE'} strokeWidth="1.4" />
        </svg>
      );
    case 'veredito-escarlate':
      return (
        <svg viewBox="0 0 26 24" className="absolute -top-2.5 -right-2 w-6 h-5 pointer-events-none" aria-hidden="true">
          <path d="M5 10 C5 4, 21 4, 21 10 L18 20 H8 Z" fill="#DC2626" stroke="#F8FAFC" strokeWidth="1.3" />
          <path d="M9 11 L12 13 M17 11 L14 13" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'selo-krypton':
    case 'brilho-arauto':
      return (
        <svg viewBox="0 0 28 24" className="absolute -top-2.5 -right-2 w-6 h-5 pointer-events-none" aria-hidden="true">
          <polygon points="8,4 20,4 25,11 14,22 3,11" fill={variant === 'selo-krypton' ? '#DC2626' : '#F97316'} stroke="#F5D061" strokeWidth="1.6" />
          <polygon points="11,8 17,8 14,16" fill="#F5D061" />
        </svg>
      );
    case 'pulso-nova':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none animate-twinkle" aria-hidden="true">
          <path d="M12 2 L14.5 9 L22 12 L14.5 15 L12 22 L9.5 15 L2 12 L9.5 9 Z" fill="#FACC15" stroke="#2563EB" strokeWidth="1" />
        </svg>
      );
    case 'rastro-cinetico':
    case 'salto-quantico':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none" aria-hidden="true">
          <circle cx="13" cy="13" r="10" fill="#0B1020" stroke={variant === 'rastro-cinetico' ? '#38BDF8' : '#A855F7'} strokeWidth="1.6" />
          <polygon points="15,5 9,14 13,14 11,21 17,12 13,12" fill={variant === 'rastro-cinetico' ? '#38BDF8' : '#22D3EE'} />
        </svg>
      );
    case 'telemetria-titanio':
    case 'escudo-colosso':
    case 'link-orbital':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2 -right-2 w-5.5 h-5.5 pointer-events-none" aria-hidden="true">
          <polygon points="13,3 22,8 22,18 13,23 4,18 4,8" fill="#0B0F19" stroke={variant === 'escudo-colosso' ? '#F5D061' : '#22D3EE'} strokeWidth="1.8" />
          <circle cx="13" cy="13" r="3.5" fill={variant === 'escudo-colosso' ? '#DC2626' : '#22D3EE'} />
        </svg>
      );
    case 'sutra-astral':
    case 'fenda-espelho':
    case 'pacto-faltine':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <circle cx="13" cy="13" r="10" fill="#180D29" stroke={variant === 'fenda-espelho' ? '#22D3EE' : '#F97316'} strokeWidth="1.6" />
          <polygon points="13,5 20,13 13,21 6,13" fill="none" stroke="#F5D061" strokeWidth="1.3" />
          <circle cx="13" cy="13" r="2.6" fill={variant === 'pacto-faltine' ? '#C084FC' : '#F5D061'} />
        </svg>
      );
    case 'veneno-abissal':
    case 'furia-carmesim':
      return (
        <svg viewBox="0 0 30 22" className="absolute -top-2.5 -right-2 w-6.5 h-5 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id={`g20b-${uid}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
            </filter>
          </defs>
          <path d="M3 16 C10 5, 22 4, 27 14 C21 18, 12 18, 3 16 Z" fill="#06070A" stroke={variant === 'veneno-abissal' ? '#10B981' : '#E11D48'} strokeWidth="1.4" filter={`url(#g20b-${uid})`} />
          <path d="M9 12 Q14 8 17 13 Q13 14 9 12 Z" fill="#F8FAFC" />
          <path d="M19 12 Q22 8 25 13 Q22 14 19 12 Z" fill="#F8FAFC" />
        </svg>
      );
    case 'cinza-fenix':
      return (
        <svg viewBox="0 0 26 26" className="absolute -top-2.5 -right-2 w-6 h-6 pointer-events-none" aria-hidden="true">
          <path d="M13 2 C18 9, 20 15, 16 21 C14 18, 12 18, 10 21 C6 15, 8 9, 13 2 Z" fill="#F97316" stroke="#FACC15" strokeWidth="1.4" />
        </svg>
      );
    case 'voto-lunar':
      return (
        <svg viewBox="0 0 24 24" className="absolute -top-2.5 -right-2 w-5.5 h-5.5 pointer-events-none" aria-hidden="true">
          <path d="M14 3 A9 9 0 1 0 21 15 A7 7 0 1 1 14 3 Z" fill="#F8FAFC" stroke="#D4AF37" strokeWidth="1.2" />
        </svg>
      );
    case 'chamado-atlante':
    case 'abismo-das-mares':
      return (
        <svg viewBox="0 0 26 24" className="absolute -top-2.5 -right-2 w-6 h-5 pointer-events-none" aria-hidden="true">
          <path d="M6 16 V6 M13 19 V3 M20 16 V6 M6 14 Q13 19 20 14" fill="none" stroke="#F5D061" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="13" cy="14" r="2.2" fill={variant === 'chamado-atlante' ? '#06B6D4' : '#10B981'} />
        </svg>
      );
  }
}

export function Geek20StickerArt({
  variant,
  uid,
  animate,
}: {
  variant: Geek20StickerVariant;
  uid: string;
  animate: boolean;
}) {
  switch (variant) {
    case 'asa-noturna':
      return (
        <g>
          <path d="M60 72 L16 34 L34 62 L18 70 L46 82 L60 74 L74 82 L102 70 L86 62 L104 34 L72 60 L60 44 L48 60 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="60,48 68,62 60,72 52,62" fill="#38BDF8" />
        </g>
      );
    case 'batarang-dourado':
      return (
        <g>
          <path d="M60 72 L18 46 L30 62 L16 68 L44 78 L60 70 L76 78 L104 68 L90 62 L102 46 L72 60 L66 44 L60 54 L54 44 L48 60 Z" fill={`url(#st-gold-${uid})`} stroke="#FFF3C4" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );
    case 'capacete-escarlate':
      return (
        <g>
          <path d="M32 54 C32 24, 88 24, 88 54 V84 L60 98 L32 84 Z" fill="#DC2626" stroke="#F8FAFC" strokeWidth="2.4" />
          <path d="M40 52 L54 58 M80 52 L66 58" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="60" y1="28" x2="60" y2="88" stroke="#991B1B" strokeWidth="2" />
        </g>
      );
    case 'emblema-solar':
      return (
        <g>
          <polygon points="34,26 86,26 98,46 60,96 22,46" fill="#DC2626" stroke={`url(#st-gold-${uid})`} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="44,34 76,34 84,48 60,82 36,48" fill={`url(#st-gold-${uid})`} />
          <polygon points="60,42 70,56 60,72 50,56" fill="#DC2626" />
        </g>
      );
    case 'estrela-nova':
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#1E3A8A" stroke="#FACC15" strokeWidth="3" />
          <polygon points="60,18 68,44 96,44 74,60 82,88 60,72 38,88 46,60 24,44 52,44" fill="#FACC15" stroke="#FFFBEB" strokeWidth="1.5" />
        </g>
      );
    case 'asas-cineticas':
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#7F1D1D" stroke="#FACC15" strokeWidth="3" />
          <polygon points="66,22 38,62 56,62 48,98 84,54 64,54" fill="#FACC15" stroke="#FFFBEB" strokeWidth="1.8" />
        </g>
      );
    case 'cronometro-quantico':
      return (
        <g>
          <circle cx="60" cy="60" r="36" fill="#1E1B4B" stroke="#A855F7" strokeWidth="3" />
          <ellipse cx="60" cy="60" rx="44" ry="18" fill="none" stroke="#22D3EE" strokeWidth="2.2" transform="rotate(-24 60 60)" />
          <path d="M60 36 V60 L76 70" fill="none" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'modulo-titanio':
      return (
        <g>
          <polygon points="60,18 96,38 96,82 60,102 24,82 24,38" fill="#1E293B" stroke="#CBD5E1" strokeWidth="3" />
          <polygon points="60,32 82,46 82,74 60,88 38,74 38,46" fill="#083344" stroke="#22D3EE" strokeWidth="2.4" />
          <circle cx="60" cy="60" r="9" fill="#ECFEFF" className={animate ? 'animate-symbol-pulse' : ''} style={{ transformOrigin: '60px 60px' }} />
        </g>
      );
    case 'punho-colosso':
      return (
        <g>
          <rect x="34" y="34" width="52" height="44" rx="10" fill="#DC2626" stroke={`url(#st-gold-${uid})`} strokeWidth="3" />
          <rect x="40" y="78" width="40" height="18" rx="4" fill="#991B1B" stroke={`url(#st-gold-${uid})`} strokeWidth="2.4" />
          <line x1="47" y1="34" x2="47" y2="56" stroke="#F5D061" strokeWidth="2.4" />
          <line x1="60" y1="34" x2="60" y2="56" stroke="#F5D061" strokeWidth="2.4" />
          <line x1="73" y1="34" x2="73" y2="56" stroke="#F5D061" strokeWidth="2.4" />
        </g>
      );
    case 'satelite-arc':
      return (
        <g>
          <rect x="16" y="42" width="24" height="36" rx="3" fill="#0F172A" stroke="#F5D061" strokeWidth="2.2" />
          <rect x="80" y="42" width="24" height="36" rx="3" fill="#0F172A" stroke="#F5D061" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="60" cy="60" r="6" fill="#38BDF8" />
        </g>
      );
    case 'anel-astral':
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="none" stroke="#F97316" strokeWidth="3.2" />
          <rect x="34" y="34" width="52" height="52" fill="none" stroke="#FDE68A" strokeWidth="2" />
          <rect x="34" y="34" width="52" height="52" fill="none" stroke="#F97316" strokeWidth="2" transform="rotate(45 60 60)" />
          <circle cx="60" cy="60" r="10" fill="#A855F7" stroke="#FDE68A" strokeWidth="2" />
        </g>
      );
    case 'prisma-espelho':
      return (
        <g>
          <polygon points="60,16 96,56 76,100 44,100 24,56" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.8" />
          <polygon points="60,16 78,56 60,100 42,56" fill="#22D3EE" opacity="0.45" />
          <line x1="24" y1="56" x2="96" y2="56" stroke="#F97316" strokeWidth="2.2" />
        </g>
      );
    case 'chama-mistica':
      return (
        <g>
          <path d="M60 16 C86 42, 92 72, 72 96 C64 84, 56 84, 48 96 C28 72, 34 42, 60 16 Z" fill="#C084FC" stroke="#F97316" strokeWidth="2.6" />
          <path d="M60 36 C74 54, 74 74, 60 90 C46 74, 46 54, 60 36 Z" fill="#F97316" />
          <circle cx="60" cy="70" r="6" fill="#FFFBEB" />
        </g>
      );
    case 'presa-simbionte':
      return (
        <g>
          <path d="M60 18 C86 18, 96 42, 90 72 C84 90, 72 102, 60 102 C48 102, 36 90, 30 72 C24 42, 34 18, 60 18 Z" fill="#061410" stroke="#10B981" strokeWidth="2.8" />
          <path d="M34 48 Q50 38 56 64 Q42 70 34 48 Z" fill="#F8FAFC" />
          <path d="M86 48 Q70 38 64 64 Q78 70 86 48 Z" fill="#F8FAFC" />
        </g>
      );
    case 'lamina-carmesim':
      return (
        <g>
          <path d="M60 14 L84 48 L72 96 L60 82 L48 96 L36 48 Z" fill="#E11D48" stroke="#090A0F" strokeWidth="2.4" />
          <path d="M46 46 Q56 40 58 58 Q50 62 46 46 Z" fill="#FFFFFF" />
          <path d="M74 46 Q64 40 62 58 Q70 62 74 46 Z" fill="#FFFFFF" />
        </g>
      );
    case 'pena-fenix':
      return (
        <g>
          <path d="M60 14 C86 34, 88 70, 60 102 C32 70, 34 34, 60 14 Z" fill="#F97316" stroke="#FACC15" strokeWidth="2.4" />
          <path d="M60 20 V102 M60 42 L76 32 M60 58 L42 46 M60 74 L76 64" fill="none" stroke="#FFFBEB" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'crescente-lunar':
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#111827" stroke="#D4AF37" strokeWidth="2" />
          <path d="M52 24 A32 32 0 1 0 88 76 A24 24 0 1 1 52 24 Z" fill="#F8FAFC" stroke="#D4AF37" strokeWidth="2" />
        </g>
      );
    case 'lanca-atlante':
      return (
        <g>
          <line x1="60" y1="24" x2="60" y2="102" stroke={`url(#st-gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <polygon points="60,12 72,38 60,32 48,38" fill="#06B6D4" stroke="#FFFBEB" strokeWidth="1.6" />
          <path d="M42 44 Q60 54 78 44" fill="none" stroke={`url(#st-gold-${uid})`} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'coroa-abissal':
      return (
        <g>
          <path d="M22 80 L18 38 L42 54 L60 22 L78 54 L102 38 L98 80 Z" fill={`url(#st-gold-${uid})`} stroke="#FFFBEB" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="60" cy="62" r="7" fill="#10B981" stroke="#FFFBEB" strokeWidth="1.4" />
          <circle cx="38" cy="66" r="4.5" fill="#38BDF8" />
          <circle cx="82" cy="66" r="4.5" fill="#38BDF8" />
        </g>
      );
    case 'bussola-multiverso':
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#1A0E2B" stroke={`url(#st-gold-${uid})`} strokeWidth="3.2" />
          <polygon points="60,20 68,52 100,60 68,68 60,100 52,68 20,60 52,52" fill={`url(#st-gold-${uid})`} />
          <circle cx="60" cy="60" r="7" fill="#22D3EE" stroke="#FFFBEB" strokeWidth="1.5" />
        </g>
      );
  }
}
