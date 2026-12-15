import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CatalogItem, CategoryKey, StickerVariant } from './data/catalog';
import {
  ChatMessage,
  DEFAULT_LOADOUT,
  NicheFilter,
  RarityFilter,
  SandboxLoadout,
  applyItemToLoadout,
  createChatMessage,
  createPeerReplyMessage,
  getFeaturedSpotlightItem,
} from './utils/catalogLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { BannerGallerySection } from './components/BannerGallerySection';
import { SandboxSection } from './components/SandboxSection';
import { PreviewModal } from './components/PreviewModal';
import { AboutFooter } from './components/AboutFooter';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-peer-1',
    sender: 'Helena',
    text: 'Essa nova coleção da Ágora combinou perfeitamente com o tema da sala!',
    timestamp: '19:40',
    isSelf: false,
    frame: 'marmore-do-olimpo',
    bubble: 'pilar-do-olimpo',
  },
  {
    id: 'msg-self-1',
    sender: 'Alloy',
    text: 'Obrigada! Desenhei cada detalhe pensando no contraste dentro do chat móvel.',
    timestamp: '19:41',
    isSelf: true,
    frame: 'coroa-de-apolo',
    bubble: 'edito-de-apolo',
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('sets');
  const [rarityFilter, setRarityFilter] = useState<RarityFilter>('Todas');
  const [nicheFilter, setNicheFilter] = useState<NicheFilter>('Todos os Nichos');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadout, setLoadout] = useState<SandboxLoadout>(DEFAULT_LOADOUT);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [replyCount, setReplyCount] = useState(0);
  const [previewItem, setPreviewItem] = useState<CatalogItem | null>(null);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const featuredItem = getFeaturedSpotlightItem();

  const scrollToSandbox = () => {
    const el = document.getElementById('simulador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showNotice = (text: string) => {
    setFeedbackNotice(text);
    window.setTimeout(() => {
      setFeedbackNotice((prev) => (prev === text ? null : prev));
    }, 2600);
  };

  const handleEquipItem = (item: CatalogItem, shouldScroll = false) => {
    setLoadout((prev) => applyItemToLoadout(prev, item));
    showNotice(`${item.title} aplicado no simulador`);
    if (shouldScroll) {
      scrollToSandbox();
    }
  };

  const handleEquipFromModal = (item: CatalogItem) => {
    setPreviewItem(null);
    handleEquipItem(item, true);
  };

  const handleResetLoadout = () => {
    setLoadout(DEFAULT_LOADOUT);
    setMessages(INITIAL_MESSAGES);
    setReplyCount(0);
    showNotice('Simulador restaurado ao padrão');
  };

  const handleSendMessage = (text: string, sticker?: StickerVariant) => {
    const newMsg = createChatMessage(loadout.displayName, text, loadout, {
      isSelf: true,
      sticker,
    });
    if (!newMsg) return;
    setMessages((prev) => [...prev, newMsg]);
  };

  const handleSimulateReply = () => {
    const peerMsg = createPeerReplyMessage(loadout, replyCount);
    setReplyCount((prev) => prev + 1);
    setMessages((prev) => [...prev, peerMsg]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0C10] text-[#F8F9FA] flex flex-col">
        <Navbar onOpenSandbox={scrollToSandbox} />

        <main className="flex-1">
          <HeroSection
            featuredItem={featuredItem}
            onInspectFeatured={(item) => setPreviewItem(item)}
            onEquipFeatured={(item) => handleEquipItem(item, true)}
          />

          <CatalogSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            rarityFilter={rarityFilter}
            onSelectRarity={setRarityFilter}
            nicheFilter={nicheFilter}
            onSelectNiche={setNicheFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onPreviewItem={(item) => setPreviewItem(item)}
            onEquipItem={(item) => handleEquipItem(item, false)}
            equippedIds={{
              frame: loadout.frame,
              bubble: loadout.bubble,
              banner: loadout.banner,
              sticker: loadout.sticker,
              border: loadout.profileBorder,
              level: loadout.levelSticker,
            }}
          />

          <BannerGallerySection
            activeBannerVariant={loadout.banner}
            onPreviewBanner={(item) => setPreviewItem(item)}
            onEquipBanner={(item) => handleEquipItem(item, true)}
          />

          <SandboxSection
            loadout={loadout}
            messages={messages}
            onChangeLoadout={setLoadout}
            onApplyPreset={(preset) => handleEquipItem(preset, false)}
            onResetLoadout={handleResetLoadout}
            onSendMessage={handleSendMessage}
            onSimulateReply={handleSimulateReply}
          />
        </main>

        <AboutFooter />

        <AnimatePresence>
          {previewItem && (
            <PreviewModal
              key={previewItem.id}
              item={previewItem}
              currentLoadout={loadout}
              onClose={() => setPreviewItem(null)}
              onEquipAndGoToSandbox={handleEquipFromModal}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {feedbackNotice && (
            <motion.div
              key={feedbackNotice}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-[#171A24] border border-[#D4AF37]/60 text-xs sm:text-sm font-medium text-[#F5D061] shadow-xl"
            >
              {feedbackNotice}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
