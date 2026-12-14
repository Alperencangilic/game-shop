// Downloads every demo product image once into client/public/images/ so the store works without internet.
// Run it on a computer that is online:   npm run images        (from the project root)
// Then commit the new client/public/images/ folder. The seed (server/src/seed.js) uses a local file
// when it exists and falls back to the internet address when it does not.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { PRODUCTS } from '../src/seedData.js';
import { imageFileName, IMAGES_DIR } from '../src/images.js';

const serverDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dbFile = path.join(serverDir, 'data', 'store.db');

fs.mkdirSync(IMAGES_DIR, { recursive: true });

let ok = 0;
const failed = [];
for (const product of PRODUCTS) {
  const fileName = imageFileName(product);
  const target = path.join(IMAGES_DIR, fileName);
  if (fs.existsSync(target)) {
    ok += 1;
    continue; // already downloaded earlier
  }
  try {
    // Wikimedia refuses requests without a User-Agent
    const res = await fetch(product.imageUrl, { headers: { 'User-Agent': 'GameShop-CENG475/1.0 (student project)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()));
    ok += 1;
    console.log(`  ✓ ${fileName}`);
  } catch (err) {
    failed.push(`${product.title} (${err.message})`);
  }
}

console.log(`\n${ok} of ${PRODUCTS.length} images are in client/public/images/`);
if (failed.length) console.log(`Could not download:\n  - ${failed.join('\n  - ')}\nRun the command again to retry.`);

// If the database already exists, point its rows to the local files so no reset is needed
if (fs.existsSync(dbFile)) {
  const db = new Database(dbFile);
  const update = db.prepare('UPDATE games SET image_url = ? WHERE image_url = ?');
  let changed = 0;
  for (const product of PRODUCTS) {
    if (fs.existsSync(path.join(IMAGES_DIR, imageFileName(product)))) {
      changed += update.run(`/images/${imageFileName(product)}`, product.imageUrl).changes;
    }
  }
  db.close();
  console.log(`Database updated: ${changed} products now use the local image.`);
}
