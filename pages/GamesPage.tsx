
import React from 'react';
import { useAppData } from '../contexts/AppContext';
import GameCard from '../components/GameCard';

const GamesPage: React.FC = () => {
  const { games } = useAppData();

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-4xl font-extrabold text-center mb-4">Our Games</h1>
      <p className="text-lg text-brand-gray text-center max-w-2xl mx-auto mb-12">
        Take a break and have some fun with our collection of addictive browser-based games.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {games.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default GamesPage;
