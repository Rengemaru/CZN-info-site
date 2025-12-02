import { useState, useMemo } from 'react';
import type { Game } from '../types/game';
import { isReleasedWithinPeriod, getUpcomingGames } from '../utils/dateUtils';
import gamesData from '../data/games.json';

export const useGames = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedReleaseDateFilter, setSelectedReleaseDateFilter] = useState<string>('all');
  const [selectedPublisher, setSelectedPublisher] = useState<string>('all');

  const games: Game[] = gamesData as Game[];

  const publishers = useMemo(() => {
    const uniquePublishers = Array.from(
      new Set(games.map((game) => game.publisher))
    ).sort();
    return ['all', ...uniquePublishers];
  }, [games]);

  // 発売予定のゲーム (上位5件)
  const upcomingGames = useMemo(() => {
    return getUpcomingGames(games, 5);
  }, [games]);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesGenre =
        selectedGenre === 'all' || game.genre.includes(selectedGenre);
      const matchesPlatform =
        selectedPlatform === 'all' || game.platform.includes(selectedPlatform);
      const matchesReleaseDate = isReleasedWithinPeriod(
        game.releaseDate,
        selectedReleaseDateFilter
      );
      const matchesPublisher =
        selectedPublisher === 'all' || game.publisher === selectedPublisher;

      return matchesSearch && matchesGenre && matchesPlatform && matchesReleaseDate && matchesPublisher;
    });
  }, [games, searchQuery, selectedGenre, selectedPlatform, selectedReleaseDateFilter, selectedPublisher]);

  return {
    games,
    filteredGames,
    upcomingGames,  // 追加
    publishers,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedPlatform,
    setSelectedPlatform,
    selectedReleaseDateFilter,
    setSelectedReleaseDateFilter,
    selectedPublisher,
    setSelectedPublisher,
  };
};