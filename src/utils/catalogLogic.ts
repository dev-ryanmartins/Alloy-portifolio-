import {
  BannerVariant,
  BubbleVariant,
  CATALOG_ITEMS,
  CatalogItem,
  CategoryKey,
  FrameVariant,
  LevelStickerVariant,
  NicheKey,
  Rarity,
  StickerVariant,
} from '../data/catalog';
import {
  LEVEL_STICKER_SPEC_MAP,
  PROFILE_BORDER_SPEC_MAP,
} from '../data/catalogBordersAndLevels';
import {
  ProfileBorderVariant,
  getCosmeticBundleForItem,
} from '../data/profileCosmeticsConfig';

export type RarityFilter = 'Todas' | Rarity;
export type NicheFilter = 'Todos os Nichos' | NicheKey;

export interface SandboxLoadout {
  displayName: string;
  frame: FrameVariant;
  bubble: BubbleVariant;
  banner: BannerVariant;
  sticker: StickerVariant;
  profileBorder?: ProfileBorderVariant;
  levelSticker?: LevelStickerVariant;
  levelNumber?: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isSelf: boolean;
  frame: FrameVariant;
  bubble: BubbleVariant;
  sticker?: StickerVariant;
}

export const DEFAULT_LOADOUT: SandboxLoadout = {
  displayName: 'Alloy',
  frame: 'coroa-de-apolo',
  bubble: 'edito-de-apolo',
  banner: 'chat-principal',
  sticker: 'coruja-de-atena',
  profileBorder: 'imperial-laurel',
  levelSticker: 'lvl-apolo-99',
  levelNumber: 99,
};

export function filterCatalogItems(
  items: CatalogItem[],
  category: CategoryKey,
  rarityFilter: RarityFilter = 'Todas',
  searchQuery = '',
  nicheFilter: NicheFilter = 'Todos os Nichos'
): CatalogItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (item.category !== category) return false;
    if (rarityFilter !== 'Todas' && item.rarity !== rarityFilter) return false;
    if (nicheFilter !== 'Todos os Nichos' && item.niche !== nicheFilter)
      return false;
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.styleTag.toLowerCase().includes(normalizedQuery) ||
      item.niche.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getCategoryCounts(items: CatalogItem[]): Record<CategoryKey, number> {
  return items.reduce<Record<CategoryKey, number>>(
    (acc, item) => {
      acc[item.category] += 1;
      return acc;
    },
    {
      sets: 0,
      frames: 0,
      bubbles: 0,
      banners: 0,
      stickers: 0,
      borders: 0,
      levels: 0,
    }
  );
}

export function applyItemToLoadout(
  current: SandboxLoadout,
  item: CatalogItem
): SandboxLoadout {
  if (item.borderVariant) {
    return {
      ...current,
      profileBorder: item.borderVariant,
    };
  }

  if (item.levelStickerVariant) {
    const spec = LEVEL_STICKER_SPEC_MAP[item.levelStickerVariant];
    return {
      ...current,
      levelSticker: item.levelStickerVariant,
      levelNumber: spec?.levelNumber ?? current.levelNumber,
    };
  }

  const nextFrame = item.frameVariant ?? current.frame;
  const shouldSyncBundle = Boolean(item.frameVariant || item.category === 'sets');
  const bundle = shouldSyncBundle ? getCosmeticBundleForItem(item, nextFrame) : null;

  return {
    ...current,
    frame: nextFrame,
    bubble: item.bubbleVariant ?? current.bubble,
    banner: item.bannerVariant ?? current.banner,
    sticker: item.stickerVariant ?? current.sticker,
    profileBorder: bundle ? bundle.borderVariant : current.profileBorder,
    levelSticker: bundle ? bundle.levelStickerVariant : current.levelSticker,
    levelNumber: bundle ? bundle.levelNumber : current.levelNumber,
  };
}

export function createChatMessage(
  sender: string,
  text: string,
  loadout: SandboxLoadout,
  options?: { isSelf?: boolean; sticker?: StickerVariant; timestamp?: string }
): ChatMessage | null {
  const cleanText = text.trim();
  if (!cleanText && !options?.sticker) {
    return null;
  }
  const cleanSender = sender.trim() || 'Alloy';
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender: cleanSender,
    text: cleanText,
    timestamp: options?.timestamp ?? 'Agora',
    isSelf: options?.isSelf ?? true,
    frame: loadout.frame,
    bubble: loadout.bubble,
    sticker: options?.sticker,
  };
}

export function getFeaturedSpotlightItem(): CatalogItem {
  return (
    CATALOG_ITEMS.find((item) => item.id === 'frame-coroa-apolo') ??
    CATALOG_ITEMS[0]
  );
}

export function getLabelForFrame(variant: FrameVariant): string {
  return (
    CATALOG_ITEMS.find(
      (item) => item.category === 'frames' && item.frameVariant === variant
    )?.title ?? variant
  );
}

export function getLabelForBubble(variant: BubbleVariant): string {
  return (
    CATALOG_ITEMS.find(
      (item) => item.category === 'bubbles' && item.bubbleVariant === variant
    )?.title ?? variant
  );
}

export function getLabelForBanner(variant: BannerVariant): string {
  return (
    CATALOG_ITEMS.find(
      (item) => item.category === 'banners' && item.bannerVariant === variant
    )?.title ?? variant
  );
}

export function getLabelForSticker(variant: StickerVariant): string {
  return (
    CATALOG_ITEMS.find(
      (item) => item.category === 'stickers' && item.stickerVariant === variant
    )?.title ?? variant
  );
}

export function getLabelForBorder(variant: ProfileBorderVariant): string {
  return PROFILE_BORDER_SPEC_MAP[variant]?.title ?? variant;
}

export function getLabelForLevel(variant: LevelStickerVariant): string {
  return LEVEL_STICKER_SPEC_MAP[variant]?.title ?? variant;
}

export function createPeerReplyMessage(
  loadout: SandboxLoadout,
  replyIndex: number
): ChatMessage {
  const bannerLabel = getLabelForBanner(loadout.banner);
  const frameLabel = getLabelForFrame(loadout.frame);
  const presets: Array<{
    sender: string;
    text: string;
    frame: FrameVariant;
    bubble: BubbleVariant;
  }> = [
    {
      sender: 'Helena',
      text: `A moldura ${frameLabel} ficou perfeita aqui na sala ${bannerLabel}!`,
      frame: 'marmore-do-olimpo',
      bubble: 'pilar-do-olimpo',
    },
    {
      sender: 'Cassiano',
      text: 'Adorei o acabamento dourado e a legibilidade no chat escuro.',
      frame: 'noite-imperial',
      bubble: 'vela-imperial',
    },
    {
      sender: 'Lívia',
      text: 'Esse conjunto combina o estilo clássico da loja com um toque único!',
      frame: 'borboletas-de-luz',
      bubble: 'asas-de-cristal',
    },
    {
      sender: 'Kael',
      text: 'Testando o visual gamer aqui no canal da comunidade, ficou impecável!',
      frame: 'cyber-oraculo',
      bubble: 'circuito-gamer',
    },
    {
      sender: 'Vespera',
      text: 'As runas do Santuário Supremo e o shader da moldura estão em outro nível.',
      frame: 'mago-santuario',
      bubble: 'mandala-arcana',
    },
    {
      sender: 'Centurião',
      text: 'Farol da Penumbra aceso — esquadrão multiversal pronto na sala!',
      frame: 'armadura-centuriao',
      bubble: 'reator-tatico',
    },
  ];
  const chosen = presets[Math.abs(replyIndex) % presets.length];
  return {
    id: `peer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender: chosen.sender,
    text: chosen.text,
    timestamp: 'Agora',
    isSelf: false,
    frame: chosen.frame,
    bubble: chosen.bubble,
  };
}
