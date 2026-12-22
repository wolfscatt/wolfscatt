import schlangeArtwork from '@/assets/schlange.svg';
import memeBilBakalimArtwork from '@/assets/meme-bil-bakalim.svg';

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
    title: 'Meme Bil Bakalım',
    category: 'Multiplayer Trivia',
    description: 'Real-time multiplayer meme and culture trivia rooms with live scoring.',
    href: '/games/meme-bil-bakalim/',
    artwork: memeBilBakalimArtwork,
    artworkAlt: 'Meme Bil Bakalım gameplay artwork',
  },
];
