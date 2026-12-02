import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  CheckSquare,
  FolderLock,
  Newspaper,
  Pause,
  Play,
} from 'lucide-react';
import { NATIONAL_BOOKS } from './data/nationalBooks';
import { TELANGANA_BOOKS } from './data/telanganaBooks';
import { DI_SETS } from './data/diSets';
import { STATIC_MOCK_QUESTIONS } from './data/mockQuestions';
import {
  computeStudyStreak,
  deleteVaultBlob,
  getTodayIstKey,
  loadAppState,
  saveAppState,
  saveVaultBlob,
  type PersistedAppState,
} from './services/storage';
import { syncFeeds } from './services/feedSync';
import type {
  AppSettings,
  ChapterProgress,
  MainsAttempt,
  MockAttempt,
  MockQuestion,
  VaultDocument,
} from './types';
import { TodayView } from './components/TodayView';
import { BooksView } from './components/BooksView';
import { MocksView, type ActiveMockConfig } from './components/MocksView';
import { AnalyserView } from './components/AnalyserView';
import { VaultView } from './components/VaultView';

type TabId = 'today' | 'books' | 'mocks' | 'analyser' | 'vault';

export function App() {
  const [state, setState] = useState<PersistedAppState>(() => loadAppState());
  const [tab, setTab] = useState<TabId>('today');
  const [mocksSubTab, setMocksSubTab] = useState<'prelims' | 'di' | 'mains' | 'flashcards'>('prelims');
  const [pendingMockLaunch, setPendingMockLaunch] = useState<ActiveMockConfig | null>(null);

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Study Focus Timer (live stopwatch)
  const [focusRunning, setFocusRunning] = useState(false);

  const allBooks = useMemo(() => [...NATIONAL_BOOKS, ...TELANGANA_BOOKS], []);
  const allQuestions = useMemo<MockQuestion[]>(() => {
    const diQs = DI_SETS.flatMap((d) => d.questions);
    const dailyQs = state.cachedDailyFeed?.dailyMcqs || [];
    return [...STATIC_MOCK_QUESTIONS, ...diQs, ...dailyQs];
  }, [state.cachedDailyFeed]);

  // Persist app state automatically
  useEffect(() => {
    saveAppState(state);
    document.documentElement.setAttribute('data-theme', state.settings.theme);
  }, [state]);

  // Focus timer tick
  useEffect(() => {
    if (!focusRunning) return;
    const id = window.setInterval(() => {
      const todayKey = getTodayIstKey();
      setState((prev) => ({
        ...prev,
        studySecondsByDate: {
          ...prev.studySecondsByDate,
          [todayKey]: (prev.studySecondsByDate[todayKey] || 0) + 1,
        },
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [focusRunning]);

  const handleRefreshFeed = useCallback(async () => {
    setIsSyncing(true);
    setSyncError(null);
    try {
      const { daily, monthly } = await syncFeeds(state.settings.feedBaseUrl);
      setState((prev) => ({
        ...prev,
        cachedDailyFeed: daily,
        cachedMonthlyArchive: monthly || prev.cachedMonthlyArchive,
      }));
    } catch (err) {
      setSyncError(
        state.cachedDailyFeed
          ? `Offline mode — showing cached feed from ${state.cachedDailyFeed.istDate}.`
          : `Could not load daily feed (${err instanceof Error ? err.message : 'network error'}).`
      );
    } finally {
      setIsSyncing(false);
    }
  }, [state.settings.feedBaseUrl, state.cachedDailyFeed]);

  // Auto-sync on mount
  useEffect(() => {
    let cancelled = false;
    syncFeeds(state.settings.feedBaseUrl)
      .then(({ daily, monthly }) => {
        if (cancelled) return;
        setState((prev) => ({
          ...prev,
          cachedDailyFeed: daily,
          cachedMonthlyArchive: monthly || prev.cachedMonthlyArchive,
        }));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [state.settings.feedBaseUrl]);

  const todayKey = getTodayIstKey();
  const todaySeconds = state.studySecondsByDate[todayKey] || 0;
  const todayMinutes = Math.floor(todaySeconds / 60);
  const streakDays = useMemo(
    () => computeStudyStreak(state.studySecondsByDate),
    [state.studySecondsByDate]
  );

  const handleToggleBookmarkNews = (id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedNewsIds: prev.bookmarkedNewsIds.includes(id)
        ? prev.bookmarkedNewsIds.filter((x) => x !== id)
        : [id, ...prev.bookmarkedNewsIds],
    }));
  };

  const handleToggleReadNews = (id: string) => {
    setState((prev) => ({
      ...prev,
      readNewsIds: prev.readNewsIds.includes(id)
        ? prev.readNewsIds.filter((x) => x !== id)
        : [id, ...prev.readNewsIds],
    }));
  };

  const handleUpdateChapterProgress = (chapterId: string, update: Partial<ChapterProgress>) => {
    setState((prev) => {
      const existing = prev.chapterProgress[chapterId] || {
        status: 'not_started',
        confidence: 3,
        personalNote: '',
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        chapterProgress: {
          ...prev.chapterProgress,
          [chapterId]: {
            ...existing,
            ...update,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleCompleteMock = (attempt: MockAttempt) => {
    setState((prev) => {
      const wrongSet = new Set(prev.mistakeQuestionIds);
      for (const r of attempt.perQuestionResults) {
        if (r.isCorrect) wrongSet.delete(r.questionId);
        else if (r.selectedIndex !== null) wrongSet.add(r.questionId);
      }
      return {
        ...prev,
        mockAttempts: [attempt, ...prev.mockAttempts],
        mistakeQuestionIds: Array.from(wrongSet),
      };
    });
  };

  const handleSaveMainsAttempt = (attempt: MainsAttempt) => {
    setState((prev) => ({
      ...prev,
      mainsAttempts: [attempt, ...prev.mainsAttempts],
    }));
  };

  const handleAddVaultFile = async (file: File, bookId: string, chapterId?: string) => {
    const id = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    await saveVaultBlob(id, file);
    const fileType: VaultDocument['fileType'] = file.type.includes('pdf')
      ? 'pdf'
      : file.type.startsWith('image/')
        ? 'image'
        : 'note';
    const doc: VaultDocument = {
      id,
      title: file.name,
      bookId,
      chapterId,
      fileType,
      mimeType: file.type || 'application/octet-stream',
      sizeBytes: file.size,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, vaultDocs: [doc, ...prev.vaultDocs] }));
  };

  const handleAddTextNote = (title: string, bookId: string, textNote: string) => {
    const doc: VaultDocument = {
      id: `note-${Date.now()}`,
      title,
      bookId,
      fileType: 'note',
      mimeType: 'text/plain',
      sizeBytes: textNote.length,
      createdAt: new Date().toISOString(),
      textNote,
    };
    setState((prev) => ({ ...prev, vaultDocs: [doc, ...prev.vaultDocs] }));
  };

  const handleDeleteVaultDoc = async (id: string) => {
    await deleteVaultBlob(id).catch(() => undefined);
    setState((prev) => ({
      ...prev,
      vaultDocs: prev.vaultDocs.filter((d) => d.id !== id),
    }));
  };

  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tspsc-g1-backup-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (file: File) => {
    const txt = await file.text();
    const parsed = JSON.parse(txt) as Partial<PersistedAppState>;
    setState((prev) => ({ ...prev, ...parsed }));
  };

  const launchSubjectOrBookMock = (filterKey: string, title: string, bySubject = false) => {
    if (filterKey === 'rs-aggarwal-di' || filterKey === 'Data Interpretation') {
      setMocksSubTab('di');
      setTab('mocks');
      return;
    }
    const pool = allQuestions.filter((q) =>
      bySubject ? q.subject === filterKey : q.bookId === filterKey
    );
    const chosen = pool.length ? pool : allQuestions.slice(0, 10);
    setMocksSubTab('prelims');
    setPendingMockLaunch({
      mode: 'subject_mock',
      title: `${title} Practice`,
      questions: chosen,
      durationSec: chosen.length * 60,
    });
    setTab('mocks');
  };

  const formatTimer = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark">G1</div>
          <div>
            <div className="brand-title">TSPSC Group 1 Prep</div>
            <div className="brand-sub">English Medium • Prelims & Mains</div>
          </div>
        </div>

        <button
          type="button"
          className={`focus-pill ${focusRunning ? 'focus-on' : ''}`}
          onClick={() => setFocusRunning((r) => !r)}
          title="Tap to start/pause your daily focus study stopwatch"
        >
          {focusRunning ? <Pause size={13} /> : <Play size={13} />}
          <span>{formatTimer(todaySeconds)}</span>
        </button>
      </header>

      <main className="app-main">
        {tab === 'today' && (
          <TodayView
            feed={state.cachedDailyFeed}
            monthly={state.cachedMonthlyArchive}
            isSyncing={isSyncing}
            syncError={syncError}
            onRefreshFeed={handleRefreshFeed}
            bookmarkedNewsIds={state.bookmarkedNewsIds}
            readNewsIds={state.readNewsIds}
            onToggleBookmarkNews={handleToggleBookmarkNews}
            onToggleReadNews={handleToggleReadNews}
            onStartDailyQuiz={() => {
              const qs =
                state.cachedDailyFeed?.dailyMcqs?.length
                  ? state.cachedDailyFeed.dailyMcqs
                  : allQuestions.slice(0, 5);
              setMocksSubTab('prelims');
              setPendingMockLaunch({
                mode: 'daily_ca',
                title: `Daily CA Quiz (${state.cachedDailyFeed?.istDate || todayKey})`,
                questions: qs,
                durationSec: qs.length * 60,
              });
              setTab('mocks');
            }}
            onStartDailyEssay={() => {
              setMocksSubTab('mains');
              setTab('mocks');
            }}
            streakDays={streakDays}
            todayMinutes={todayMinutes}
            dailyTargetMinutes={state.settings.dailyTargetMinutes}
            examDate={state.settings.examDate}
            todayKey={todayKey}
          />
        )}

        {tab === 'books' && (
          <BooksView
            books={allBooks}
            chapterProgress={state.chapterProgress}
            onUpdateChapterProgress={handleUpdateChapterProgress}
            onStartBookMock={(bookId, title) => launchSubjectOrBookMock(bookId, title, false)}
            onAttachVaultFileForBook={() => setTab('vault')}
          />
        )}

        {tab === 'mocks' && (
          <MocksView
            allQuestions={allQuestions}
            dailyMcqs={state.cachedDailyFeed?.dailyMcqs || []}
            dailyEssayPrompt={state.cachedDailyFeed?.dailyEssayPrompt || null}
            mistakeIds={state.mistakeQuestionIds}
            bookmarkedQuestionIds={state.bookmarkedQuestionIds}
            scoringRule={state.settings.scoringPreference}
            onChangeScoringRule={(rule) => handleUpdateSettings({ scoringPreference: rule })}
            onToggleBookmarkQuestion={(qId) =>
              setState((prev) => ({
                ...prev,
                bookmarkedQuestionIds: prev.bookmarkedQuestionIds.includes(qId)
                  ? prev.bookmarkedQuestionIds.filter((x) => x !== qId)
                  : [...prev.bookmarkedQuestionIds, qId],
              }))
            }
            onCompleteMock={handleCompleteMock}
            onSaveMainsAttempt={handleSaveMainsAttempt}
            pendingLaunch={pendingMockLaunch}
            onClearPendingLaunch={() => setPendingMockLaunch(null)}
            subTab={mocksSubTab}
            onChangeSubTab={setMocksSubTab}
          />
        )}

        {tab === 'analyser' && (
          <AnalyserView
            attempts={state.mockAttempts}
            mainsAttempts={state.mainsAttempts}
            mistakeIds={state.mistakeQuestionIds}
            allQuestions={allQuestions}
            onLaunchMistakeRetest={() => {
              const mSet = new Set(state.mistakeQuestionIds);
              const pool = allQuestions.filter((q) => mSet.has(q.id));
              if (!pool.length) return;
              setMocksSubTab('prelims');
              setPendingMockLaunch({
                mode: 'mistake_retest',
                title: `Mistake Retest (${pool.length} Qs)`,
                questions: pool,
                durationSec: pool.length * 60,
              });
              setTab('mocks');
            }}
            onLaunchSubjectMock={(subj) => launchSubjectOrBookMock(subj, subj, true)}
          />
        )}

        {tab === 'vault' && (
          <VaultView
            books={allBooks}
            vaultDocs={state.vaultDocs}
            onAddVaultFile={handleAddVaultFile}
            onAddTextNote={handleAddTextNote}
            onDeleteVaultDoc={handleDeleteVaultDoc}
            feed={state.cachedDailyFeed}
            settings={state.settings}
            onUpdateSettings={handleUpdateSettings}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onTestSyncFeed={handleRefreshFeed}
          />
        )}
      </main>

      <nav className="bottom-tabs" aria-label="Main navigation">
        {(
          [
            ['today', 'Today', Newspaper],
            ['books', 'Books', BookMarked],
            ['mocks', 'Mocks', CheckSquare],
            ['analyser', 'Analyser', BarChart3],
            ['vault', 'Vault', FolderLock],
          ] as [TabId, string, typeof Newspaper][]
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            className={`tab-btn ${tab === id ? 'tab-active' : ''}`}
            onClick={() => setTab(id)}
          >
            <Icon size={20} />
            <span>{label}</span>
            {id === 'analyser' && state.mistakeQuestionIds.length > 0 && (
              <span className="tab-dot" />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
