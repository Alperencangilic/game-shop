// Local copies of the demo product images (client/public/images/), so the store looks right offline.
// scripts/download-images.js fills the folder; seed.js calls productImageUrl() for each demo product.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const IMAGES_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'client', 'public', 'images');

// "Baldur's Gate 3" + ".../header.jpg" -> "baldur-s-gate-3.jpg"
export function imageFileName(product) {
  const slug = product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ext = /\.(jpe?g|png|webp|gif|svg)$/i.exec(new URL(product.imageUrl).pathname)?.[1].toLowerCase() ?? 'jpg';
  return `${slug}.${ext}`;
}

// The local file when it was downloaded, otherwise the original internet address
export function productImageUrl(product) {
  const fileName = imageFileName(product);
  return fs.existsSync(path.join(IMAGES_DIR, fileName)) ? `/images/${fileName}` : product.imageUrl;
}
