import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Grid,
  Layers,
  PenTool,
  Play,
  RotateCcw,
  ShieldAlert,
  BarChart2,
} from 'lucide-react';
import { DI_SETS } from '../data/diSets';
import { FLASHCARDS, MAINS_PROMPTS } from '../data/mockQuestions';
import type {
  DISet,
  MainsAttempt,
  MainsPrompt,
  MockAttempt,
  MockQuestion,
  QuestionResult,
} from '../types';
import { DIChartCard } from './DIChartCard';

export interface ActiveMockConfig {
  mode: MockAttempt['mode'];
  title: string;
  questions: MockQuestion[];
  durationSec: number;
}

interface MocksViewProps {
  allQuestions: MockQuestion[];
  dailyMcqs: MockQuestion[];
  dailyEssayPrompt: MainsPrompt | null;
  mistakeIds: string[];
  bookmarkedQuestionIds: string[];
  scoringRule: 'tspsc_no_neg' | 'upsc_strict';
  onChangeScoringRule: (rule: 'tspsc_no_neg' | 'upsc_strict') => void;
  onToggleBookmarkQuestion: (id: string) => void;
  onCompleteMock: (attempt: MockAttempt) => void;
  onSaveMainsAttempt: (attempt: MainsAttempt) => void;
  pendingLaunch: ActiveMockConfig | null;
  onClearPendingLaunch: () => void;
  subTab: 'prelims' | 'di' | 'mains' | 'flashcards';
  onChangeSubTab: (tab: 'prelims' | 'di' | 'mains' | 'flashcards') => void;
}

export const MocksView: React.FC<MocksViewProps> = ({
  allQuestions,
  dailyMcqs,
  dailyEssayPrompt,
  mistakeIds,
  bookmarkedQuestionIds,
  scoringRule,
  onChangeScoringRule,
  onToggleBookmarkQuestion,
  onCompleteMock,
  onSaveMainsAttempt,
  pendingLaunch,
  onClearPendingLaunch,
  subTab,
  onChangeSubTab,
}) => {

  // Active Mock Runner state
  const [activeMock, setActiveMock] = useState<ActiveMockConfig | null>(null);
  const [curIdx, setCurIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [markedForReview, setMarkedForReview] = useState<string[]>([]);
  const [perQTime, setPerQTime] = useState<Record<string, number>>({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [showPalette, setShowPalette] = useState(false);
  const [submittedAttempt, setSubmittedAttempt] = useState<MockAttempt | null>(null);

  // Mock Builder filters
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [questionLimit, setQuestionLimit] = useState<number>(15);

  // DI Practice state
  const [activeDiId, setActiveDiId] = useState<string>(DI_SETS[0].id);

  // Mains Simulator state
  const allMainsPrompts = useMemo(
    () => (dailyEssayPrompt ? [dailyEssayPrompt, ...MAINS_PROMPTS] : MAINS_PROMPTS),
    [dailyEssayPrompt]
  );
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    allMainsPrompts[0]?.id || MAINS_PROMPTS[0].id
  );
  const [mainsTimerSec, setMainsTimerSec] = useState(0);
  const [mainsRunning, setMainsRunning] = useState(false);
  const [showModelStruct, setShowModelStruct] = useState(false);
  const [mainsNotes, setMainsNotes] = useState('');
  const [rubric, setRubric] = useState({
    intro: 3,
    content: 3,
    dataLink: 3,
    presentation: 3,
    conclusion: 3,
  });
  const [mainsSavedToast, setMainsSavedToast] = useState(false);

  // Flashcards state
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  const diSetMap = useMemo(() => {
    const m = new Map<string, DISet>();
    for (const s of DI_SETS) m.set(s.id, s);
    return m;
  }, []);

  const subjectsList = useMemo(() => {
    const s = new Set(allQuestions.map((q) => q.subject));
    return ['All', ...Array.from(s)];
  }, [allQuestions]);

  const startMockSession = useCallback((config: ActiveMockConfig) => {
    setActiveMock(config);
    setCurIdx(0);
    setAnswers({});
    setMarkedForReview([]);
    setPerQTime({});
    setRemainingSec(config.durationSec);
    setShowPalette(false);
    setSubmittedAttempt(null);
  }, []);

  const submitActiveMock = useCallback(() => {
    if (!activeMock) return;
    const marksCorrect = scoringRule === 'upsc_strict' ? 2 : 1;
    const marksWrong = scoringRule === 'upsc_strict' ? -2 / 3 : 0;

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let totalTimeSec = 0;

    const perQuestionResults: QuestionResult[] = activeMock.questions.map((q) => {
      const sel = answers[q.id] ?? null;
      const t = perQTime[q.id] || 0;
      totalTimeSec += t;
      const isCorrect = sel !== null && sel === q.correctIndex;
      if (sel === null) skippedCount += 1;
      else if (isCorrect) correctCount += 1;
      else wrongCount += 1;
      return {
        questionId: q.id,
        subject: q.subject,
        bookId: q.bookId,
        selectedIndex: sel,
        correctIndex: q.correctIndex,
        isCorrect,
        timeSec: t,
      };
    });

    const rawScore = Number((correctCount * marksCorrect + wrongCount * marksWrong).toFixed(2));
    const maxScore = activeMock.questions.length * marksCorrect;
    const percentage = maxScore > 0 ? Math.max(0, Math.round((rawScore / maxScore) * 100)) : 0;

    const attempt: MockAttempt = {
      id: `att-${Date.now()}`,
      timestamp: new Date().toISOString(),
      mode: activeMock.mode,
      title: activeMock.title,
      scoringRule,
      totalQuestions: activeMock.questions.length,
      correctCount,
      wrongCount,
      skippedCount,
      score: rawScore,
      maxScore,
      percentage,
      totalTimeSec,
      perQuestionResults,
    };
    setSubmittedAttempt(attempt);
    onCompleteMock(attempt);
  }, [activeMock, answers, onCompleteMock, perQTime, scoringRule]);

  // Handle external launch triggers (Daily Quiz, Book Quiz, Mistake Retest, Daily Essay)
  useEffect(() => {
    if (pendingLaunch) {
      queueMicrotask(() => {
        startMockSession(pendingLaunch);
        onClearPendingLaunch();
      });
    }
  }, [pendingLaunch, onClearPendingLaunch, startMockSession]);

  // Mock Test live countdown + per-question timer
  useEffect(() => {
    if (!activeMock || submittedAttempt) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => (prev <= 1 ? 0 : prev - 1));
      const q = activeMock.questions[curIdx];
      if (q) {
        setPerQTime((prev) => ({ ...prev, [q.id]: (prev[q.id] || 0) + 1 }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeMock, submittedAttempt, curIdx]);

  // Auto-submit only once timer has genuinely counted down to 0
  useEffect(() => {
    if (
      activeMock &&
      !submittedAttempt &&
      remainingSec === 0 &&
      Object.keys(perQTime).length > 0
    ) {
      queueMicrotask(() => submitActiveMock());
    }
  }, [remainingSec, activeMock, submittedAttempt, perQTime, submitActiveMock]);

  // Mains countdown timer
  useEffect(() => {
    if (!mainsRunning) return;
    const t = window.setInterval(() => setMainsTimerSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [mainsRunning]);

  function launchCustomMock(mode: MockAttempt['mode'], customTitle?: string) {
    let pool = [...allQuestions];
    if (mode === 'daily_ca') {
      pool = dailyMcqs.length ? [...dailyMcqs] : allQuestions.slice(0, 5);
    } else if (mode === 'mistake_retest') {
      const mSet = new Set(mistakeIds);
      pool = allQuestions.filter((q) => mSet.has(q.id));
      if (pool.length === 0) pool = allQuestions.slice(0, 10);
    } else if (mode === 'subject_mock' && selectedSubject !== 'All') {
      pool = allQuestions.filter((q) => q.subject === selectedSubject);
    }

    // Shuffle deterministically-fresh via Math.random
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen =
      mode === 'daily_ca' || mode === 'di_drill'
        ? shuffled
        : shuffled.slice(0, Math.min(questionLimit, shuffled.length));

    startMockSession({
      mode,
      title:
        customTitle ||
        (mode === 'subject_mock' && selectedSubject !== 'All'
          ? `${selectedSubject} Mock`
          : mode === 'daily_ca'
            ? 'Daily Current Affairs Quiz'
            : mode === 'mistake_retest'
              ? 'Mistake Notebook Retest'
              : `TSPSC Prelims Mock (${chosen.length} Qs)`),
      questions: chosen,
      durationSec: chosen.length * 60,
    });
  }

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // --- ACTIVE MOCK RUNNER UI ---
  if (activeMock) {
    if (submittedAttempt) {
      return (
        <div className="view-stack">
          <div className="card result-hero">
            <span className="badge badge-gold">{submittedAttempt.title}</span>
            <h2 className="result-score">
              {submittedAttempt.score} / {submittedAttempt.maxScore} ({submittedAttempt.percentage}%)
            </h2>
            <p className="muted-sm">
              Rule: {submittedAttempt.scoringRule === 'tspsc_no_neg' ? 'TSPSC (+1 / 0 neg)' : 'UPSC Strict (+2 / -0.66)'}
              {' • '}Time: {formatClock(submittedAttempt.totalTimeSec)}
            </p>
            <div className="result-kpi-row">
              <div className="kpi-mini kpi-green">
                <strong>{submittedAttempt.correctCount}</strong>
                <span>Correct</span>
              </div>
              <div className="kpi-mini kpi-red">
                <strong>{submittedAttempt.wrongCount}</strong>
                <span>Wrong</span>
              </div>
              <div className="kpi-mini kpi-slate">
                <strong>{submittedAttempt.skippedCount}</strong>
                <span>Skipped</span>
              </div>
            </div>
            <div className="action-row">
              <button type="button" className="btn btn-gold" onClick={() => setActiveMock(null)}>
                Back to Test Studio
              </button>
            </div>
          </div>

          <div className="cards-list">
            {activeMock.questions.map((q, idx) => {
              const sel = answers[q.id] ?? null;
              const ok = sel === q.correctIndex;
              const linkedDi = q.diSetId ? diSetMap.get(q.diSetId) : undefined;
              return (
                <div key={q.id} className="card">
                  <div className="news-top-row">
                    <span className="badge badge-outline">
                      Q{idx + 1} • {q.subject}
                    </span>
                    <span className={`badge ${sel === null ? 'badge-outline' : ok ? 'badge-green' : 'badge-red'}`}>
                      {sel === null ? 'Skipped' : ok ? 'Correct' : 'Incorrect'} ({perQTime[q.id] || 0}s)
                    </span>
                  </div>
                  {linkedDi && <DIChartCard diSet={linkedDi} />}
                  <p className="q-stem">{q.stem}</p>
                  {q.statements && (
                    <div className="q-statements">
                      {q.statements.map((st, sIdx) => (
                        <div key={sIdx}>{st}</div>
                      ))}
                    </div>
                  )}
                  <div className="options-review">
                    {q.options.map((opt, oIdx) => {
                      const isRight = oIdx === q.correctIndex;
                      const isChosen = oIdx === sel;
                      return (
                        <div
                          key={oIdx}
                          className={`opt-rev ${isRight ? 'opt-right' : isChosen ? 'opt-wrong' : ''}`}
                        >
                          <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                        </div>
                      );
                    })}
                  </div>
                  <div className="explanation-box">
                    <strong>Explanation ({q.sourceTag}):</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const q = activeMock.questions[curIdx];
    const selectedOpt = answers[q.id] ?? null;
    const isMarked = markedForReview.includes(q.id);
    const isBookmarked = bookmarkedQuestionIds.includes(q.id);
    const linkedDi = q.diSetId ? diSetMap.get(q.diSetId) : undefined;

    return (
      <div className="view-stack">
        <div className="mock-topbar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setActiveMock(null)}>
            Exit
          </button>
          <div className="timer-badge">
            <Clock size={14} /> {formatClock(remainingSec)}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowPalette((v) => !v)}>
            <Grid size={14} /> {curIdx + 1}/{activeMock.questions.length}
          </button>
        </div>

        {showPalette && (
          <div className="card palette-grid">
            {activeMock.questions.map((pq, pIdx) => {
              const ans = answers[pq.id] !== undefined && answers[pq.id] !== null;
              const mk = markedForReview.includes(pq.id);
              return (
                <button
                  key={pq.id}
                  type="button"
                  className={`pal-btn ${pIdx === curIdx ? 'pal-cur' : ''} ${ans ? 'pal-ans' : ''} ${mk ? 'pal-mark' : ''}`}
                  onClick={() => {
                    setCurIdx(pIdx);
                    setShowPalette(false);
                  }}
                >
                  {pIdx + 1}
                </button>
              );
            })}
          </div>
        )}

        {linkedDi && <DIChartCard diSet={linkedDi} />}

        <div className="card question-card">
          <div className="news-top-row">
            <span className="badge badge-outline">
              {q.subject} • {q.difficulty}
            </span>
            <button
              type="button"
              className={`icon-btn ${isBookmarked ? 'active-gold' : ''}`}
              onClick={() => onToggleBookmarkQuestion(q.id)}
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          <h3 className="q-stem">
            Q{curIdx + 1}. {q.stem}
          </h3>
          {q.statements && (
            <div className="q-statements">
              {q.statements.map((st, sIdx) => (
                <div key={sIdx}>{st}</div>
              ))}
            </div>
          )}

          <div className="options-stack">
            {q.options.map((opt, oIdx) => (
              <button
                key={oIdx}
                type="button"
                className={`option-btn ${selectedOpt === oIdx ? 'option-selected' : ''}`}
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
              >
                <span className="opt-letter">{String.fromCharCode(65 + oIdx)}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div className="mock-actions-row">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: null }))}
            >
              Clear
            </button>
            <button
              type="button"
              className={`btn btn-sm ${isMarked ? 'btn-gold' : 'btn-ghost'}`}
              onClick={() =>
                setMarkedForReview((prev) =>
                  prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id]
                )
              }
            >
              {isMarked ? 'Marked' : 'Review'}
            </button>
          </div>
        </div>

        <div className="mock-footer-nav">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={curIdx === 0}
            onClick={() => setCurIdx((i) => Math.max(0, i - 1))}
          >
            Previous
          </button>
          {curIdx < activeMock.questions.length - 1 ? (
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => setCurIdx((i) => Math.min(activeMock.questions.length - 1, i + 1))}
            >
              Next Question
            </button>
          ) : (
            <button type="button" className="btn btn-green" onClick={submitActiveMock}>
              <CheckCircle2 size={16} /> Submit Test
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- TEST STUDIO SUB-TABS ---
  const activeDi = DI_SETS.find((d) => d.id === activeDiId) || DI_SETS[0];
  const activePrompt = allMainsPrompts.find((p) => p.id === selectedPromptId) || allMainsPrompts[0];
  const activeFlashcard = FLASHCARDS[fcIdx % FLASHCARDS.length];

  return (
    <div className="view-stack">
      <div className="chip-scroll">
        <button
          type="button"
          className={`chip ${subTab === 'prelims' ? 'chip-active' : ''}`}
          onClick={() => onChangeSubTab('prelims')}
        >
          Prelims Mocks
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'di' ? 'chip-active' : ''}`}
          onClick={() => onChangeSubTab('di')}
        >
          <BarChart2 size={13} /> DI Lab (R.S. Aggarwal)
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'mains' ? 'chip-active' : ''}`}
          onClick={() => onChangeSubTab('mains')}
        >
          <PenTool size={13} /> Mains & Essay Lab
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'flashcards' ? 'chip-active' : ''}`}
          onClick={() => onChangeSubTab('flashcards')}
        >
          <Layers size={13} /> Flashcards
        </button>
      </div>

      {subTab === 'prelims' && (
        <div className="cards-list">
          <div className="card">
            <h3 className="card-title">Scoring Simulation Rule</h3>
            <p className="muted-sm">
              Choose TSPSC Group 1 Prelims standard (+1, no negative) or UPSC strict calibration (+2, -0.66).
            </p>
            <div className="segmented" style={{ marginTop: 10 }}>
              <button
                type="button"
                className={scoringRule === 'tspsc_no_neg' ? 'seg-active' : ''}
                onClick={() => onChangeScoringRule('tspsc_no_neg')}
              >
                TSPSC Standard (+1 / 0)
              </button>
              <button
                type="button"
                className={scoringRule === 'upsc_strict' ? 'seg-active' : ''}
                onClick={() => onChangeScoringRule('upsc_strict')}
              >
                Strict UPSC (+2 / -0.66)
              </button>
            </div>
          </div>

          <div className="card">
            <span className="badge badge-gold">Custom Mock Generator</span>
            <h3 className="card-title">TSPSC Prelims Mixed or Subject Test</h3>
            <div className="form-grid">
              <label>
                <span className="muted-xs">Subject / Book Filter</span>
                <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                  {subjectsList.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="muted-xs">Number of Questions</span>
                <select value={questionLimit} onChange={(e) => setQuestionLimit(Number(e.target.value))}>
                  <option value={10}>10 Questions (10m Sprint)</option>
                  <option value={15}>15 Questions (15m Drill)</option>
                  <option value={25}>25 Questions (Mini Mock)</option>
                  <option value={allQuestions.length}>Full Bank ({allQuestions.length} Qs)</option>
                </select>
              </label>
            </div>
            <button
              type="button"
              className="btn btn-gold btn-full"
              style={{ marginTop: 12 }}
              onClick={() =>
                launchCustomMock(selectedSubject === 'All' ? 'mini_mock' : 'subject_mock')
              }
            >
              <Play size={16} /> Start Timed Mock Test
            </button>
          </div>

          <div className="quick-two-col">
            <div className="card">
              <span className="badge badge-sky">Auto-Updated Today</span>
              <h3 className="card-title">Daily CA Quiz</h3>
              <p className="muted-sm">{dailyMcqs.length} questions generated from today’s newspapers.</p>
              <button
                type="button"
                className="btn btn-ghost btn-full"
                onClick={() => launchCustomMock('daily_ca')}
              >
                <Play size={14} /> Launch Daily Quiz
              </button>
            </div>

            <div className="card">
              <span className="badge badge-red">Weak-Area Fix</span>
              <h3 className="card-title">Mistake Retest</h3>
              <p className="muted-sm">{mistakeIds.length} saved incorrect questions awaiting mastery.</p>
              <button
                type="button"
                className="btn btn-ghost btn-full"
                disabled={mistakeIds.length === 0}
                onClick={() => launchCustomMock('mistake_retest')}
              >
                <ShieldAlert size={14} /> Retest Mistakes
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'di' && (
        <div className="cards-list">
          <div className="chip-scroll">
            {DI_SETS.map((ds) => (
              <button
                key={ds.id}
                type="button"
                className={`chip ${activeDiId === ds.id ? 'chip-active' : ''}`}
                onClick={() => setActiveDiId(ds.id)}
              >
                {ds.chartType.toUpperCase()} Set
              </button>
            ))}
          </div>

          <DIChartCard diSet={activeDi} />

          <div className="card">
            <div className="card-header-row">
              <div>
                <h3 className="card-title">Timed DI Drill ({activeDi.questions.length} Qs)</h3>
                <p className="muted-sm">
                  Attempt this {activeDi.chartType} set in timed mode to log speed & accuracy into your Score Analyser.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={() =>
                  startMockSession({
                    mode: 'di_drill',
                    title: activeDi.title,
                    questions: activeDi.questions,
                    durationSec: activeDi.questions.length * 90,
                  })
                }
              >
                <Play size={14} /> Solve Timed Set
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'mains' && (
        <div className="cards-list">
          <div className="card">
            <label>
              <span className="muted-xs">Select Paper I–VI or Today’s Essay Prompt</span>
              <select value={activePrompt.id} onChange={(e) => {
                setSelectedPromptId(e.target.value);
                setMainsTimerSec(0);
                setMainsRunning(false);
                setShowModelStruct(false);
                setMainsSavedToast(false);
              }}>
                {allMainsPrompts.map((mp) => (
                  <option key={mp.id} value={mp.id}>
                    [{mp.paper} • {mp.marks}M] {mp.question.slice(0, 72)}...
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="card">
            <div className="news-top-row">
              <span className="badge badge-gold">
                {activePrompt.paper} • {activePrompt.marks} Marks ({activePrompt.durationMin}m target)
              </span>
              <span className="timer-badge">
                <Clock size={14} /> {formatClock(mainsTimerSec)}
              </span>
            </div>
            <h3 className="q-stem" style={{ marginTop: 8 }}>
              {activePrompt.question}
            </h3>
            <div className="muted-xs">Source: {activePrompt.sourceBook}</div>

            <div className="action-row" style={{ marginTop: 12 }}>
              <button
                type="button"
                className={`btn btn-sm ${mainsRunning ? 'btn-red' : 'btn-gold'}`}
                onClick={() => setMainsRunning((r) => !r)}
              >
                {mainsRunning ? 'Pause Timer' : 'Start Writing Timer'}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowModelStruct((s) => !s)}
              >
                {showModelStruct ? 'Hide Model Framework' : 'View Model Framework'}
              </button>
            </div>

            {showModelStruct && (
              <div className="mains-model-box">
                <p>
                  <strong>Intro:</strong> {activePrompt.modelStructure.intro}
                </p>
                <strong>Body Dimensions:</strong>
                <ul className="bullet-list">
                  {activePrompt.modelStructure.bodyPoints.map((bp, i) => (
                    <li key={i}>{bp}</li>
                  ))}
                </ul>
                <p>
                  <strong>Telangana / Data Value-Add:</strong> {activePrompt.modelStructure.telanganaOrDataLink}
                </p>
                <p>
                  <strong>Conclusion:</strong> {activePrompt.modelStructure.conclusion}
                </p>
              </div>
            )}

            <textarea
              className="note-textarea"
              rows={4}
              style={{ marginTop: 12 }}
              placeholder="Draft your answer outline, keywords, constitutional articles, or Telangana data points here..."
              value={mainsNotes}
              onChange={(e) => setMainsNotes(e.target.value)}
            />

            <div className="rubric-box">
              <h4>Self-Evaluation Rubric (1–5 each)</h4>
              {(
                [
                  ['intro', 'Introduction & Context'],
                  ['content', 'Core Conceptual Depth'],
                  ['dataLink', 'Telangana / Data Citations'],
                  ['presentation', 'Structure & Diagrams'],
                  ['conclusion', 'Balanced Way Forward'],
                ] as [keyof typeof rubric, string][]
              ).map(([k, lbl]) => (
                <div key={k} className="rubric-row">
                  <span>{lbl}</span>
                  <div className="rubric-pills">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`pal-btn ${rubric[k] === n ? 'pal-ans' : ''}`}
                        onClick={() => setRubric((prev) => ({ ...prev, [k]: n }))}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="btn btn-green btn-full"
                style={{ marginTop: 10 }}
                onClick={() => {
                  onSaveMainsAttempt({
                    id: `mains-${Date.now()}`,
                    promptId: activePrompt.id,
                    question: activePrompt.question,
                    paper: activePrompt.paper,
                    timestamp: new Date().toISOString(),
                    timeSpentSec: mainsTimerSec,
                    rubricScores: rubric,
                    selfNotes: mainsNotes,
                  });
                  setMainsRunning(false);
                  setMainsSavedToast(true);
                }}
              >
                Save Mains Self-Score (
                {rubric.intro + rubric.content + rubric.dataLink + rubric.presentation + rubric.conclusion}
                /25)
              </button>
              {mainsSavedToast && (
                <div className="muted-xs text-green" style={{ marginTop: 6 }}>
                  Saved to Score Analyser!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'flashcards' && (
        <div className="cards-list">
          <div className="card flashcard" onClick={() => setFcFlipped((f) => !f)}>
            <div className="news-top-row">
              <span className="badge badge-gold">{activeFlashcard.subject}</span>
              <span className="muted-xs">
                Card {(fcIdx % FLASHCARDS.length) + 1} / {FLASHCARDS.length} • Tap to flip
              </span>
            </div>
            <div className="fc-body">
              <div className="fc-side-tag">{fcFlipped ? 'ANSWER' : 'QUESTION'}</div>
              <p className="fc-text">{fcFlipped ? activeFlashcard.back : activeFlashcard.front}</p>
            </div>
            <div className="muted-xs">{activeFlashcard.tag}</div>
          </div>

          <div className="mock-footer-nav">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setFcFlipped(false);
                setFcIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
            >
              Previous Card
            </button>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => {
                setFcFlipped(false);
                setFcIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
            >
              <RotateCcw size={14} /> Next Card
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
