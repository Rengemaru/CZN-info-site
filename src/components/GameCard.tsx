import React from 'react';
import { Link } from 'react-router-dom';
import type { Game } from '../types/game';
import { getTimeSinceRelease } from '../utils/dateUtils';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const timeSinceRelease = getTimeSinceRelease(game.releaseDate);
  
  return (
    <Link to={`/game/${game.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-64 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2 text-gray-800">
            {game.title}
          </h3>
          <div className="flex flex-wrap gap-2 mb-2">
            {game.genre.map((g) => (
              <span
                key={g}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
              >
                {g}
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-sm mb-2">
            {game.developer}
          </p>
          <p className="text-gray-500 text-sm mb-1">
            発売日: {new Date(game.releaseDate).toLocaleDateString('ja-JP')}
          </p>
          <p className="text-purple-600 text-sm font-medium">
            {timeSinceRelease}
          </p>
          {game.rating && (
            <div className="mt-2 flex items-center">
              <span className="text-yellow-500 text-lg">★</span>
              <span className="ml-1 font-semibold">{game.rating}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};