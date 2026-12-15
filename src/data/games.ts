import schlangeArtwork from '@/assets/schlange.svg';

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
];
