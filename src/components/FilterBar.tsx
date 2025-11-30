import React from 'react';

interface FilterBarProps {
  selectedGenre: string;
  selectedPlatform: string;
  onGenreChange: (genre: string) => void;
  onPlatformChange: (platform: string) => void;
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
  'mobile',
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedGenre,
  selectedPlatform,
  onGenreChange,
  onPlatformChange,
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
    </div>
  );
};