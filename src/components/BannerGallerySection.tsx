import { useState } from 'react';
import { ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { CATALOG_ITEMS, CatalogItem, NICHE_OPTIONS } from '../data/catalog';
import { NicheFilter } from '../utils/catalogLogic';
import { BannerArt } from './artwork/BannerArt';
import { RaritySymbolIcon } from './artwork/RaritySymbolIcon';

interface BannerGallerySectionProps {
  activeBannerVariant: string;
  onPreviewBanner: (item: CatalogItem) => void;
  onEquipBanner: (item: CatalogItem) => void;
}

const ALL_BANNERS = CATALOG_ITEMS.filter((i) => i.category === 'banners');
const INITIAL_VISIBLE_COUNT = 8;

export function BannerGallerySection({
  activeBannerVariant,
  onPreviewBanner,
  onEquipBanner,
}: BannerGallerySectionProps) {
  const [nicheFilter, setNicheFilter] = useState<NicheFilter>('Todos os Nichos');
  const [showAll, setShowAll] = useState(false);

  const filteredBanners =
    nicheFilter === 'Todos os Nichos'
      ? ALL_BANNERS
      : ALL_BANNERS.filter((b) => b.niche === nicheFilter);

  const visibleBanners =
    nicheFilter !== 'Todos os Nichos' || showAll
      ? filteredBanners
      : filteredBanners.slice(0, INITIAL_VISIBLE_COUNT);

  const canToggleExpand =
    nicheFilter === 'Todos os Nichos' &&
    filteredBanners.length > INITIAL_VISIBLE_COUNT;

  return (
    <section
      id="banners"
      className="py-14 sm:py-18 border-b border-white/10 bg-[#12141C]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37] mb-2">
              Direção de Arte para Salas · {ALL_BANNERS.length} Banners
            </p>
            <h2 className="font-classical text-2xl sm:text-3xl font-bold text-[#F8F9FA]">
              Banners de Chat Comunitário
            </h2>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {ALL_BANNERS.length} capas horizontais pensadas para leitura nítida
              em dispositivos móveis e desktop, adaptando a identidade visual para
              cada estilo de sala.
            </p>
          </div>
        </motion.div>

        {/* Niche Filter Bar */}
        <div
          className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#0B0C10] border border-white/10 overflow-x-auto mb-8"
          role="group"
          aria-label="Filtrar banners por nicho"
        >
          {NICHE_OPTIONS.map((niche) => {
            const active = niche === nicheFilter;
            return (
              <button
                key={niche}
                type="button"
                onClick={() => setNicheFilter(niche)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#171A24] text-[#F5D061] border border-[#D4AF37]/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {niche}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleBanners.map((banner, index) => {
            const isEquipped = banner.bannerVariant === activeBannerVariant;
            const isFullSpan =
              index === visibleBanners.length - 1 &&
              visibleBanners.length % 2 === 1;
            return (
              <article
                key={banner.id}
                className={`rounded-[18px] bg-[#171A24] border border-white/10 hover:border-[#D4AF37]/45 hover:-translate-y-0.5 transition-all duration-200 p-5 flex flex-col justify-between ${
                  isFullSpan ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        banner.rarity === 'Mítico'
                          ? 'text-[#E9D5FF]'
                          : 'text-[#F5D061]'
                      }`}
                    >
                      <RaritySymbolIcon rarity={banner.rarity} size={14} />
                      <span>{banner.rarity}</span>
                    </span>
                    <span className="text-slate-400">
                      {banner.edition} · {banner.niche}
                    </span>
                  </div>

                  {banner.bannerVariant && (
                    <BannerArt variant={banner.bannerVariant} />
                  )}

                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                    {banner.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => onPreviewBanner(banner)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B0C10] border border-white/15 text-xs font-medium text-[#F8F9FA] hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
                  >
                    <Eye
                      className="w-3.5 h-3.5 text-[#F5D061]"
                      aria-hidden="true"
                    />
                    Visualizar na Sala
                  </button>
                  <button
                    type="button"
                    onClick={() => onEquipBanner(banner)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isEquipped
                        ? 'bg-[#F5D061]/15 text-[#F5D061] border border-[#D4AF37]/60'
                        : 'bg-[#D4AF37] text-[#0B0C10] hover:bg-[#F5D061]'
                    }`}
                  >
                    {isEquipped ? 'Banner Ativo' : 'Aplicar Banner'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {canToggleExpand && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171A24] border border-[#D4AF37]/40 text-xs sm:text-sm font-semibold text-[#F5D061] hover:border-[#F5D061] transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  Mostrar destaques ({INITIAL_VISIBLE_COUNT})
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  Ver todos os {ALL_BANNERS.length} banners
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
