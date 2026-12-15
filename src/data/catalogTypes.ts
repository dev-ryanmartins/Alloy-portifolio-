export type CategoryKey =
  | 'sets'
  | 'frames'
  | 'bubbles'
  | 'banners'
  | 'stickers'
  | 'borders'
  | 'levels';

export type Rarity = 'Lendário' | 'Mítico' | 'Épico' | 'Exclusivo';

export type NicheKey =
  | 'Greco-Romano'
  | 'App Clássico & Fofo'
  | 'Gamer & Tech'
  | 'Botânico & Oceânico'
  | 'Noturno & Gótico'
  | 'Heróis & Multiverso'
  | 'Expansão Geek';

export type FrameVariant =
  // 12 originais preservados
  | 'coroa-de-apolo'
  | 'marmore-do-olimpo'
  | 'noite-imperial'
  | 'borboletas-de-luz'
  | 'sinfonia-estelar'
  | 'nevoa-roxa'
  | 'folha-esmeralda'
  | 'cyber-oraculo'
  | 'doce-cerejeira'
  | 'rosa-gotica'
  | 'mar-de-poseidon'
  | 'sol-de-ouro'
  // +6 Greco-Romano
  | 'luar-de-artemis'
  | 'forja-de-hefesto'
  | 'elmo-de-atena'
  | 'asas-de-hermes'
  | 'escudo-espartano'
  | 'chamas-de-hestia'
  // +7 App Clássico & Fofo
  | 'gatinho-kawaii'
  | 'nuvem-algodao'
  | 'morango-doce'
  | 'fada-dos-sonhos'
  | 'ursinho-mel'
  | 'laco-de-perola'
  | 'chuvinha-de-estrelas'
  // +9 Gamer & Tech
  | 'neko-cyber'
  | 'nucleo-quantico'
  | 'glitch-arcade'
  | 'mecha-titan'
  | 'matrix-esmeralda'
  | 'synthwave-retro'
  | 'valquiria-laser'
  | 'ranked-mestre'
  | 'overclock-rubi'
  // +8 Botânico & Oceânico
  | 'flor-de-lotus'
  | 'coral-abissal'
  | 'bosque-elfico'
  | 'concha-sereia'
  | 'girassol-radiante'
  | 'cristal-glacial'
  | 'orquidea-real'
  | 'bambu-sereno'
  // +8 Noturno & Gótico
  | 'asas-de-morcego'
  | 'trono-de-hades'
  | 'corvo-sombrio'
  | 'eclipse-carmesim'
  | 'vampiro-nobre'
  | 'bruxa-astral'
  | 'espectro-prateado'
  | 'corrente-abissal'
  // +10 Heróis & Multiverso (preservados)
  | 'vigilia-gargula'
  | 'filho-do-sol'
  | 'forca-cinetica'
  | 'mago-santuario'
  | 'linhagem-omega'
  | 'armadura-centuriao'
  | 'simbionte-abissal'
  | 'trono-infinito'
  | 'soberano-abissalia'
  | 'pacto-penumbra'
  // +20 Expansão Geek (Séria DC/Marvel/Pop)
  | 'cavaleiro-das-sombras'
  | 'oraculo-da-torre'
  | 'capuz-escarlate'
  | 'guardiao-krypton'
  | 'arauto-solar'
  | 'sentinela-nova'
  | 'espectro-velocidade'
  | 'impulso-quantico'
  | 'protocolo-titanio'
  | 'armadura-colosso'
  | 'satelite-orbital'
  | 'manto-astral'
  | 'espelho-dimensional'
  | 'chama-faltine'
  | 'toxina-abissal'
  | 'carnificina-rubra'
  | 'fenix-sombria'
  | 'cavaleiro-lunar'
  | 'guarda-atlante'
  | 'coroa-das-mares';

export type BubbleVariant =
  // 10 originais preservados
  | 'edito-de-apolo'
  | 'pilar-do-olimpo'
  | 'vela-imperial'
  | 'asas-de-cristal'
  | 'nebulosa-sonora'
  | 'trevo-botanico'
  | 'circuito-gamer'
  | 'nuvem-sakura'
  | 'pergaminho-sombrio'
  | 'onda-celeste'
  // +7 Greco-Romano
  | 'arco-de-artemis'
  | 'bronze-espartano'
  | 'pergaminho-atena'
  | 'brasa-de-hestia'
  | 'caduceu-dourado'
  | 'agora-marmore'
  | 'laurel-vitoria'
  // +7 App Clássico & Fofo
  | 'miau-pastel'
  | 'algodao-doce'
  | 'chantilly-morango'
  | 'po-de-fada'
  | 'favo-de-mel'
  | 'cetim-perolado'
  | 'estrela-bebe'
  // +9 Gamer & Tech
  | 'hud-neko'
  | 'plasma-core'
  | 'pixel-glitch'
  | 'blindagem-mecha'
  | 'codigo-matrix'
  | 'vapor-synthwave'
  | 'visor-valquiria'
  | 'badge-diamante'
  | 'overclock-nitro'
  // +8 Botânico & Oceânico
  | 'laguna-lotus'
  | 'recife-luminoso'
  | 'clareira-elfica'
  | 'canto-sereia'
  | 'petala-girassol'
  | 'geada-cristal'
  | 'estufa-orquidea'
  | 'jardim-bambu'
  // +9 Noturno & Gótico
  | 'voo-noturno'
  | 'chama-hades'
  | 'pena-corvo'
  | 'halo-eclipse'
  | 'salao-vampiro'
  | 'grimorio-bruxa'
  | 'bruma-espectral'
  | 'elo-arcano'
  | 'catedral-rubi'
  // +10 Heróis & Multiverso (preservados)
  | 'sinal-noturno'
  | 'cristal-fortaleza'
  | 'pulso-velocista'
  | 'mandala-arcana'
  | 'protocolo-mutante'
  | 'reator-tatico'
  | 'manto-simbionte'
  | 'decreto-cosmico'
  | 'juramento-abissal'
  | 'codigo-penumbra'
  // +20 Expansão Geek
  | 'ecos-da-torre'
  | 'codigo-oraculo'
  | 'veredito-escarlate'
  | 'selo-krypton'
  | 'brilho-arauto'
  | 'pulso-nova'
  | 'rastro-cinetico'
  | 'salto-quantico'
  | 'telemetria-titanio'
  | 'escudo-colosso'
  | 'link-orbital'
  | 'sutra-astral'
  | 'fenda-espelho'
  | 'pacto-faltine'
  | 'veneno-abissal'
  | 'furia-carmesim'
  | 'cinza-fenix'
  | 'voto-lunar'
  | 'chamado-atlante'
  | 'abismo-das-mares';

export type BannerVariant =
  // 8 originais preservados
  | 'chat-off'
  | 'chat-principal'
  | 'boas-vindas'
  | 'eventos-torneios'
  | 'musica-call'
  | 'sala-gamer'
  | 'galeria-arte'
  | 'cafe-lounge'
  // +7 Greco-Romano
  | 'templo-artemis'
  | 'senado-imperial'
  | 'academia-atena'
  | 'forja-olimpica'
  | 'oraculo-delfos'
  | 'teatro-dioniso'
  | 'panteao-dourado'
  // +8 App Clássico & Fofo
  | 'cantinho-kawaii'
  | 'doceria-sakura'
  | 'clube-gatinhos'
  | 'ceu-de-nuvens'
  | 'radio-lofi'
  | 'festa-pijama'
  | 'jardim-fadas'
  | 'diario-estrelas'
  // +9 Gamer & Tech
  | 'lobby-ranqueada'
  | 'fliperama-retro'
  | 'estacao-cyber'
  | 'hangar-mecha'
  | 'servidor-dev'
  | 'arena-fps'
  | 'camarote-stream'
  | 'laboratorio-ia'
  | 'guilda-mmorpg'
  // +9 Botânico & Oceânico
  | 'santuario-verde'
  | 'recife-atlantida'
  | 'jardim-zen'
  | 'observatorio-solar'
  | 'palacio-gelo'
  | 'enseada-sereias'
  | 'estufa-real'
  | 'vale-outono'
  | 'lago-lotus'
  // +9 Noturno & Gótico
  | 'conselho-meia-noite'
  | 'cripta-hades'
  | 'catedral-rubi-sala'
  | 'torre-alquimia'
  | 'baile-mascaras'
  | 'observatorio-eclipse'
  | 'biblioteca-arcana'
  | 'cla-sombras'
  | 'taverna-misterio'
  // +10 Heróis & Multiverso (preservados)
  | 'distrito-penumbra'
  | 'cidadela-solar'
  | 'corredor-temporal'
  | 'santuario-supremo'
  | 'instituto-omega'
  | 'hangar-mark-vii'
  | 'abismo-simbiotico'
  | 'observatorio-multiversal'
  | 'trono-abissalia'
  | 'beco-redencao'
  // +20 Expansão Geek
  | 'torre-do-morcego'
  | 'central-oraculo'
  | 'distrito-escarlate'
  | 'orbita-krypton'
  | 'observatorio-solar-geek'
  | 'nova-prime'
  | 'pista-velocidade'
  | 'camara-quantica'
  | 'forja-titanio'
  | 'bastiao-colosso'
  | 'estacao-orbital'
  | 'biblioteca-astral'
  | 'dimensao-espelho'
  | 'reino-faltine'
  | 'laboratorio-simbiose'
  | 'cela-carmesim'
  | 'ninho-fenix'
  | 'templo-khonshu'
  | 'muralha-atlante'
  | 'trono-das-mares';

export type StickerVariant =
  // 10 originais preservados
  | 'anfora-imperial'
  | 'coruja-de-atena'
  | 'raio-de-zeus'
  | 'medalha-de-louros'
  | 'coroa-soberana'
  | 'mascote-nuvem'
  | 'lira-dourada'
  | 'selo-aloy'
  | 'controle-arcade'
  | 'pocao-estelar'
  // +4 Greco-Romano
  | 'espada-romana'
  | 'escudo-pretoriano'
  | 'elmo-espartano'
  | 'bussola-imperial'
  // +8 App Clássico & Fofo
  | 'gatinho-kawaii'
  | 'morango-doce'
  | 'coracao-alado'
  | 'estrela-cadente'
  | 'borboleta-cristal'
  | 'xicara-cha'
  | 'bolo-festivo'
  | 'laco-perola'
  // +9 Gamer & Tech
  | 'headset-gamer'
  | 'trofeu-campeao'
  | 'dado-rpg'
  | 'capacete-cyber'
  | 'foguete-estelar'
  | 'diamante-rank'
  | 'microchip-neon'
  | 'espada-pixel'
  | 'escudo-cyber'
  // +10 Botânico & Oceânico
  | 'flor-de-lotus'
  | 'trevo-sorte'
  | 'tridente-ouro'
  | 'concha-perola'
  | 'folha-esmeralda'
  | 'cristal-glacial'
  | 'girassol-sol'
  | 'bambu-zen'
  | 'onda-oceano'
  | 'cogumelo-magico'
  // +9 Noturno & Gótico
  | 'rosa-carmesim'
  | 'lua-crescente'
  | 'morcego-noturno'
  | 'grimorio-antigo'
  | 'cristal-arcano'
  | 'caveira-dourada'
  | 'ampulheta-tempo'
  | 'fenix-chamas'
  | 'olho-oraculo'
  // +10 Heróis & Multiverso (preservados)
  | 'sinal-morcego'
  | 'reator-arco'
  | 'martelo-trovao'
  | 'escudo-estelar'
  | 'olho-arcano'
  | 'anel-esmeralda'
  | 'manopla-reliquias'
  | 'garras-titanio'
  | 'simbionte-olhos'
  | 'laco-verdade'
  // +20 Expansão Geek
  | 'asa-noturna'
  | 'batarang-dourado'
  | 'capacete-escarlate'
  | 'emblema-solar'
  | 'estrela-nova'
  | 'asas-cineticas'
  | 'cronometro-quantico'
  | 'modulo-titanio'
  | 'punho-colosso'
  | 'satelite-arc'
  | 'anel-astral'
  | 'prisma-espelho'
  | 'chama-mistica'
  | 'presa-simbionte'
  | 'lamina-carmesim'
  | 'pena-fenix'
  | 'crescente-lunar'
  | 'lanca-atlante'
  | 'coroa-abissal'
  | 'bussola-multiverso';

export type ProfileBorderVariant =
  // 16 principais
  | 'imperial-laurel'
  | 'olympus-meander'
  | 'gothic-thorns'
  | 'kawaii-pearl'
  | 'cyber-hud'
  | 'botanical-vine'
  | 'geek-vigilante'
  | 'geek-solar'
  | 'geek-speedster'
  | 'geek-arcane'
  | 'geek-omega'
  | 'geek-centurion'
  | 'geek-symbiote'
  | 'geek-infinity'
  | 'geek-abyssal'
  | 'geek-penumbra'
  // +14 novas Bordas de Perfil (Total = 30)
  | 'artemis-silver'
  | 'spartan-bronze'
  | 'sakura-ribbon'
  | 'velvet-cloud'
  | 'synthwave-grid'
  | 'quantum-matrix'
  | 'coral-lagoon'
  | 'glacial-prism'
  | 'crimson-eclipse'
  | 'astral-witch'
  | 'noir-tower'
  | 'krypton-bastion'
  | 'mirror-dimension'
  | 'phoenix-ember';

export type LevelStickerVariant =
  | 'lvl-apolo-99'
  | 'lvl-olimpo-85'
  | 'lvl-artemis-75'
  | 'lvl-esparta-80'
  | 'lvl-imperial-90'
  | 'lvl-sakura-45'
  | 'lvl-kawaii-30'
  | 'lvl-fada-55'
  | 'lvl-perola-65'
  | 'lvl-cyber-88'
  | 'lvl-quantum-92'
  | 'lvl-synth-70'
  | 'lvl-ranked-95'
  | 'lvl-lotus-60'
  | 'lvl-atlante-84'
  | 'lvl-glacial-72'
  | 'lvl-bosque-50'
  | 'lvl-hades-90'
  | 'lvl-eclipse-86'
  | 'lvl-arcano-96'
  | 'lvl-vigilante-95'
  | 'lvl-solar-99'
  | 'lvl-cinetica-88'
  | 'lvl-omega-82'
  | 'lvl-centuriao-94'
  | 'lvl-simbionte-89'
  | 'lvl-infinito-100'
  | 'lvl-fenix-97'
  | 'lvl-lunar-91'
  | 'lvl-penumbra-93';

export interface CatalogItem {
  id: string;
  title: string;
  romanNumeral: string;
  category: CategoryKey;
  niche: NicheKey;
  rarity: Rarity;
  edition: string;
  description: string;
  palette: [string, string, string];
  styleTag: string;
  frameVariant?: FrameVariant;
  bubbleVariant?: BubbleVariant;
  bannerVariant?: BannerVariant;
  stickerVariant?: StickerVariant;
  borderVariant?: ProfileBorderVariant;
  levelStickerVariant?: LevelStickerVariant;
  sampleMessage?: string;
}

export interface CategoryTab {
  key: CategoryKey;
  label: string;
  roman: string;
  description: string;
}

export function toRomanNumeral(num: number): string {
  const table: Array<[number, string]> = [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of table) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out || 'I';
}
