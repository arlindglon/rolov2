// ============================================
// ROULETTE MASTER PRO - PREDICTION ENGINE v3
// Professional Learning Predictor
// Features: MPAS, Exclusion, Counter-Pattern,
// Streak Reversal, Session Adaptation, Smart Skip
// ============================================

export type Dozen = 1 | 2 | 3;

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getDozen(num: number): Dozen | 0 {
  if (num === 0) return 0;
  if (num >= 1 && num <= 12) return 1;
  if (num >= 13 && num <= 24) return 2;
  if (num >= 25 && num <= 36) return 3;
  return 0;
}

export function getDozenLabel(d: Dozen): string {
  if (d === 1) return '1st (1-12)';
  if (d === 2) return '2nd (13-24)';
  return '3rd (25-36)';
}

export function getDozenShortLabel(d: Dozen): string {
  if (d === 1) return '1st';
  if (d === 2) return '2nd';
  return '3rd';
}

function isD1(n: number): boolean { return n > 0 && n < 13; }
function isD2(n: number): boolean { return n > 12 && n < 25; }
function isD3(n: number): boolean { return n > 24 && n < 37; }

// ============================================
// PATTERN RESULT
// ============================================

export interface PatternResult {
  result: string;
  patternCode: string;
  predictedDozens: Dozen[];
}

// ============================================
// ORIGINAL PHP PATTERN DETECTION (v2 - kept)
// ============================================

export function detectPattern(last6: number[]): PatternResult | null {
  if (last6.length < 6) return null;
  const [n1, n2, n3, n4, n5, n6] = last6;

  // BEEM (3 different dozens alternating)
  if (isD1(n6) && isD2(n5) && isD3(n4)) return { result: "1st and 3rd (beem)", patternCode: "beem", predictedDozens: [1, 3] };
  if (isD2(n6) && isD3(n5) && isD1(n4)) return { result: "1st and 2nd (beem)", patternCode: "beem", predictedDozens: [1, 2] };
  if (isD3(n6) && isD1(n5) && isD2(n4)) return { result: "2nd and 3rd (beem)", patternCode: "beem", predictedDozens: [2, 3] };
  if (isD1(n6) && isD3(n5) && isD2(n4)) return { result: "1st and 2nd (beem)", patternCode: "beem", predictedDozens: [1, 2] };
  if (isD2(n6) && isD1(n5) && isD3(n4)) return { result: "2nd and 3rd (beem)", patternCode: "beem", predictedDozens: [2, 3] };
  if (isD3(n6) && isD2(n5) && isD1(n4)) return { result: "1st and 3rd (beem)", patternCode: "beem", predictedDozens: [1, 3] };

  // new (12)
  if (isD1(n6) && isD2(n5)) return { result: "1st and 2nd (new)", patternCode: "new", predictedDozens: [1, 2] };
  if (isD1(n6) && isD2(n5) && isD2(n4)) return { result: "1st and 2nd (new)", patternCode: "new", predictedDozens: [1, 2] };
  if (isD1(n6) && isD2(n5) && isD2(n4) && isD2(n3)) return { result: "1st and 2nd (new)", patternCode: "new", predictedDozens: [1, 2] };
  if (isD1(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2)) return { result: "1st and 2nd (new)", patternCode: "new", predictedDozens: [1, 2] };
  if (isD1(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2) && isD2(n1)) return { result: "1st and 2nd (new)", patternCode: "new", predictedDozens: [1, 2] };

  // i (23)
  if (isD2(n6) && isD3(n5)) return { result: "2nd and 3rd (i)", patternCode: "i", predictedDozens: [2, 3] };
  if (isD2(n6) && isD3(n5) && isD3(n4)) return { result: "2nd and 3rd (i)", patternCode: "i", predictedDozens: [2, 3] };
  if (isD2(n6) && isD3(n5) && isD3(n4) && isD3(n3)) return { result: "2nd and 3rd (i)", patternCode: "i", predictedDozens: [2, 3] };
  if (isD2(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2)) return { result: "2nd and 3rd (i)", patternCode: "i", predictedDozens: [2, 3] };
  if (isD2(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2) && isD3(n1)) return { result: "2nd and 3rd (i)", patternCode: "i", predictedDozens: [2, 3] };

  // j (13)
  if (isD1(n6) && isD3(n5)) return { result: "1st and 3rd (j)", patternCode: "j", predictedDozens: [1, 3] };
  if (isD1(n6) && isD3(n5) && isD3(n4)) return { result: "1st and 3rd (j)", patternCode: "j", predictedDozens: [1, 3] };
  if (isD1(n6) && isD3(n5) && isD3(n4) && isD3(n3)) return { result: "1st and 3rd (j)", patternCode: "j", predictedDozens: [1, 3] };
  if (isD1(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2)) return { result: "1st and 3rd (j)", patternCode: "j", predictedDozens: [1, 3] };
  if (isD1(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2) && isD3(n1)) return { result: "1st and 3rd (j)", patternCode: "j", predictedDozens: [1, 3] };

  // k (32)
  if (isD3(n6) && isD2(n5)) return { result: "2nd and 3rd (k)", patternCode: "k", predictedDozens: [2, 3] };
  if (isD3(n6) && isD2(n5) && isD2(n4)) return { result: "2nd and 3rd (k)", patternCode: "k", predictedDozens: [2, 3] };
  if (isD3(n6) && isD2(n5) && isD2(n4) && isD2(n3)) return { result: "2nd and 3rd (k)", patternCode: "k", predictedDozens: [2, 3] };
  if (isD3(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2)) return { result: "2nd and 3rd (k)", patternCode: "k", predictedDozens: [2, 3] };
  if (isD3(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2) && isD2(n1)) return { result: "2nd and 3rd (k)", patternCode: "k", predictedDozens: [2, 3] };

  // ll (31)
  if (isD3(n6) && isD1(n5)) return { result: "1st and 3rd (ll)", patternCode: "ll", predictedDozens: [1, 3] };
  if (isD3(n6) && isD1(n5) && isD1(n4)) return { result: "1st and 3rd (ll)", patternCode: "ll", predictedDozens: [1, 3] };
  if (isD3(n6) && isD1(n5) && isD1(n4) && isD1(n3)) return { result: "1st and 3rd (ll)", patternCode: "ll", predictedDozens: [1, 3] };
  if (isD3(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2)) return { result: "1st and 3rd (ll)", patternCode: "ll", predictedDozens: [1, 3] };
  if (isD3(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2) && isD1(n1)) return { result: "1st and 3rd (ll)", patternCode: "ll", predictedDozens: [1, 3] };

  // m (21)
  if (isD2(n6) && isD1(n5)) return { result: "1st and 2nd (m)", patternCode: "m", predictedDozens: [1, 2] };
  if (isD2(n6) && isD1(n5) && isD1(n4)) return { result: "1st and 2nd (m)", patternCode: "m", predictedDozens: [1, 2] };
  if (isD2(n6) && isD1(n5) && isD1(n4) && isD1(n3)) return { result: "1st and 2nd (m)", patternCode: "m", predictedDozens: [1, 2] };
  if (isD2(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2)) return { result: "1st and 2nd (m)", patternCode: "m", predictedDozens: [1, 2] };
  if (isD2(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2) && isD1(n1)) return { result: "1st and 2nd (m)", patternCode: "m", predictedDozens: [1, 2] };

  // n (112)
  if (isD1(n6) && isD1(n5) && isD2(n4)) return { result: "1st and 2nd (n)", patternCode: "n", predictedDozens: [1, 2] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD2(n3)) return { result: "1st and 2nd (n)", patternCode: "n", predictedDozens: [1, 2] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD2(n2)) return { result: "1st and 2nd (n)", patternCode: "n", predictedDozens: [1, 2] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2) && isD2(n1)) return { result: "1st and 2nd (n)", patternCode: "n", predictedDozens: [1, 2] };

  // o (223)
  if (isD2(n6) && isD2(n5) && isD3(n4)) return { result: "2nd and 3rd (o)", patternCode: "o", predictedDozens: [2, 3] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD3(n3)) return { result: "2nd and 3rd (o)", patternCode: "o", predictedDozens: [2, 3] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD3(n2)) return { result: "2nd and 3rd (o)", patternCode: "o", predictedDozens: [2, 3] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2) && isD3(n1)) return { result: "2nd and 3rd (o)", patternCode: "o", predictedDozens: [2, 3] };

  // p (113)
  if (isD1(n6) && isD1(n5) && isD3(n4)) return { result: "1st and 3rd (p)", patternCode: "p", predictedDozens: [1, 3] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD3(n3)) return { result: "1st and 3rd (p)", patternCode: "p", predictedDozens: [1, 3] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD3(n2)) return { result: "1st and 3rd (p)", patternCode: "p", predictedDozens: [1, 3] };
  if (isD1(n6) && isD1(n5) && isD1(n4) && isD1(n3) && isD1(n2) && isD3(n1)) return { result: "1st and 3rd (p)", patternCode: "p", predictedDozens: [1, 3] };

  // q (332)
  if (isD3(n6) && isD3(n5) && isD2(n4)) return { result: "2nd and 3rd (q)", patternCode: "q", predictedDozens: [2, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD2(n3)) return { result: "2nd and 3rd (q)", patternCode: "q", predictedDozens: [2, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD2(n2)) return { result: "2nd and 3rd (q)", patternCode: "q", predictedDozens: [2, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2) && isD2(n1)) return { result: "2nd and 3rd (q)", patternCode: "q", predictedDozens: [2, 3] };

  // r (331)
  if (isD3(n6) && isD3(n5) && isD1(n4)) return { result: "1st and 3rd (r)", patternCode: "r", predictedDozens: [1, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD1(n3)) return { result: "1st and 3rd (r)", patternCode: "r", predictedDozens: [1, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD1(n2)) return { result: "1st and 3rd (r)", patternCode: "r", predictedDozens: [1, 3] };
  if (isD3(n6) && isD3(n5) && isD3(n4) && isD3(n3) && isD3(n2) && isD1(n1)) return { result: "1st and 3rd (r)", patternCode: "r", predictedDozens: [1, 3] };

  // s (221)
  if (isD2(n6) && isD2(n5) && isD1(n4)) return { result: "1st and 2nd (s)", patternCode: "s", predictedDozens: [1, 2] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD1(n3)) return { result: "1st and 2nd (s)", patternCode: "s", predictedDozens: [1, 2] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD1(n2)) return { result: "1st and 2nd (s)", patternCode: "s", predictedDozens: [1, 2] };
  if (isD2(n6) && isD2(n5) && isD2(n4) && isD2(n3) && isD2(n2) && isD1(n1)) return { result: "1st and 2nd (s)", patternCode: "s", predictedDozens: [1, 2] };

  return { result: "wait", patternCode: "wait", predictedDozens: [] };
}

// ============================================
// 1. MULTI-PATTERN AGREEMENT SYSTEM (MPAS)
// ============================================

export interface MPAResult {
  patterns: PatternResult[];
  agreedDozens: Dozen[];
  agreementCount: number;
  totalMethods: number;
  isAgreement: boolean;
}

function detectPattern4Window(last4: number[]): PatternResult | null {
  if (last4.length < 4) return null;
  const [n1, n2, n3, n4] = last4; // n4 is newest

  // Double-dozen patterns (n4= newest, n3=prev, n2=prevprev)
  if (isD1(n4) && isD1(n3) && isD2(n2)) return { result: "D1+D2 (4w)", patternCode: "n_4w", predictedDozens: [1, 2] };
  if (isD2(n4) && isD2(n3) && isD3(n2)) return { result: "D2+D3 (4w)", patternCode: "o_4w", predictedDozens: [2, 3] };
  if (isD1(n4) && isD1(n3) && isD3(n2)) return { result: "D1+D3 (4w)", patternCode: "p_4w", predictedDozens: [1, 3] };
  if (isD3(n4) && isD3(n3) && isD2(n2)) return { result: "D2+D3 (4w)", patternCode: "q_4w", predictedDozens: [2, 3] };
  if (isD3(n4) && isD3(n3) && isD1(n2)) return { result: "D1+D3 (4w)", patternCode: "r_4w", predictedDozens: [1, 3] };
  if (isD2(n4) && isD2(n3) && isD1(n2)) return { result: "D1+D2 (4w)", patternCode: "s_4w", predictedDozens: [1, 2] };

  // Simple transitions
  if (isD1(n4) && isD2(n3)) return { result: "D1+D2 (4w)", patternCode: "new_4w", predictedDozens: [1, 2] };
  if (isD2(n4) && isD3(n3)) return { result: "D2+D3 (4w)", patternCode: "i_4w", predictedDozens: [2, 3] };
  if (isD1(n4) && isD3(n3)) return { result: "D1+D3 (4w)", patternCode: "j_4w", predictedDozens: [1, 3] };
  if (isD3(n4) && isD2(n3)) return { result: "D2+D3 (4w)", patternCode: "k_4w", predictedDozens: [2, 3] };
  if (isD3(n4) && isD1(n3)) return { result: "D1+D3 (4w)", patternCode: "ll_4w", predictedDozens: [1, 3] };
  if (isD2(n4) && isD1(n3)) return { result: "D1+D2 (4w)", patternCode: "m_4w", predictedDozens: [1, 2] };

  return null;
}

function detectTransition2Spin(newest: number, second: number): PatternResult | null {
  const dNew = getDozen(newest);
  const dOld = getDozen(second);
  if (dNew === 0 || dOld === 0) return null;
  if (dNew === dOld) return null; // same dozen = no useful transition

  const dozens = [dNew, dOld].sort() as Dozen[];
  return {
    result: `${getDozenShortLabel(dozens[0])}+${getDozenShortLabel(dozens[1])} (2w)`,
    patternCode: "trans_2w",
    predictedDozens: dozens,
  };
}

export function calculateMPA(history: number[]): MPAResult {
  const patterns: PatternResult[] = [];

  // Method 1: Full 6-spin pattern detection (original)
  if (history.length >= 6) {
    const last6 = [...history].slice(0, 6).reverse();
    const p = detectPattern(last6);
    if (p && p.patternCode !== 'wait') patterns.push(p);
  }

  // Method 2: 4-spin simplified pattern
  if (history.length >= 4) {
    const last4 = [...history].slice(0, 4).reverse();
    const p4 = detectPattern4Window(last4);
    if (p4) patterns.push(p4);
  }

  // Method 3: 2-spin transition
  if (history.length >= 2) {
    const p2 = detectTransition2Spin(history[0], history[1]);
    if (p2) patterns.push(p2);
  }

  if (patterns.length === 0) {
    return { patterns: [], agreedDozens: [], agreementCount: 0, totalMethods: 0, isAgreement: false };
  }

  // Count how many methods predict each dozen
  const dozenCounts: Record<number, number> = {};
  for (const p of patterns) {
    for (const d of p.predictedDozens) {
      dozenCounts[d] = (dozenCounts[d] || 0) + 1;
    }
  }

  const agreedDozens = Object.entries(dozenCounts)
    .filter(([_, count]) => count >= 2)
    .map(([d, _]) => Number(d) as Dozen)
    .sort((a, b) => dozenCounts[b] - dozenCounts[a]);

  const agreementCount = agreedDozens.length > 0
    ? Math.max(...agreedDozens.map(d => dozenCounts[d]))
    : 0;

  return {
    patterns,
    agreedDozens,
    agreementCount,
    totalMethods: patterns.length,
    isAgreement: agreedDozens.length > 0,
  };
}

// ============================================
// 2. EXCLUSION SYSTEM
// ============================================

export interface ExclusionResult {
  excludedDozen: Dozen | null;
  reason: string;
  confidence: number;
  suggestedDozens: Dozen[];
}

export function calculateExclusion(history: number[]): ExclusionResult {
  if (history.length < 3) {
    return { excludedDozen: null, reason: '', confidence: 0, suggestedDozens: [] };
  }

  // Check 1: Consecutive streak (3+ same dozen)
  const recentDozen = getDozen(history[0]);
  if (recentDozen !== 0) {
    let streak = 0;
    for (const num of history) {
      if (getDozen(num) === recentDozen) streak++;
      else break;
    }
    if (streak >= 3) {
      const remaining = [1, 2, 3].filter(d => d !== recentDozen) as Dozen[];
      return {
        excludedDozen: recentDozen as Dozen,
        reason: `${getDozenShortLabel(recentDozen as Dozen)} ${streak}x একটানা`,
        confidence: Math.min(streak * 15, 85),
        suggestedDozens: remaining,
      };
    }
  }

  // Check 2: Frequency in last 10 spins (>45% in one dozen)
  if (history.length >= 8) {
    const last10 = history.slice(0, Math.min(10, history.length));
    const counts: Record<Dozen, number> = { 1: 0, 2: 0, 3: 0 };
    for (const num of last10) {
      const d = getDozen(num);
      if (d !== 0) counts[d as Dozen]++;
    }
    const total = counts[1] + counts[2] + counts[3];
    if (total > 0) {
      for (const [d, count] of Object.entries(counts)) {
        const pct = count / total;
        if (pct > 0.45) {
          const dozen = Number(d) as Dozen;
          const remaining = [1, 2, 3].filter(x => x !== dozen) as Dozen[];
          return {
            excludedDozen: dozen,
            reason: `${getDozenShortLabel(dozen)} ${count}/${total} (${Math.round(pct * 100)}%) শেষ ${last10.length} স্পিনে`,
            confidence: Math.round(pct * 100),
            suggestedDozens: remaining,
          };
        }
      }
    }
  }

  return { excludedDozen: null, reason: '', confidence: 0, suggestedDozens: [] };
}

// ============================================
// 3. STREAK REVERSAL ANALYSIS
// ============================================

export type StreakPhase = 'none' | 'forming' | 'watching' | 'confirmed' | 'overdue';

export interface StreakReversalResult {
  dozen: Dozen | 0;
  length: number;
  phase: StreakPhase;
  recommendedDozens: Dozen[];
  description: string;
}

export function analyzeStreakReversal(history: number[]): StreakReversalResult {
  if (history.length === 0) {
    return { dozen: 0, length: 0, phase: 'none', recommendedDozens: [], description: '' };
  }

  const lastDozen = getDozen(history[0]);
  if (lastDozen === 0) {
    return { dozen: 0, length: 0, phase: 'none', recommendedDozens: [], description: '' };
  }

  let length = 0;
  for (const num of history) {
    if (getDozen(num) === lastDozen) length++;
    else break;
  }

  const oppositeDozens = [1, 2, 3].filter(d => d !== lastDozen) as Dozen[];
  let phase: StreakPhase;
  let description: string;

  if (length >= 5) {
    phase = 'overdue';
    description = `${getDozenShortLabel(lastDozen as Dozen)} ${length}x streak reversal OVERDUE`;
  } else if (length === 4) {
    phase = 'confirmed';
    description = `${getDozenShortLabel(lastDozen as Dozen)} 4x streak reversal confirmed`;
  } else if (length === 3) {
    phase = 'watching';
    description = `${getDozenShortLabel(lastDozen as Dozen)} 3x streak watching`;
  } else if (length === 2) {
    phase = 'forming';
    description = '';
  } else {
    phase = 'none';
    description = '';
  }

  return { dozen: lastDozen as Dozen, length, phase, recommendedDozens: oppositeDozens, description };
}

// ============================================
// 4. COUNTER-PATTERN DETECTION
// ============================================

export interface CounterPatternResult {
  patternCode: string;
  consecutiveFailures: number;
  counterDozens: Dozen[];
  reason: string;
}

export function detectCounterPatterns(entries: HistoryEntry[]): CounterPatternResult | null {
  const verified = entries.filter(e => e.isCorrect !== null);
  if (verified.length < 3) return null;

  const lastPattern = verified[verified.length - 1].patternCode;
  if (lastPattern === 'wait') return null;

  let consecutiveFailures = 0;
  for (let i = verified.length - 1; i >= 0; i--) {
    if (verified[i].patternCode === lastPattern) {
      if (verified[i].isCorrect === false) consecutiveFailures++;
      else break;
    } else {
      break;
    }
  }

  if (consecutiveFailures >= 3) {
    const failedPattern = verified[verified.length - 1];
    const predictedDozens = failedPattern.predictedDozens;
    const counterDozens = [1, 2, 3].filter(d => !predictedDozens.includes(d as Dozen)) as Dozen[];

    if (counterDozens.length > 0) {
      return {
        patternCode: lastPattern,
        consecutiveFailures,
        counterDozens,
        reason: `${lastPattern} ${consecutiveFailures}x miss — counter predict: ${counterDozens.map(d => getDozenShortLabel(d)).join('+')}`,
      };
    }
  }

  return null;
}

// ============================================
// 5. ADVANCED PATTERN LEARNING
// ============================================

export interface AdvancedPatternLearning {
  patternCode: string;
  totalAppearances: number;
  totalWins: number;
  totalLosses: number;
  winRate: number;
  recentResults: boolean[];
  recentWinRate: number;
  isActive: boolean;
  confidence: number;
}

export function advancedLearnFromHistory(entries: HistoryEntry[]): Map<string, AdvancedPatternLearning> {
  const learning = new Map<string, AdvancedPatternLearning>();

  for (const entry of entries) {
    if (entry.isCorrect === null) continue;
    const code = entry.patternCode;
    if (!learning.has(code)) {
      learning.set(code, {
        patternCode: code,
        totalAppearances: 0, totalWins: 0, totalLosses: 0,
        winRate: 0, recentResults: [], recentWinRate: 0,
        isActive: true, confidence: 50,
      });
    }
    const data = learning.get(code)!;
    data.totalAppearances++;
    if (entry.isCorrect) data.totalWins++;
    else data.totalLosses++;
    data.winRate = Math.round((data.totalWins / data.totalAppearances) * 100);

    data.recentResults.push(entry.isCorrect);
    if (data.recentResults.length > 5) data.recentResults.shift();

    const verified = data.recentResults;
    data.recentWinRate = verified.length > 0 ? Math.round((verified.filter(r => r).length / verified.length) * 100) : 0;

    // Auto-disable if recent win rate < 30% and at least 3 results
    data.isActive = !(data.recentResults.length >= 3 && data.recentWinRate < 30);

    if (data.totalAppearances >= 2) {
      data.confidence = Math.min(95, Math.round(data.winRate * 0.95));
    }
  }

  return learning;
}

// ============================================
// 6. SESSION ADAPTATION
// ============================================

export interface SessionAnalysis {
  dominantPattern: string | null;
  dominantPatternWinRate: number;
  bestPerformingPattern: string | null;
  worstPerformingPattern: string | null;
  totalBetsThisSession: number;
  sessionWinRate: number;
}

export function analyzeSession(entries: HistoryEntry[]): SessionAnalysis {
  const verified = entries.filter(e => e.isCorrect !== null);

  if (verified.length === 0) {
    return {
      dominantPattern: null, dominantPatternWinRate: 0,
      bestPerformingPattern: null, worstPerformingPattern: null,
      totalBetsThisSession: 0, sessionWinRate: 0,
    };
  }

  const patternStats: Record<string, { wins: number; total: number }> = {};
  for (const e of verified) {
    if (!patternStats[e.patternCode]) patternStats[e.patternCode] = { wins: 0, total: 0 };
    patternStats[e.patternCode].total++;
    if (e.isCorrect) patternStats[e.patternCode].wins++;
  }

  let dominantPattern: string | null = null;
  let dominantCount = 0;
  let dominantWR = 0;
  let bestPattern: string | null = null;
  let bestWR = 0;
  let worstPattern: string | null = null;
  let worstWR = 100;

  for (const [code, stats] of Object.entries(patternStats)) {
    const wr = stats.total > 0 ? Math.round((stats.wins / stats.total) * 100) : 0;
    if (stats.total > dominantCount) { dominantCount = stats.total; dominantPattern = code; dominantWR = wr; }
    if (wr > bestWR && stats.total >= 2) { bestWR = wr; bestPattern = code; }
    if (wr < worstWR && stats.total >= 2) { worstWR = wr; worstPattern = code; }
  }

  const totalWins = verified.filter(e => e.isCorrect).length;

  return {
    dominantPattern,
    dominantPatternWinRate: dominantWR,
    bestPerformingPattern: bestPattern,
    worstPerformingPattern: worstPattern,
    totalBetsThisSession: verified.length,
    sessionWinRate: Math.round((totalWins / verified.length) * 100),
  };
}

// ============================================
// HISTORY ENTRY (unchanged)
// ============================================

export interface HistoryEntry {
  uniqueId: number;
  result: string;
  patternCode: string;
  triggerNumber: number;
  predictedDozens: Dozen[];
  nextNumber: number | null;
  nextDozen: Dozen | 0 | null;
  isCorrect: boolean | null;
  totalNumber: number;
  explanation: string;
}

// ============================================
// ORIGINAL LEARNING (keep for compatibility)
// ============================================

export interface PatternLearning {
  patternCode: string;
  totalAppearances: number;
  totalWins: number;
  totalLosses: number;
  winRate: number;
  confidence: number;
}

export function learnFromHistory(entries: HistoryEntry[]): Map<string, PatternLearning> {
  const learning = new Map<string, PatternLearning>();
  for (const entry of entries) {
    if (entry.isCorrect === null) continue;
    const code = entry.patternCode;
    if (!learning.has(code)) {
      learning.set(code, { patternCode: code, totalAppearances: 0, totalWins: 0, totalLosses: 0, winRate: 0, confidence: 50 });
    }
    const data = learning.get(code)!;
    data.totalAppearances++;
    if (entry.isCorrect) data.totalWins++;
    else data.totalLosses++;
    data.winRate = Math.round((data.totalWins / data.totalAppearances) * 100);
    data.confidence = Math.min(95, Math.round(data.winRate * 0.95));
  }
  return learning;
}

// ============================================
// DANGER DOZEN (unchanged)
// ============================================

export function calculateDangerDozen(history: number[]): { dozen: Dozen | null; count: number; isDanger: boolean } {
  if (history.length === 0) return { dozen: null, count: 0, isDanger: false };
  const recentDozen = getDozen(history[0]);
  if (recentDozen === 0) return { dozen: null, count: 0, isDanger: false };
  let count = 0;
  for (const num of history) {
    if (getDozen(num) === recentDozen) count++;
    else break;
  }
  return { dozen: recentDozen as Dozen, count, isDanger: count >= 3 };
}

// ============================================
// ANALYSIS DATA (enhanced)
// ============================================

export interface AnalysisData {
  dozenStats: { dozen: Dozen; count: number; percentage: number; gap: number }[];
  currentStreak: { dozen: Dozen | 0; length: number };
  hotDozens: Dozen[];
  coldDozens: Dozen[];
  totalSpins: number;
  dangerDozen: { dozen: Dozen | null; count: number; isDanger: boolean };
}

function calculateDozenStats(history: number[]): AnalysisData['dozenStats'] {
  const totalNonZero = history.filter(n => getDozen(n) !== 0).length;
  const stats: Record<Dozen, { count: number; lastSeen: number }> = {
    1: { count: 0, lastSeen: -1 },
    2: { count: 0, lastSeen: -1 },
    3: { count: 0, lastSeen: -1 },
  };
  history.forEach((num, idx) => {
    const d = getDozen(num);
    if (d !== 0) {
      stats[d as Dozen].count++;
      if (stats[d as Dozen].lastSeen === -1) stats[d as Dozen].lastSeen = idx;
    }
  });
  return ([1, 2, 3] as Dozen[]).map(d => ({
    dozen: d,
    count: stats[d].count,
    percentage: totalNonZero > 0 ? Math.round((stats[d].count / totalNonZero) * 100) : 33,
    gap: stats[d].lastSeen === -1 ? history.length : stats[d].lastSeen,
  }));
}

function getCurrentStreak(history: number[]): AnalysisData['currentStreak'] {
  if (history.length === 0) return { dozen: 0, length: 0 };
  const lastDozen = getDozen(history[0]);
  let length = 0;
  for (const num of history) {
    if (getDozen(num) === lastDozen) length++;
    else break;
  }
  return { dozen: lastDozen, length };
}

export function analyzeHistory(history: number[]): AnalysisData {
  const dozenStats = calculateDozenStats(history);
  const currentStreak = getCurrentStreak(history);
  const dangerDozen = calculateDangerDozen(history);
  const hot = dozenStats.filter(s => s.percentage > 36).map(s => s.dozen);
  const cold = dozenStats.filter(s => s.percentage < 28).map(s => s.dozen);
  return { dozenStats, currentStreak, hotDozens: hot, coldDozens: cold, totalSpins: history.length, dangerDozen };
}

// ============================================
// PREDICTION INTERFACE (v3 - enhanced)
// ============================================

export interface Prediction {
  action: 'BET' | 'STOP' | 'WATCH';
  confidence: number;
  recommendedDozens: Dozen[];
  reasoning: string[];
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  suggestedBetSize: number;
  patternName: string;
  patternResult: PatternResult | null;
  // v3 new fields
  excludedDozen: Dozen | null;
  exclusionReason: string;
  mpaScore: number;
  mpaTotal: number;
  counterPattern: string | null;
  streakPhase: StreakPhase;
  skipReason: string | null;
  isExclusionBet: boolean;
}

// ============================================
// 7. MASTER PREDICTION (v3 — complete rewrite)
// ============================================

function makeBasePrediction(overrides: Partial<Prediction> & Pick<Prediction, 'action' | 'confidence' | 'reasoning' | 'patternName'>): Prediction {
  return {
    recommendedDozens: [], riskLevel: 'LOW', suggestedBetSize: 0, patternResult: null,
    excludedDozen: null, exclusionReason: '', mpaScore: 0, mpaTotal: 0,
    counterPattern: null, streakPhase: 'none', skipReason: null, isExclusionBet: false,
    ...overrides,
  };
}

export function generateMasterPrediction(
  history: number[],
  historyEntries: HistoryEntry[]
): Prediction {
  // === EARLY RETURN: Not enough data ===
  if (history.length < 6) {
    return makeBasePrediction({
      action: 'STOP', confidence: 0,
      reasoning: ['৬টি নম্বর সিলেক্ট করুন — প্যাটার্ন ডিটেকশন শুরু হবে'],
      patternName: 'Data Needed',
    });
  }

  // === RUN ALL ANALYSIS SYSTEMS ===
  const analysis = analyzeHistory(history);
  const mpa = calculateMPA(history);
  const exclusion = calculateExclusion(history);
  const streakReversal = analyzeStreakReversal(history);
  const counterPattern = detectCounterPatterns(historyEntries);
  const advancedLearning = advancedLearnFromHistory(historyEntries);
  const session = analyzeSession(historyEntries);

  // Original 6-spin pattern
  const last6Reversed = [...history].slice(0, 6).reverse();
  const pattern = detectPattern(last6Reversed);

  // === SMART SKIP: Consecutive loss filter ===
  const last5Verified = historyEntries
    .slice(-5)
    .filter(e => e.isCorrect !== null);
  const last4Losses = last5Verified.slice(-4).filter(e => e.isCorrect === false).length;
  const last3Losses = last5Verified.slice(-3).filter(e => e.isCorrect === false).length;

  if (last4Losses >= 4) {
    return makeBasePrediction({
      action: 'STOP', confidence: 10, riskLevel: 'HIGH',
      reasoning: ['🚫 ৪+ পরপর ভুল!', 'ব্রেক নিন — বেট করবেন না!', 'প্যাটার্ন পরিবর্তন হতে পারে'],
      patternName: 'Force Stop',
      skipReason: '4+ consecutive losses',
      streakPhase: streakReversal.phase,
    });
  }

  if (last3Losses >= 3) {
    return makeBasePrediction({
      action: 'STOP', confidence: 15, riskLevel: 'HIGH',
      reasoning: ['⏸️ ৩+ পরপর ভুল', 'Smart Skip: পরবর্তী spin বেট করবেন না', 'প্যাটার্ন স্থিতিশীল হওয়া পর্যন্ত অপেক্ষা'],
      patternName: 'Smart Skip',
      skipReason: '3 consecutive losses',
      streakPhase: streakReversal.phase,
    });
  }

  // === EXCLUSION-BASED PREDICTION (High Priority) ===
  if (exclusion.excludedDozen && exclusion.confidence >= 50) {
    let confidence = 65;
    let reasoning: string[] = [];
    reasoning.push(`🚫 Exclusion: ${exclusion.reason}`);

    // MPAS agreement boost
    if (mpa.isAgreement && mpa.agreedDozens.some(d => exclusion.suggestedDozens.includes(d))) {
      confidence += 12;
      reasoning.push(`🤝 MPAS একমত (${mpa.agreementCount}/${mpa.totalMethods})`);
    }

    // Streak reversal boost
    if (streakReversal.phase === 'confirmed' || streakReversal.phase === 'overdue') {
      confidence += 10;
      reasoning.push(`⚡ স্ট্রিক রিভার্সাল ${streakReversal.phase === 'overdue' ? 'OVERDUE' : 'confirmed'}`);
    }

    // Session boost
    if (session.sessionWinRate > 40 && session.totalBetsThisSession >= 5) {
      confidence += 5;
      reasoning.push(`📊 Session win rate: ${session.sessionWinRate}%`);
    }

    // Danger check
    if (analysis.dangerDozen.isDanger && exclusion.suggestedDozens.includes(analysis.dangerDozen.dozen!)) {
      confidence -= 10;
      reasoning.push(`⚠️ Predicted dozen danger zone`);
    }

    confidence = Math.min(confidence, 95);

    if (confidence >= 70) {
      reasoning.push(`💰 বেট সাইজ: ${confidence >= 80 ? 4 : 3}x`);
      return {
        action: 'BET', confidence, recommendedDozens: exclusion.suggestedDozens,
        reasoning, riskLevel: confidence >= 80 ? 'LOW' : 'MEDIUM',
        suggestedBetSize: confidence >= 80 ? 4 : 3,
        patternName: `Exclusion (${exclusion.excludedDozen} excluded)`,
        patternResult: null,
        excludedDozen: exclusion.excludedDozen,
        exclusionReason: exclusion.reason,
        mpaScore: mpa.isAgreement ? mpa.agreementCount : 0,
        mpaTotal: mpa.totalMethods,
        counterPattern: counterPattern?.reason || null,
        streakPhase: streakReversal.phase,
        skipReason: null,
        isExclusionBet: true,
      };
    }

    // Exclusion exists but not strong enough for BET
    return makeBasePrediction({
      action: 'WATCH', confidence,
      reasoning: [...reasoning, `💡 Exclusion আছে কিন্তু কনফিডেন্স ${confidence}% — সতর্ক`],
      patternName: `Exclusion (${exclusion.excludedDozen})`,
      excludedDozen: exclusion.excludedDozen,
      exclusionReason: exclusion.reason,
      mpaScore: mpa.isAgreement ? mpa.agreementCount : 0,
      mpaTotal: mpa.totalMethods,
      streakPhase: streakReversal.phase,
      skipReason: 'Low exclusion confidence',
      isExclusionBet: true,
    });
  }

  // === NO PATTERN ===
  if (!pattern || pattern.patternCode === 'wait') {
    return makeBasePrediction({
      action: 'STOP', confidence: 20,
      reasoning: ['কোনো স্পষ্ট প্যাটার্ন নেই', 'অপেক্ষা করুন — প্যাটার্ন তৈরি হলে সিগন্যাল আসবে'],
      patternName: 'wait', patternResult: pattern,
      excludedDozen: exclusion.excludedDozen,
      exclusionReason: exclusion.reason,
      streakPhase: streakReversal.phase,
    });
  }

  // === COUNTER-PATTERN CHECK ===
  if (counterPattern && pattern.patternCode === counterPattern.patternCode) {
    return makeBasePrediction({
      action: 'STOP', confidence: 20, riskLevel: 'MEDIUM',
      reasoning: [
        `🔄 ${counterPattern.reason}`,
        `Counter: ${counterPattern.counterDozens.map(d => getDozenShortLabel(d)).join('+')} বেট করুন`,
        'বা এই spin skip করুন',
      ],
      patternName: `Counter: ${pattern.result}`,
      patternResult: pattern,
      counterPattern: counterPattern.reason,
      streakPhase: streakReversal.phase,
      skipReason: 'Counter-pattern active',
    });
  }

  // === PATTERN ACTIVITY CHECK (Advanced Learning) ===
  const patternLearning = advancedLearning.get(pattern.patternCode);
  if (patternLearning && !patternLearning.isActive) {
    return makeBasePrediction({
      action: 'STOP', confidence: 15, riskLevel: 'HIGH',
      reasoning: [
        `⚠️ ${pattern.patternCode} temporarily disabled`,
        `${pattern.patternCode} সাম্প্রতিক ${patternLearning.recentWinRate}% hit rate`,
        'প্যাটার্ন পুনরুদ্ধার হলে আবার active হবে',
      ],
      patternName: pattern.result, patternResult: pattern,
      streakPhase: streakReversal.phase,
      skipReason: 'Pattern temporarily disabled',
    });
  }

  // === BUILD PATTERN-BASED PREDICTION ===
  let confidence = 55;
  let reasoning: string[] = [];
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'MEDIUM';
  let suggestedBetSize = 2;

  // Base confidence from pattern type
  if (pattern.patternCode === 'beem') {
    confidence = 78;
    reasoning.push('🔥 BEEM — ৩ আলাদা ডজন এলটারনেটিং');
    riskLevel = 'LOW';
    suggestedBetSize = 4;
  } else if (['new', 'i', 'j', 'k', 'll', 'm'].includes(pattern.patternCode)) {
    confidence = 68;
    reasoning.push(`⚡ ${pattern.result} — ২ আলাদা ডজন প্যাটার্ন`);
    riskLevel = 'LOW';
    suggestedBetSize = 3;
  } else {
    confidence = 58;
    reasoning.push(`📊 ${pattern.result} — ডবল ডজন প্যাটার্ন`);
    riskLevel = 'MEDIUM';
    suggestedBetSize = 2;
  }

  // === MPAS BOOST / PENALTY ===
  if (mpa.isAgreement) {
    const boost = mpa.agreementCount * 6;
    confidence = Math.min(confidence + boost, 95);
    reasoning.push(`🤝 MPAS: ${mpa.agreementCount}/${mpa.totalMethods} methods একমত (+${boost}%)`);
    suggestedBetSize = Math.min(suggestedBetSize + 1, 5);
  } else if (mpa.totalMethods > 1 && !mpa.isAgreement) {
    confidence -= 8;
    reasoning.push('⚠️ MPAS: Methods disagree (-8%)');
  }

  // === ADVANCED LEARNING BOOST ===
  if (patternLearning && patternLearning.totalAppearances >= 2) {
    if (patternLearning.recentWinRate >= 70 && patternLearning.recentResults.length >= 3) {
      confidence = Math.min(confidence + 15, 95);
      const w = patternLearning.recentResults.filter(r => r).length;
      reasoning.push(`🧠 লার্নিং: ${pattern.patternCode} সাম্প্রতিক ${patternLearning.recentWinRate}% (${w}/${patternLearning.recentResults.length}) +15%`);
      suggestedBetSize = Math.min(suggestedBetSize + 1, 5);
    } else if (patternLearning.recentWinRate >= 50) {
      confidence = Math.min(confidence + 5, 95);
      reasoning.push(`🧠 লার্নিং: ${pattern.patternCode} ${patternLearning.recentWinRate}% recent +5%`);
    } else if (patternLearning.winRate < 40 && patternLearning.totalAppearances >= 3) {
      confidence = Math.max(confidence - 10, 30);
      reasoning.push(`⚠️ লার্নিং: ${pattern.patternCode} শুধু ${patternLearning.winRate}% — সতর্ক! -10%`);
      suggestedBetSize = Math.max(suggestedBetSize - 1, 1);
    }
  }

  // === STREAK REVERSAL BOOST ===
  if (streakReversal.phase === 'overdue') {
    confidence = Math.min(confidence + 15, 95);
    reasoning.push(`🔥 স্ট্রিক reversal OVERDUE (${streakReversal.length}x) +15%`);
    suggestedBetSize = Math.min(suggestedBetSize + 1, 5);
  } else if (streakReversal.phase === 'confirmed') {
    confidence = Math.min(confidence + 10, 95);
    reasoning.push(`⚡ স্ট্রিক reversal confirmed (${streakReversal.length}x) +10%`);
  } else if (streakReversal.phase === 'watching') {
    confidence = Math.min(confidence + 4, 95);
    reasoning.push(`👁️ স্ট্রিক watching (${streakReversal.length}x) +4%`);
  }

  // === GAP-WEIGHTED PRIORITY (Enhanced) ===
  const overdueDozens = analysis.dozenStats.filter(s => s.gap >= 3);
  if (overdueDozens.length > 0) {
    for (const od of overdueDozens) {
      if (pattern.predictedDozens.includes(od.dozen)) {
        let gapBoost = 0;
        if (od.gap >= 10) gapBoost = 15;
        else if (od.gap >= 7) gapBoost = 12;
        else if (od.gap >= 5) gapBoost = 8;
        else gapBoost = 4;
        confidence = Math.min(confidence + gapBoost, 95);
        reasoning.push(`⏰ ওভারডিউ (gap:${od.gap}) +${gapBoost}%`);
        break;
      }
    }
  }

  // === DANGER DOZEN FILTER ===
  if (analysis.dangerDozen.isDanger) {
    if (pattern.predictedDozens.includes(analysis.dangerDozen.dozen!)) {
      confidence -= 12;
      reasoning.push(`⚠️ Danger: ${getDozenShortLabel(analysis.dangerDozen.dozen!)} ${analysis.dangerDozen.count}x prediction-এ আছে! -12%`);
      suggestedBetSize = Math.max(suggestedBetSize - 1, 1);
    } else {
      reasoning.push(`✅ Danger: ${getDozenShortLabel(analysis.dangerDozen.dozen!)} ${analysis.dangerDozen.count}x — prediction-এ নেই (good)`);
    }
  }

  // === SESSION ADAPTATION ===
  if (session.totalBetsThisSession >= 5) {
    if (session.bestPerformingPattern === pattern.patternCode) {
      confidence = Math.min(confidence + 6, 95);
      reasoning.push(`📊 Session best: ${pattern.patternCode} +6%`);
    }
    if (session.worstPerformingPattern === pattern.patternCode) {
      confidence -= 8;
      reasoning.push(`⚠️ Session worst: ${pattern.patternCode} -8%`);
    }
  }

  // === HOT DOZEN MATCH ===
  if (analysis.hotDozens.length > 0) {
    const hotMatch = pattern.predictedDozens.some(d => analysis.hotDozens.includes(d));
    if (hotMatch) {
      confidence = Math.min(confidence + 4, 95);
      reasoning.push('🔥 হট ডজন মিলেছে +4%');
    }
  }

  // === RECENT ACCURACY ===
  const recentCorrect = last5Verified.filter(e => e.isCorrect === true).length;
  const recentWrong = last5Verified.filter(e => e.isCorrect === false).length;

  if (recentCorrect >= 4) {
    confidence = Math.min(confidence + 6, 95);
    reasoning.push(`✅ সাম্প্রতিক ${recentCorrect}/5 সঠিক +6%`);
    suggestedBetSize = Math.min(suggestedBetSize + 1, 5);
  } else if (recentWrong >= 2) {
    confidence = Math.max(confidence - 8, 25);
    reasoning.push(`❌ সাম্প্রতিক ${recentWrong}/5 ভুল -8%`);
  }

  // === FINAL CONFIDENCE CHECK ===
  reasoning.unshift(`🎯 প্যাটার্ন: ${pattern.result}`);

  let action: Prediction['action'];
  let skipReason: string | null = null;

  if (confidence >= 70) {
    action = 'BET';
    reasoning.push(`💰 বেট সাইজ: ${suggestedBetSize}x`);
  } else if (confidence >= 55) {
    action = 'WATCH';
    skipReason = `Confidence ${confidence}% < 70% threshold`;
    reasoning.unshift('💡 Smart Skip: কনফিডেন্স ৭০%-এর নিচে — ছোট বেট বা অপেক্ষা');
  } else {
    action = 'STOP';
    skipReason = `Low confidence (${confidence}%)`;
    suggestedBetSize = 0;
    reasoning.unshift(`🛑 Smart Skip: কনফিডেন্স খুব কম (${confidence}%) — বেট করবেন না`);
  }

  return {
    action,
    confidence: Math.min(confidence, 95),
    recommendedDozens: pattern.predictedDozens,
    reasoning: reasoning.slice(0, 12),
    riskLevel: confidence >= 75 ? 'LOW' : confidence >= 60 ? 'MEDIUM' : 'HIGH',
    suggestedBetSize,
    patternName: pattern.result,
    patternResult: pattern,
    excludedDozen: exclusion.excludedDozen,
    exclusionReason: exclusion.reason,
    mpaScore: mpa.isAgreement ? mpa.agreementCount : 0,
    mpaTotal: mpa.totalMethods,
    counterPattern: counterPattern?.reason || null,
    streakPhase: streakReversal.phase,
    skipReason,
    isExclusionBet: false,
  };
}

// ============================================
// WIN RATE CALCULATION (unchanged)
// ============================================

export function calculateWinRate(entries: HistoryEntry[]) {
  const verified = entries.filter(e => e.isCorrect !== null);
  if (verified.length === 0) {
    return { totalBets: 0, totalWins: 0, winRate: 0, last10WinRate: 0, recentStreak: '-' as const, streakLength: 0 };
  }
  const totalBets = verified.length;
  const totalWins = verified.filter(e => e.isCorrect === true).length;
  const winRate = Math.round((totalWins / totalBets) * 100);
  const last10 = verified.slice(-10);
  const last10WinRate = Math.round((last10.filter(e => e.isCorrect === true).length / last10.length) * 100);
  let recentStreak: 'W' | 'L' | '-' = '-';
  let streakLength = 0;
  if (verified.length > 0) {
    recentStreak = verified[verified.length - 1].isCorrect ? 'W' : 'L';
    for (let i = verified.length - 1; i >= 0; i--) {
      if ((verified[i].isCorrect ? 'W' : 'L') === recentStreak) streakLength++;
      else break;
    }
  }
  return { totalBets, totalWins, winRate, last10WinRate, recentStreak, streakLength };
}
