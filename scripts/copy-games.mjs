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

// Validate Miim Bil Bakalım Next.js static export under games/miim-bil-bakalim/.
const memeDir = path.join(gamesDir, 'miim-bil-bakalim');
const memeIndex = path.join(memeDir, 'index.html');
const memeLobbyIndex = path.join(memeDir, 'lobby', 'index.html');
const MEME_EXPECTED_PREFIX = '/games/miim-bil-bakalim/_next/static/';
await assertFile(memeIndex, `Missing ${memeIndex}. The Miim Bil Bakalım static export must exist under games/miim-bil-bakalim/.`);
await assertFile(memeLobbyIndex, `Missing ${memeLobbyIndex}. The Miim Bil Bakalım lobby export must exist under games/miim-bil-bakalim/lobby/.`);

const memeHtml = await readFile(memeIndex, 'utf8');
if (!memeHtml.includes(MEME_EXPECTED_PREFIX)) {
  throw new Error(`games/miim-bil-bakalim/index.html must reference ${MEME_EXPECTED_PREFIX} assets. Rebuild with NEXT_PUBLIC_BASE_PATH=/games/miim-bil-bakalim.`);
}
const memeReferencedAssets = [...memeHtml.matchAll(/\/games\/miim-bil-bakalim\/_next\/static\/([^"'?\s<>\\]+)/g)].map((m) => m[1]);
if (memeReferencedAssets.length === 0) {
  throw new Error('games/miim-bil-bakalim/index.html references no concrete assets under /games/miim-bil-bakalim/_next/static/.');
}
const memeStaticDir = path.join(memeDir, '_next', 'static');
for (const relAsset of memeReferencedAssets) {
  await assertFile(
    path.join(memeStaticDir, relAsset),
    `Asset "${MEME_EXPECTED_PREFIX}${relAsset}" referenced by games/miim-bil-bakalim/index.html is missing from games/miim-bil-bakalim/_next/static/.`,
  );
}

async function scanNoLocalhost(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await scanNoLocalhost(full);
    } else if (/\.(html|js|css|txt)$/i.test(entry.name)) {
      const content = await readFile(full, 'utf8');
      if (content.includes('localhost:2567') || content.includes('localhost:3000')) {
        throw new Error(`${path.relative(root, full)} still references localhost. Rebuild Miim Bil Bakalım with production env vars.`);
      }
    }
  }
}
await scanNoLocalhost(memeDir);

// Validate the Big Sphere.io Vite build under games/big-sphere/.
const bigSphereDir = path.join(gamesDir, 'big-sphere');
const bigSphereIndex = path.join(bigSphereDir, 'index.html');
await assertFile(bigSphereIndex, `Missing ${bigSphereIndex}. The Big Sphere.io build must exist under games/big-sphere/.`);
const bigSphereAssets = [...(await readFile(bigSphereIndex, 'utf8')).matchAll(/\/games\/big-sphere\/(assets\/[^"'?\s<>]+)/g)].map((m) => m[1]);
if (bigSphereAssets.length === 0) {
  throw new Error('games/big-sphere/index.html must reference /games/big-sphere/assets/. Rebuild with VITE_BASE_PATH=/games/big-sphere/.');
}
for (const relAsset of bigSphereAssets) {
  await assertFile(path.join(bigSphereDir, relAsset), `Asset "${relAsset}" referenced by games/big-sphere/index.html is missing.`);
}
const bigSphereEntry = bigSphereAssets.find((asset) => /\/index-[^/]+\.js$/.test(asset));
if (!bigSphereEntry || !(await readFile(path.join(bigSphereDir, bigSphereEntry), 'utf8')).includes('wss://game-api.wolfscatt.com/big-sphere')) {
  throw new Error('games/big-sphere/ was not built for the production server. Rebuild it with client/.env.production.');
}

// Validate the UNLOCK Three.js Vite build under games/unlock/.
const unlockDir = path.join(gamesDir, 'unlock');
const unlockIndex = path.join(unlockDir, 'index.html');
const unlockFavicon = path.join(unlockDir, 'favicon.svg');
await assertFile(unlockIndex, `Missing ${unlockIndex}. The UNLOCK build must exist under games/unlock/.`);
await assertFile(unlockFavicon, `Missing ${unlockFavicon}. Ensure games/unlock/favicon.svg is present.`);
const unlockHtml = await readFile(unlockIndex, 'utf8');
if (unlockHtml.includes('href="./favicon.svg"') || !unlockHtml.includes('href="/games/unlock/favicon.svg"')) {
  throw new Error('games/unlock/index.html must reference /games/unlock/favicon.svg. Rebuild UNLOCK with VITE_BASE_PATH=/games/unlock/.');
}
const unlockAssets = [...unlockHtml.matchAll(/\/games\/unlock\/(assets\/[^"'?\s<>]+)/g)].map((m) => m[1]);
if (unlockAssets.length < 2) {
  throw new Error('games/unlock/index.html must reference /games/unlock/assets/. Rebuild UNLOCK with VITE_BASE_PATH=/games/unlock/.');
}
for (const relAsset of unlockAssets) {
  await assertFile(path.join(unlockDir, relAsset), `Asset "${relAsset}" referenced by games/unlock/index.html is missing.`);
}
for (const file of (await readdir(path.join(unlockDir, 'assets'))).filter((f) => /\.(js|css)$/i.test(f))) {
  const assetContent = await readFile(path.join(unlockDir, 'assets', file), 'utf8');
  if (/__UNLOCK_DEBUG__/.test(assetContent) || /\b(?:https?|wss?):\/\/(?:localhost|127\.0\.0\.1)\b/i.test(assetContent)) {
    throw new Error(`games/unlock/assets/${file} contains forbidden debug or localhost references. Rebuild UNLOCK for production.`);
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
