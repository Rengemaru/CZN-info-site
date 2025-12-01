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
  | 'その他';

export type Platform = 
  | 'PlayStation 5'
  | 'PlayStation 4'
  | 'Nintendo Switch'
  | 'Xbox Series X|S'
  | 'PC'
  | 'モバイル';

export type ReleaseDateFilter = 
  | 'all'
  | '1day'
  | '1month'
  | '1year'
  | '10years';