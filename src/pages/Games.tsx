import { ArrowRight, Gamepad2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { games } from '@/data/games';

const Games = () => {
  return (
    <div className="min-h-screen bg-background gradient-hero">
      <Navbar />
      <main className="container mx-auto px-4 pt-36 pb-24 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-glow">
            Games
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browser games you can play instantly — pick a card and jump straight in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {games.map((game, index) => (
            <a
              key={game.href}
              href={game.href}
              className="group glass-morphism rounded-xl overflow-hidden border-primary/20 hover-glow animate-fade-in block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={game.artwork}
                  alt={game.artworkAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary border border-primary/30 rounded-full px-3 py-1 mb-4">
                  <Gamepad2 size={14} />
                  {game.category}
                </span>
                <h2 className="font-display text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                  {game.title}
                </h2>
                <p className="text-muted-foreground mb-5">{game.description}</p>
                <span className="inline-flex items-center gap-2 text-primary font-medium">
                  Play now
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Games;
