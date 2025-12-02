import React from 'react';
import { useGames } from '../hooks/useGames';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { GameList } from '../components/GameList';
import { UpcomingGames } from '../components/UpcomingGames';

export const Home: React.FC = () => {
  const {
    filteredGames,
    upcomingGames,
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
  } = useGames();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          ゲーム情報データベース
        </h1>

        {/* 発売予定のゲーム */}
        {upcomingGames.length > 0 && (
          <div className="mb-8">
            <UpcomingGames games={upcomingGames} />
          </div>
        )}

        <div className="mb-8 flex justify-center">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <FilterBar
          selectedGenre={selectedGenre}
          selectedPlatform={selectedPlatform}
          selectedReleaseDateFilter={selectedReleaseDateFilter}
          selectedPublisher={selectedPublisher}
          publishers={publishers}
          onGenreChange={setSelectedGenre}
          onPlatformChange={setSelectedPlatform}
          onReleaseDateFilterChange={setSelectedReleaseDateFilter}
          onPublisherChange={setSelectedPublisher}
        />

        <div className="mb-4">
          <p className="text-gray-600">
            {filteredGames.length}件のゲームが見つかりました
          </p>
        </div>

        <GameList games={filteredGames} />
      </div>
    </div>
  );
};