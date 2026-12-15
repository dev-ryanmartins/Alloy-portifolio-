import { MouseEvent, useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BubbleVariant, CatalogItem, FrameVariant } from '../data/catalog';
import { SandboxLoadout } from '../utils/catalogLogic';
import { getCosmeticBundleForItem } from '../data/profileCosmeticsConfig';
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

interface PreviewModalProps {
  item: CatalogItem | null;
  currentLoadout: SandboxLoadout;
  onClose: () => void;
  onEquipAndGoToSandbox: (item: CatalogItem) => void;
}

export function PreviewModal({
  item,
  currentLoadout,
  onClose,
  onEquipAndGoToSandbox,
}: PreviewModalProps) {
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!item) return;
    setMouseNorm({ x: 0.5, y: 0.5 });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const previewFrame: FrameVariant = item.frameVariant ?? currentLoadout.frame;
  const previewBubble: BubbleVariant =
    item.bubbleVariant ?? currentLoadout.bubble;
  const previewBanner = item.bannerVariant ?? currentLoadout.banner;
  const bundle = getCosmeticBundleForItem(item, previewFrame);

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setMouseNorm({
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-[22px] bg-[#171A24] border border-[#D4AF37]/40 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061]">
              <RaritySymbolIcon rarity={item.rarity} size={15} />
              <span>
                {item.rarity} <span aria-hidden="true">·</span> {item.edition}
              </span>
            </div>
            <h3
              id="preview-modal-title"
              className="font-classical text-xl sm:text-2xl font-bold text-[#F8F9FA] mt-1"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pré-visualização"
            className="p-2 rounded-xl bg-[#0B0C10] border border-white/10 text-slate-300 hover:text-white hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          {item.description}
        </p>

        {/* Simulated Live Chat / Full Profile Card Stage with Enveloping Border & Level Sticker */}
        <ProfileBorderArt
          variant={item.borderVariant ?? bundle.borderVariant}
          primary={bundle.primary}
          secondary={bundle.secondary}
          accent={bundle.accent}
          particlePreset={bundle.fx.particles}
          showCornerParticles
          compact={item.category !== 'borders'}
          className="mt-5 bg-[#0B0C10]"
        >
          {item.category === 'borders' ? (
            <ProfileCardContent
              displayName={currentLoadout.displayName.trim() || 'Alloy'}
              handle={`@${item.borderVariant ?? bundle.borderVariant}`}
              followedBy="Seguido por Helena & Kael"
              frameVariant={previewFrame}
              levelStickerVariant={item.levelStickerVariant ?? bundle.levelStickerVariant}
              levelNumber={bundle.levelNumber}
              symbolKind={bundle.symbolKind}
              primary={bundle.primary}
              secondary={bundle.secondary}
              accent={bundle.accent}
              animate
              showShader
            />
          ) : (
            <div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={() => setMouseNorm({ x: 0.5, y: 0.5 })}
              className="p-4 sm:p-5 pt-6 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-300">
                  <PrecisionSymbolGlyph
                    kind={bundle.symbolKind}
                    primary={bundle.primary}
                    secondary={bundle.secondary}
                    size={15}
                  />
                  <span>
                    {bundle.borderLabel} · {bundle.symbolLabel}
                  </span>
                </div>
                <LevelBadgeArt
                  variant={item.levelStickerVariant ?? bundle.levelStickerVariant}
                  level={bundle.levelNumber}
                  shape={bundle.badgeShape}
                  primary={bundle.primary}
                  secondary={bundle.secondary}
                  accent={bundle.accent}
                  size="sm"
                />
              </div>

              {item.bannerVariant && <BannerArt variant={previewBanner} compact />}

              <div className="flex items-end gap-3 pt-1">
                <FrameArt
                  variant={previewFrame}
                  size="md"
                  initials={currentLoadout.displayName.slice(0, 2) || 'AL'}
                  animate
                  showParticles
                  showShader
                  mouseNorm={mouseNorm}
                />
                <div className="flex-1 min-w-0">
                  {item.stickerVariant ? (
                    <div className="inline-flex flex-col items-start gap-2">
                      <div className="p-3 rounded-2xl bg-[#171A24] border border-white/10">
                        <StickerArt
                          variant={item.stickerVariant}
                          size={84}
                          animate
                        />
                      </div>
                    </div>
                  ) : item.levelStickerVariant ? (
                    <div className="p-4 rounded-2xl bg-[#171A24] border border-white/10 flex items-center justify-between gap-3">
                      <LevelBadgeArt
                        variant={item.levelStickerVariant}
                        size="lg"
                        animate
                      />
                      <span className="text-xs text-slate-300">
                        Combinado ao perfil e chat em tempo real.
                      </span>
                    </div>
                  ) : (
                    <BubbleArt
                      variant={previewBubble}
                      sender={currentLoadout.displayName.trim() || 'Alloy'}
                      message={
                        item.sampleMessage ??
                        'Assim ficam a moldura, a borda de perfil, o adesivo de nível e o balão combinados ao vivo.'
                      }
                      animateParticles
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </ProfileBorderArt>

        {/* Modal Footer */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#12141C] border border-white/15 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => onEquipAndGoToSandbox(item)}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#D4AF37] text-[#0B0C10] text-xs sm:text-sm font-semibold hover:bg-[#F5D061] transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Equipar no Simulador
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
