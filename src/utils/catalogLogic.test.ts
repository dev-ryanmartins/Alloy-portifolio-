import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_ITEMS } from '../data/catalog';
import {
  DEFAULT_LOADOUT,
  applyItemToLoadout,
  createChatMessage,
  createPeerReplyMessage,
  filterCatalogItems,
  getCategoryCounts,
} from './catalogLogic';
import { getCosmeticBundleForItem } from '../data/profileCosmeticsConfig';
import {
  DESIGN_SYSTEM_PIPELINE,
  resolveItemDesignArchitecture,
} from '../data/designSystemManifest';

test('catalog preserves all 300 prior items and expands to 460 total items across 7 categories', () => {
  assert.equal(CATALOG_ITEMS.length, 460);
  const counts = getCategoryCounts(CATALOG_ITEMS);
  assert.equal(counts.sets, 80);
  assert.equal(counts.frames, 80);
  assert.equal(counts.bubbles, 80);
  assert.equal(counts.banners, 80);
  assert.equal(counts.stickers, 80);
  assert.equal(counts.borders, 30);
  assert.equal(counts.levels, 30);

  const uniqueIds = new Set(CATALOG_ITEMS.map((i) => i.id));
  assert.equal(uniqueIds.size, 460);
});

test('filterCatalogItems filters across Expansão Geek (+20 per category), Heróis & Multiverso, Borders, and Levels', () => {
  const frames = filterCatalogItems(CATALOG_ITEMS, 'frames', 'Todas');
  assert.equal(frames.length, 80);

  const gamerSets = filterCatalogItems(
    CATALOG_ITEMS,
    'sets',
    'Todas',
    '',
    'Gamer & Tech'
  );
  assert.equal(gamerSets.length, 10);
  assert.ok(gamerSets.some((i) => i.id === 'set-cyber-oraculo'));

  const heroisSets = filterCatalogItems(
    CATALOG_ITEMS,
    'sets',
    'Todas',
    '',
    'Heróis & Multiverso'
  );
  assert.equal(heroisSets.length, 10);
  assert.ok(heroisSets.some((i) => i.id === 'set-geek-vigilia-gargula'));

  const geekExpansionSets = filterCatalogItems(
    CATALOG_ITEMS,
    'sets',
    'Todas',
    '',
    'Expansão Geek'
  );
  assert.equal(geekExpansionSets.length, 20);
  assert.ok(geekExpansionSets.some((i) => i.id === 'set-geek20-cavaleiro-das-sombras'));

  const borders = filterCatalogItems(CATALOG_ITEMS, 'borders', 'Todas');
  assert.equal(borders.length, 30);

  const levels = filterCatalogItems(CATALOG_ITEMS, 'levels', 'Todas');
  assert.equal(levels.length, 30);

  const mythicFrames = filterCatalogItems(CATALOG_ITEMS, 'frames', 'Mítico');
  assert.ok(mythicFrames.length >= 10);
  assert.ok(mythicFrames.every((i) => i.rarity === 'Mítico'));

  const bannerSearch = filterCatalogItems(
    CATALOG_ITEMS,
    'banners',
    'Todas',
    'ágora'
  );
  assert.ok(bannerSearch.some((i) => i.bannerVariant === 'chat-principal'));
});

test('applyItemToLoadout updates matching slots for sets, borders, and level stickers', () => {
  const marbleFrame = CATALOG_ITEMS.find((i) => i.id === 'frame-marmore-olimpo')!;
  const afterFrame = applyItemToLoadout(DEFAULT_LOADOUT, marbleFrame);
  assert.equal(afterFrame.frame, 'marmore-do-olimpo');
  assert.equal(afterFrame.bubble, DEFAULT_LOADOUT.bubble);
  assert.equal(afterFrame.banner, DEFAULT_LOADOUT.banner);

  const shadowKnightSet = CATALOG_ITEMS.find(
    (i) => i.id === 'set-geek20-cavaleiro-das-sombras'
  )!;
  const afterGeek20 = applyItemToLoadout(afterFrame, shadowKnightSet);
  assert.equal(afterGeek20.frame, 'cavaleiro-das-sombras');
  assert.equal(afterGeek20.bubble, 'ecos-da-torre');
  assert.equal(afterGeek20.banner, 'torre-do-morcego');
  assert.equal(afterGeek20.profileBorder, 'noir-tower');
  assert.equal(afterGeek20.levelSticker, 'lvl-vigilante-95');
  assert.equal(afterGeek20.levelNumber, 95);

  const mirrorBorder = CATALOG_ITEMS.find((i) => i.id === 'border-mirror-dimension')!;
  const afterBorder = applyItemToLoadout(afterGeek20, mirrorBorder);
  assert.equal(afterBorder.profileBorder, 'mirror-dimension');
  assert.equal(afterBorder.frame, 'cavaleiro-das-sombras');

  const phoenixLevel = CATALOG_ITEMS.find((i) => i.id === 'level-lvl-fenix-97')!;
  const afterLevel = applyItemToLoadout(afterBorder, phoenixLevel);
  assert.equal(afterLevel.levelSticker, 'lvl-fenix-97');
  assert.equal(afterLevel.levelNumber, 97);

  const symbioteSet = CATALOG_ITEMS.find((i) => i.id === 'set-geek-simbionte-abissal')!;
  const symbioteBundle = getCosmeticBundleForItem(symbioteSet);
  assert.equal(symbioteBundle.borderVariant, 'geek-symbiote');
  assert.equal(symbioteBundle.badgeShape, 'symbiote-crest');
  assert.equal(symbioteBundle.levelNumber, 89);
});

test('createChatMessage rejects empty text without sticker and supports Expansão Geek stickers', () => {
  assert.equal(createChatMessage('Alloy', '   ', DEFAULT_LOADOUT), null);

  const valid = createChatMessage('   ', 'Ave, comunidade!', DEFAULT_LOADOUT, {
    timestamp: '19:42',
  });
  assert.ok(valid);
  assert.equal(valid.sender, 'Alloy');
  assert.equal(valid.text, 'Ave, comunidade!');

  const stickerOnly = createChatMessage('Aloy', '', DEFAULT_LOADOUT, {
    sticker: 'batarang-dourado',
  });
  assert.ok(stickerOnly);
  assert.equal(stickerOnly.sticker, 'batarang-dourado');
});

test('createPeerReplyMessage generates contextual non-self peer replies including Geek peers', () => {
  const reply0 = createPeerReplyMessage(DEFAULT_LOADOUT, 0);
  const reply3 = createPeerReplyMessage(DEFAULT_LOADOUT, 3);
  const reply4 = createPeerReplyMessage(DEFAULT_LOADOUT, 4);
  assert.equal(reply0.isSelf, false);
  assert.equal(reply0.sender, 'Helena');
  assert.ok(reply0.text.includes('Coroa de Apolo'));
  assert.equal(reply3.sender, 'Kael');
  assert.equal(reply4.sender, 'Vespera');
});

test('resolveItemDesignArchitecture resolves PBR material, FX shader, and 5-stage pipeline for all 460 items', () => {
  assert.equal(DESIGN_SYSTEM_PIPELINE.length, 5);
  assert.ok(DESIGN_SYSTEM_PIPELINE.every((s) => s.compositorSafe));

  for (const item of CATALOG_ITEMS) {
    const node = resolveItemDesignArchitecture(item);
    assert.equal(node.itemId, item.id);
    assert.ok(node.material.id.length > 0);
    assert.ok(node.material.conicStops.length === 4);
    assert.ok(node.material.ior > 0);
    assert.ok(node.glowIntensity > 0);
    assert.equal(node.stages.length, 5);
    assert.ok(node.bundle.borderVariant.length > 0);
    assert.ok(node.bundle.levelStickerVariant.length > 0);
  }
});
