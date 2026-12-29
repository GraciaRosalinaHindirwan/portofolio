import chokidar from 'chokidar';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Pantau seluruh folder src/assets beserta sub-foldernya
const TARGET_DIR = 'src/assets';

chokidar
  .watch(TARGET_DIR, { ignoreInitial: false })
  .on('add', async (filePath) => {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext)) return;

    const webpPath = filePath.replace(/\.(png|jpe?g)$/i, '.webp');

    try {
      await sharp(filePath)
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(webpPath);

      fs.unlinkSync(filePath);
      console.log(`Converted to WebP: ${path.basename(webpPath)}`);
    } catch (err) {
      console.error('Gagal convert:', err);
    }
  });
