import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  Clock,
  ShieldAlert,
  Target,
  TrendingUp,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { computeScoreAnalytics } from '../services/analytics';
import type { MainsAttempt, MockAttempt, MockQuestion } from '../types';

interface AnalyserViewProps {
  attempts: MockAttempt[];
  mainsAttempts: MainsAttempt[];
  mistakeIds: string[];
  allQuestions: MockQuestion[];
  onLaunchMistakeRetest: () => void;
  onLaunchSubjectMock: (subject: string) => void;
}

export const AnalyserView: React.FC<AnalyserViewProps> = ({
  attempts,
  mainsAttempts,
  mistakeIds,
  allQuestions,
  onLaunchMistakeRetest,
  onLaunchSubjectMock,
}) => {
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);
  const analytics = useMemo(
    () => computeScoreAnalytics(attempts, mainsAttempts),
    [attempts, mainsAttempts]
  );

  const qMap = useMemo(() => {
    const m = new Map<string, MockQuestion>();
    for (const q of allQuestions) m.set(q.id, q);
    return m;
  }, [allQuestions]);

  // SVG Score Trend chart across recent attempts (chronological)
  const trendAttempts = useMemo(() => [...attempts].slice(0, 12).reverse(), [attempts]);

  const renderTrendChart = () => {
    if (trendAttempts.length === 0) return null;
    const w = 360;
    const h = 160;
    const padL = 32;
    const padR = 14;
    const padT = 16;
    const padB = 26;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const getX = (i: number) =>
      trendAttempts.length === 1 ? padL + cw / 2 : padL + (i / (trendAttempts.length - 1)) * cw;
    const getY = (pct: number) => padT + ch - (Math.min(100, Math.max(0, pct)) / 100) * ch;
    const pts = trendAttempts.map((a, i) => `${getX(i).toFixed(1)},${getY(a.percentage).toFixed(1)}`).join(' ');

    return (
      <div className="card">
        <div className="card-header-row">
          <h3 className="card-title">
            <TrendingUp size={16} /> Score Progression (%)
          </h3>
          <span className="muted-xs">Last {trendAttempts.length} mocks</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="di-svg-chart">
          {[0, 50, 75, 100].map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" />
                <text x={padL - 5} y={y + 3} textAnchor="end" fill="#94A3B8" fontSize="9">
                  {val}%
                </text>
              </g>
            );
          })}
          {trendAttempts.length > 1 && (
            <polyline fill="none" stroke="#F59E0B" strokeWidth="2.8" points={pts} />
          )}
          {trendAttempts.map((a, i) => (
            <g key={a.id}>
              <circle cx={getX(i)} cy={getY(a.percentage)} r="4.5" fill="#F59E0B" stroke="#0B1220" strokeWidth="1.5" />
              <text x={getX(i)} y={getY(a.percentage) - 8} textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="700">
                {a.percentage}%
              </text>
              <text x={getX(i)} y={h - 6} textAnchor="middle" fill="#94A3B8" fontSize="8.5">
                M{i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="view-stack">
      {/* Top KPI Grid */}
      <section className="kpi-grid-4">
        <div className="card kpi-box">
          <div className="kpi-icon text-gold">
            <Target size={17} />
          </div>
          <div className="kpi-num">{analytics.overallAccuracyPct}%</div>
          <div className="muted-xs">Accuracy</div>
        </div>
        <div className="card kpi-box">
          <div className="kpi-icon text-sky">
            <Activity size={17} />
          </div>
          <div className="kpi-num">{analytics.averageMockScorePct}%</div>
          <div className="muted-xs">Avg Score ({analytics.totalMocks})</div>
        </div>
        <div className="card kpi-box">
          <div className="kpi-icon text-green">
            <Clock size={17} />
          </div>
          <div className="kpi-num">{analytics.avgSecondsPerQuestion}s</div>
          <div className="muted-xs">Avg Speed / Q</div>
        </div>
        <div className="card kpi-box">
          <div className="kpi-icon text-purple">
            <Award size={17} />
          </div>
          <div className="kpi-num">{analytics.mainsAvgScore25}/25</div>
          <div className="muted-xs">Mains ({analytics.mainsCount})</div>
        </div>
      </section>

      {/* Prescriptions */}
      <div className="card prescription-card">
        <div className="card-header-row">
          <h3 className="card-title">Smart Study Prescription</h3>
          {mistakeIds.length > 0 && (
            <button type="button" className="btn btn-gold btn-sm" onClick={onLaunchMistakeRetest}>
              <ShieldAlert size={14} /> Fix {mistakeIds.length} Mistakes
            </button>
          )}
        </div>
        <ul className="bullet-list">
          {analytics.prescriptions.map((p, idx) => (
            <li key={idx}>{p}</li>
          ))}
        </ul>
      </div>

      {renderTrendChart()}

      {/* Speed vs Accuracy Quadrant */}
      {analytics.totalQuestionsSeen > 0 && (
        <div className="card">
          <h3 className="card-title">Speed vs Accuracy Diagnostic (60s Threshold)</h3>
          <div className="quadrant-grid">
            <div className="quad-cell quad-green">
              <strong>{analytics.quadrant.fastAccurate}</strong>
              <span>Fast & Accurate (≤60s)</span>
            </div>
            <div className="quad-cell quad-sky">
              <strong>{analytics.quadrant.slowAccurate}</strong>
              <span>Slow & Accurate (&gt;60s)</span>
            </div>
            <div className="quad-cell quad-amber">
              <strong>{analytics.quadrant.fastWrong}</strong>
              <span>Fast & Wrong (Impulsive)</span>
            </div>
            <div className="quad-cell quad-red">
              <strong>{analytics.quadrant.slowWrong}</strong>
              <span>Slow & Wrong (Concept Gap)</span>
            </div>
          </div>
        </div>
      )}

      {/* Subject Mastery Matrix */}
      <div className="card">
        <h3 className="card-title">Subject-Wise Accuracy Breakdown</h3>
        {analytics.subjectBreakdown.length === 0 ? (
          <p className="muted-sm">No mock test history yet. Complete any quiz to see per-subject accuracy bars.</p>
        ) : (
          <div className="subject-bars">
            {analytics.subjectBreakdown.map((sub) => (
              <div key={sub.subject} className="sub-bar-row">
                <div className="stat-row">
                  <span className="sub-name">{sub.subject}</span>
                  <div className="pill-group">
                    <span className="muted-xs">
                      {sub.correct}/{sub.attempted} ({sub.avgTimeSec}s/Q)
                    </span>
                    <span className={`badge badge-status-${sub.status}`}>{sub.accuracyPct}%</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill fill-${sub.status}`}
                    style={{ width: `${sub.accuracyPct}%` }}
                  />
                </div>
                {sub.status !== 'strong' && (
                  <button
                    type="button"
                    className="text-link-btn"
                    onClick={() => onLaunchSubjectMock(sub.subject)}
                  >
                    Launch {sub.subject} Drill →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Attempt Log */}
      <div className="card">
        <h3 className="card-title">Attempt History & Review ({attempts.length})</h3>
        {attempts.length === 0 ? (
          <p className="muted-sm">Your Prelims, DI, and Daily CA attempts will appear here.</p>
        ) : (
          <div className="cards-list" style={{ marginTop: 10 }}>
            {attempts.map((att) => {
              const isOpen = expandedAttemptId === att.id;
              return (
                <div key={att.id} className="attempt-item">
                  <div
                    className="attempt-head"
                    onClick={() => setExpandedAttemptId(isOpen ? null : att.id)}
                  >
                    <div>
                      <strong>{att.title}</strong>
                      <div className="muted-xs">
                        {new Date(att.timestamp).toLocaleString()} • {att.correctCount}C / {att.wrongCount}W / {att.skippedCount}S
                      </div>
                    </div>
                    <div className="pill-group">
                      <span className="badge badge-gold">
                        {att.score}/{att.maxScore} ({att.percentage}%)
                      </span>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  {isOpen && (
                    <div className="attempt-detail">
                      {att.perQuestionResults.map((res, rIdx) => {
                        const q = qMap.get(res.questionId);
                        return (
                          <div key={res.questionId} className="attempt-q-row">
                            <span className={res.isCorrect ? 'text-green' : res.selectedIndex === null ? 'muted-xs' : 'text-red'}>
                              Q{rIdx + 1} ({res.subject}) —{' '}
                              {res.selectedIndex === null ? 'Skipped' : res.isCorrect ? 'Right' : 'Wrong'} • {res.timeSec}s
                            </span>
                            {q && <div className="muted-xs">{q.stem.slice(0, 95)}...</div>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
