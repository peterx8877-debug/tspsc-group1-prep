import type { MainsAttempt, MockAttempt } from '../types';

export interface SubjectStats {
  subject: string;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracyPct: number;
  avgTimeSec: number;
  status: 'strong' | 'moderate' | 'weak';
}

export interface SpeedAccuracyBreakdown {
  fastAccurate: number; // <= 60s and correct
  slowAccurate: number; // > 60s and correct
  fastWrong: number; // <= 60s and wrong (impulsive errors)
  slowWrong: number; // > 60s and wrong (concept gap)
}

export interface AnalyticsSummary {
  totalMocks: number;
  totalQuestionsSeen: number;
  overallAccuracyPct: number;
  averageMockScorePct: number;
  avgSecondsPerQuestion: number;
  subjectBreakdown: SubjectStats[];
  quadrant: SpeedAccuracyBreakdown;
  mainsCount: number;
  mainsAvgScore25: number;
  prescriptions: string[];
}

export function computeScoreAnalytics(
  attempts: MockAttempt[],
  mainsAttempts: MainsAttempt[]
): AnalyticsSummary {
  const subjectMap = new Map<
    string,
    { attempted: number; correct: number; wrong: number; skipped: number; totalSec: number }
  >();
  const quadrant: SpeedAccuracyBreakdown = {
    fastAccurate: 0,
    slowAccurate: 0,
    fastWrong: 0,
    slowWrong: 0,
  };

  let totalQuestionsSeen = 0;
  let totalAttempted = 0;
  let totalCorrect = 0;
  let totalTimeSec = 0;
  let pctSum = 0;

  for (const att of attempts) {
    pctSum += att.percentage;
    for (const q of att.perQuestionResults) {
      totalQuestionsSeen += 1;
      totalTimeSec += q.timeSec;
      const cur = subjectMap.get(q.subject) || {
        attempted: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        totalSec: 0,
      };
      cur.totalSec += q.timeSec;
      if (q.selectedIndex === null) {
        cur.skipped += 1;
      } else {
        cur.attempted += 1;
        totalAttempted += 1;
        if (q.isCorrect) {
          cur.correct += 1;
          totalCorrect += 1;
          if (q.timeSec <= 60) quadrant.fastAccurate += 1;
          else quadrant.slowAccurate += 1;
        } else {
          cur.wrong += 1;
          if (q.timeSec <= 60) quadrant.fastWrong += 1;
          else quadrant.slowWrong += 1;
        }
      }
      subjectMap.set(q.subject, cur);
    }
  }

  const subjectBreakdown: SubjectStats[] = Array.from(subjectMap.entries())
    .map(([subject, s]) => {
      const accuracyPct = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
      const count = s.attempted + s.skipped;
      const avgTimeSec = count > 0 ? Math.round(s.totalSec / count) : 0;
      const status: SubjectStats['status'] =
        accuracyPct >= 75 ? 'strong' : accuracyPct >= 50 ? 'moderate' : 'weak';
      return {
        subject,
        attempted: s.attempted,
        correct: s.correct,
        wrong: s.wrong,
        skipped: s.skipped,
        accuracyPct,
        avgTimeSec,
        status,
      };
    })
    .sort((a, b) => a.accuracyPct - b.accuracyPct);

  const overallAccuracyPct =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const averageMockScorePct = attempts.length > 0 ? Math.round(pctSum / attempts.length) : 0;
  const avgSecondsPerQuestion =
    totalQuestionsSeen > 0 ? Math.round(totalTimeSec / totalQuestionsSeen) : 0;

  const mainsAvgScore25 =
    mainsAttempts.length > 0
      ? Number(
          (
            mainsAttempts.reduce(
              (acc, m) =>
                acc +
                m.rubricScores.intro +
                m.rubricScores.content +
                m.rubricScores.dataLink +
                m.rubricScores.presentation +
                m.rubricScores.conclusion,
              0
            ) / mainsAttempts.length
          ).toFixed(1)
        )
      : 0;

  const prescriptions: string[] = [];
  if (attempts.length === 0) {
    prescriptions.push(
      'Attempt your first 10-question Mini Mock or Daily Current Affairs Quiz to unlock subject diagnostics and weak-area prescriptions.'
    );
  } else {
    const weakest = subjectBreakdown.filter((s) => s.attempted > 0 && s.accuracyPct < 60);
    if (weakest.length > 0) {
      prescriptions.push(
        `Priority Fix: Your accuracy in ${weakest
          .slice(0, 2)
          .map((w) => `${w.subject} (${w.accuracyPct}%)`)
          .join(' and ')} is below 60%. Review chapter notes & launch a Mistake Retest.`
      );
    }
    if (quadrant.fastWrong > quadrant.slowWrong && quadrant.fastWrong >= 2) {
      prescriptions.push(
        `Caution on Rushing: You have ${quadrant.fastWrong} fast-wrong answers (<=60s). Slow down on "Consider the following statements" traps.`
      );
    }
    if (quadrant.slowAccurate >= 3 || avgSecondsPerQuestion > 75) {
      prescriptions.push(
        `Speed Boost Needed: Average time is ${avgSecondsPerQuestion}s/Q. Practice R.S. Aggarwal DI mental-math ratios to stay under 55s/Q.`
      );
    }
    if (mainsAttempts.length === 0) {
      prescriptions.push(
        'Mains Readiness: Try at least 1 timed Paper VI (Telangana Movement) or Paper I (Essay) prompt in Mocks -> Mains Lab.'
      );
    }
    if (prescriptions.length === 0) {
      prescriptions.push(
        'Strong momentum! Maintain >75% accuracy while scaling up to 25-question mixed Prelims mocks + daily essay outlines.'
      );
    }
  }

  return {
    totalMocks: attempts.length,
    totalQuestionsSeen,
    overallAccuracyPct,
    averageMockScorePct,
    avgSecondsPerQuestion,
    subjectBreakdown,
    quadrant,
    mainsCount: mainsAttempts.length,
    mainsAvgScore25,
    prescriptions,
  };
}
