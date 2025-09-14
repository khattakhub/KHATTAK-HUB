
import React from 'react';
import type { Game } from '../types';
import Button from './Button';

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <div className="bg-brand-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <img className="w-full h-48 object-cover" src={game.imageUrl} alt={game.name} />
      <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
        <h3 className="font-bold text-xl mb-2 text-white group-hover:text-brand-accent transition-colors duration-300">{game.name}</h3>
        <p className="text-brand-gray text-base flex-grow mb-4">{game.description}</p>
        <a href={game.link} target="_blank" rel="noopener noreferrer" className="mt-auto">
          <Button className="w-full">Play Now</Button>
        </a>
      </div>
    </div>
  );
};

export default GameCard;
