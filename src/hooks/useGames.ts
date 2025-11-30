import { useState, useMemo } from 'react';
import type { Game } from '../types/game';
import gamesData from '../data/games.json';

export const useGames = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const games: Game[] = gamesData as Game[];

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesGenre =
        selectedGenre === 'all' || game.genre.includes(selectedGenre);
      const matchesPlatform =
        selectedPlatform === 'all' || game.platform.includes(selectedPlatform);

      return matchesSearch && matchesGenre && matchesPlatform;
    });
  }, [games, searchQuery, selectedGenre, selectedPlatform]);

  return {
    games,
    filteredGames,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedPlatform,
    setSelectedPlatform,
  };
};