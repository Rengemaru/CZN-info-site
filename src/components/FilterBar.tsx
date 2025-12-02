import React from 'react';
import filterOptionsData from '../data/filterOptions.json';
import type { FilterOptions } from '../types/game';

interface FilterBarProps {
  selectedGenre: string;
  selectedPlatform: string;
  selectedReleaseDateFilter: string;
  selectedPublisher: string;
  publishers: string[];
  onGenreChange: (genre: string) => void;
  onPlatformChange: (platform: string) => void;
  onReleaseDateFilterChange: (filter: string) => void;
  onPublisherChange: (publisher: string) => void;
}

// JSONデータを型付き変数に代入
const filterOptions: FilterOptions = filterOptionsData as FilterOptions;

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedGenre,
  selectedPlatform,
  selectedReleaseDateFilter,
  selectedPublisher,
  publishers,
  onGenreChange,
  onPlatformChange,
  onReleaseDateFilterChange,
  onPublisherChange,
}) => {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ジャンル
        </label>
        <select
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">すべて</option>
          {filterOptions.genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          プラットフォーム
        </label>
        <select
          value={selectedPlatform}
          onChange={(e) => onPlatformChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">すべて</option>
          {filterOptions.platforms.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          発売日
        </label>
        <select
          value={selectedReleaseDateFilter}
          onChange={(e) => onReleaseDateFilterChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {filterOptions.releaseDateFilters.map((filter) => (
            <option key={filter.value} value={filter.value}>
              {filter.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          発売元
        </label>
        <select
          value={selectedPublisher}
          onChange={(e) => onPublisherChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {publishers.map((publisher) => (
            <option key={publisher} value={publisher}>
              {publisher === 'all' ? 'すべて' : publisher}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};