# 発売元フィルター機能 追加ドキュメント

## 概要

ゲーム情報サイトに発売元(Publisher)によるフィルタリング機能を追加しました。
この機能により、特定の発売元が発売したゲームのみを絞り込んで表示できます。

---

## 追加・変更されたファイル

### 変更されたファイル一覧

```
src/
├── hooks/
│   └── useGames.ts              # 更新: 発売元フィルター状態とロジック追加
├── components/
│   └── FilterBar.tsx            # 更新: 発売元セレクトボックス追加
└── pages/
    └── Home.tsx                 # 更新: 発売元フィルター連携
```

---

## 1. useGames フックの変更

### ファイル: `src/hooks/useGames.ts`

#### 追加された状態管理

```typescript
const [selectedPublisher, setSelectedPublisher] = useState<string>('all');
```

**目的:**
- 現在選択されている発売元を管理
- 初期値は`'all'`(すべての発売元を表示)

---

#### 動的な発売元リストの生成

```typescript
const publishers = useMemo(() => {
  const uniquePublishers = Array.from(
    new Set(games.map((game) => game.publisher))
  ).sort();
  return ['all', ...uniquePublishers];
}, [games]);
```

**処理フロー:**

##### ステップ1: 発売元の抽出
```typescript
games.map((game) => game.publisher)
```
- 全ゲームオブジェクトから`publisher`プロパティのみを取り出す
- 結果例: `["任天堂", "ソニー", "任天堂", "バンダイナムコ", "ソニー"]`

##### ステップ2: 重複の削除
```typescript
new Set(...)
```
- `Set`オブジェクトは重複を自動的に排除
- 結果例: `Set(3) {"任天堂", "ソニー", "バンダイナムコ"}`

**Setとは:**
- JavaScriptの組み込みオブジェクト
- ユニークな値のみを保持するコレクション
- 配列と違い、同じ値を複数持てない

##### ステップ3: 配列への変換
```typescript
Array.from(...)
```
- `Set`を配列に変換
- 結果例: `["任天堂", "ソニー", "バンダイナムコ"]`

##### ステップ4: ソート
```typescript
.sort()
```
- アルファベット順(日本語の場合は50音順)にソート
- 結果例: `["バンダイナムコ", "ソニー", "任天堂"]`

##### ステップ5: "all"の追加
```typescript
['all', ...uniquePublishers]
```
- スプレッド構文(`...`)で配列を展開
- 先頭に`'all'`を追加
- 最終結果: `["all", "バンダイナムコ", "ソニー", "任天堂"]`

**useMemoを使う理由:**
- `games`配列が変更されない限り再計算しない
- パフォーマンス最適化
- 依存配列: `[games]`

---

#### フィルタリングロジックの更新

```typescript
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
```

**新しいフィルター条件:**
```typescript
const matchesPublisher =
  selectedPublisher === 'all' || game.publisher === selectedPublisher;
```

**条件の詳細:**
- `selectedPublisher === 'all'`: すべての発売元を許可
- `game.publisher === selectedPublisher`: 選択された発売元と完全一致

**他のフィルターとの違い:**

| フィルター | 比較方法 | 理由 |
|----------|---------|------|
| ジャンル | `genre.includes(selectedGenre)` | 配列内に含まれるか(部分一致) |
| プラットフォーム | `platform.includes(selectedPlatform)` | 配列内に含まれるか(部分一致) |
| 発売元 | `publisher === selectedPublisher` | 文字列の完全一致 |

**なぜ完全一致?**
- `publisher`は文字列型(配列ではない)
- 1つのゲームは1つの発売元のみ持つ
- `includes()`ではなく`===`で比較

**AND条件の組み合わせ:**
```typescript
return matchesSearch && matchesGenre && matchesPlatform && matchesReleaseDate && matchesPublisher;
```
- すべての条件が`true`の場合のみ、ゲームを結果に含める
- 1つでも`false`があれば除外される

**依存配列の更新:**
```typescript
[games, searchQuery, selectedGenre, selectedPlatform, selectedReleaseDateFilter, selectedPublisher]
```
- `selectedPublisher`を追加
- この値が変更されるたびにフィルタリングを再実行

---

#### 返り値の更新

```typescript
return {
  games,
  filteredGames,
  publishers,              // 追加
  searchQuery,
  setSearchQuery,
  selectedGenre,
  setSelectedGenre,
  selectedPlatform,
  setSelectedPlatform,
  selectedReleaseDateFilter,
  setSelectedReleaseDateFilter,
  selectedPublisher,       // 追加
  setSelectedPublisher,    // 追加
};
```

**追加されたプロパティ:**
1. `publishers` - 発売元リスト(セレクトボックスの選択肢用)
2. `selectedPublisher` - 現在選択中の発売元
3. `setSelectedPublisher` - 発売元を変更する関数

---

## 2. FilterBar コンポーネントの変更

### ファイル: `src/components/FilterBar.tsx`

#### Props の更新

```typescript
interface FilterBarProps {
  selectedGenre: string;
  selectedPlatform: string;
  selectedReleaseDateFilter: string;
  selectedPublisher: string;           // 追加
  publishers: string[];                 // 追加
  onGenreChange: (genre: string) => void;
  onPlatformChange: (platform: string) => void;
  onReleaseDateFilterChange: (filter: string) => void;
  onPublisherChange: (publisher: string) => void;  // 追加
}
```

**新しいProps:**
- `selectedPublisher` - 現在選択中の発売元(親から受け取る)
- `publishers` - 発売元のリスト(動的に生成されたもの)
- `onPublisherChange` - 発売元変更時のコールバック関数

---

#### 発売元セレクトボックスの追加

```typescript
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
```

**コンポーネントの構造:**

##### ラベル
```typescript
<label className="block text-sm font-medium text-gray-700 mb-2">
  発売元
</label>
```
- ユーザーに分かりやすいラベルを表示
- `mb-2`で下マージンを設定

##### セレクトボックス
```typescript
<select
  value={selectedPublisher}
  onChange={(e) => onPublisherChange(e.target.value)}
```
- **Controlled Component パターン**
- `value`: 親から受け取った現在値
- `onChange`: ユーザーが選択変更時に親へ通知

##### オプションの生成
```typescript
{publishers.map((publisher) => (
  <option key={publisher} value={publisher}>
    {publisher === 'all' ? 'すべて' : publisher}
  </option>
))}
```

**`.map()`の処理:**
- `publishers`配列を反復処理
- 各発売元に対して`<option>`要素を生成

**三項演算子の使用:**
```typescript
{publisher === 'all' ? 'すべて' : publisher}
```
- `publisher`が`'all'`の場合: "すべて"と表示
- それ以外の場合: 発売元名をそのまま表示
- ユーザーフレンドリーな表示

**key プロパティ:**
```typescript
key={publisher}
```
- Reactのリスト最適化に必要
- 各要素を一意に識別
- 再レンダリング時のパフォーマンス向上

---

#### レイアウトの考慮

```typescript
<div className="flex flex-wrap gap-4 mb-6">
  {/* ジャンル */}
  {/* プラットフォーム */}
  {/* 発売日 */}
  {/* 発売元 */}  // 新規追加
</div>
```

**TailwindCSSクラスの役割:**
- `flex`: フレックスボックスレイアウト
- `flex-wrap`: 画面幅に応じて折り返し
- `gap-4`: 各フィルター間に16pxの間隔
- `mb-6`: 下部に24pxのマージン

**レスポンシブ動作:**
- デスクトップ: 横並び
- モバイル: 縦に積み重ね(自動的に折り返し)

---

## 3. Home ページの変更

### ファイル: `src/pages/Home.tsx`

#### useGames フックからのデータ取得

```typescript
const {
  filteredGames,
  publishers,              // 追加
  searchQuery,
  setSearchQuery,
  selectedGenre,
  setSelectedGenre,
  selectedPlatform,
  setSelectedPlatform,
  selectedReleaseDateFilter,
  setSelectedReleaseDateFilter,
  selectedPublisher,       // 追加
  setSelectedPublisher,    // 追加
} = useGames();
```

**取得した新しい値:**
- `publishers`: FilterBarに渡す発売元リスト
- `selectedPublisher`: FilterBarに渡す現在の選択値
- `setSelectedPublisher`: FilterBarに渡す変更ハンドラー

---

#### FilterBar への Props 渡し

```typescript
<FilterBar
  selectedGenre={selectedGenre}
  selectedPlatform={selectedPlatform}
  selectedReleaseDateFilter={selectedReleaseDateFilter}
  selectedPublisher={selectedPublisher}         // 追加
  publishers={publishers}                       // 追加
  onGenreChange={setSelectedGenre}
  onPlatformChange={setSelectedPlatform}
  onReleaseDateFilterChange={setSelectedReleaseDateFilter}
  onPublisherChange={setSelectedPublisher}      // 追加
/>
```

**データフローの仕組み:**

```
useGames (カスタムフック)
    ↓
publishers 配列を生成
selectedPublisher 状態を管理
    ↓
Home (親コンポーネント)
    ↓ Props として渡す
FilterBar (子コンポーネント)
    ↓ セレクトボックス表示
ユーザーが発売元を選択
    ↓ onChange イベント
onPublisherChange 実行
    ↓
setSelectedPublisher 呼び出し
    ↓
useGames 内の状態更新
    ↓
filteredGames 再計算
    ↓
GameList 再レンダリング
```

---

## データフロー全体図

### 初期化フロー

```
1. コンポーネントマウント
   ↓
2. useGames フック実行
   ↓
3. games.json からデータ読み込み
   ↓
4. publishers 配列を生成
   games.map() → Set → Array.from() → sort()
   ↓
5. 初期状態設定
   selectedPublisher = 'all'
   ↓
6. filteredGames 計算
   全ゲームを表示(フィルターなし)
   ↓
7. 画面描画
```

### フィルター選択フロー

```
1. ユーザーが発売元を選択
   例: "任天堂" を選択
   ↓
2. onChange イベント発火
   ↓
3. onPublisherChange("任天堂") 実行
   ↓
4. setSelectedPublisher("任天堂") 呼び出し
   ↓
5. selectedPublisher 状態更新
   'all' → '任天堂'
   ↓
6. useMemo の依存配列検知
   [selectedPublisher] が変更された
   ↓
7. filteredGames 再計算
   games.filter((game) => {
     return game.publisher === "任天堂"
   })
   ↓
8. コンポーネント再レンダリング
   ↓
9. 任天堂のゲームのみ表示
```

---

## 技術的なポイント

### 1. Set を使った重複排除

**従来の方法との比較:**

```typescript
// 従来の方法 (filter + indexOf)
const uniquePublishers = games
  .map(game => game.publisher)
  .filter((publisher, index, self) => 
    self.indexOf(publisher) === index
  );

// Set を使った方法 (推奨)
const uniquePublishers = Array.from(
  new Set(games.map(game => game.publisher))
);
```

**Set を使う利点:**
- コードが簡潔
- パフォーマンスが良い(O(n) vs O(n²))
- 可読性が高い

---

### 2. useMemo による最適化

```typescript
const publishers = useMemo(() => {
  // 計算処理
}, [games]);
```

**最適化のメカニズム:**

| 状態 | 動作 |
|------|------|
| 初回レンダリング | 計算を実行、結果をメモ化 |
| games 不変 | メモ化された結果を返す(再計算しない) |
| games 変更 | 再計算を実行、新しい結果をメモ化 |

**メモ化がない場合の問題:**
```typescript
// useMemo なしの場合
const publishers = Array.from(
  new Set(games.map(game => game.publisher))
).sort();
// ↑ 毎回レンダリング時に再計算される
```

**メモ化による改善:**
- 不要な再計算を防止
- レンダリングパフォーマンス向上
- 特に大量データで効果が大きい

---

### 3. Controlled Component パターン

```typescript
<select
  value={selectedPublisher}           // 親の状態を反映
  onChange={(e) => onPublisherChange(e.target.value)}  // 親の状態を更新
>
```

**データフローの原則:**

```
親コンポーネント (Single Source of Truth)
    ↓ value (Props Down)
子コンポーネント
    ↓ onChange (Events Up)
親コンポーネント (状態更新)
    ↓ 再レンダリング
子コンポーネント (新しい値を表示)
```

**メリット:**
- 状態の一元管理
- デバッグが容易
- 予測可能な動作
- React の推奨パターン

---

### 4. フィルター条件の組み合わせ

```typescript
return matchesSearch && 
       matchesGenre && 
       matchesPlatform && 
       matchesReleaseDate && 
       matchesPublisher;
```

**AND 条件の真理値表:**

| 検索 | ジャンル | プラット | 発売日 | 発売元 | 結果 |
|-----|---------|---------|--------|--------|-----|
| ✓   | ✓       | ✓       | ✓      | ✓      | 表示 |
| ✓   | ✓       | ✓       | ✓      | ✗      | 非表示 |
| ✓   | ✓       | ✓       | ✗      | ✓      | 非表示 |
| ... | ...     | ...     | ...    | ...    | ... |

**すべての条件が true の場合のみ表示される**

---

## 動作例

### ケース1: 任天堂のゲームを表示

**初期状態:**
```
表示中: 100件のゲーム
発売元フィルター: "すべて"
```

**操作:**
```
1. 発売元セレクトボックスをクリック
2. "任天堂" を選択
```

**結果:**
```
表示中: 15件のゲーム
すべて任天堂が発売元のゲームのみ
```

### ケース2: 複数フィルターの組み合わせ

**操作:**
```
1. ジャンル: "アクション"
2. プラットフォーム: "Nintendo Switch"
3. 発売日: "1年以内"
4. 発売元: "任天堂"
```

**フィルタリングロジック:**
```typescript
game.genre.includes("アクション") &&          // true/false
game.platform.includes("Nintendo Switch") &&  // true/false
isReleasedWithinPeriod(game.releaseDate, "1year") &&  // true/false
game.publisher === "任天堂"                   // true/false
```

**結果:**
```
すべての条件を満たすゲームのみ表示
例: "スプラトゥーン3"
```

---

## パフォーマンスへの配慮

### 1. メモ化の使用

```typescript
const publishers = useMemo(() => { ... }, [games]);
const filteredGames = useMemo(() => { ... }, [dependencies]);
```

**効果:**
- 不要な再計算を防止
- レンダリング回数を削減

### 2. 効率的なデータ構造

```typescript
new Set(games.map(game => game.publisher))
```

**時間計算量:**
- Set への追加: O(n)
- 重複チェック: O(1) (ハッシュテーブル)
- 合計: O(n)

**従来の方法 (filter + indexOf):**
```typescript
array.filter((item, index, self) => 
  self.indexOf(item) === index
)
```
- 時間計算量: O(n²)
- 大量データで遅くなる

---

## まとめ

### 追加された機能

1. **動的な発売元リスト生成**
   - JSONデータから自動的に発売元を抽出
   - 重複を排除してソート

2. **発売元フィルター**
   - セレクトボックスで発売元を選択
   - 選択した発売元のゲームのみ表示

3. **他のフィルターとの連携**
   - ジャンル、プラットフォーム、発売日と組み合わせ可能
   - すべてAND条件で動作

### 技術的な特徴

- **Set**による効率的な重複排除
- **useMemo**によるパフォーマンス最適化
- **Controlled Component**パターンの実装
- **単方向データフロー**の維持

### コード品質

- TypeScriptによる型安全性
- 関数型プログラミング的アプローチ
- Reactのベストプラクティスに準拠
- 保守性と拡張性を考慮した設計