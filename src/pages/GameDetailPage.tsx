import React from 'react';
import { useParams, Link } from 'react-router-dom';
import gamesData from '../data/games.json';
import type { Game } from '../types/game';
import { getTimeSinceRelease, getDetailedTimeSinceRelease } from '../utils/dateUtils';

export const GameDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const game = (gamesData as Game[]).find((g) => g.id === id);

  if (!game) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            ゲームが見つかりませんでした
          </h2>
          <Link to="/" className="text-blue-600 hover:underline">
            ホームに戻る
          </Link>
        </div>
      </div>
    );
  }

  const timeSinceRelease = getTimeSinceRelease(game.releaseDate);
  const detailedTime = getDetailedTimeSinceRelease(game.releaseDate);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
          ← 一覧に戻る
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <img
            src={game.coverImage}
            alt={game.title}
            className="w-full h-96 object-cover"
          />

          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">
              {game.title}
            </h1>

            {game.rating && (
              <div className="flex items-center mb-4">
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="ml-2 text-2xl font-semibold">{game.rating}</span>
              </div>
            )}

            {/* 経過時間表示セクション */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-purple-900 mb-2">発売からの経過時間</h3>
              <p className="text-purple-700 text-lg font-medium mb-2">
                {timeSinceRelease}
              </p>
              <div className="text-sm text-purple-600">
                {!detailedTime.isFuture && (
                  <>
                    <p>詳細: {detailedTime.years}年 {detailedTime.months}ヶ月 {detailedTime.days}日 {detailedTime.hours}時間 {detailedTime.minutes}分 {detailedTime.seconds}秒</p>
                    <p className="mt-1">総時間: {detailedTime.totalHours.toLocaleString()}時間経過</p>
                  </>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">開発元</h3>
                <p className="text-gray-600">{game.developer}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">発売元</h3>
                <p className="text-gray-600">{game.publisher}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">発売日</h3>
                <p className="text-gray-600">
                  {new Date(game.releaseDate).toLocaleDateString('ja-JP')}
                </p>
              </div>
              {game.officialSite && (
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">公式サイト</h3>
                  <a
                    href={game.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    公式サイトへ
                  </a>
                </div>
              )}
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">ジャンル</h3>
              <div className="flex flex-wrap gap-2">
                {game.genre.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">プラットフォーム</h3>
              <div className="flex flex-wrap gap-2">
                {game.platform.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">概要</h3>
              <p className="text-gray-600 leading-relaxed">{game.description}</p>
            </div>

            {game.screenshots.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-700 mb-4">スクリーンショット</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {game.screenshots.map((screenshot, index) => (
                    <img
                      key={index}
                      src={screenshot}
                      alt={`${game.title} スクリーンショット ${index + 1}`}
                      className="w-full rounded-lg"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};