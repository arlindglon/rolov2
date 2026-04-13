import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { history, analysis, historyEntries } = await request.json();

    if (!history || history.length < 3) {
      return NextResponse.json({
        insight: 'পর্যাপ্ত ডাটা নেই। কমপক্ষে ৩টি নম্বর সিলেক্ট করুন।',
      });
    }

    // Calculate recent stats
    const verified = (historyEntries || []).filter((e: { isCorrect: boolean | null }) => e.isCorrect !== null);
    const wins = verified.filter((e: { isCorrect: boolean | null }) => e.isCorrect === true).length;
    const winRate = verified.length > 0 ? Math.round((wins / verified.length) * 100) : 0;

    const recentPatterns = (historyEntries || []).slice(-5).map((e: { result: string; isCorrect: boolean | null }) =>
      `${e.result} ${e.isCorrect === true ? '✅' : e.isCorrect === false ? '❌' : '⏳'}`
    ).join(', ');

    const prompt = `তুমি একজন মাস্টার প্রফেশনাল রুলেট এনালিস্ট। নিচের ডাটা এনালাইস করে বাংলায় ছোট করে ইনসাইট দাও।

স্পিন হিস্ট্রি (সাম্প্রতিক আগে): ${history.slice(0, 20).join(', ')}
মোট স্পিন: ${history.length}
ডজন স্ট্যাটস: ${analysis?.dozenStats?.map((s: { dozen: number; percentage: number; gap: number }) => `D${s.dozen}: ${s.percentage}% (গ্যাপ: ${s.gap})`).join(', ')}
বর্তমান স্ট্রিক: ডজন ${analysis?.currentStreak?.dozen} x${analysis?.currentStreak?.length}
হট ডজন: ${analysis?.hotDozens?.join(', ') || 'নেই'}
কোল্ড ডজন: ${analysis?.coldDozens?.join(', ') || 'নেই'}
Danger Dozen: ${analysis?.dangerDozen?.isDanger ? `ডজন ${analysis.dangerDozen.dozen} (${analysis.dangerDozen.count}x)` : 'নেই'}
জেতার হার: ${winRate}%
সাম্প্রতিক প্যাটার্ন: ${recentPatterns}

ঠিক ২-৩টি ছোট পয়েন্টে বলো:
1. এখন কি প্যাটার্ন দেখছো?
2. প্লেয়ার কি করবে (কোন ডজনে বেট, নাকি স্টপ)?
3. কোনো বিশেষ সতর্কতা বা সুযোগ?

সরাসরি ও প্রফেশনাল হও। বাংলায় লেখো কিন্তু সংক্ষেপে।`;

    const zai = await ZAI.create();
    const result = await zai.chat.completions.create({
      model: 'default',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const insight = result.choices?.[0]?.message?.content || 'এনালাইসিস তৈরি করা যায়নি।';

    return NextResponse.json({ insight });
  } catch (error) {
    console.error('AI Insight error:', error);
    return NextResponse.json({
      insight: 'AI এনালাইসিস এখন পাওয়া যাচ্ছে না। সিস্টেম এনালাইসিস ব্যবহার করুন।',
    });
  }
}
