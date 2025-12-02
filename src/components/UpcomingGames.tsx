import React from 'react';
import { Link } from 'react-router-dom';
import type { Game } from '../types/game';
import { getTimeSinceRelease } from '../utils/dateUtils';

interface UpcomingGamesProps {
  games: Game[];
}

export const UpcomingGames: React.FC<UpcomingGamesProps> = ({ games }) => {
  if (games.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          発売予定のゲーム
        </h2>
        <p className="text-gray-500">現在、発売予定のゲームはありません</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
        <span className="mr-2">🎮</span>
        発売予定のゲーム (上位5件)
      </h2>
      <div className="space-y-4">
        {games.map((game, index) => {
          const timeUntilRelease = getTimeSinceRelease(game.releaseDate);
          
          return (
            <Link
              key={game.id}
              to={`/game/${game.id}`}
              className="block hover:bg-gray-50 p-4 rounded-lg transition-colors border border-gray-200"
            >
              <div className="flex items-start gap-4">
                {/* 順位バッジ */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* カバー画像 */}
                <div className="flex-shrink-0">
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-16 h-24 object-cover rounded"
                  />
                </div>

                {/* ゲーム情報 */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-800 mb-1 truncate">
                    {game.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-2">
                    {game.genre.slice(0, 2).map((g) => (
                      <span
                        key={g}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-600 mb-1">
                    {game.developer}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      発売日: {new Date(game.releaseDate).toLocaleDateString('ja-JP')}
                    </span>
                    <span className="text-sm font-semibold text-orange-600">
                      {timeUntilRelease}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};