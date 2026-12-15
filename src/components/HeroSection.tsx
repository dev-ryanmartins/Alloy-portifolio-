import { MouseEvent, useState } from 'react';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CATALOG_ITEMS, CatalogItem } from '../data/catalog';
import { FrameArt } from './artwork/FrameArt';
import { BubbleArt } from './artwork/BubbleArt';
import { ProfileBorderArt } from './artwork/ProfileBorderArt';
import { LevelBadgeArt } from './artwork/LevelBadgeArt';
import {
  PrecisionSymbolGlyph,
  RaritySymbolIcon,
} from './artwork/RaritySymbolIcon';

interface HeroSectionProps {
  featuredItem: CatalogItem;
  onInspectFeatured: (item: CatalogItem) => void;
  onEquipFeatured: (item: CatalogItem) => void;
}

const AMBIENT_MOTES = [
  { left: '12%', top: '22%', delay: '0s', size: 4 },
  { left: '28%', top: '72%', delay: '1.1s', size: 3 },
  { left: '48%', top: '18%', delay: '2.2s', size: 3 },
  { left: '62%', top: '80%', delay: '0.7s', size: 4 },
  { left: '84%', top: '28%', delay: '1.6s', size: 3 },
  { left: '91%', top: '68%', delay: '2.6s', size: 4 },
];

const SET_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'sets').length;
const FRAME_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'frames').length;
const BUBBLE_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'bubbles').length;
const BANNER_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'banners').length;
const STICKER_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'stickers').length;
const BORDER_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'borders').length;
const LEVEL_COUNT = CATALOG_ITEMS.filter((i) => i.category === 'levels').length;

export function HeroSection({
  featuredItem,
  onInspectFeatured,
  onEquipFeatured,
}: HeroSectionProps) {
  const [spotlightMode, setSpotlightMode] = useState<'frame' | 'chat'>('frame');
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 });

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setMouseNorm({
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    });
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 marble-veins"
    >
      {/* Subtle Fluted Column Background */}
      <div
        className="absolute inset-0 fluted-columns-bg pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient Floating Gold Dust Motes */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {AMBIENT_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#F5D061]/45 animate-float-particle"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Classical Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#D4AF37] mb-3">
              Portfólio Oficial · Estética Imperial &amp; App Store
            </p>

            <h1 className="font-classical text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.06em] text-[#F8F9FA] leading-[1.08] text-balance">
              ALLOY
            </h1>

            <p className="mt-3 text-base sm:text-lg font-medium text-[#F5D061]">
              Artista Digital · Molduras, Balões, Figurinhas &amp; Banners
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Criação de cosméticos completos para lojas de comunidades — unindo
              a leveza vibrante dos itens clássicos de aplicativo com acabamentos
              em mármore, ouro antigo e ornamentação greco-romana.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold hover:bg-[#F5D061] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D061]"
              >
                Explorar Catálogo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#simulador"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171A24] text-[#F8F9FA] text-sm font-medium border border-white/15 hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D061]"
              >
                Abrir Simulador de Chat
              </a>
            </div>
          </motion.div>

          {/* Right Column: Featured "Destaque · Lendário" Store Spotlight Card */}
          <motion.div
            initial={{ opacity: 0.9, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-[20px] bg-[#171A24] border border-[#D4AF37]/35 p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {/* Top Row: Spotlight Label & Interactive Preview Toggle */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F5D061]">
                  <RaritySymbolIcon rarity={featuredItem.rarity} size={15} />
                  <span>
                    Destaque <span aria-hidden="true">·</span> {featuredItem.rarity}
                  </span>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B0C10] border border-white/10"
                  role="group"
                  aria-label="Alternar visualização do destaque"
                >
                  <button
                    type="button"
                    onClick={() => setSpotlightMode('frame')}
                    aria-pressed={spotlightMode === 'frame'}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      spotlightMode === 'frame'
                        ? 'bg-[#D4AF37] text-[#0B0C10]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Moldura
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpotlightMode('chat')}
                    aria-pressed={spotlightMode === 'chat'}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      spotlightMode === 'chat'
                        ? 'bg-[#D4AF37] text-[#0B0C10]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    No Chat
                  </button>
                </div>
              </div>

              {/* Center Showcase Area with Profile Border, Level Sticker, WebGL Shader + Particles */}
              <ProfileBorderArt
                variant="imperial-laurel"
                primary="#F5D061"
                secondary="#D4AF37"
                accent="#FFF3C4"
                particlePreset="gold-sparks"
                showCornerParticles
                compact
                className="my-6 bg-[#12141C]"
              >
                <div
                  onMouseMove={handleStageMouseMove}
                  onMouseLeave={() => setMouseNorm({ x: 0.5, y: 0.5 })}
                  className="min-h-[218px] p-5 pt-9 flex items-center justify-center relative overflow-hidden rounded-2xl"
                >
                  {/* Matching Profile Border + Level Sticker Header inside Showcase */}
                  <div className="absolute top-2.5 inset-x-3.5 flex items-center justify-between gap-2 z-20 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F5D061]/90">
                      <PrecisionSymbolGlyph
                        kind="laurel"
                        primary="#F5D061"
                        secondary="#FFF3C4"
                        size={14}
                      />
                      <span>Louros Imperiais</span>
                    </span>
                    <LevelBadgeArt
                      level={99}
                      shape="seal"
                      primary="#F5D061"
                      secondary="#D4AF37"
                      accent="#FFF3C4"
                      size="xs"
                    />
                  </div>
                  <AnimatePresence mode="wait">
                  {spotlightMode === 'frame' ? (
                    <motion.div
                      key="spotlight-frame"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center text-center"
                    >
                      <FrameArt
                        variant="coroa-de-apolo"
                        size="xl"
                        initials="AL"
                        animate
                        showParticles
                        showShader
                        mouseNorm={mouseNorm}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="spotlight-chat"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full flex items-end gap-3"
                    >
                      <FrameArt
                        variant="coroa-de-apolo"
                        size="sm"
                        initials="AL"
                        animate
                        showParticles
                        showShader
                        mouseNorm={mouseNorm}
                      />
                      <div className="flex-1 min-w-0">
                        <BubbleArt
                          variant="edito-de-apolo"
                          sender="Alloy"
                          message="Salve, comunidade! Novo conjunto imperial disponível na vitrine."
                          animateParticles
                        />
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              </ProfileBorderArt>

              {/* Bottom Info & Actions */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-classical text-lg sm:text-xl font-bold text-[#F8F9FA]">
                    {featuredItem.title}
                  </h2>
                  <span className="text-xs font-medium text-[#D4AF37] whitespace-nowrap shrink-0">
                    Edição {featuredItem.romanNumeral}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {featuredItem.description}
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onInspectFeatured(featuredItem)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0B0C10] border border-white/15 text-xs sm:text-sm font-medium text-[#F8F9FA] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#F5D061]" aria-hidden="true" />
                    Visualizar
                  </button>
                  <button
                    type="button"
                    onClick={() => onEquipFeatured(featuredItem)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B0C10] text-xs sm:text-sm font-semibold hover:bg-[#F5D061] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Testar no Chat
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Classical Summary Strip Below Hero Split */}
        <div className="mt-10 pt-7 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="font-classical text-xl sm:text-2xl font-bold text-[#F5D061] tabular-nums">
              {SET_COUNT}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Conjuntos &amp; Pacotes
            </div>
          </div>
          <div>
            <div className="font-classical text-xl sm:text-2xl font-bold text-[#F8F9FA] tabular-nums">
              {FRAME_COUNT}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Molduras Avulsas
            </div>
          </div>
          <div>
            <div className="font-classical text-xl sm:text-2xl font-bold text-[#F8F9FA] tabular-nums">
              {BUBBLE_COUNT + BANNER_COUNT}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {BUBBLE_COUNT} Balões &amp; {BANNER_COUNT} Capas de Sala
            </div>
          </div>
          <div>
            <div className="font-classical text-xl sm:text-2xl font-bold text-[#F8F9FA] tabular-nums">
              {CATALOG_ITEMS.length}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {STICKER_COUNT} Figurinhas · {BORDER_COUNT} Bordas · {LEVEL_COUNT} Níveis
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
