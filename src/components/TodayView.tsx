import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Flame,
  Newspaper,
  Play,
  RefreshCw,
  Sparkles,
  BookOpenCheck,
} from 'lucide-react';
import type { DailyFeedPayload, DailyNewsItem, MonthlyDigestPayload } from '../types';

interface TodayViewProps {
  feed: DailyFeedPayload | null;
  monthly: MonthlyDigestPayload | null;
  isSyncing: boolean;
  syncError: string | null;
  onRefreshFeed: () => void;
  bookmarkedNewsIds: string[];
  readNewsIds: string[];
  onToggleBookmarkNews: (id: string) => void;
  onToggleReadNews: (id: string) => void;
  onStartDailyQuiz: () => void;
  onStartDailyEssay: () => void;
  streakDays: number;
  todayMinutes: number;
  dailyTargetMinutes: number;
  examDate: string;
  todayKey: string;
}

type FeedFilter =
  | 'all'
  | 'telangana'
  | 'national'
  | 'editorial'
  | 'economy'
  | 'scitech'
  | 'bookmarked';

export const TodayView: React.FC<TodayViewProps> = ({
  feed,
  monthly,
  isSyncing,
  syncError,
  onRefreshFeed,
  bookmarkedNewsIds,
  readNewsIds,
  onToggleBookmarkNews,
  onToggleReadNews,
  onStartDailyQuiz,
  onStartDailyEssay,
  streakDays,
  todayMinutes,
  dailyTargetMinutes,
  examDate,
  todayKey,
}) => {
  const [subTab, setSubTab] = useState<'daily' | 'monthly'>('daily');
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const daysToExam = useMemo(() => {
    const diff = new Date(examDate).getTime() - new Date(todayKey).getTime();
    return Math.max(0, Math.ceil(diff / 86400000));
  }, [examDate, todayKey]);

  const filteredItems = useMemo(() => {
    if (!feed) return [];
    return feed.items.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'bookmarked') return bookmarkedNewsIds.includes(item.id);
      if (filter === 'national') {
        return item.editionType === 'national' || item.editionType === 'official';
      }
      return item.editionType === filter;
    });
  }, [feed, filter, bookmarkedNewsIds]);

  const readTodayCount = useMemo(() => {
    if (!feed) return 0;
    return feed.items.filter((i) => readNewsIds.includes(i.id)).length;
  }, [feed, readNewsIds]);

  const renderNewsCard = (item: DailyNewsItem) => {
    const isRead = readNewsIds.includes(item.id);
    const isBookmarked = bookmarkedNewsIds.includes(item.id);
    const isOpen = expandedId === item.id;

    return (
      <article key={item.id} className={`card news-card ${isRead ? 'news-card-read' : ''}`}>
        <div className="news-top-row">
          <div className="pill-group">
            <span className={`badge badge-ed-${item.editionType}`}>{item.source}</span>
            <span className="badge badge-outline">{item.subject}</span>
          </div>
          <div className="icon-actions">
            <button
              type="button"
              className={`icon-btn ${isBookmarked ? 'active-gold' : ''}`}
              onClick={() => onToggleBookmarkNews(item.id)}
              title="Bookmark for revision"
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className={`icon-btn ${isRead ? 'active-green' : ''}`}
              onClick={() => onToggleReadNews(item.id)}
              title="Mark as read"
            >
              <CheckCircle2 size={16} />
            </button>
          </div>
        </div>

        <h3 className="news-title" onClick={() => setExpandedId(isOpen ? null : item.id)}>
          {item.title}
        </h3>

        <p className="news-summary">{item.summary}</p>

        <div className="news-tags-row">
          {item.paperTags.map((p) => (
            <span key={p} className="paper-chip">
              {p}
            </span>
          ))}
        </div>

        {isOpen && (
          <div className="news-expanded">
            <div className="expanded-block">
              <strong>Prelims Takeaways:</strong>
              <ul>
                {item.prelimsBullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="expanded-block">
              <strong>Mains & Essay Angle:</strong>
              <p>{item.mainsAngle}</p>
            </div>
            {item.url && (
              <a href={item.url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                Read Original Article <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}

        <button
          type="button"
          className="text-link-btn"
          onClick={() => setExpandedId(isOpen ? null : item.id)}
        >
          {isOpen ? 'Collapse Exam Notes' : 'View Prelims Bullets & Mains Angle'}
        </button>
      </article>
    );
  };

  const progressPct = Math.min(100, Math.round((todayMinutes / Math.max(1, dailyTargetMinutes)) * 100));

  return (
    <div className="view-stack">
      {/* Hero Readiness Banner */}
      <section className="hero-banner">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <Sparkles size={14} /> TSPSC / TGPSC GROUP 1 MISSION
          </div>
          <h2 className="hero-title">Daily Prep Command Center</h2>
          <p className="hero-sub">
            {feed ? `Auto-updated ${feed.istDate} • ${feed.items.length} curated briefs ready` : 'Loading live daily feed...'}
          </p>
        </div>
        <div className="hero-metrics">
          <div className="metric-pill">
            <Flame size={16} className="text-gold" />
            <div>
              <div className="metric-val">{streakDays}d</div>
              <div className="metric-lbl">Streak</div>
            </div>
          </div>
          <div className="metric-pill">
            <Calendar size={16} className="text-sky" />
            <div>
              <div className="metric-val">{daysToExam}d</div>
              <div className="metric-lbl">Target</div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Progress + Quick Launchers */}
      <section className="quick-grid">
        <div className="card compact-card">
          <div className="stat-row">
            <span className="muted-sm">Today’s Focus</span>
            <span className="stat-strong">
              {todayMinutes} / {dailyTargetMinutes}m
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="muted-xs">
            News read today: {readTodayCount} / {feed?.items.length || 0}
          </div>
        </div>

        <button type="button" className="card action-tile action-gold" onClick={onStartDailyQuiz}>
          <div className="action-tile-top">
            <Play size={18} />
            <span>Daily CA Quiz</span>
          </div>
          <div className="muted-xs">{feed?.dailyMcqs?.length || 5} Fresh Questions</div>
        </button>

        <button type="button" className="card action-tile action-sky" onClick={onStartDailyEssay}>
          <div className="action-tile-top">
            <BookOpenCheck size={18} />
            <span>Paper I Essay</span>
          </div>
          <div className="muted-xs">Today’s Editorial Prompt</div>
        </button>
      </section>

      {/* Feed Sync Status & Sub-Tab Switch */}
      <div className="toolbar-row">
        <div className="segmented">
          <button
            type="button"
            className={subTab === 'daily' ? 'seg-active' : ''}
            onClick={() => setSubTab('daily')}
          >
            <Newspaper size={14} /> Daily Feed ({feed?.items.length || 0})
          </button>
          <button
            type="button"
            className={subTab === 'monthly' ? 'seg-active' : ''}
            onClick={() => setSubTab('monthly')}
          >
            Monthly Digest (Vision / Shine)
          </button>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onRefreshFeed}
          disabled={isSyncing}
        >
          <RefreshCw size={14} className={isSyncing ? 'spin' : ''} />
          {isSyncing ? 'Syncing' : 'Sync'}
        </button>
      </div>

      {syncError && <div className="alert-warn">{syncError}</div>}

      {subTab === 'daily' ? (
        <>
          <div className="chip-scroll">
            {(
              [
                ['all', 'All'],
                ['telangana', 'Telangana & Hyd'],
                ['national', 'The Hindu / PIB'],
                ['editorial', 'Editorials & Explained'],
                ['economy', 'Economy'],
                ['scitech', 'Sci-Tech & Env'],
                ['bookmarked', `Saved (${bookmarkedNewsIds.length})`],
              ] as [FeedFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`chip ${filter === key ? 'chip-active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="cards-list">
            {filteredItems.length === 0 ? (
              <div className="card empty-state">
                No articles match this filter yet. Try switching to "All" or click Sync.
              </div>
            ) : (
              filteredItems.map(renderNewsCard)
            )}
          </div>
        </>
      ) : (
        <div className="cards-list">
          {monthly?.months?.length ? (
            monthly.months.map((m) => (
              <div key={m.monthKey} className="card">
                <div className="card-header-row">
                  <div>
                    <span className="badge badge-gold">Auto Monthly Rollup</span>
                    <h3 className="card-title">{m.label}</h3>
                  </div>
                  <div className="muted-xs">
                    National: {m.nationalCount} • Telangana: {m.telanganaCount}
                  </div>
                </div>

                <div className="monthly-cols">
                  <div className="monthly-box">
                    <h4>Vision IAS Monthly Alignment (National)</h4>
                    <ul>
                      {m.visionIasTopics.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="monthly-box">
                    <h4>Shine India Alignment (Telangana)</h4>
                    <ul>
                      {m.shineIndiaTopics.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="themes-grid">
                  {m.topThemes.map((th) => (
                    <div key={th.theme} className="theme-chip-box">
                      <div className="theme-chip-head">
                        <span>{th.theme}</span>
                        <span className="badge badge-outline">{th.count}</span>
                      </div>
                      <div className="muted-xs">{th.paper}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="card empty-state">
              Monthly compilation accumulates automatically each morning as daily feeds archive.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
