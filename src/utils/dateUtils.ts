import type { Game } from "../types/game";

export const getTimeSinceRelease = (releaseDate: string): string => {
  const release = new Date(releaseDate);
  const now = new Date();
  const diffMs = now.getTime() - release.getTime();
  
  // 未来の日付の場合
  if (diffMs < 0) {
    const absDiffMs = Math.abs(diffMs);
    const days = Math.floor(absDiffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `発売まであと ${days}日 ${hours}時間`;
    }
    return `発売まであと ${hours}時間`;
  }
  
  // 経過時間を計算
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  
  if (years > 0) {
    const remainingMonths = Math.floor((days % 365) / 30);
    return `${years}年${remainingMonths}ヶ月前に発売`;
  }
  
  if (months > 0) {
    const remainingDays = days % 30;
    return `${months}ヶ月${remainingDays}日前に発売`;
  }
  
  if (days > 0) {
    const remainingHours = hours % 24;
    return `${days}日${remainingHours}時間前に発売`;
  }
  
  if (hours > 0) {
    const remainingMinutes = minutes % 60;
    return `${hours}時間${remainingMinutes}分前に発売`;
  }
  
  if (minutes > 0) {
    return `${minutes}分前に発売`;
  }
  
  return `${seconds}秒前に発売`;
};

// より詳細な情報を返す関数
export const getDetailedTimeSinceRelease = (releaseDate: string): {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  isFuture: boolean;
} => {
  const release = new Date(releaseDate);
  const now = new Date();
  const diffMs = now.getTime() - release.getTime();
  const isFuture = diffMs < 0;
  const absDiffMs = Math.abs(diffMs);
  
  const totalSeconds = Math.floor(absDiffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);
  
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;
  
  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalHours,
    isFuture,
  };
};

/**
 * 指定された期間内に発売されたかチェック
 */
export const isReleasedWithinPeriod = (
  releaseDate: string,
  filter: string
): boolean => {
  if (filter === 'all') return true;

  const release = new Date(releaseDate);
  const now = new Date();
  const diffMs = now.getTime() - release.getTime();

  // 未来の日付は除外
  if (diffMs < 0) return false;

  const oneDayMs = 24 * 60 * 60 * 1000;
  const oneMonthMs = 30 * oneDayMs;
  const oneYearMs = 365 * oneDayMs;
  const tenYearsMs = 10 * oneYearMs;

  switch (filter) {
    case '1day':
      return diffMs <= oneDayMs;
    case '1month':
      return diffMs <= oneMonthMs;
    case '1year':
      return diffMs <= oneYearMs;
    case '10years':
      return diffMs <= tenYearsMs;
    default:
      return true;
  }
};

/**
 * 発売予定(未来)のゲームを発売日が近い順にソートして返す
 */
export const getUpcomingGames = (games: Game[], limit: number = 5): Game[] => {
  const now = new Date().getTime();
  
  return games
    .filter((game) => {
      const releaseDate = new Date(game.releaseDate).getTime();
      return releaseDate > now; // 未来の日付のみ
    })
    .sort((a, b) => {
      const dateA = new Date(a.releaseDate).getTime();
      const dateB = new Date(b.releaseDate).getTime();
      return dateA - dateB; // 昇順(近い順)
    })
    .slice(0, limit); // 上位N件のみ
};