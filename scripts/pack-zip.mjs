import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

const rootDir = process.cwd();
const outputFile = path.join(rootDir, 'alloy-atelier-portfolio.zip');

const EXCLUDE_DIRS = new Set([
  'node_modules',
  'dist',
  '.git',
  '.playwright-cli',
  '.vite',
]);

const EXCLUDE_FILES = new Set([
  'alloy-atelier-portfolio.zip',
  'bun.lock',
  '.DS_Store',
]);

async function addDirectoryToZip(zip, currentDir, relativePath = '') {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    const relPath = relativePath ? `${relativePath}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) {
        continue;
      }
      const subZip = zip.folder(entry.name);
      await addDirectoryToZip(subZip, fullPath, relPath);
    } else if (entry.isFile()) {
      if (EXCLUDE_FILES.has(entry.name)) {
        continue;
      }
      const fileData = fs.readFileSync(fullPath);
      zip.file(entry.name, fileData);
    }
  }
}

async function main() {
  console.log('Criando arquivo ZIP do projeto via JSZip nativo...');
  const zip = new JSZip();

  await addDirectoryToZip(zip, rootDir);

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  fs.writeFileSync(outputFile, buffer);
  const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
  console.log(`Sucesso! Arquivo ZIP gerado: ${outputFile} (${sizeMB} MB)`);
}

main().catch((err) => {
  console.error('Erro ao gerar ZIP:', err);
  process.exit(1);
});
