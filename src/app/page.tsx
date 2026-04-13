'use client';

import { useState, useCallback } from 'react';
import { useRouletteStore } from '@/store/roulette-store';
import { getDozen, getDozenLabel, getDozenShortLabel, Dozen } from '@/lib/roulette-engine';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Target, TrendingUp, AlertTriangle,
  RotateCcw, Trash2, Zap, Eye, Hand, Trophy, Flame, Snowflake,
  BarChart3, History, Wallet, CheckCircle2, XCircle, Lightbulb,
  Gauge, Brain, Loader2, Sparkles, AlertOctagon, Sun, Moon,
  ArrowUp, ArrowDown, Minus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================
// STYLE HELPERS
// ============================================

const lightStyles = {
  page: 'bg-gradient-to-br from-slate-50 via-white to-slate-100 text-gray-900',
  header: 'border-gray-200 bg-white/90',
  card: 'bg-white border-gray-200 shadow-sm',
  cardAlt1: 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200',
  cardAlt2: 'bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200',
  cardDanger: 'border-red-400 bg-red-50',
  cardNoDanger: 'bg-white border-gray-200 shadow-sm',
  text: 'text-gray-900',
  textMuted: 'text-gray-500',
  textSub: 'text-gray-400',
  textDark: 'text-gray-700',
  border: 'border-gray-200',
  borderLight: 'border-gray-100',
  inputBg: 'bg-gray-50 border-gray-200',
  rowWin: 'bg-emerald-50',
  rowLose: 'bg-red-50',
  dangerBanner: 'bg-red-100 border-red-300',
  tableHeader: 'bg-gray-50',
};

const darkStyles = {
  page: 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white',
  header: 'border-white/10 bg-black/40',
  card: 'bg-white/5 border-white/10',
  cardAlt1: 'bg-gradient-to-br from-amber-950/30 to-orange-950/30 border-amber-500/20',
  cardAlt2: 'bg-gradient-to-br from-violet-950/30 to-purple-950/30 border-violet-500/20',
  cardDanger: 'border-red-500/50 bg-red-950/30',
  cardNoDanger: 'border-white/10 bg-white/5',
  text: 'text-white',
  textMuted: 'text-gray-400',
  textSub: 'text-gray-500',
  textDark: 'text-gray-300',
  border: 'border-white/10',
  borderLight: 'border-white/5',
  inputBg: 'bg-black/30 border-white/10',
  rowWin: 'bg-emerald-500/5',
  rowLose: 'bg-red-500/5',
  dangerBanner: 'bg-red-500/20 border-red-500/40',
  tableHeader: 'bg-white/5',
};

function getDozenBg(d: Dozen | 0, isLight: boolean): string {
  if (isLight) {
    switch (d) {
      case 1: return 'bg-red-500 text-white';
      case 2: return 'bg-emerald-500 text-white';
      case 3: return 'bg-violet-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  }
  switch (d) {
    case 1: return 'bg-red-600 text-white';
    case 2: return 'bg-emerald-600 text-white';
    case 3: return 'bg-violet-600 text-white';
    default: return 'bg-gray-700 text-white';
  }
}

function getDozenBtnColor(num: number, isLight: boolean): string {
  const dozen = getDozen(num);
  if (isLight) {
    switch (dozen) {
      case 1: return 'bg-red-500 hover:bg-red-600 text-white';
      case 2: return 'bg-emerald-500 hover:bg-emerald-600 text-white';
      case 3: return 'bg-violet-500 hover:bg-violet-600 text-white';
      default: return 'bg-gray-400 hover:bg-gray-500 text-white';
    }
  }
  switch (dozen) {
    case 1: return 'bg-red-600 hover:bg-red-700 text-white';
    case 2: return 'bg-emerald-600 hover:bg-emerald-700 text-white';
    case 3: return 'bg-violet-600 hover:bg-violet-700 text-white';
    default: return 'bg-gray-700 hover:bg-gray-800 text-white';
  }
}

function getDozenText(d: Dozen | 0, isLight: boolean): string {
  if (isLight) {
    switch (d) {
      case 1: return 'text-red-600';
      case 2: return 'text-emerald-600';
      case 3: return 'text-violet-600';
      default: return 'text-gray-500';
    }
  }
  switch (d) {
    case 1: return 'text-red-400';
    case 2: return 'text-emerald-400';
    case 3: return 'text-violet-400';
    default: return 'text-gray-400';
  }
}

function getDozenBarBg(d: Dozen | 0): string {
  switch (d) {
    case 1: return 'bg-red-500';
    case 2: return 'bg-emerald-500';
    case 3: return 'bg-violet-500';
    default: return 'bg-gray-400';
  }
}

function getActionGradient(action: string): string {
  switch (action) {
    case 'BET': return 'from-emerald-500 to-green-600';
    case 'STOP': return 'from-red-500 to-rose-600';
    case 'WATCH': return 'from-amber-500 to-orange-600';
    default: return 'from-gray-500 to-gray-600';
  }
}

function getActionIcon(action: string) {
  switch (action) {
    case 'BET': return <Zap className="w-5 h-5" />;
    case 'STOP': return <Hand className="w-5 h-5" />;
    case 'WATCH': return <Eye className="w-5 h-5" />;
    default: return <Target className="w-5 h-5" />;
  }
}

function getConfidenceColor(c: number, isLight: boolean): string {
  if (c >= 75) return isLight ? 'text-emerald-600' : 'text-emerald-400';
  if (c >= 50) return isLight ? 'text-amber-600' : 'text-amber-400';
  return isLight ? 'text-red-600' : 'text-red-400';
}

// ============================================
// CONFIDENCE BREAKDOWN PARSER
// ============================================

interface ConfidenceBreakdown {
  base: number;
  baseLabel: string;
  learningBoost: number;
  streakBoost: number;
  gapBoost: number;
  hotDozenBoost: number;
  recentAccuracyBoost: number;
  total: number;
}

function parseConfidenceBreakdown(prediction: { confidence: number; reasoning: string[]; patternName: string }): ConfidenceBreakdown {
  const breakdown: ConfidenceBreakdown = {
    base: 0,
    baseLabel: '',
    learningBoost: 0,
    streakBoost: 0,
    gapBoost: 0,
    hotDozenBoost: 0,
    recentAccuracyBoost: 0,
    total: prediction.confidence,
  };

  const code = prediction.patternName.toLowerCase();
  if (code.includes('beem')) { breakdown.base = 82; breakdown.baseLabel = 'BEEM'; }
  else if (['new', 'i', 'j', 'k', 'll', 'm'].some(p => code.includes(p))) {
    breakdown.base = 72;
    breakdown.baseLabel = code.match(/new|i|j|k|ll|m/)?.[0]?.toUpperCase() || '2-Dozen';
  }
  else if (['n', 'o', 'p', 'q', 'r', 's'].some(p => code.includes(`(${p})`))) {
    breakdown.base = 62;
    breakdown.baseLabel = code.match(/n|o|p|q|r|s/)?.[0]?.toUpperCase() || 'Double';
  }
  else { breakdown.base = prediction.confidence; breakdown.baseLabel = 'N/A'; }

  for (const r of prediction.reasoning) {
    if (r.includes('লার্নিং') || r.includes('🧠')) {
      if (r.includes('৭০%') || r.includes('70%') || r.includes('১২%') || r.includes('12%')) breakdown.learningBoost = 12;
      else if (r.includes('৫৫%') || r.includes('55%') || r.includes('৫%') || r.includes('5%')) breakdown.learningBoost = 5;
    }
    if (r.includes('স্ট্রিক') || r.includes('📈')) breakdown.streakBoost = 8;
    if (r.includes('ওভারডিউ') || r.includes('⏰') || r.includes('গ্যাপ')) breakdown.gapBoost = 5;
    if (r.includes('হট ডজন') || r.includes('🔥 হট')) breakdown.hotDozenBoost = 4;
    if (r.includes('সাম্প্রতিক') || r.includes('✅')) breakdown.recentAccuracyBoost = 6;
  }

  return breakdown;
}

// ============================================
// MAIN PAGE
// ============================================
export default function RouletteMasterPage() {
  const {
    history, historyEntries, currentPrediction, analysis, winRateStats,
    bankroll, startingBankroll, activePrediction, theme,
    addSpin, undoLastSpin, clearAll, confirmBet, toggleTheme,
  } = useRouletteStore();

  const [batchInput, setBatchInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiInsight, setAiInsight] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [showConfidenceBreakdown, setShowConfidenceBreakdown] = useState(false);

  const isLight = theme === 'light';
  const s = isLight ? lightStyles : darkStyles;

  const handleBatchSubmit = useCallback(async () => {
    const numbers = batchInput.split(/[\n,\s]+/).map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n) && n >= 0 && n <= 36);
    if (numbers.length === 0) return;
    setIsProcessing(true);
    for (const num of numbers) { addSpin(num); await new Promise(r => setTimeout(r, 50)); }
    setBatchInput('');
    setIsProcessing(false);
  }, [batchInput, addSpin]);

  const profitLoss = bankroll - startingBankroll;

  const fetchAiInsight = useCallback(async () => {
    if (history.length < 3) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai-insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history, analysis, historyEntries }),
      });
      const data = await res.json();
      setAiInsight(data.insight);
    } catch { setAiInsight('AI এনালাইসিস পাওয়া যায়নি।'); }
    finally { setAiLoading(false); }
  }, [history, analysis, historyEntries]);

  const yesCount = historyEntries.filter(e => e.isCorrect === true).length;
  const noCount = historyEntries.filter(e => e.isCorrect === false).length;

  const currentTotal = historyEntries.length > 0
    ? historyEntries[historyEntries.length - 1].totalNumber
    : 0;

  const confidenceBreakdown = currentPrediction ? parseConfidenceBreakdown(currentPrediction) : null;

  return (
    <div className={`min-h-screen flex flex-col ${s.page}`}>
      {/* Header */}
      <header className={`border-b ${s.header} backdrop-blur-xl sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold">Roulette Master Pro</h1>
              <p className="text-[9px] text-gray-400">AI-Powered Prediction v3</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {analysis?.dangerDozen.isDanger && (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                className={`flex items-center gap-1 ${s.dangerBanner} rounded-md px-2 py-1`}>
                <AlertOctagon className="w-3 h-3 text-red-500 animate-pulse" />
                <span className="text-[10px] text-red-500 font-bold">Danger: {getDozenShortLabel(analysis.dangerDozen.dozen!)} ({analysis.dangerDozen.count}x)</span>
              </motion.div>
            )}
            {historyEntries.length > 0 && (
              <div className={`flex items-center gap-1.5 rounded-md px-2 py-1 ${isLight ? 'bg-gray-100' : 'bg-white/5'}`}>
                <BarChart3 className="w-3 h-3 text-amber-500" />
                <span className="text-[10px] font-bold">টোটাল: <span className={currentTotal > 0 ? 'text-emerald-600' : currentTotal < 0 ? 'text-red-600' : ''}>{currentTotal > 0 ? '+' : ''}{currentTotal}</span></span>
              </div>
            )}
            <div className={`flex items-center gap-1.5 rounded-md px-2 py-1 ${isLight ? 'bg-gray-100' : 'bg-white/5'}`}>
              <Wallet className="w-3 h-3 text-amber-500" />
              <span className="text-[10px] font-bold">৳{bankroll} <span className={profitLoss >= 0 ? 'text-emerald-500' : 'text-red-500'}>{profitLoss >= 0 ? '+' : ''}{profitLoss}</span></span>
            </div>
            {winRateStats.totalBets > 0 && (
              <div className={`flex items-center gap-1 rounded-md px-2 py-1 ${isLight ? 'bg-gray-100' : 'bg-white/5'}`}>
                <Trophy className="w-3 h-3 text-amber-500" />
                <span className="text-[10px] font-bold">{winRateStats.winRate}%</span>
              </div>
            )}
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={toggleTheme}>
              {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={undoLastSpin} disabled={history.length === 0}>
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7" disabled={history.length === 0}>
                  <Trash2 className="w-3.5 h-3.5 text-red-400" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>সব মুছে ফেলবেন?</AlertDialogTitle>
                  <AlertDialogDescription>সমস্ত ডাটা মুছে যাবে।</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>না</AlertDialogCancel>
                  <AlertDialogAction onClick={clearAll}>হ্যাঁ</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-3 py-4 space-y-4">
        {/* Prediction Panel */}
        <AnimatePresence mode="wait">
          {currentPrediction && (
            <motion.div key={currentPrediction.action + currentPrediction.confidence}
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
              <Card className={`border-2 overflow-hidden relative z-10 ${
                currentPrediction.action === 'BET' ? 'border-emerald-500/50' :
                currentPrediction.action === 'STOP' ? 'border-red-500/50' : 'border-amber-500/50'
              } ${isLight ? (
                currentPrediction.action === 'BET' ? 'bg-emerald-50' :
                currentPrediction.action === 'STOP' ? 'bg-red-50' : 'bg-amber-50'
              ) : (
                currentPrediction.action === 'BET' ? 'bg-emerald-950/20' :
                currentPrediction.action === 'STOP' ? 'bg-red-950/20' : 'bg-amber-950/20'
              )}`}>
                <CardContent className="p-3">
                  <div className="flex flex-wrap gap-3 items-center">
                    {/* Action Badge */}
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${getActionGradient(currentPrediction.action)} text-white shadow`}>
                      {getActionIcon(currentPrediction.action)}
                      <div>
                        <p className="text-lg font-black">{currentPrediction.action}</p>
                        <p className="text-[9px] opacity-80">
                          {currentPrediction.action === 'BET' ? 'বেট করুন!' : currentPrediction.action === 'STOP' ? 'বেট না!' : 'সতর্ক'}
                        </p>
                      </div>
                    </div>

                    {/* Confidence with Breakdown */}
                    <div className="flex-1 min-w-[140px] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] ${s.textMuted} flex items-center gap-1`}>
                          <Gauge className="w-3 h-3" /> কনফিডেন্স
                        </span>
                        <div className="flex items-center gap-1">
                          <span className={`text-lg font-black ${getConfidenceColor(currentPrediction.confidence, isLight)}`}>{currentPrediction.confidence}%</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-5 w-5"
                            onClick={() => setShowConfidenceBreakdown(!showConfidenceBreakdown)}
                          >
                            <Eye className="w-3 h-3 text-gray-400" />
                          </Button>
                        </div>
                      </div>
                      <div className={`h-2.5 rounded-full overflow-hidden ${isLight ? 'bg-gray-200' : 'bg-gray-800'}`}>
                        <motion.div className={`h-full rounded-full ${
                          currentPrediction.confidence >= 75 ? 'bg-emerald-500' :
                          currentPrediction.confidence >= 50 ? 'bg-amber-500' : 'bg-red-500'
                        }`} initial={{ width: 0 }} animate={{ width: `${currentPrediction.confidence}%` }} />
                      </div>
                      {/* Confidence Breakdown */}
                      <AnimatePresence>
                        {showConfidenceBreakdown && confidenceBreakdown && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className={`mt-1.5 p-2 rounded-md text-[9px] space-y-0.5 ${isLight ? 'bg-white/80 border border-gray-200' : 'bg-black/20 border border-white/10'}`}>
                              <div className="flex justify-between"><span className={s.textMuted}>বেস ({confidenceBreakdown.baseLabel})</span><span className="font-bold">{confidenceBreakdown.base}%</span></div>
                              {confidenceBreakdown.learningBoost > 0 && <div className="flex justify-between"><span className="text-emerald-500">🧠 লার্নিং বুস্ট</span><span className="font-bold text-emerald-500">+{confidenceBreakdown.learningBoost}%</span></div>}
                              {confidenceBreakdown.streakBoost > 0 && <div className="flex justify-between"><span className="text-orange-500">📈 স্ট্রিক বুস্ট</span><span className="font-bold text-orange-500">+{confidenceBreakdown.streakBoost}%</span></div>}
                              {confidenceBreakdown.gapBoost > 0 && <div className="flex justify-between"><span className="text-blue-500">⏰ গ্যাপ বুস্ট</span><span className="font-bold text-blue-500">+{confidenceBreakdown.gapBoost}%</span></div>}
                              {confidenceBreakdown.hotDozenBoost > 0 && <div className="flex justify-between"><span className="text-red-500">🔥 হট ডজন</span><span className="font-bold text-red-500">+{confidenceBreakdown.hotDozenBoost}%</span></div>}
                              {confidenceBreakdown.recentAccuracyBoost > 0 && <div className="flex justify-between"><span className="text-emerald-500">✅ সাম্প্রতিক</span><span className="font-bold text-emerald-500">+{confidenceBreakdown.recentAccuracyBoost}%</span></div>}
                              <div className={`flex justify-between pt-0.5 border-t ${s.borderLight} font-bold`}><span>ফাইনাল (ম্যাক্স ৯৫%)</span><span className={getConfidenceColor(confidenceBreakdown.total, isLight)}>{confidenceBreakdown.total}%</span></div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Recommended Dozens */}
                    {currentPrediction.recommendedDozens.length > 0 && (
                      <div className="flex gap-1">
                        {currentPrediction.recommendedDozens.map(d => (
                          <Badge key={d} className={`${getDozenBg(d, isLight)} px-2 py-0.5 text-[10px] font-bold`}>
                            {getDozenLabel(d)}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Bet Size & Risk */}
                    {currentPrediction.action === 'BET' && (
                      <div className="text-center">
                        <p className="text-[9px] text-gray-400">বেট</p>
                        <p className="text-base font-bold text-amber-500">{currentPrediction.suggestedBetSize}x</p>
                        <Badge variant="outline" className={`text-[9px] ${currentPrediction.riskLevel === 'LOW' ? 'border-emerald-500 text-emerald-500' : currentPrediction.riskLevel === 'MEDIUM' ? 'border-amber-500 text-amber-500' : 'border-red-500 text-red-500'}`}>
                          {currentPrediction.riskLevel}
                        </Badge>
                      </div>
                    )}

                    {/* Confirm Bet Button */}
                    {currentPrediction.action === 'BET' && !activePrediction && (
                      <Button onClick={confirmBet} className="bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold px-3 h-8" size="sm">
                        <Zap className="w-3 h-3 mr-1" /> কনফার্ম
                      </Button>
                    )}
                  </div>

                  {/* Reasoning */}
                  {currentPrediction.reasoning.length > 0 && (
                    <div className={`mt-2 pt-2 border-t ${s.borderLight} flex flex-wrap gap-x-3 gap-y-0.5`}>
                      {currentPrediction.reasoning.map((r, i) => (
                        <p key={i} className={`text-[10px] ${s.textMuted}`}><span className="text-amber-500">•</span> {r}</p>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Bet Banner */}
        {activePrediction && (
          <div className={`border rounded-lg px-3 py-1.5 flex items-center gap-2 relative z-10 ${isLight ? 'bg-amber-50 border-amber-300' : 'bg-amber-500/10 border-amber-500/30'}`}>
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-amber-500 text-[11px] font-medium">সক্রিয় বেট: {activePrediction.predictedDozens.map(d => getDozenLabel(d)).join(' + ')}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Number Grid */}
            <Card className={`${s.card} relative z-10`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-amber-500" /> নম্বর সিলেক্ট
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3 mb-2">
                  <div className="flex items-center gap-1 text-[9px]"><div className="w-2 h-2 rounded bg-red-500" /> 1st (1-12)</div>
                  <div className="flex items-center gap-1 text-[9px]"><div className="w-2 h-2 rounded bg-emerald-500" /> 2nd (13-24)</div>
                  <div className="flex items-center gap-1 text-[9px]"><div className="w-2 h-2 rounded bg-violet-500" /> 3rd (25-36)</div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {[0, ...Array.from({ length: 36 }, (_, i) => i + 1)].map(num => (
                    <motion.button key={num} whileTap={{ scale: 0.9 }} onClick={() => addSpin(num)}
                      className={`w-9 h-9 rounded-md font-bold text-[11px] shadow-sm hover:shadow ${getDozenBtnColor(num, isLight)}`}>
                      {num}
                    </motion.button>
                  ))}
                </div>
                <div className={`mt-2 pt-2 border-t ${s.borderLight}`}>
                  <div className="flex gap-1.5">
                    <Textarea placeholder="5, 14, 23..." value={batchInput} onChange={e => setBatchInput(e.target.value)}
                      className={`${s.inputBg} min-h-[36px] text-[11px]`} rows={1} />
                    <Button onClick={handleBatchSubmit} disabled={isProcessing || !batchInput.trim()}
                      className="bg-amber-500 hover:bg-amber-600 text-black font-bold self-end h-8" size="sm">
                      {isProcessing ? '...' : 'Add'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Spin History */}
            <Card className={`${s.card} relative z-10`}>
              <CardHeader className="pb-1">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-amber-500" /> স্পিন <Badge variant="outline" className="text-[9px]">{history.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <p className={`${s.textSub} text-center py-4 text-xs`}>নম্বর সিলেক্ট করুন</p>
                ) : (
                  <ScrollArea className="max-h-28">
                    <div className="flex flex-wrap gap-1">
                      {history.map((num, i) => (
                        <div key={i} className={`w-8 h-8 rounded-md flex items-center justify-center font-bold text-[10px] text-white shadow-sm ${getDozenBg(getDozen(num), isLight)} ${i === 0 ? 'ring-2 ring-amber-400' : ''}`}>
                          {num}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>

            {/* History Table */}
            <Card className={`${s.card} relative z-10 overflow-hidden`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-amber-500" /> ফলাফলের ইতিহাস
                    <Badge variant="outline" className="text-[9px]">সর্বমোট: {historyEntries.length}</Badge>
                  </CardTitle>
                  <div className="flex gap-1.5">
                    <Badge className="bg-emerald-500/20 text-emerald-600 border-emerald-500/30 text-[9px]">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" /> YES: {yesCount}
                    </Badge>
                    <Badge className="bg-red-500/20 text-red-600 border-red-500/30 text-[9px]">
                      <XCircle className="w-2.5 h-2.5 mr-0.5" /> NO: {noCount}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-2 overflow-hidden">
                {historyEntries.length === 0 ? (
                  <p className={`${s.textSub} text-center py-6 text-xs`}>৬টি নম্বর সিলেক্ট করুন</p>
                ) : (
                  <div className="overflow-auto max-h-[420px] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                    <table className="w-full text-[11px] border-collapse">
                      <thead className="sticky top-0 z-10">
                        <tr className={`${s.tableHeader} border-b ${s.border} ${s.textMuted}`}>
                          <th className="py-2 px-1.5 text-left font-semibold w-8 sticky top-0">#</th>
                          <th className="py-2 px-1.5 text-left font-semibold sticky top-0">ফলাফল</th>
                          <th className="py-2 px-1.5 text-center font-semibold w-12 sticky top-0">ট্রিগার</th>
                          <th className="py-2 px-1.5 text-center font-semibold w-12 sticky top-0">টোটাল</th>
                          <th className="py-2 px-1.5 text-left font-semibold sticky top-0">ব্যাখ্যা</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[...historyEntries].reverse().map((entry, idx) => (
                          <tr key={`${entry.uniqueId}-${entry.triggerNumber}-${idx}`} className={`border-b ${s.borderLight} transition-colors ${
                            entry.isCorrect === true ? s.rowWin : entry.isCorrect === false ? s.rowLose : ''
                          }`}>
                            <td className="py-2 px-1.5 font-bold text-gray-500">{entry.uniqueId}</td>
                            <td className="py-2 px-1.5">
                              <div className="flex items-center gap-1.5">
                                {entry.isCorrect === true && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                                {entry.isCorrect === false && <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                                {entry.isCorrect === null && <div className="w-3.5 h-3.5 rounded-full border-2 border-dashed border-gray-300 shrink-0" />}
                                <span className={`font-semibold ${
                                  entry.patternCode === 'beem' ? 'text-amber-600' :
                                  entry.isCorrect === true ? 'text-emerald-600' :
                                  entry.isCorrect === false ? 'text-red-600' : s.textDark
                                }`}>
                                  {entry.result}
                                </span>
                              </div>
                            </td>
                            <td className="py-2 px-1.5 text-center">
                              <span className={`inline-flex items-center justify-center w-7 h-7 rounded text-[10px] font-bold shadow-sm ${getDozenBg(getDozen(entry.triggerNumber), isLight)}`}>
                                {entry.triggerNumber}
                              </span>
                            </td>
                            <td className="py-2 px-1.5 text-center">
                              <span className={`font-bold text-sm ${
                                entry.totalNumber > 0 ? 'text-emerald-600' :
                                entry.totalNumber < 0 ? 'text-red-600' : s.textMuted
                              }`}>
                                {entry.totalNumber > 0 ? '+' : ''}{entry.totalNumber}
                              </span>
                            </td>
                            <td className="py-2 px-1.5 max-w-[200px]">
                              {entry.explanation ? (
                                <span className={`text-[10px] leading-tight ${
                                  entry.isCorrect === true ? 'text-emerald-700' :
                                  entry.isCorrect === false ? 'text-red-700' : s.textMuted
                                }`}>
                                  {entry.explanation}
                                </span>
                              ) : (
                                <span className={`text-[10px] italic ${s.textSub}`}>পরবর্তী স্পিনে ফলাফল...</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Total System Card */}
            {historyEntries.length > 0 && (
              <Card className={`${s.card} relative z-10`}>
                <CardHeader className="pb-1">
                  <CardTitle className="text-sm flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-amber-500" /> টোটাল সিস্টেম
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-4">
                    <div className={`text-center rounded-lg px-4 py-2 ${isLight ? 'bg-gray-50' : 'bg-white/5'}`}>
                      <p className={`text-3xl font-black ${currentTotal > 0 ? 'text-emerald-600' : currentTotal < 0 ? 'text-red-600' : 'text-gray-400'}`}>
                        {currentTotal > 0 ? '+' : ''}{currentTotal}
                      </p>
                      <p className={`text-[9px] ${s.textMuted}`}>চলমান টোটাল</p>
                    </div>
                    <div className="space-y-1 text-[9px]">
                      <div className="flex items-center gap-1 text-emerald-600">
                        <ArrowUp className="w-3 h-3" /> WIN = <span className="font-bold">+১</span>
                      </div>
                      <div className="flex items-center gap-1 text-red-600">
                        <ArrowDown className="w-3 h-3" /> LOSS = <span className="font-bold">-২</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400">
                        <Minus className="w-3 h-3" /> অপেক্ষমান = <span className="font-bold">০</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Danger Dozen */}
            <Card className={`${analysis?.dangerDozen.isDanger ? s.cardDanger : s.cardNoDanger} relative z-10`}>
              <CardHeader className="pb-1">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <AlertOctagon className={`w-3.5 h-3.5 ${analysis?.dangerDozen.isDanger ? 'text-red-500 animate-pulse' : s.textSub}`} /> Danger Dozen
                </CardTitle>
              </CardHeader>
              <CardContent>
                {analysis?.dangerDozen.dozen ? (
                  <div className="flex items-center gap-2">
                    <div className={`w-9 h-9 rounded-lg ${getDozenBg(analysis.dangerDozen.dozen, isLight)} flex items-center justify-center text-white font-bold text-xs`}>D{analysis.dangerDozen.dozen}</div>
                    <div>
                      <p className="text-base font-black">{analysis.dangerDozen.count}x</p>
                      <p className={`text-[9px] ${s.textMuted}`}>{getDozenLabel(analysis.dangerDozen.dozen)}</p>
                    </div>
                    {analysis.dangerDozen.isDanger && <Badge className="bg-red-500/20 text-red-500 text-[9px] ml-auto"><AlertTriangle className="w-2.5 h-2.5 mr-0.5" /> DANGER</Badge>}
                  </div>
                ) : <p className={`text-xs ${s.textSub}`}>কোনো ডেঞ্জার নেই</p>}
              </CardContent>
            </Card>

            {/* Dozen Stats */}
            <Card className={`${s.card} relative z-10`}>
              <CardHeader className="pb-1"><CardTitle className="text-sm flex items-center gap-1.5"><BarChart3 className="w-3.5 h-3.5 text-amber-500" /> ডজন স্ট্যাটস</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {analysis ? ([1, 2, 3] as Dozen[]).map(d => {
                  const stat = analysis.dozenStats.find(st => st.dozen === d);
                  if (!stat) return null;
                  return (
                    <div key={d} className="space-y-0.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded ${getDozenBarBg(d)}`} />
                          <span className={`text-[10px] font-medium ${getDozenText(d, isLight)}`}>{getDozenLabel(d)}</span>
                          {analysis.hotDozens.includes(d) && <Flame className="w-2.5 h-2.5 text-orange-500" />}
                          {analysis.coldDozens.includes(d) && <Snowflake className="w-2.5 h-2.5 text-cyan-500" />}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-bold">{stat.percentage}%</span>
                          <Badge variant="outline" className="text-[8px] px-1 py-0">গ্যাপ:{stat.gap}</Badge>
                        </div>
                      </div>
                      <div className={`h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-gray-200' : 'bg-gray-800'}`}>
                        <motion.div className={`h-full rounded-full ${getDozenBarBg(d)}`} initial={{ width: 0 }} animate={{ width: `${stat.percentage}%` }} />
                      </div>
                    </div>
                  );
                }) : <p className={`text-xs ${s.textSub} text-center py-2`}>ডাটা দরকার</p>}
              </CardContent>
            </Card>

            {/* Streak */}
            {analysis && (
              <Card className={`${s.card} relative z-10`}>
                <CardHeader className="pb-1"><CardTitle className="text-sm flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5 text-amber-500" /> স্ট্রিক</CardTitle></CardHeader>
                <CardContent>
                  {analysis.currentStreak.dozen !== 0 ? (
                    <div className="flex items-center gap-2">
                      <div className={`w-9 h-9 rounded-lg ${getDozenBg(analysis.currentStreak.dozen as Dozen, isLight)} flex items-center justify-center text-white font-bold text-xs`}>D{analysis.currentStreak.dozen}</div>
                      <div>
                        <p className="text-lg font-black">{analysis.currentStreak.length}x</p>
                        <p className={`text-[9px] ${s.textMuted}`}>{getDozenLabel(analysis.currentStreak.dozen as Dozen)}</p>
                      </div>
                      {analysis.currentStreak.length >= 4 && <Badge className="bg-orange-500/20 text-orange-500 text-[9px] ml-auto"><AlertTriangle className="w-2.5 h-2.5 mr-0.5" /> রিভার্সাল!</Badge>}
                    </div>
                  ) : <p className={`text-xs ${s.textSub}`}>স্ট্রিক নেই</p>}
                </CardContent>
              </Card>
            )}

            {/* Win Stats */}
            {winRateStats.totalBets > 0 && (
              <Card className={`${s.card} relative z-10`}>
                <CardHeader className="pb-1"><CardTitle className="text-sm flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5 text-amber-500" /> জেতার হার</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    <div className={`rounded-md p-2 text-center ${isLight ? 'bg-gray-50' : 'bg-white/5'}`}>
                      <p className="text-base font-black text-emerald-500">{winRateStats.winRate}%</p>
                      <p className={`text-[9px] ${s.textMuted}`}>সামগ্রিক</p>
                    </div>
                    <div className={`rounded-md p-2 text-center ${isLight ? 'bg-gray-50' : 'bg-white/5'}`}>
                      <p className="text-base font-black text-amber-500">{winRateStats.last10WinRate}%</p>
                      <p className={`text-[9px] ${s.textMuted}`}>শেষ ১০</p>
                    </div>
                  </div>
                  <div className={`flex justify-between text-[9px] ${s.textMuted} pt-1.5 mt-1.5 border-t ${s.borderLight}`}>
                    <span>মোট: {winRateStats.totalBets}</span>
                    <span>জয়: {winRateStats.totalWins}</span>
                    <span>হার: {winRateStats.totalBets - winRateStats.totalWins}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AI Insight */}
            <Card className={`${s.cardAlt2} relative z-10`}>
              <CardHeader className="pb-1"><CardTitle className="text-sm flex items-center gap-1.5"><Brain className="w-3.5 h-3.5 text-violet-500" /> AI ইনসাইট <Sparkles className="w-3 h-3 text-amber-400" /></CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {aiInsight ? <div className={`text-[11px] ${s.textDark} whitespace-pre-line`}>{aiInsight}</div> : <p className={`text-[11px] ${s.textSub}`}>AI বোতামে ক্লিক করুন</p>}
                <Button onClick={fetchAiInsight} disabled={aiLoading || history.length < 3}
                  className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold" size="sm">
                  {aiLoading ? <><Loader2 className="w-3 h-3 mr-1 animate-spin" /> এনালাইজ...</> : <><Brain className="w-3 h-3 mr-1" /> AI ইনসাইট</>}
                </Button>
              </CardContent>
            </Card>

            {/* Guide */}
            <Card className={`${s.cardAlt1} relative z-10`}>
              <CardHeader className="pb-1"><CardTitle className="text-sm flex items-center gap-1.5"><Lightbulb className="w-3.5 h-3.5 text-amber-500" /> গাইড</CardTitle></CardHeader>
              <CardContent className={`space-y-1 text-[10px] ${s.textDark}`}>
                <p><span className="text-amber-600 font-bold">BEEM</span> = ৩ আলাদা ডজন (বেস ৮২%)</p>
                <p><span className="text-amber-600 font-bold">new/i/j/k/ll/m</span> = ২ আলাদা ডজন (বেস ৭২%)</p>
                <p><span className="text-amber-600 font-bold">n/o/p/q/r/s</span> = ডবল ডজন (বেস ৬২%)</p>
                <Separator className={`my-1 ${s.borderLight}`} />
                <p className="font-semibold text-amber-700">কনফিডেন্স বুস্ট:</p>
                <p>🧠 ৭০%+ জেতার প্যাটার্ন = <span className="text-emerald-600 font-bold">+১২%</span></p>
                <p>📈 ৪+ স্ট্রিক = <span className="text-orange-600 font-bold">+৮%</span></p>
                <p>⏰ ওভারডিউ গ্যাপ = <span className="text-blue-600 font-bold">+৫%</span></p>
                <p>🔥 হট ডজন মিল = <span className="text-red-600 font-bold">+৪%</span></p>
                <Separator className={`my-1 ${s.borderLight}`} />
                <p>WIN = <span className="text-emerald-600 font-bold">+১</span> | LOSS = <span className="text-red-600 font-bold">-২</span></p>
                <p>ম্যাক্স কনফিডেন্স = <span className="font-bold">৯৫%</span></p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className={`border-t ${s.border} ${isLight ? 'bg-white/60' : 'bg-black/40'} mt-auto`}>
        <div className="max-w-7xl mx-auto px-4 py-2 text-center text-[9px] text-gray-400">
          Roulette Master Pro v3 | শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে
        </div>
      </footer>
    </div>
  );
}
