import { create } from 'zustand';
import {
  Dozen,
  getDozen,
  HistoryEntry,
  generateMasterPrediction,
  analyzeHistory,
  calculateWinRate,
  detectPattern,
  Prediction,
  AnalysisData,
  calculateExclusion,
  calculateMPA,
  analyzeStreakReversal,
  ExclusionResult,
  MPAResult,
  StreakReversalResult,
} from '@/lib/roulette-engine';

interface RouletteState {
  history: number[];
  historyEntries: HistoryEntry[];
  uniqueIdCounter: number;
  currentPrediction: Prediction | null;
  analysis: AnalysisData | null;
  winRateStats: ReturnType<typeof calculateWinRate>;
  bankroll: number;
  startingBankroll: number;
  activePrediction: {
    predictedDozens: Dozen[];
    uniqueId: number;
    isExclusionBet: boolean;
  } | null;
  theme: 'dark' | 'light';

  addSpin: (number: number) => void;
  addMultipleSpins: (numbers: number[]) => void;
  undoLastSpin: () => void;
  clearAll: () => void;
  confirmBet: () => void;
  toggleTheme: () => void;
}

export const useRouletteStore = create<RouletteState>((set, get) => ({
  history: [],
  historyEntries: [],
  uniqueIdCounter: 1,
  currentPrediction: null,
  analysis: null,
  winRateStats: { totalBets: 0, totalWins: 0, winRate: 0, last10WinRate: 0, recentStreak: '-' as const, streakLength: 0 },
  bankroll: 1000,
  startingBankroll: 1000,
  activePrediction: null,
  theme: 'light',

  addSpin: (number: number) => {
    const state = get();
    const dozen = getDozen(number);
    const newHistory = [number, ...state.history];
    let newEntries = [...state.historyEntries];
    let newBankroll = state.bankroll;
    let newUniqueId = state.uniqueIdCounter;

    // ===== VERIFY ACTIVE PREDICTION =====
    if (state.activePrediction) {
      const lastEntryIdx = newEntries.findIndex(
        e => e.uniqueId === state.activePrediction!.uniqueId
      );

      if (lastEntryIdx !== -1) {
        const entry = newEntries[lastEntryIdx];
        const isCorrect = dozen !== 0 && state.activePrediction.predictedDozens.includes(dozen as Dozen);

        // WIN = +1, LOSS = -2 (Total System)
        const totalChange = isCorrect ? 1 : -2;

        const prevTotal = lastEntryIdx > 0 ? newEntries[lastEntryIdx - 1].totalNumber : 0;
        const newTotal = prevTotal + totalChange;

        // Find the next pattern after this number for explanation
        const nextLast6 = [...newHistory].slice(0, 6).reverse();
        const nextPattern = detectPattern(nextLast6);

        const patternLabel = nextPattern && nextPattern.patternCode !== 'wait'
          ? nextPattern.result
          : entry.result;

        newEntries[lastEntryIdx] = {
          ...entry,
          nextNumber: number,
          nextDozen: dozen,
          isCorrect,
          totalNumber: newTotal,
          explanation: isCorrect
            ? `✅ YES — ${number} (${dozen === 0 ? '0' : `${dozen}ডজন`}) মিলেছে ${patternLabel}`
            : `❌ NO — ${number} (${dozen === 0 ? '0' : `${dozen}ডজন`}) মেলেনি ${patternLabel}`,
        };

        // Recalculate all subsequent entries' totalNumber
        for (let i = lastEntryIdx + 1; i < newEntries.length; i++) {
          const prev = newEntries[i - 1];
          const curr = newEntries[i];
          if (curr.isCorrect !== null) {
            const change = curr.isCorrect ? 1 : -2;
            newEntries[i] = { ...curr, totalNumber: prev.totalNumber + change };
          } else {
            newEntries[i] = { ...curr, totalNumber: prev.totalNumber };
          }
        }

        if (isCorrect) newBankroll += 20;
        else newBankroll -= 10;
      }
    }

    // ===== DETECT NEW PATTERN & ADD ENTRY =====
    if (newHistory.length >= 6) {
      const last6Reversed = [...newHistory].slice(0, 6).reverse();
      const pattern = detectPattern(last6Reversed);

      if (pattern && pattern.patternCode !== 'wait') {
        const prevTotal = newEntries.length > 0 ? newEntries[newEntries.length - 1].totalNumber : 0;

        newEntries.push({
          uniqueId: newUniqueId,
          result: pattern.result,
          patternCode: pattern.patternCode,
          triggerNumber: number,
          predictedDozens: pattern.predictedDozens,
          nextNumber: null,
          nextDozen: null,
          isCorrect: null,
          totalNumber: prevTotal,
          explanation: '',
        });

        newUniqueId++;
      }
    }

    const prediction = generateMasterPrediction(newHistory, newEntries);
    const analysis = analyzeHistory(newHistory);
    const winRateStats = calculateWinRate(newEntries);

    set({
      history: newHistory,
      historyEntries: newEntries,
      uniqueIdCounter: newUniqueId,
      currentPrediction: prediction,
      analysis,
      winRateStats,
      bankroll: newBankroll,
      activePrediction: null,
    });
  },

  addMultipleSpins: (numbers: number[]) => {
    for (const num of numbers) {
      get().addSpin(num);
    }
  },

  undoLastSpin: () => {
    const state = get();
    if (state.history.length === 0) return;
    const removedNumber = state.history[0];
    const newHistory = state.history.slice(1);
    let newEntries = [...state.historyEntries];
    let idAdjust = 0;

    if (newEntries.length > 0 && newEntries[newEntries.length - 1].triggerNumber === removedNumber && newEntries[newEntries.length - 1].isCorrect === null) {
      newEntries = newEntries.slice(0, -1);
      idAdjust = 1;
    }

    if (newEntries.length > 0) {
      const last = newEntries[newEntries.length - 1];
      if (last.nextNumber !== null) {
        const prevTotal = newEntries.length > 1 ? newEntries[newEntries.length - 2].totalNumber : 0;
        newEntries[newEntries.length - 1] = {
          ...last,
          nextNumber: null,
          nextDozen: null,
          isCorrect: null,
          totalNumber: prevTotal,
          explanation: '',
        };
      }
    }

    for (let i = 0; i < newEntries.length; i++) {
      if (newEntries[i].isCorrect !== null) {
        const prevTotal = i > 0 ? newEntries[i - 1].totalNumber : 0;
        const change = newEntries[i].isCorrect ? 1 : -2;
        newEntries[i] = { ...newEntries[i], totalNumber: prevTotal + change };
      } else if (i > 0) {
        newEntries[i] = { ...newEntries[i], totalNumber: newEntries[i - 1].totalNumber };
      } else {
        newEntries[i] = { ...newEntries[i], totalNumber: 0 };
      }
    }

    const prediction = generateMasterPrediction(newHistory, newEntries);
    const analysis = analyzeHistory(newHistory);
    const winRateStats = calculateWinRate(newEntries);

    set({
      history: newHistory,
      historyEntries: newEntries,
      uniqueIdCounter: Math.max(1, state.uniqueIdCounter - idAdjust),
      currentPrediction: prediction,
      analysis,
      winRateStats,
      activePrediction: null,
    });
  },

  clearAll: () => {
    set({
      history: [],
      historyEntries: [],
      uniqueIdCounter: 1,
      currentPrediction: null,
      analysis: null,
      winRateStats: { totalBets: 0, totalWins: 0, winRate: 0, last10WinRate: 0, recentStreak: '-' as const, streakLength: 0 },
      bankroll: get().startingBankroll,
      activePrediction: null,
    });
  },

  confirmBet: () => {
    const state = get();
    if (state.currentPrediction && state.currentPrediction.action === 'BET') {
      set({
        activePrediction: {
          predictedDozens: state.currentPrediction.recommendedDozens,
          uniqueId: state.uniqueIdCounter - 1,
          isExclusionBet: state.currentPrediction.isExclusionBet,
        },
      });
    }
  },

  toggleTheme: () => {
    const state = get();
    set({ theme: state.theme === 'dark' ? 'light' : 'dark' });
  },
}));
