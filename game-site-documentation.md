# ゲーム情報サイト 技術ドキュメント

## プロジェクト概要

React + TypeScript + TailwindCSSで構築したゲーム情報表示サイト。
データはJSONファイルで管理し、検索・フィルタリング・詳細表示機能を実装。

---

## 技術スタック

- **React 18** (TypeScript)
- **TailwindCSS 3** (スタイリング)
- **Vite** (ビルドツール)
- **React Router DOM** (ルーティング)

---

## プロジェクト構造

```
game-info-site/
├── src/
│   ├── components/          # 再利用可能なUIコンポーネント
│   │   ├── GameCard.tsx     # ゲームカード表示
│   │   ├── GameList.tsx     # ゲームリスト表示
│   │   ├── FilterBar.tsx    # フィルター機能
│   │   └── SearchBar.tsx    # 検索機能
│   ├── pages/               # ページコンポーネント
│   │   ├── Home.tsx         # トップページ
│   │   └── GameDetailPage.tsx # ゲーム詳細ページ
│   ├── hooks/
│   │   └── useGames.ts      # ゲームデータ管理フック
│   ├── types/
│   │   └── game.ts          # 型定義
│   ├── data/
│   │   └── games.json       # ゲームデータ
│   ├── utils/
│   │   └── dateUtils.ts     # 日付計算ユーティリティ
│   ├── App.tsx              # ルーティング設定
│   ├── main.tsx             # エントリーポイント
│   └── index.css            # グローバルCSS
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 型定義 (src/types/game.ts)

### Game インターフェース

```typescript
export interface Game {
  id: string;              // 一意識別子
  title: string;           // ゲームタイトル
  description: string;     // 説明文
  genre: string[];         // ジャンル配列
  platform: string[];      // プラットフォーム配列
  releaseDate: string;     // 発売日 (ISO 8601形式)
  developer: string;       // 開発元
  publisher: string;       // 発売元
  coverImage: string;      // カバー画像URL
  screenshots: string[];   // スクリーンショット配列
  rating?: number;         // 評価 (オプショナル)
  officialSite?: string;   // 公式サイトURL (オプショナル)
}
```

**設計のポイント:**
- `id`は文字列型でユニークな識別子として使用
- `genre`と`platform`は配列型で複数選択に対応
- `rating`と`officialSite`はオプショナルで柔軟性を確保

---

## データ管理 (src/data/games.json)

### データ構造例

```json
[
  {
    "id": "game-001",
    "title": "サンプルゲーム1",
    "description": "これはサンプルのゲーム情報です。",
    "genre": ["アクション", "RPG"],
    "platform": ["PlayStation 5", "PC"],
    "releaseDate": "2024-01-01",
    "developer": "サンプル開発会社",
    "publisher": "サンプル発売元",
    "coverImage": "https://placehold.co/400x600",
    "screenshots": ["https://placehold.co/800x450"],
    "rating": 8.5
  }
]
```

**データ設計の特徴:**
- JSONファイルで静的管理、追加・編集が容易
- プレースホルダー画像でデモ環境でも動作
- ISO 8601形式の日付で国際対応

---

## カスタムフック (src/hooks/useGames.ts)

### useGames フックの実装

```typescript
import { useState, useMemo } from 'react';
import { Game } from '../types/game';
import gamesData from '../data/games.json';

export const useGames = () => {
  // 状態管理
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  // JSONデータを型変換
  const games: Game[] = gamesData as Game[];

  // フィルタリングロジック (メモ化)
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

  // 外部に公開するAPI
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
```

### フックの役割

**1. 状態管理**
- `searchQuery`: 検索キーワード
- `selectedGenre`: 選択中のジャンル
- `selectedPlatform`: 選択中のプラットフォーム

**2. データ取得**
- `games`: JSONから全ゲームデータを取得
- 型アサーション(`as Game[]`)でTypeScriptの型安全性を確保

**3. フィルタリングロジック**
- `useMemo`で依存配列が変更されたときのみ再計算
- パフォーマンス最適化のため、不要な再レンダリングを防止

**4. フィルター条件**
```typescript
matchesSearch    // タイトルに検索語が含まれる
matchesGenre     // 選択ジャンルが含まれる OR "all"
matchesPlatform  // 選択プラットフォームが含まれる OR "all"
```

すべての条件がtrueの場合のみ結果に含まれる(AND条件)

---

## ユーティリティ関数 (src/utils/dateUtils.ts)

### getTimeSinceRelease 関数

```typescript
export const getTimeSinceRelease = (releaseDate: string): string => {
  const release = new Date(releaseDate);
  const now = new Date();
  const diffMs = now.getTime() - release.getTime();
```

**1. 時間差の計算**
- `getTime()`でミリ秒単位のタイムスタンプを取得
- 現在時刻から発売日を引いて経過時間を算出

**2. 未来の日付処理**
```typescript
  if (diffMs < 0) {
    const absDiffMs = Math.abs(diffMs);
    const days = Math.floor(absDiffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
```
- `diffMs < 0`の場合は未発売
- `Math.abs()`で絶対値に変換
- `%`(モジュロ演算子)で余りを計算し、日数を引いた残り時間を算出

**3. 単位変換の定数**
```
1秒 = 1000ミリ秒
1分 = 60 * 1000 = 60,000ミリ秒
1時間 = 60 * 60 * 1000 = 3,600,000ミリ秒
1日 = 24 * 60 * 60 * 1000 = 86,400,000ミリ秒
```

**4. 段階的な時間単位選択**
```typescript
  if (years > 0) {
    const remainingMonths = Math.floor((days % 365) / 30);
    return `${years}年${remainingMonths}ヶ月前に発売`;
  }
  if (months > 0) { /* ... */ }
  if (days > 0) { /* ... */ }
  if (hours > 0) { /* ... */ }
```
- 大きい単位から順にチェック
- 最も適切な単位で表示(可読性を重視)

### getDetailedTimeSinceRelease 関数

```typescript
export const getDetailedTimeSinceRelease = (releaseDate: string): {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  isFuture: boolean;
}
```

**返り値の構造:**
- 各時間単位を個別のプロパティとして返す
- `totalHours`で総時間数を提供
- `isFuture`で未来/過去を判定

**計算ロジック:**
```typescript
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;
  const hours = totalHours % 24;
```
- 年を計算後、残りの日数から月を計算
- さらに残りから日数を計算
- 連鎖的なモジュロ演算で各単位を分離

---

## コンポーネント設計

### SearchBar コンポーネント

```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="w-full max-w-2xl">
      <input
        type="text"
        placeholder="ゲームタイトルで検索..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};
```

**設計パターン: Controlled Component**
- 親から`value`を受け取る(Single Source of Truth)
- `onChange`で親の状態を更新
- React推奨のデータフロー(単方向データフロー)

**TailwindCSSのクラス構成:**
- `w-full max-w-2xl`: レスポンシブ幅設定
- `focus:ring-2 focus:ring-blue-500`: フォーカス時の視覚的フィードバック

### FilterBar コンポーネント

```typescript
interface FilterBarProps {
  selectedGenre: string;
  selectedPlatform: string;
  onGenreChange: (genre: string) => void;
  onPlatformChange: (platform: string) => void;
}

const genres = ['all', 'アクション', 'RPG', ...];
const platforms = ['all', 'PlayStation 5', ...];
```

**コンポーネント内定数:**
- `genres`と`platforms`は静的データとしてコンポーネント内で定義
- 変更頻度が低いため、外部ファイル化不要

**セレクトボックスの生成:**
```typescript
<select value={selectedGenre} onChange={(e) => onGenreChange(e.target.value)}>
  <option value="all">すべて</option>
  {genres.slice(1).map((genre) => (
    <option key={genre} value={genre}>{genre}</option>
  ))}
</select>
```
- `.slice(1)`で"all"を除外(手動で追加済みのため)
- `key`プロパティでReactの効率的な再レンダリングを実現

### GameCard コンポーネント

```typescript
import { Link } from 'react-router-dom';
import { Game } from '../types/game';
import { getTimeSinceRelease } from '../utils/dateUtils';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const timeSinceRelease = getTimeSinceRelease(game.releaseDate);
```

**依存関係:**
- `react-router-dom`の`Link`でSPA遷移
- `Game`型で型安全性を確保
- `getTimeSinceRelease`で経過時間を計算

**レンダリング最適化:**
```typescript
  return (
    <Link to={`/game/${game.id}`}>
      <div className="hover:shadow-xl transition-shadow duration-300">
```
- `Link`でカード全体をクリッカブルに
- `hover:`プレフィックスでインタラクティブなUI
- `transition-shadow`で滑らかなアニメーション

**ジャンルタグの動的生成:**
```typescript
{game.genre.map((g) => (
  <span key={g} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
    {g}
  </span>
))}
```
- 配列を`.map()`で反復処理
- 各要素に`key`を設定(Reactのリスト最適化)

### GameList コンポーネント

```typescript
export const GameList: React.FC<GameListProps> = ({ games }) => {
  if (games.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">該当するゲームが見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
};
```

**条件付きレンダリング:**
- Early Returnパターンで空配列を処理
- コードの可読性向上

**レスポンシブグリッド:**
```
grid-cols-1        // モバイル: 1列
md:grid-cols-2     // タブレット: 2列
lg:grid-cols-3     // 小型デスクトップ: 3列
xl:grid-cols-4     // 大型デスクトップ: 4列
```
- TailwindのBreakpointシステムを活用
- デバイスに応じて自動調整

---

## ページコンポーネント

### Home ページ

```typescript
export const Home: React.FC = () => {
  const {
    filteredGames,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedPlatform,
    setSelectedPlatform,
  } = useGames();
```

**カスタムフックの活用:**
- ビジネスロジックとUIを分離
- `useGames`フックで状態管理を委譲
- コンポーネントはプレゼンテーション層に集中

**コンポーネント構成:**
```typescript
  return (
    <div className="min-h-screen bg-gray-50">
      <h1>ゲーム情報データベース</h1>
      <SearchBar />
      <FilterBar />
      <p>{filteredGames.length}件のゲームが見つかりました</p>
      <GameList />
    </div>
  );
```

**コンポーネント間のデータフロー:**
```
useGames (状態管理)
    ↓
Home (親コンポーネント)
    ↓
SearchBar / FilterBar (入力)
    ↓
useGames (状態更新)
    ↓
filteredGames (計算)
    ↓
GameList (表示)
```

### GameDetailPage ページ

```typescript
export const GameDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const game = (gamesData as Game[]).find((g) => g.id === id);

  if (!game) {
    return (
      <div>
        <h2>ゲームが見つかりませんでした</h2>
        <Link to="/">ホームに戻る</Link>
      </div>
    );
  }
```

**React Routerとの連携:**
- `useParams`でURLパラメータを取得
- `/game/:id`のルートから`id`を抽出

**データ検索:**
```typescript
const game = (gamesData as Game[]).find((g) => g.id === id);
```
- `.find()`で配列から該当ゲームを検索
- 見つからない場合は`undefined`を返す

**エラーハンドリング:**
- Early Returnパターンで404相当の処理
- ユーザーフレンドリーなエラー表示

**詳細情報の表示:**
```typescript
const timeSinceRelease = getTimeSinceRelease(game.releaseDate);
const detailedTime = getDetailedTimeSinceRelease(game.releaseDate);

<div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
  <p>{timeSinceRelease}</p>
  <p>詳細: {detailedTime.years}年 {detailedTime.months}ヶ月...</p>
  <p>総時間: {detailedTime.totalHours.toLocaleString()}時間経過</p>
</div>
```

**数値のフォーマット:**
- `.toLocaleString()`で桁区切り表示
- 例: `12345` → `12,345`

---

## ルーティング設定 (src/App.tsx)

```typescript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { GameDetailPage } from './pages/GameDetailPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:id" element={<GameDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
```

**React Router v6の構成:**
- `BrowserRouter`: History APIを使用したルーティング
- `Routes`: ルート定義のコンテナ
- `Route`: 個別のルート設定

**パスパラメータ:**
```
path="/game/:id"
```
- `:id`が動的パラメータ
- `useParams`で取得可能
- 例: `/game/game-001` → `id = "game-001"`

---

## データフローの全体像

```
[JSONファイル] games.json
        ↓
[カスタムフック] useGames
        ↓ (import & 型変換)
    games: Game[]
        ↓
[状態管理] useState
    - searchQuery
    - selectedGenre
    - selectedPlatform
        ↓
[計算] useMemo → filteredGames
        ↓
[親コンポーネント] Home
        ↓
[子コンポーネント] SearchBar, FilterBar, GameList
        ↓
[孫コンポーネント] GameCard
        ↓
[ユーティリティ] dateUtils
        ↓
[表示] ブラウザ
```

---

## コンポーネント間の関係図

```
App (ルーティング)
├── Home
│   ├── SearchBar (検索入力)
│   ├── FilterBar (フィルター選択)
│   └── GameList
│       └── GameCard (複数)
│           └── Link → GameDetailPage
└── GameDetailPage
    └── Link → Home
```

---

## 主要な技術的決定事項

### 1. 型安全性
- TypeScriptで全コードを記述
- `Game`インターフェースで厳密な型定義
- `as`アサーションは最小限に使用

### 2. パフォーマンス最適化
- `useMemo`でフィルタリング結果をメモ化
- 依存配列の適切な設定で不要な再計算を防止

### 3. 関数型プログラミング
- `.map()`, `.filter()`, `.find()`など配列メソッドを活用
- イミュータブルなデータ操作

### 4. コンポーネント設計
- Atomic Design的な階層構造
- Controlled Componentパターン
- Props による単方向データフロー

### 5. スタイリング
- TailwindCSSのユーティリティクラス
- レスポンシブデザイン対応
- ホバーエフェクトとトランジション

---

## まとめ

このプロジェクトは以下の要素で構成されています:

1. **型定義** - TypeScriptでデータ構造を定義
2. **データ管理** - JSONファイルとカスタムフック
3. **ユーティリティ** - 日付計算ロジック
4. **コンポーネント** - 再利用可能なUI部品
5. **ページ** - ルーティング対応のビュー
6. **ルーティング** - React Routerによるナビゲーション

すべてのコードはモジュール化され、保守性と拡張性を考慮した設計になっています。