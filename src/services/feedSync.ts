import type { DailyFeedPayload, MonthlyDigestPayload } from '../types';

function normalizeBaseUrl(base: string): string {
  const trimmed = base.trim().replace(/\/+$/, '');
  return trimmed || './data';
}

async function fetchJsonWithFallback<T>(primaryUrl: string, fallbackUrl: string): Promise<T> {
  const bust = `?t=${Math.floor(Date.now() / 60000)}`;
  try {
    const res = await fetch(`${primaryUrl}${bust}`, { cache: 'no-store' });
    if (res.ok) {
      return (await res.json()) as T;
    }
  } catch {
    // Fallback to local bundled JSON if remote fails or offline
  }
  const localRes = await fetch(`${fallbackUrl}${bust}`, { cache: 'no-store' });
  if (!localRes.ok) {
    throw new Error(`Feed fetch failed (${localRes.status})`);
  }
  return (await localRes.json()) as T;
}

export async function syncFeeds(feedBaseUrl: string): Promise<{
  daily: DailyFeedPayload;
  monthly: MonthlyDigestPayload | null;
  fromRemote: boolean;
}> {
  const base = normalizeBaseUrl(feedBaseUrl);
  const isCustomRemote = base.startsWith('http://') || base.startsWith('https://');
  const daily = await fetchJsonWithFallback<DailyFeedPayload>(
    `${base}/daily_feed.json`,
    './data/daily_feed.json'
  );
  let monthly: MonthlyDigestPayload | null = null;
  try {
    monthly = await fetchJsonWithFallback<MonthlyDigestPayload>(
      `${base}/monthly_archive.json`,
      './data/monthly_archive.json'
    );
  } catch {
    monthly = null;
  }
  return { daily, monthly, fromRemote: isCustomRemote };
}
