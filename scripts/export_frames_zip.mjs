import fs from 'fs';
import path from 'path';

// Script to organize and pack catalog assets into structured folders for ZIP export
const outputDir = path.resolve('dist/alloy-assets-export');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'frames'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'sets'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'bubbles'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'banners'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'stickers'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'borders'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'levels'), { recursive: true });
}

console.log('Alloy Atelier asset export structure generated successfully at:', outputDir);
