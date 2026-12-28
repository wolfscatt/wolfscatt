import schlangeArtwork from '@/assets/schlange.svg';
import bigSphereArtwork from '@/assets/big-sphere.svg';
import miimBilBakalimArtwork from '@/assets/miim-bil-bakalim.svg';
import unlockArtwork from '@/assets/unlock.svg';

export interface Game {
  title: string;
  category: string;
  description: string;
  /** Public URL of the playable game. These are plain anchors, not
   *  React Router routes: each game is a standalone static build
   *  served from its own directory (e.g. /games/schlange/). */
  href: string;
  artwork: string;
  artworkAlt: string;
}

/** Add future games here; the listing page renders one card per entry. */
export const games: Game[] = [
  {
    title: 'Schlange.io',
    category: 'Multiplayer Browser Game',
    description: 'A real-time multiplayer snake survival game.',
    href: '/games/schlange/',
    artwork: schlangeArtwork,
    artworkAlt: 'Schlange.io gameplay artwork',
  },
  {
    title: 'Miim Bil Bakalım',
    category: 'Multiplayer Trivia',
    description: 'Real-time multiplayer meme and culture trivia rooms with live scoring.',
    href: '/games/miim-bil-bakalim/',
    artwork: miimBilBakalimArtwork,
    artworkAlt: 'Miim Bil Bakalım gameplay artwork',
  },
  {
    title: 'Big Sphere.io',
    category: 'Multiplayer Browser Game',
    description: 'A real-time arena where you eat smaller spheres, outrun bigger ones and climb the leaderboard.',
    href: '/games/big-sphere/',
    artwork: bigSphereArtwork,
    artworkAlt: 'Big Sphere.io gameplay artwork',
  },
  {
    title: 'UNLOCK',
    category: 'Puzzle',
    description: 'A 3D mechanical puzzle game with 100 levels and five different lock mechanics.',
    href: '/games/unlock/',
    artwork: unlockArtwork,
    artworkAlt: 'UNLOCK 3D mechanical puzzle artwork',
  },
];
