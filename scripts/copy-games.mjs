// Post-build step: assemble the published site in dist/.
//
// The Vite build only produces the main SPA. The playable game builds
// live in games/<slug>/ in this repo and must be published next to the
// SPA so that /games/schlange/ serves the real game. This runs via the
// "postbuild" npm hook after every `vite build`.
import { cp, readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const gamesDir = path.join(root, 'games');
const schlangeIndex = path.join(gamesDir, 'schlange', 'index.html');
const EXPECTED_ASSET_PREFIX = '/games/schlange/assets/';

async function assertFile(filePath, message) {
  try {
    await stat(filePath);
  } catch {
    throw new Error(message);
  }
}

const distIndex = path.join(distDir, 'index.html');
await assertFile(distIndex, `Missing ${distIndex}. Run "npm run build" first.`);
await assertFile(schlangeIndex, `Missing ${schlangeIndex}. The Schlange.io build must exist under games/schlange/.`);

const schlangeHtml = await readFile(schlangeIndex, 'utf8');
if (schlangeHtml.includes('/oyunlar/')) {
  throw new Error('games/schlange/index.html still references the legacy /oyunlar/ base path. Rebuild Schlange with VITE_BASE_PATH=/games/schlange/.');
}
if (!schlangeHtml.includes(EXPECTED_ASSET_PREFIX)) {
  throw new Error(`games/schlange/index.html must reference ${EXPECTED_ASSET_PREFIX} assets. Rebuild Schlange with VITE_BASE_PATH=/games/schlange/.`);
}

// The referenced entry bundle must exist on disk, and no JS asset may
// still carry the legacy base (Vite embeds the base in the preload
// helper inside the entry chunk, not just in index.html).
const referencedAssets = [...schlangeHtml.matchAll(/\/games\/schlange\/assets\/([^"'?\s<>]+)/g)].map((m) => m[1]);
if (referencedAssets.length === 0) {
  throw new Error('games/schlange/index.html references no concrete assets under /games/schlange/assets/.');
}
const schlangeAssetsDir = path.join(gamesDir, 'schlange', 'assets');
for (const relAsset of referencedAssets) {
  await assertFile(
    path.join(schlangeAssetsDir, relAsset),
    `Asset "${EXPECTED_ASSET_PREFIX}${relAsset}" referenced by games/schlange/index.html is missing from games/schlange/assets/.`,
  );
}
for (const file of (await readdir(schlangeAssetsDir)).filter((f) => f.endsWith('.js'))) {
  const js = await readFile(path.join(schlangeAssetsDir, file), 'utf8');
  if (js.includes('/oyunlar/')) {
    throw new Error(`games/schlange/assets/${file} still references the legacy /oyunlar/ base path. Rebuild Schlange with VITE_BASE_PATH=/games/schlange/.`);
  }
}

await cp(gamesDir, path.join(distDir, 'games'), { recursive: true });

// /games/ is served by the main SPA; publish a real index.html there so
// direct navigation and refresh return HTTP 200 on GitHub Pages.
await cp(distIndex, path.join(distDir, 'games', 'index.html'));

// SPA fallback for the remaining client-side routes on GitHub Pages.
await cp(distIndex, path.join(distDir, '404.html'));

// The custom domain file lives at the repo root; Vite only copies
// public/, so publish it explicitly.
const cnameSource = path.join(root, 'CNAME');
try {
  await stat(cnameSource);
  await cp(cnameSource, path.join(distDir, 'CNAME'));
} catch (error) {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
    console.warn('[copy-games] No CNAME at repo root; skipping.');
  } else {
    throw error;
  }
}

console.log('[copy-games] Published games/ into dist/games/, SPA fallback (404.html), and CNAME.');
