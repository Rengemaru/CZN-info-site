export interface Game {
  id: string;
  title: string;
  description: string;
  genre: string[];
  platform: string[];
  releaseDate: string;
  developer: string;
  publisher: string;
  coverImage: string;
  screenshots: string[];
  rating?: number;
  officialSite?: string;
}

export type Genre = 
  | 'アクション'
  | 'RPG'
  | 'アドベンチャー'
  | 'シミュレーション'
  | 'パズル'
  | 'スポーツ'
  | 'レース'
  | '格闘'
  | 'シューティング'
  | 'ホラー';

export type Platform = 
  | 'PlayStation 5'
  | 'PlayStation 4'
  | 'Nintendo Switch'
  | 'Xbox Series X|S'
  | 'Xbox One'
  | 'PC'
  | 'モバイル';

export type ReleaseDateFilter = 
  | 'all'
  | '1day'
  | '1month'
  | '1year'
  | '10years';

// フィルターオプションの型定義
export interface ReleaseDateFilterOption {
  value: string;
  label: string;
}

export interface FilterOptions {
  genres: string[];
  platforms: string[];
  releaseDateFilters: ReleaseDateFilterOption[];
}