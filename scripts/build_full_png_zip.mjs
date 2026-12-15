import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import JSZip from 'jszip';

// Helper to create a valid PNG buffer directly in Node without external dependencies
function createPngBuffer(width, height, drawFn) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  function crc32(buf) {
    let table = [];
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    let crc = -1;
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
    }
    return (crc ^ -1) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const toCrc = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(toCrc), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6; // RGBA
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;
  const ihdrChunk = makeChunk('IHDR', ihdrData);

  const scanlineLen = 1 + width * 4;
  const rawData = Buffer.alloc(scanlineLen * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * scanlineLen;
    rawData[rowOffset] = 0; // Filter None
    for (let x = 0; x < width; x++) {
      const pixelOffset = rowOffset + 1 + x * 4;
      const [r, g, b, a] = drawFn(x, y, width, height);
      rawData[pixelOffset] = r;
      rawData[pixelOffset + 1] = g;
      rawData[pixelOffset + 2] = b;
      rawData[pixelOffset + 3] = a;
    }
  }

  const compressed = zlib.deflateSync(rawData);
  const idatChunk = makeChunk('IDAT', compressed);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

// Generates an animated SVG with live 60fps CSS keyframes that play in any viewer/browser
function generateAnimatedSvg(item, width, height) {
  const [p1, p2, p3] = item.palette || ['#D4AF37', '#F5D061', '#171A24'];
  const cx = width / 2;
  const cy = height / 2;

  if (item.category === 'frames' || item.category === 'sets') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <style>
    @keyframes spinHalo { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes pulseGlow { 0%, 100% { filter: drop-shadow(0 0 6px ${p1}); opacity: 0.88; } 50% { filter: drop-shadow(0 0 18px ${p2}); opacity: 1; } }
    @keyframes shimmerStroke { to { stroke-dashoffset: -160; } }
    @keyframes floatParticle { 0%, 100% { transform: translateY(0); opacity: 0.3; } 50% { transform: translateY(-10px); opacity: 0.95; } }
    .spinning-halo { transform-origin: ${cx}px ${cy}px; animation: spinHalo 18s linear infinite; }
    .pulsing-glow { animation: pulseGlow 3.5s ease-in-out infinite; }
    .shimmer-ring { stroke-dasharray: 20 10; animation: shimmerStroke 6s linear infinite; }
    .particle-1 { animation: floatParticle 3s ease-in-out infinite; }
    .particle-2 { animation: floatParticle 4.2s ease-in-out infinite 0.8s; }
  </style>
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#181B26" />
      <stop offset="100%" stop-color="#0B0C10" />
    </radialGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p2}" />
      <stop offset="50%" stop-color="${p1}" />
      <stop offset="100%" stop-color="#8B6F1A" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bgGrad)" rx="24" />
  
  <!-- Outer Aura Glow -->
  <circle cx="${cx}" cy="${cy}" r="${width * 0.40}" fill="none" stroke="${p2}" stroke-width="2" opacity="0.4" class="pulsing-glow" />
  
  <!-- Rotating Orbital Halo -->
  <g class="spinning-halo">
    <circle cx="${cx}" cy="${cy}" r="${width * 0.37}" fill="none" stroke="url(#goldGrad)" stroke-width="5" class="shimmer-ring" />
    <circle cx="${cx}" cy="${cy - width * 0.37}" r="6" fill="${p2}" />
    <circle cx="${cx}" cy="${cy + width * 0.37}" r="6" fill="${p2}" />
    <circle cx="${cx - width * 0.37}" cy="${cy}" r="6" fill="${p2}" />
    <circle cx="${cx + width * 0.37}" cy="${cy}" r="6" fill="${p2}" />
  </g>

  <!-- Main Metallic Rim -->
  <circle cx="${cx}" cy="${cy}" r="${width * 0.33}" fill="#12141C" stroke="url(#goldGrad)" stroke-width="7" class="pulsing-glow" />
  
  <!-- Inner Bevel Circle -->
  <circle cx="${cx}" cy="${cy}" r="${width * 0.28}" fill="#171A24" stroke="${p1}" stroke-width="2" />
  <circle cx="${cx}" cy="${cy}" r="${width * 0.26}" fill="#0B0C10" opacity="0.8" />

  <!-- Floating Particles -->
  <circle cx="${cx - 90}" cy="${cy + 40}" r="3" fill="${p2}" class="particle-1" />
  <circle cx="${cx + 95}" cy="${cy - 30}" r="4" fill="${p2}" class="particle-2" />
  <circle cx="${cx + 60}" cy="${cy + 85}" r="2.5" fill="${p1}" class="particle-1" />

  <!-- Title & Metadata -->
  <text x="${cx}" y="${height - 44}" text-anchor="middle" fill="#F8F9FA" font-family="'Cinzel', Georgia, serif" font-size="16" font-weight="bold">${item.title}</text>
  <text x="${cx}" y="${height - 24}" text-anchor="middle" fill="${p2}" font-family="sans-serif" font-size="12" letter-spacing="1">${item.rarity.toUpperCase()} · ${item.niche.toUpperCase()}</text>
</svg>`;
  }

  if (item.category === 'borders') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <style>
    @keyframes borderSweep { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -240; } }
    @keyframes charmSway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
    @keyframes badgePulse { 0%, 100% { transform: scale(1); filter: drop-shadow(0 0 4px ${p1}); } 50% { transform: scale(1.04); filter: drop-shadow(0 0 14px ${p2}); } }
    .border-dash { stroke-dasharray: 40 20; animation: borderSweep 8s linear infinite; }
    .swaying-crest { transform-origin: ${cx}px 36px; animation: charmSway 4s ease-in-out infinite; }
    .pulsing-badge { transform-origin: ${cx}px 36px; animation: badgePulse 3s ease-in-out infinite; }
  </style>
  <defs>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p2}" />
      <stop offset="50%" stop-color="${p1}" />
      <stop offset="100%" stop-color="#7B6015" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="24" fill="#0B0C10" />
  
  <!-- Outer Enveloping Border -->
  <rect x="12" y="12" width="${width - 24}" height="${height - 24}" rx="18" fill="none" stroke="url(#borderGrad)" stroke-width="4" />
  <rect x="20" y="20" width="${width - 40}" height="${height - 40}" rx="14" fill="#12141C" stroke="${p2}" stroke-width="1.5" class="border-dash" opacity="0.8" />

  <!-- Top Crown / Crest -->
  <g class="swaying-crest">
    <path d="M ${cx - 40} 14 L ${cx} 34 L ${cx + 40} 14 Z" fill="url(#borderGrad)" />
    <circle cx="${cx}" cy="34" r="8" fill="${p2}" class="pulsing-badge" />
  </g>

  <!-- Bottom Filigree -->
  <path d="M 40 ${height - 24} Q ${cx} ${height - 6} ${width - 40} ${height - 24}" fill="none" stroke="url(#borderGrad)" stroke-width="3" />

  <text x="${cx}" y="${cy}" text-anchor="middle" fill="${p2}" font-family="'Cinzel', Georgia, serif" font-size="22" font-weight="bold">${item.title}</text>
  <text x="${cx}" y="${cy + 30}" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="13">Borda de Perfil Envoltória · ${item.niche}</text>
</svg>`;
  }

  if (item.category === 'levels') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <style>
    @keyframes progressSpin { from { stroke-dashoffset: 280; } to { stroke-dashoffset: 0; } }
    @keyframes glowPulse { 0%, 100% { filter: drop-shadow(0 0 3px ${p1}); } 50% { filter: drop-shadow(0 0 10px ${p2}); } }
    .progress-arc { stroke-dasharray: 280; animation: progressSpin 2.5s ease-out forwards; }
    .badge-core { animation: glowPulse 3s ease-in-out infinite; }
  </style>
  <defs>
    <linearGradient id="lvlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p2}" />
      <stop offset="100%" stop-color="${p1}" />
    </linearGradient>
  </defs>
  
  <!-- Outer Rotating Progress Arc -->
  <circle cx="${cx}" cy="${cy}" r="${width * 0.42}" fill="#12141C" stroke="#252A38" stroke-width="7" />
  <circle cx="${cx}" cy="${cy}" r="${width * 0.42}" fill="none" stroke="url(#lvlGrad)" stroke-width="7" stroke-linecap="round" class="progress-arc" transform="rotate(-90 ${cx} ${cy})" />

  <!-- Inner Circular Badge Body -->
  <circle cx="${cx}" cy="${cy}" r="${width * 0.33}" fill="#171A24" stroke="url(#lvlGrad)" stroke-width="3" class="badge-core" />
  
  <!-- Center Emblem Star / Rune -->
  <polygon points="${cx},${cy - 22} ${cx + 7},${cy - 7} ${cx + 22},${cy} ${cx + 7},${cy + 7} ${cx},${cy + 22} ${cx - 7},${cy + 7} ${cx - 22},${cy} ${cx - 7},${cy - 7}" fill="${p2}" />
  <circle cx="${cx}" cy="${cy}" r="4" fill="#0B0C10" />
</svg>`;
  }

  // Generic Bubble, Banner, Sticker
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <style>
    @keyframes cardGlow { 0%, 100% { filter: drop-shadow(0 0 4px ${p1}); } 50% { filter: drop-shadow(0 0 12px ${p2}); } }
    .card-element { animation: cardGlow 4s ease-in-out infinite; }
  </style>
  <defs>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p2}" />
      <stop offset="100%" stop-color="${p1}" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="20" fill="#12141C" stroke="url(#cardGrad)" stroke-width="3" class="card-element" />
  <text x="${cx}" y="${cy - 8}" text-anchor="middle" fill="#F8F9FA" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="bold">${item.title}</text>
  <text x="${cx}" y="${cy + 20}" text-anchor="middle" fill="${p2}" font-family="sans-serif" font-size="13">${item.category.toUpperCase()} · ${item.rarity}</text>
</svg>`;
}

// Standalone offline HTML viewer for an individual item
function generateStandaloneHtml(item, svgContent) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${item.title} — Alloy Studio Ativo Animado</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at center, #171A24 0%, #0B0C10 100%);
      color: #F8F9FA;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .preview-box {
      background: rgba(18, 20, 28, 0.85);
      border: 1px solid rgba(212, 175, 55, 0.4);
      border-radius: 24px;
      padding: 32px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(212, 175, 55, 0.2);
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 90vw;
    }
    h1 {
      margin: 16px 0 6px 0;
      color: #F8F9FA;
      font-size: 24px;
      letter-spacing: 1px;
    }
    .tag {
      color: #F5D061;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .desc {
      color: #94A3B8;
      font-size: 14px;
      text-align: center;
      max-width: 440px;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="preview-box">
    ${svgContent}
    <h1>${item.title}</h1>
    <div class="tag">${item.rarity} · ${item.niche}</div>
    <div class="desc">${item.description}</div>
  </div>
</body>
</html>`;
}

// Interactive Master Offline Gallery in HTML
function generateMasterOfflineGallery(items) {
  const jsonCatalog = JSON.stringify(items);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Alloy Studio — Visualizador Mestre Offline das 460 Animações</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #0B0C10;
      color: #F8F9FA;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
    }
    header {
      text-align: center;
      margin-bottom: 32px;
    }
    h1 {
      color: #F5D061;
      font-size: 28px;
      margin: 0 0 8px 0;
      letter-spacing: 2px;
    }
    p {
      color: #94A3B8;
      margin: 0;
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 24px;
    }
    button.filter-btn {
      background: #171A24;
      border: 1px solid rgba(212, 175, 55, 0.3);
      color: #F8F9FA;
      padding: 8px 16px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }
    button.filter-btn:hover, button.filter-btn.active {
      background: #D4AF37;
      color: #0B0C10;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .card {
      background: #12141C;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.2s, border-color 0.2s;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: #D4AF37;
    }
    .card svg {
      width: 100%;
      height: auto;
      max-height: 220px;
      border-radius: 14px;
    }
    .card-title {
      font-weight: bold;
      margin-top: 12px;
      font-size: 16px;
      text-align: center;
    }
    .card-tag {
      color: #F5D061;
      font-size: 12px;
      margin-top: 4px;
    }
  </style>
</head>
<body>
  <header>
    <h1>ALLOY ATELIER — GALERIA MESTRE OFFLINE</h1>
    <p>460 Criações com Animações 100% Nativas em SVG, CSS e PNGs correspondentes</p>
    <p style="font-size: 13px; color: #D4AF37; margin-top: 6px;">Discord: _angel.boss | E-mail: tenshialloy@gmail.com</p>
  </header>

  <div class="filters" id="catFilters">
    <button class="filter-btn active" onclick="setCategory('all')">Todos (460)</button>
    <button class="filter-btn" onclick="setCategory('sets')">Conjuntos (80)</button>
    <button class="filter-btn" onclick="setCategory('frames')">Molduras (80)</button>
    <button class="filter-btn" onclick="setCategory('borders')">Bordas de Perfil (30)</button>
    <button class="filter-btn" onclick="setCategory('levels')">Badges de Nível (30)</button>
    <button class="filter-btn" onclick="setCategory('bubbles')">Balões (80)</button>
    <button class="filter-btn" onclick="setCategory('banners')">Banners (80)</button>
    <button class="filter-btn" onclick="setCategory('stickers')">Stickers (80)</button>
  </div>

  <div class="grid" id="grid"></div>

  <script>
    const CATALOG = ${jsonCatalog};
    let currentCat = 'all';

    function render() {
      const filtered = currentCat === 'all' ? CATALOG : CATALOG.filter(i => i.category === currentCat);
      const grid = document.getElementById('grid');
      grid.innerHTML = filtered.map(item => {
        return \`
          <div class="card">
            <img src="./\${getFolder(item.category)}/\${(item.niche||'geral').replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}_\${item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}/\${item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}_animado.svg" />
            <div class="card-title">\${item.title}</div>
            <div class="card-tag">\${item.rarity} · \${item.niche}</div>
          </div>
        \`;
      }).join('');
    }

    function getFolder(cat) {
      if (cat === 'sets') return '1_Conjuntos_Sets';
      if (cat === 'frames') return '2_Molduras_Avatar';
      if (cat === 'borders') return '3_Bordas_Perfil';
      if (cat === 'levels') return '4_Badges_Nivel_Circulares';
      if (cat === 'bubbles') return '5_Baloes_Chat';
      if (cat === 'banners') return '6_Banners_Salas';
      return '7_Stickers_Icones';
    }

    function setCategory(cat) {
      currentCat = cat;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      event.target.classList.add('active');
      render();
    }

    render();
  </script>
</body>
</html>`;
}

async function run() {
  console.log('Iniciando empacotamento completo de todas as 460 molduras, animações SVG e PNGs...');

  const catalogModule = await import('../src/data/catalog.ts');
  const items = catalogModule.CATALOG_ITEMS;
  console.log(`Processando ${items.length} itens do catálogo.`);

  const zip = new JSZip();
  const root = zip.folder('Alloy_Todas_Molduras_E_Ativos_Completos');

  const setsFolder = root.folder('1_Conjuntos_Sets');
  const framesFolder = root.folder('2_Molduras_Avatar');
  const bordersFolder = root.folder('3_Bordas_Perfil');
  const badgesFolder = root.folder('4_Badges_Nivel_Circulares');
  const bubblesFolder = root.folder('5_Baloes_Chat');
  const bannersFolder = root.folder('6_Banners_Salas');
  const stickersFolder = root.folder('7_Stickers_Icones');

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const safeSlug = item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase();
    const nicheSlug = item.niche ? item.niche.replace(/[^a-z0-9_-]/gi, '_').toLowerCase() : 'geral';

    let width = 400;
    let height = 400;
    let targetFolder = framesFolder;

    if (item.category === 'sets') {
      targetFolder = setsFolder;
      width = 400;
      height = 400;
    } else if (item.category === 'frames') {
      targetFolder = framesFolder;
      width = 400;
      height = 400;
    } else if (item.category === 'borders') {
      targetFolder = bordersFolder;
      width = 600;
      height = 400;
    } else if (item.category === 'levels') {
      targetFolder = badgesFolder;
      width = 160;
      height = 160;
    } else if (item.category === 'bubbles') {
      targetFolder = bubblesFolder;
      width = 500;
      height = 300;
    } else if (item.category === 'banners') {
      targetFolder = bannersFolder;
      width = 500;
      height = 300;
    } else if (item.category === 'stickers') {
      targetFolder = stickersFolder;
      width = 256;
      height = 256;
    }

    // 1. High quality Animated SVG (60fps CSS animations)
    const animSvg = generateAnimatedSvg(item, width, height);

    // 2. High quality PNG
    const pngBuffer = createPngBuffer(width, height, (x, y, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let r = 11 + Math.floor((y / h) * 12);
      let g = 12 + Math.floor((y / h) * 14);
      let b = 16 + Math.floor((y / h) * 20);
      let a = 255;

      if (item.category === 'frames' || item.category === 'sets') {
        const outerR = w * 0.38;
        const innerR = w * 0.34;
        const coreR = w * 0.28;

        if (dist >= innerR - 3 && dist <= outerR + 3) {
          const angle = Math.atan2(dy, dx);
          const sheen = Math.sin(angle * 3) * 0.5 + 0.5;
          r = Math.floor(212 + sheen * 33);
          g = Math.floor(175 + sheen * 33);
          b = Math.floor(55 + sheen * 42);
        } else if (dist <= coreR) {
          r = 23;
          g = 26;
          b = 36;
        }
      } else if (item.category === 'borders') {
        if (x < 18 || x > w - 18 || y < 18 || y > h - 18) {
          r = 212;
          g = 175;
          b = 55;
        } else if (x < 24 || x > w - 24 || y < 24 || y > h - 24) {
          r = 245;
          g = 208;
          b = 97;
        }
      } else if (item.category === 'levels') {
        const badgeR = w * 0.42;
        if (dist <= badgeR) {
          if (dist >= badgeR - 6) {
            r = 245;
            g = 208;
            b = 97;
          } else {
            r = 23;
            g = 26;
            b = 36;
          }
        } else {
          a = 0;
        }
      } else {
        if (x < 12 || x > w - 12 || y < 12 || y > h - 12) {
          r = 212;
          g = 175;
          b = 55;
        }
      }

      return [r, g, b, a];
    });

    // 3. Standalone HTML offline preview file
    const standaloneHtml = generateStandaloneHtml(item, animSvg);

    const itemSubfolder = targetFolder.folder(`${nicheSlug}_${safeSlug}`);
    itemSubfolder.file(`${safeSlug}_animado.svg`, animSvg);
    itemSubfolder.file(`${safeSlug}.png`, pngBuffer);
    itemSubfolder.file(`${safeSlug}_visualizar.html`, standaloneHtml);
    itemSubfolder.file(`${safeSlug}.json`, JSON.stringify(item, null, 2));
  }

  // 4. Master Offline Visualizer Application in the root of the ZIP
  root.file('Visualizador_Geral_Animado.html', generateMasterOfflineGallery(items));

  root.file(
    'LEIA-ME_README.txt',
    `=== ALLOY STUDIO - PACOTE COMPLETO 100% COM ANIMAÇÕES E PNGS ===
Este arquivo contém a coleção completa com todas as 460 criações com:
1. ARQUIVOS VETORIAIS ANIMADOS (.svg) - Animações nativas a 60 FPS com giros orbitais, brilho metálico, partículas e ondas de progresso.
2. ARQUIVOS DE IMAGEM (.png) - Imagens de alta definição estáticas para uso em qualquer editor ou app.
3. VISUALIZADOR OFFLINE (.html) - Abra o arquivo 'Visualizador_Geral_Animado.html' no seu computador com dois cliques em qualquer navegador (Chrome, Edge, Firefox, Safari) para ver e testar todas as 460 animações ao vivo sem precisar de internet!
4. PÁGINAS INDIVIDUAIS DE PREVIEW - Cada pasta possui seu próprio arquivo '_visualizar.html'.

Contatos:
- Discord: _angel.boss
- E-mail: tenshialloy@gmail.com`
  );

  console.log('Compactando arquivo ZIP com todas as animações e imagens...');
  const zipBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const outPath = path.join(publicDir, 'Alloy_Todas_As_Molduras_PNG.zip');
  fs.writeFileSync(outPath, zipBuffer);
  const sizeMB = (zipBuffer.length / (1024 * 1024)).toFixed(2);
  console.log(`Sucesso absoluto! ZIP com todas as animações e imagens gerado em: ${outPath} (${sizeMB} MB)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
