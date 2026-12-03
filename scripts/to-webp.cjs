const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const SRC = 'public/images';
const OUT = 'public/images';

const jobs = [
  { file: 'logo.png', maxW: 240, quality: 85 },
  { file: 'hero.jpeg', maxW: 1200, quality: 80 },
  { file: 'hero-1.jpeg', maxW: 1200, quality: 80 },
  { file: 'hero-2.jpeg', maxW: 1200, quality: 80 },
  { file: 'hero-3.jpeg', maxW: 1200, quality: 80 },
  { file: 'hero-4.jpeg', maxW: 1200, quality: 80 },
  { file: 'hero-5.jpeg', maxW: 1200, quality: 80 },
];

(async () => {
  for (const j of jobs) {
    const src = path.join(SRC, j.file);
    const meta = await sharp(src).metadata();
    const w = Math.min(meta.width, j.maxW);
    const h = Math.round((meta.height / meta.width) * w);
    const base = j.file.replace(/\.(jpe?g|png)$/i, '');
    let quality = j.quality;
    let out = path.join(OUT, base + '.webp');
    for (let attempt = 0; attempt < 5; attempt++) {
      await sharp(src).resize({ width: w }).webp({ quality }).toFile(out);
      const size = fs.statSync(out).size;
      console.log(`${base}.webp  ${w}x${h}  q${quality}  ${(size / 1024).toFixed(1)} kB`);
      if (size < 95 * 1024) break;
      quality -= 10;
    }
  }
})();
