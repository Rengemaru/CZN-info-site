import React from 'react';

interface FilterBarProps {
  selectedGenre: string;
  selectedPlatform: string;
  selectedReleaseDateFilter: string;
  onGenreChange: (genre: string) => void;
  onPlatformChange: (platform: string) => void;
  onReleaseDateFilterChange: (filter: string) => void;
}

const genres = [
  'all',
  'アクション',
  'RPG',
  'アドベンチャー',
  'シミュレーション',
  'パズル',
  'スポーツ',
];

const platforms = [
  'all',
  'PlayStation 5',
  'PlayStation 4',
  'Nintendo Switch',
  'Xbox Series X|S',
  'PC',
];

const releaseDateFilters = [
  { value: 'all', label: 'すべて' },
  { value: '1day', label: '1日以内' },
  { value: '1month', label: '1ヶ月以内' },
  { value: '1year', label: '1年以内' },
  { value: '10years', label: '10年以内' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedGenre,
  selectedPlatform,
  selectedReleaseDateFilter,
  onGenreChange,
  onPlatformChange,
  onReleaseDateFilterChange,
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
          {genres.slice(1).map((genre) => (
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
          {platforms.slice(1).map((platform) => (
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
          {releaseDateFilters.map((filter) => (
            <option key={filter.value} value={filter.value}>
              {filter.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};