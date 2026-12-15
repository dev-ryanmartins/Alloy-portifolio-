import { GeekFrameVariant } from '../../data/catalogGeekItems';

interface GeekFrameArtProps {
  variant: GeekFrameVariant;
  uid: string;
}

export function GeekFrameArt({ variant, uid }: GeekFrameArtProps) {
  switch (variant) {
    case 'vigilia-gargula':
      return (
        <g>
          {/* Armored graphite ring + nocturnal glow */}
          <circle cx="100" cy="100" r="76" fill="none" stroke="#334155" strokeWidth="8" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#F5D061" strokeWidth="1.5" strokeDasharray="16 8" opacity="0.82" />
          {/* Sculpted gargoyle bat-wings flanking sides */}
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path
                d="M32 98 L6 58 L24 54 L16 32 L46 52 L38 82 Z"
                fill="#1E293B"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M26 68 L18 52" stroke="#F5D061" strokeWidth="1.2" opacity="0.7" />
            </g>
          ))}
          {/* Top Sentinel Cowl & Beacon Crest */}
          <path d="M84 30 L88 8 L96 22 H104 L112 8 L116 30 Z" fill="#0F172A" stroke="#F5D061" strokeWidth="1.6" />
          <polygon points="100,18 108,25 100,32 92,25" fill="#F5D061" data-gsap-pulse="1" style={{ transformOrigin: '100px 25px' }} />
        </g>
      );

    case 'filho-do-sol':
      return (
        <g>
          {/* Crystalline Fortress Outer Facets + Cobalt Solar Rim */}
          <circle cx="100" cy="100" r="74" fill="none" stroke="#1D4ED8" strokeWidth="7" opacity="0.85" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#F5D061" strokeWidth="2.2" />
          {[35, 145, 215, 325].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <polygon
                points="100,9 108,26 100,37 92,26"
                fill="#38BDF8"
                stroke="#E0F2FE"
                strokeWidth="1.1"
              />
              <polygon points="100,9 104,26 100,37 96,26" fill="#FFFFFF" opacity="0.32" />
            </g>
          ))}
          {/* Top Penthouse Solar Diamond Crest */}
          <polygon
            points="82,18 118,18 124,28 100,46 76,28"
            fill="#DC2626"
            stroke="#F5D061"
            strokeWidth="2.4"
            strokeLinejoin="round"
            data-gsap-pulse="1"
            style={{ transformOrigin: '100px 30px' }}
          />
          <path d="M90 25 H110 L94 33 H108" fill="none" stroke="#F5D061" strokeWidth="2.4" strokeLinecap="round" className="animate-stroke-draw" />
        </g>
      );

    case 'forca-cinetica':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#BE123C" strokeWidth="6.5" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeDasharray="18 6" />
          {/* Speed Force Winged Bolts */}
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <polygon
                points="34,76 10,58 26,84 12,96 36,104"
                fill="#FACC15"
                stroke="#FFFBEB"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {/* Top Lightning Crest Disc */}
          <circle cx="100" cy="24" r="12" fill="#9F1239" stroke="#FACC15" strokeWidth="2" />
          <polygon points="103,14 94,25 100,25 97,35 106,23 100,23" fill="#FACC15" />
        </g>
      );

    case 'mago-santuario':
      return (
        <g>
          {/* Eldritch Rotating Mandala Ring (targeted by GSAP spin-ring) */}
          <g data-gsap-spin="slow" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#F97316" strokeWidth="2.2" strokeDasharray="10 4" />
            <polygon
              points="100,19 170,140 30,140"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.3"
              opacity="0.72"
            />
            <polygon
              points="100,181 30,60 170,60"
              fill="none"
              stroke="#F97316"
              strokeWidth="1.3"
              opacity="0.72"
            />
          </g>
          <circle cx="100" cy="100" r="70" fill="none" stroke="#9F1239" strokeWidth="4.5" />
          {/* Top Mystical All-Seeing Eye Amulet */}
          <g data-gsap-pulse="1" style={{ transformOrigin: '100px 26px' }}>
            <path d="M83 26 Q100 13 117 26 Q100 39 83 26 Z" fill="#064E3B" stroke="#F5D061" strokeWidth="2.2" />
            <circle cx="100" cy="26" r="4.8" fill="#10B981" />
            <circle cx="100" cy="26" r="2.1" fill="#ECFDF5" />
          </g>
        </g>
      );

    case 'linhagem-omega':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#1E3A8A" strokeWidth="7" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeDasharray="24 10" />
          {/* Crossed Mutant Crest at Top */}
          <circle cx="100" cy="24" r="13" fill="#0F172A" stroke="#F5D061" strokeWidth="2.2" />
          <line x1="92" y1="16" x2="108" y2="32" stroke="#F5D061" strokeWidth="3" strokeLinecap="round" />
          <line x1="108" y1="16" x2="92" y2="32" stroke="#F5D061" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'armadura-centuriao':
      return (
        <g>
          {/* Segmented Crimson-Gold Titanium Armor Plate Rim */}
          <circle cx="100" cy="100" r="75" fill="none" stroke="#991B1B" strokeWidth="8.5" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#F5D061" strokeWidth="2.2" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="12 6" />
          {/* Side Armor Thrusters */}
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <polygon points="24,84 36,78 36,122 24,116" fill="#F5D061" stroke="#7F1D1D" strokeWidth="1.5" />
              <line x1="27" y1="92" x2="33" y2="92" stroke="#22D3EE" strokeWidth="2" />
              <line x1="27" y1="108" x2="33" y2="108" stroke="#22D3EE" strokeWidth="2" />
            </g>
          ))}
          {/* Top Triangular Arc Reactor Core */}
          <g data-gsap-pulse="1" style={{ transformOrigin: '100px 24px' }}>
            <polygon points="85,15 115,15 100,37" fill="#0F172A" stroke="#F5D061" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="91,19 109,19 100,32" fill="#22D3EE" stroke="#ECFEFF" strokeWidth="0.9" />
          </g>
        </g>
      );

    case 'simbionte-abissal':
      return (
        <g filter={`url(#fr-fluid-${uid})`}>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#090A0F" strokeWidth="9" />
          <circle cx="100" cy="100" r="76" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="18 7 8 5" />
          {/* Organic Liquid Symbiote Tendrils */}
          {[-1, 1].map((side) => (
            <g key={side} transform={side === 1 ? 'translate(200,0) scale(-1,1)' : ''}>
              <path
                d="M36 62 C14 54, 16 32, 34 26 C26 42, 32 50, 44 54 Z"
                fill="#0F172A"
                stroke="#F8FAFC"
                strokeWidth="1.4"
              />
              <path
                d="M32 132 C12 142, 18 164, 38 158 C28 148, 30 140, 42 136 Z"
                fill="#0F172A"
                stroke="#F8FAFC"
                strokeWidth="1.4"
              />
            </g>
          ))}
          {/* Jagged White Symbiote Eyes Crest */}
          <polygon points="82,20 96,28 84,30" fill="#F8FAFC" />
          <polygon points="118,20 104,28 116,30" fill="#F8FAFC" />
        </g>
      );

    case 'trono-infinito':
      return (
        <g>
          <circle cx="100" cy="100" r="75" fill="none" stroke="#9A7214" strokeWidth="8" />
          <circle cx="100" cy="100" r="79" fill="none" stroke="#FDE047" strokeWidth="2" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#FFF3C4" strokeWidth="1.4" />
          {/* Six Faceted Cosmic Gems Along Upper & Lower Crown */}
          {[
            { deg: -50, c: '#E11D48' },
            { deg: -25, c: '#3B82F6' },
            { deg: 0, c: '#FACC15' },
            { deg: 25, c: '#A855F7' },
            { deg: 50, c: '#10B981' },
            { deg: 180, c: '#22D3EE' },
          ].map((gem, idx) => (
            <g key={idx} transform={`rotate(${gem.deg} 100 100)`}>
              <circle cx="100" cy="24" r="6.8" fill={gem.c} stroke="#FFFBEB" strokeWidth="1.5" />
              <polygon points="100,19 103,24 100,29 97,24" fill="#FFFFFF" opacity="0.45" />
            </g>
          ))}
        </g>
      );

    case 'soberano-abissalia':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#047857" strokeWidth="7" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#F5D061" strokeWidth="2.2" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#34D399" strokeWidth="1.6" strokeDasharray="8 6" />
          {/* Atlantean Five-Point Trident Crown at Top */}
          <path
            d="M84 32 V18 M92 30 V14 M100 32 V10 M108 30 V14 M116 32 V18 M84 26 Q100 35 116 26"
            fill="none"
            stroke="#F5D061"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="100" cy="28" r="3.5" fill="#10B981" stroke="#FFFBEB" strokeWidth="1" />
        </g>
      );

    case 'pacto-penumbra':
      return (
        <g>
          <circle cx="100" cy="100" r="74" fill="none" stroke="#334155" strokeWidth="7" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeDasharray="10 5" />
          {/* Coiled Chain Links */}
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="26"
              rx="6"
              ry="3.2"
              fill="none"
              stroke={i % 2 === 0 ? '#CBD5E1' : '#64748B'}
              strokeWidth="2"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
          {/* Tactical Silver Skull Clasp */}
          <path d="M90 18 C90 10, 110 10, 110 18 C110 24, 106 27, 105 32 H95 C94 27, 90 24, 90 18 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />
          <circle cx="96" cy="20" r="2" fill="#E11D48" />
          <circle cx="104" cy="20" r="2" fill="#E11D48" />
        </g>
      );
  }
}
