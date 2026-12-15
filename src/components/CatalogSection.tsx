import { MouseEvent, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATALOG_ITEMS,
  CATEGORY_TABS,
  CatalogItem,
  CategoryKey,
  NICHE_OPTIONS,
  Rarity,
} from '../data/catalog';
import {
  NicheFilter,
  RarityFilter,
  filterCatalogItems,
  getCategoryCounts,
} from '../utils/catalogLogic';
import { FrameArt } from './artwork/FrameArt';
import { BubbleArt } from './artwork/BubbleArt';
import { BannerArt } from './artwork/BannerArt';
import { StickerArt } from './artwork/StickerArt';
import { ProfileBorderArt } from './artwork/ProfileBorderArt';
import { ProfileCardContent } from './artwork/ProfileCardContent';
import { LevelBadgeArt } from './artwork/LevelBadgeArt';
import {
  PrecisionSymbolGlyph,
  RaritySymbolIcon,
} from './artwork/RaritySymbolIcon';
import { getCosmeticBundleForItem } from '../data/profileCosmeticsConfig';

interface CatalogSectionProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  rarityFilter: RarityFilter;
  onSelectRarity: (rarity: RarityFilter) => void;
  nicheFilter: NicheFilter;
  onSelectNiche: (niche: NicheFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onPreviewItem: (item: CatalogItem) => void;
  onEquipItem: (item: CatalogItem) => void;
  equippedIds: {
    frame: string;
    bubble: string;
    banner: string;
    sticker: string;
    border?: string;
    level?: string;
  };
}

const RARITY_OPTIONS: RarityFilter[] = [
  'Todas',
  'Mítico',
  'Lendário',
  'Épico',
  'Exclusivo',
];

function getRarityColor(rarity: Rarity): string {
  switch (rarity) {
    case 'Mítico':
      return 'text-[#E9D5FF]';
    case 'Lendário':
      return 'text-[#F5D061]';
    case 'Épico':
      return 'text-[#93C5FD]';
    case 'Exclusivo':
      return 'text-[#FDA4AF]';
  }
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
  rarityFilter,
  onSelectRarity,
  nicheFilter,
  onSelectNiche,
  searchQuery,
  onSearchChange,
  onPreviewItem,
  onEquipItem,
  equippedIds,
}: CatalogSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredMouseNorm, setHoveredMouseNorm] = useState({ x: 0.36, y: 0.28 });
  const counts = getCategoryCounts(CATALOG_ITEMS);
  const filteredItems = filterCatalogItems(
    CATALOG_ITEMS,
    activeCategory,
    rarityFilter,
    searchQuery,
    nicheFilter
  );
  const currentTab = CATEGORY_TABS.find((t) => t.key === activeCategory);

  const isItemEquipped = (item: CatalogItem): boolean => {
    if (item.category === 'sets') {
      return (
        item.frameVariant === equippedIds.frame &&
        item.bubbleVariant === equippedIds.bubble
      );
    }
    if (item.frameVariant) return item.frameVariant === equippedIds.frame;
    if (item.bubbleVariant) return item.bubbleVariant === equippedIds.bubble;
    if (item.bannerVariant) return item.bannerVariant === equippedIds.banner;
    if (item.stickerVariant) return item.stickerVariant === equippedIds.sticker;
    if (item.borderVariant) return item.borderVariant === equippedIds.border;
    if (item.levelStickerVariant)
      return item.levelStickerVariant === equippedIds.level;
    return false;
  };

  return (
    <section
      id="catalogo"
      className="py-14 sm:py-18 border-b border-white/10 bg-[#0B0C10]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37] mb-2">
              Vitrine Interativa · {CATALOG_ITEMS.length} Criações · {CATEGORY_TABS.length} Categorias
            </p>
            <h2 className="font-classical text-2xl sm:text-3xl font-bold text-[#F8F9FA]">
              Catálogo da Loja
            </h2>
            {currentTab && (
              <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
                {currentTab.description}
              </p>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64 shrink-0">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar item no catálogo
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar item ou nicho..."
              className="w-full pl-10 pr-8 py-2 rounded-xl bg-[#171A24] border border-white/10 text-sm text-[#F8F9FA] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Store Navigation Category Bar (7 Categories) */}
        <div className="space-y-3 mb-8">
          <div
            role="tablist"
            aria-label="Categorias do catálogo"
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#12141C] border border-white/10"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(tab.key)}
                  className={`relative px-2.5 sm:px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#0B0C10] font-semibold'
                      : 'text-slate-300 hover:text-[#F8F9FA] hover:bg-white/5'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-active-tab"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-xl bg-[#D4AF37]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center">
                    <span className="opacity-70 mr-1 font-classical">
                      {tab.roman}.
                    </span>
                    {tab.label}
                    <span
                      className={`ml-1 text-[11px] tabular-nums ${
                        active ? 'text-[#0B0C10]/80' : 'text-slate-400'
                      }`}
                    >
                      ({counts[tab.key]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Niche + Rarity Filter Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div
              className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#12141C] border border-white/10 overflow-x-auto"
              role="group"
              aria-label="Filtrar por nicho"
            >
              {NICHE_OPTIONS.map((niche) => {
                const active = niche === nicheFilter;
                return (
                  <button
                    key={niche}
                    type="button"
                    onClick={() => onSelectNiche(niche)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#171A24] text-[#F5D061] border border-[#D4AF37]/45'
                        : niche === 'Expansão Geek'
                          ? 'text-[#F5D061]/85 hover:text-[#F5D061]'
                          : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {niche}
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-[#12141C] border border-white/10 self-start lg:self-auto shrink-0"
              role="group"
              aria-label="Filtrar por raridade"
            >
              {RARITY_OPTIONS.map((r) => {
                const active = r === rarityFilter;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => onSelectRarity(r)}
                    aria-pressed={active}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#171A24] text-[#F5D061] border border-[#D4AF37]/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Store Item Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-[#171A24] border border-white/10 p-10 text-center">
            <p className="font-classical text-lg text-[#F8F9FA]">
              Nenhum item encontrado nesta combinação
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Ajuste o nicho, raridade ou limpe a busca para visualizar todas as criações.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectRarity('Todas');
                onSelectNiche('Todos os Nichos');
                onSearchChange('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B0C10] text-xs font-semibold hover:bg-[#F5D061] transition-colors cursor-pointer"
            >
              Redefinir filtros
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${rarityFilter}-${nicheFilter}`}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              data-testid="catalog-grid"
              className={`grid gap-6 ${
                activeCategory === 'banners'
                  ? 'grid-cols-1 md:grid-cols-2'
                  : activeCategory === 'stickers'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredItems.map((item) => {
                const equipped = isItemEquipped(item);
                const isHovered = hoveredId === item.id;
                const isHighTier =
                  item.rarity === 'Mítico' ||
                  item.rarity === 'Lendário' ||
                  item.niche === 'Heróis & Multiverso' ||
                  item.niche === 'Expansão Geek';
                const enableHoverShader =
                  isHovered &&
                  (item.rarity === 'Mítico' || item.rarity === 'Lendário');
                const bundle = getCosmeticBundleForItem(item);
                const handleCardMouseMove = (e: MouseEvent<HTMLElement>) => {
                  if (hoveredId !== item.id) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  if (!rect.width || !rect.height) return;
                  setHoveredMouseNorm({
                    x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
                    y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
                  });
                };
                return (
                  <article
                    key={item.id}
                    onMouseEnter={() => {
                      setHoveredId(item.id);
                      setHoveredMouseNorm({ x: 0.36, y: 0.28 });
                    }}
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === item.id ? null : prev))
                    }
                    className="rounded-[18px] bg-[#171A24] border border-white/10 hover:border-[#D4AF37]/50 hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col justify-between"
                  >
                    <div>
                      {/* Clean Unboxed Metadata Header (Zero-Pill Rule) */}
                      <div className="flex items-center justify-between gap-3 text-xs mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${getRarityColor(item.rarity)}`}
                        >
                          <RaritySymbolIcon
                            rarity={item.rarity}
                            size={14}
                            animate={isHovered || isHighTier}
                          />
                          <span>{item.rarity}</span>
                        </span>
                        <span className="text-slate-400 truncate">
                          {item.niche}
                        </span>
                      </div>

                      {/* Visual Artwork Stage */}
                      {item.category === 'sets' &&
                      item.frameVariant &&
                      item.bubbleVariant ? (
                        (() => {
                          const hasBorder =
                            item.rarity === 'Mítico' ||
                            item.rarity === 'Lendário' ||
                            item.niche === 'Expansão Geek' ||
                            item.niche === 'Heróis & Multiverso';
                          const innerContent = (
                            <div className="min-h-[214px] p-4 flex flex-col items-center justify-between gap-2.5">
                              <div className="w-full flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 truncate">
                                  <PrecisionSymbolGlyph
                                    kind={bundle.symbolKind}
                                    primary={bundle.primary}
                                    secondary={bundle.secondary}
                                    size={13}
                                    animate={isHovered || isHighTier}
                                  />
                                  <span className="truncate">
                                    {hasBorder ? bundle.borderLabel : item.styleTag}
                                  </span>
                                </span>
                                <LevelBadgeArt
                                  level={bundle.levelNumber}
                                  shape={bundle.badgeShape}
                                  primary={bundle.primary}
                                  secondary={bundle.secondary}
                                  accent={bundle.accent}
                                  size="xs"
                                  animate={isHovered || isHighTier}
                                />
                              </div>
                              <FrameArt
                                variant={item.frameVariant}
                                size="md"
                                initials="AL"
                                showParticles={isHighTier}
                                showShader={enableHoverShader}
                                sweepActive={isHovered}
                                mouseNorm={isHovered ? hoveredMouseNorm : undefined}
                              />
                              <div className="w-full">
                                <BubbleArt
                                  variant={item.bubbleVariant}
                                  message={item.sampleMessage ?? item.title}
                                  compact
                                  animateParticles={isHighTier || isHovered}
                                  sweepActive={isHovered}
                                />
                              </div>
                            </div>
                          );

                          return hasBorder ? (
                            <ProfileBorderArt
                              variant={bundle.borderVariant}
                              primary={bundle.primary}
                              secondary={bundle.secondary}
                              accent={bundle.accent}
                              particlePreset={bundle.fx.particles}
                              animate={isHovered || isHighTier}
                              sweepActive={isHovered}
                              showCornerParticles={isHovered || item.rarity === 'Mítico'}
                              compact
                              className="bg-[#12141C] mb-4"
                            >
                              {innerContent}
                            </ProfileBorderArt>
                          ) : (
                            <div className="rounded-2xl bg-[#12141C] border border-white/10 mb-4 overflow-hidden">
                              {innerContent}
                            </div>
                          );
                        })()
                      ) : (
                        <div className="rounded-2xl bg-[#12141C] border border-white/8 min-h-[192px] p-5 flex items-center justify-center mb-4">
                          {item.category === 'frames' && item.frameVariant && (
                            <FrameArt
                              variant={item.frameVariant}
                              size="lg"
                              initials="AL"
                              showParticles={isHighTier}
                              showShader={enableHoverShader}
                              sweepActive={isHovered}
                              mouseNorm={isHovered ? hoveredMouseNorm : undefined}
                            />
                          )}

                          {item.category === 'bubbles' && item.bubbleVariant && (
                            <div className="w-full px-1">
                              <BubbleArt
                                variant={item.bubbleVariant}
                                sender="Alloy"
                                message={
                                  item.sampleMessage ??
                                  'Exemplo de mensagem no chat.'
                                }
                                animateParticles={isHighTier || isHovered}
                                sweepActive={isHovered}
                              />
                            </div>
                          )}

                          {item.category === 'banners' && item.bannerVariant && (
                            <BannerArt variant={item.bannerVariant} />
                          )}

                          {item.category === 'stickers' && item.stickerVariant && (
                            <StickerArt
                              variant={item.stickerVariant}
                              size={96}
                              animate
                            />
                          )}

                          {item.category === 'borders' && item.borderVariant && (
                            <ProfileBorderArt
                              variant={item.borderVariant}
                              primary={bundle.primary}
                              secondary={bundle.secondary}
                              accent={bundle.accent}
                              particlePreset={bundle.fx.particles}
                              animate={isHovered || isHighTier}
                              sweepActive={isHovered}
                              showCornerParticles={isHovered || isHighTier}
                              className="w-full bg-[#0D1017] my-2"
                            >
                              <ProfileCardContent
                                displayName="Alloy"
                                handle={`@${item.borderVariant}`}
                                followedBy={`Combinada com ${bundle.badgeLabel}`}
                                frameVariant={
                                  item.niche === 'Heróis & Multiverso'
                                    ? 'vigilia-gargula'
                                    : item.niche === 'Expansão Geek'
                                      ? 'cavaleiro-das-sombras'
                                      : item.niche === 'Noturno & Gótico'
                                        ? 'rosa-gotica'
                                        : item.niche === 'App Clássico & Fofo'
                                          ? 'doce-cerejeira'
                                          : item.niche === 'Gamer & Tech'
                                            ? 'cyber-oraculo'
                                            : item.niche === 'Botânico & Oceânico'
                                              ? 'folha-esmeralda'
                                              : 'coroa-de-apolo'
                                }
                                levelStickerVariant={bundle.levelStickerVariant}
                                levelNumber={bundle.levelNumber}
                                symbolKind={bundle.symbolKind}
                                primary={bundle.primary}
                                secondary={bundle.secondary}
                                accent={bundle.accent}
                                animate={isHovered || isHighTier}
                                showShader={enableHoverShader}
                                compact
                              />
                            </ProfileBorderArt>
                          )}

                          {item.category === 'levels' &&
                            item.levelStickerVariant && (
                              <div className="flex flex-col items-center justify-center gap-3">
                                <LevelBadgeArt
                                  variant={item.levelStickerVariant}
                                  size="lg"
                                  animate={isHovered || isHighTier}
                                />
                                <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-300">
                                  <PrecisionSymbolGlyph
                                    kind={bundle.symbolKind}
                                    primary={bundle.primary}
                                    secondary={bundle.secondary}
                                    size={15}
                                    animate={isHovered || isHighTier}
                                  />
                                  <span>{item.styleTag}</span>
                                </div>
                              </div>
                            )}
                        </div>
                      )}

                      {/* Item Title & Description */}
                      <h3 className="font-classical text-base sm:text-lg font-bold text-[#F8F9FA] leading-snug">
                        {item.title}
                      </h3>
                      <div className="text-xs text-[#D4AF37]/90 mt-0.5">
                        {item.edition} · {item.styleTag}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 pt-4 border-t border-white/8 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onPreviewItem(item)}
                        aria-label={`Testar e visualizar ${item.title}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0C10] border border-white/15 text-xs font-medium text-[#F8F9FA] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye
                          className="w-3.5 h-3.5 text-[#F5D061]"
                          aria-hidden="true"
                        />
                        Testar / Visualizar
                      </button>

                      <button
                        type="button"
                        onClick={() => onEquipItem(item)}
                        aria-label={`Aplicar ${item.title} no simulador`}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          equipped
                            ? 'bg-[#F5D061]/15 text-[#F5D061] border border-[#D4AF37]/60'
                            : 'bg-[#D4AF37] text-[#0B0C10] hover:bg-[#F5D061]'
                        }`}
                      >
                        {equipped ? 'Equipado' : 'Equipar'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
