import { FormEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import { MessageSquarePlus, RotateCcw, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BannerVariant,
  BubbleVariant,
  CATALOG_ITEMS,
  CatalogItem,
  FrameVariant,
  NICHE_OPTIONS,
  StickerVariant,
} from '../data/catalog';
import {
  ChatMessage,
  NicheFilter,
  SandboxLoadout,
  getLabelForBanner,
  getLabelForBubble,
  getLabelForFrame,
} from '../utils/catalogLogic';
import { BannerArt } from './artwork/BannerArt';
import { FrameArt } from './artwork/FrameArt';
import { BubbleArt } from './artwork/BubbleArt';
import { StickerArt } from './artwork/StickerArt';
import { ProfileBorderArt } from './artwork/ProfileBorderArt';
import { ProfileCardContent } from './artwork/ProfileCardContent';
import { LevelBadgeArt } from './artwork/LevelBadgeArt';
import { PrecisionSymbolGlyph } from './artwork/RaritySymbolIcon';
import {
  PROFILE_BORDER_LABELS,
  ProfileBorderVariant,
  getCosmeticBundleForFrame,
} from '../data/profileCosmeticsConfig';
import {
  LEVEL_STICKER_SPEC_MAP,
  PROFILE_BORDER_SPEC_MAP,
} from '../data/catalogBordersAndLevels';

interface SandboxSectionProps {
  loadout: SandboxLoadout;
  messages: ChatMessage[];
  onChangeLoadout: (next: SandboxLoadout) => void;
  onApplyPreset: (item: CatalogItem) => void;
  onResetLoadout: () => void;
  onSendMessage: (text: string, sticker?: StickerVariant) => void;
  onSimulateReply: () => void;
}

const SET_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'sets');
const FRAME_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'frames');
const BUBBLE_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'bubbles');
const BANNER_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'banners');
const STICKER_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'stickers');
const BORDER_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'borders');
const LEVEL_ITEMS = CATALOG_ITEMS.filter((i) => i.category === 'levels');

export function SandboxSection({
  loadout,
  messages,
  onChangeLoadout,
  onApplyPreset,
  onResetLoadout,
  onSendMessage,
  onSimulateReply,
}: SandboxSectionProps) {
  const [draftText, setDraftText] = useState('');
  const [sandboxNiche, setSandboxNiche] = useState<NicheFilter>('Todos os Nichos');
  const [phoneMouseNorm, setPhoneMouseNorm] = useState({ x: 0.36, y: 0.28 });
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const handleProfileMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setPhoneMouseNorm({
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    });
  };

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;
    onSendMessage(draftText);
    setDraftText('');
  };

  const byNiche = (items: CatalogItem[]) =>
    sandboxNiche === 'Todos os Nichos'
      ? items
      : items.filter((item) => item.niche === sandboxNiche);

  const visibleSets = byNiche(SET_ITEMS);
  const visibleFrames = byNiche(FRAME_ITEMS);
  const visibleBubbles = byNiche(BUBBLE_ITEMS);
  const visibleBanners = byNiche(BANNER_ITEMS);
  const visibleStickers = byNiche(STICKER_ITEMS);
  const visibleBorders = byNiche(BORDER_ITEMS);
  const visibleLevels = byNiche(LEVEL_ITEMS);

  const activeFrameLabel = getLabelForFrame(loadout.frame);
  const activeBubbleLabel = getLabelForBubble(loadout.bubble);
  const activeBannerLabel = getLabelForBanner(loadout.banner);
  const activeBundle = getCosmeticBundleForFrame(loadout.frame);
  const effectiveBorder: ProfileBorderVariant =
    loadout.profileBorder ?? activeBundle.borderVariant;
  const effectiveBorderSpec = PROFILE_BORDER_SPEC_MAP[effectiveBorder];
  const effectiveLevelSticker =
    loadout.levelSticker ?? activeBundle.levelStickerVariant;
  const effectiveLevelSpec = LEVEL_STICKER_SPEC_MAP[effectiveLevelSticker];
  const effectiveLevel =
    loadout.levelNumber ??
    effectiveLevelSpec?.levelNumber ??
    activeBundle.levelNumber;

  return (
    <section
      id="simulador"
      className="py-14 sm:py-18 border-b border-white/10 bg-[#0B0C10]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37] mb-2">
              Teste em Tempo Real · {CATALOG_ITEMS.length} Itens Disponíveis
            </p>
            <h2 className="font-classical text-2xl sm:text-3xl font-bold text-[#F8F9FA]">
              Simulador de Chat &amp; Perfil
            </h2>
            <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
              Combine qualquer uma das {FRAME_ITEMS.length} molduras,{' '}
              {BUBBLE_ITEMS.length} balões, {BANNER_ITEMS.length} banners de sala,{' '}
              {STICKER_ITEMS.length} figurinhas, {BORDER_ITEMS.length} bordas de
              perfil e {LEVEL_ITEMS.length} adesivos de nível para avaliar
              legibilidade e presença visual.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={onSimulateReply}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171A24] border border-[#D4AF37]/40 text-xs font-medium text-[#F5D061] hover:border-[#F5D061] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              Simular Resposta
            </button>

            <button
              type="button"
              onClick={onResetLoadout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171A24] border border-white/15 text-xs font-medium text-slate-200 hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw
                className="w-3.5 h-3.5 text-[#F5D061]"
                aria-hidden="true"
              />
              Restaurar Padrão
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls Panel */}
          <div className="lg:col-span-7 rounded-[20px] bg-[#171A24] border border-white/10 p-6 space-y-5">
            {/* Simulator Niche Quick Filter */}
            <div>
              <div className="text-xs font-semibold tracking-wide text-[#F5D061] mb-2">
                Filtrar Opções por Nicho
              </div>
              <div
                className="flex items-center gap-1.5 p-1 rounded-xl bg-[#12141C] border border-white/10 overflow-x-auto"
                role="group"
                aria-label="Filtrar opções do simulador por nicho"
              >
                {NICHE_OPTIONS.map((niche) => {
                  const active = niche === sandboxNiche;
                  return (
                    <button
                      key={niche}
                      type="button"
                      onClick={() => setSandboxNiche(niche)}
                      aria-pressed={active}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {niche}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Curated Presets */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Conjuntos Prontos (1 Clique)
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleSets.length} opções
                </span>
              </div>
              <div className="flex flex-wrap gap-2 max-h-[124px] overflow-y-auto pr-1">
                {visibleSets.map((preset) => {
                  const isActivePreset =
                    preset.frameVariant === loadout.frame &&
                    preset.bubbleVariant === loadout.bubble &&
                    preset.bannerVariant === loadout.banner;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      aria-pressed={isActivePreset}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActivePreset
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F5D061]'
                          : 'bg-[#12141C] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {preset.title.replace('Conjunto ', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Display Name */}
            <div>
              <label
                htmlFor="sandbox-display-name"
                className="block text-xs font-semibold tracking-wide text-[#F5D061] mb-2"
              >
                Nome de Exibição no Chat
              </label>
              <input
                id="sandbox-display-name"
                type="text"
                maxLength={24}
                value={loadout.displayName}
                onChange={(e) =>
                  onChangeLoadout({ ...loadout, displayName: e.target.value })
                }
                placeholder="Alloy"
                className="w-full sm:max-w-xs px-3.5 py-2 rounded-xl bg-[#0B0C10] border border-white/15 text-sm text-[#F8F9FA] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Frame Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Moldura de Avatar
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleFrames.length} opções
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[164px] overflow-y-auto pr-1">
                {visibleFrames.map((item) => {
                  const active = item.frameVariant === loadout.frame;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        item.frameVariant &&
                        onChangeLoadout({
                          ...loadout,
                          frame: item.frameVariant as FrameVariant,
                        })
                      }
                      aria-pressed={active}
                      className={`p-2 rounded-xl border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F8F9FA]'
                          : 'bg-[#12141C] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {item.frameVariant && (
                        <FrameArt
                          variant={item.frameVariant}
                          size="xs"
                          initials={loadout.displayName.slice(0, 2) || 'AL'}
                          animate={false}
                        />
                      )}
                      <span className="text-xs font-medium leading-tight truncate">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bubble Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Balão de Chat
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleBubbles.length} opções
                </span>
              </div>
              <div className="flex flex-wrap gap-2 max-h-[124px] overflow-y-auto pr-1">
                {visibleBubbles.map((item) => {
                  const active = item.bubbleVariant === loadout.bubble;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        item.bubbleVariant &&
                        onChangeLoadout({
                          ...loadout,
                          bubble: item.bubbleVariant as BubbleVariant,
                        })
                      }
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#0B0C10] border-[#D4AF37] font-semibold'
                          : 'bg-[#12141C] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Banner Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Banner da Sala
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleBanners.length} opções
                </span>
              </div>
              <div className="flex flex-wrap gap-2 max-h-[124px] overflow-y-auto pr-1">
                {visibleBanners.map((item) => {
                  const active = item.bannerVariant === loadout.banner;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        item.bannerVariant &&
                        onChangeLoadout({
                          ...loadout,
                          banner: item.bannerVariant as BannerVariant,
                        })
                      }
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#0B0C10] border-[#D4AF37] font-semibold'
                          : 'bg-[#12141C] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Profile Border Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Borda de Perfil
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleBorders.length} opções
                </span>
              </div>
              <div className="flex flex-wrap gap-2 max-h-[116px] overflow-y-auto pr-1">
                {visibleBorders.map((item) => {
                  const borderKey = item.borderVariant!;
                  const active = borderKey === effectiveBorder;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onChangeLoadout({
                          ...loadout,
                          profileBorder: borderKey,
                        })
                      }
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#0B0C10] border-[#D4AF37] font-semibold'
                          : 'bg-[#12141C] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {PROFILE_BORDER_LABELS[borderKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Level Sticker Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Adesivo de Nível
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleLevels.length} opções
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[132px] overflow-y-auto pr-1">
                {visibleLevels.map((item) => {
                  const lvlVar = item.levelStickerVariant!;
                  const active = lvlVar === effectiveLevelSticker;
                  const spec = LEVEL_STICKER_SPEC_MAP[lvlVar];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onChangeLoadout({
                          ...loadout,
                          levelSticker: lvlVar,
                          levelNumber: spec?.levelNumber ?? effectiveLevel,
                        })
                      }
                      aria-pressed={active}
                      className={`p-2 rounded-xl border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F8F9FA]'
                          : 'bg-[#12141C] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <LevelBadgeArt variant={lvlVar} size="xs" animate={false} />
                      <span className="text-xs font-medium leading-tight truncate">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Sticker Reaction Bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide text-[#F5D061]">
                  Enviar Figurinha no Chat
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {visibleStickers.length} opções
                </span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[164px] overflow-y-auto pr-1">
                {visibleStickers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      item.stickerVariant &&
                      onSendMessage('', item.stickerVariant)
                    }
                    title={`Enviar ${item.title}`}
                    aria-label={`Enviar figurinha ${item.title}`}
                    className="p-2 rounded-xl bg-[#12141C] border border-white/10 hover:border-[#D4AF37]/70 hover:scale-105 active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer"
                  >
                    {item.stickerVariant && (
                      <StickerArt variant={item.stickerVariant} size={36} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Realistic Mobile App Chat Mockup */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex justify-center">
            <div
              data-testid="sandbox-phone"
              className="w-full max-w-[400px] rounded-[28px] bg-[#12141C] border border-[#D4AF37]/30 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              {/* Mobile Top Room Banner */}
              <div className="mb-3">
                <BannerArt variant={loadout.banner} compact />
              </div>

              {/* Active Equipped Full Enveloping Profile Card (Reference App Style) */}
              <ProfileBorderArt
                variant={effectiveBorder}
                primary={effectiveBorderSpec?.primary ?? activeBundle.primary}
                secondary={effectiveBorderSpec?.secondary ?? activeBundle.secondary}
                accent={effectiveBorderSpec?.accent ?? activeBundle.accent}
                particlePreset={activeBundle.fx.particles}
                showCornerParticles
                compact
                className="bg-[#171A24] mb-4"
              >
                <div
                  onMouseMove={handleProfileMouseMove}
                  onMouseLeave={() => setPhoneMouseNorm({ x: 0.36, y: 0.28 })}
                >
                  <ProfileCardContent
                    displayName={loadout.displayName.trim() || 'Alloy'}
                    handle={`@${effectiveBorder}`}
                    followedBy={`${activeFrameLabel} · ${PROFILE_BORDER_LABELS[effectiveBorder]}`}
                    frameVariant={loadout.frame}
                    levelStickerVariant={effectiveLevelSticker}
                    levelNumber={effectiveLevel}
                    symbolKind={effectiveBorderSpec?.symbolKind ?? activeBundle.symbolKind}
                    primary={effectiveBorderSpec?.primary ?? activeBundle.primary}
                    secondary={effectiveBorderSpec?.secondary ?? activeBundle.secondary}
                    accent={effectiveBorderSpec?.accent ?? activeBundle.accent}
                    animate
                    showShader
                    compact
                    mouseNorm={phoneMouseNorm}
                    onQuickMessage={() =>
                      onSendMessage(
                        `Testando ${PROFILE_BORDER_LABELS[effectiveBorder]} + ${activeFrameLabel} ao vivo!`
                      )
                    }
                  />
                </div>
              </ProfileBorderArt>

              {/* Simulated Chat Stream */}
              <div
                ref={messagesContainerRef}
                data-testid="sandbox-messages"
                className="h-[300px] overflow-y-auto space-y-4 px-3 py-3.5 bg-[#0B0C10]/80 rounded-2xl border border-white/6"
              >
                <AnimatePresence initial={false}>
                  {messages.map((msg) => {
                    const frameToUse = msg.isSelf ? loadout.frame : msg.frame;
                    const bubbleToUse = msg.isSelf ? loadout.bubble : msg.bubble;
                    const displaySender = msg.isSelf
                      ? loadout.displayName.trim() || 'Alloy'
                      : msg.sender;

                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className={`flex items-end gap-2.5 ${
                          msg.isSelf ? 'flex-row-reverse' : 'flex-row'
                        }`}
                      >
                        <FrameArt
                          variant={frameToUse}
                          size="xs"
                          initials={displaySender.slice(0, 2)}
                          animate={false}
                        />
                        <div
                          className={`max-w-[78%] flex flex-col ${
                            msg.isSelf ? 'items-end' : 'items-start'
                          }`}
                        >
                          {msg.sticker ? (
                            <div className="p-2 rounded-2xl bg-[#171A24] border border-white/10">
                              <StickerArt
                                variant={msg.sticker}
                                size={68}
                                animate
                              />
                            </div>
                          ) : (
                            <BubbleArt
                              variant={bubbleToUse}
                              sender={displaySender}
                              message={msg.text}
                              compact
                              animateParticles={msg.isSelf}
                            />
                          )}
                          <div className="inline-flex items-center gap-1.5 mt-1 px-1">
                            {msg.isSelf && (
                              <LevelBadgeArt
                                variant={effectiveLevelSticker}
                                level={effectiveLevel}
                                size="xs"
                                animate={false}
                              />
                            )}
                            <span className="text-[10px] text-slate-500">
                              {msg.timestamp}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Mobile Chat Message Input */}
              <form
                onSubmit={handleSubmit}
                className="mt-3 flex items-center gap-2"
              >
                <label htmlFor="sandbox-message-input" className="sr-only">
                  Escreva uma mensagem de teste no chat
                </label>
                <input
                  id="sandbox-message-input"
                  type="text"
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Enviar mensagem no simulador..."
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#171A24] border border-white/10 text-xs text-[#F8F9FA] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  aria-label="Enviar mensagem"
                  className="p-2.5 rounded-xl bg-[#D4AF37] text-[#0B0C10] hover:bg-[#F5D061] transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
