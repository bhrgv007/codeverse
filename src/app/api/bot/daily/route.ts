import { NextRequest, NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@/data/quizzes";

function getTodayPuzzle() {
  const mcqList = QUIZ_QUESTIONS.filter((q) => (q.options?.length ?? 0) >= 2);
  const now = new Date();
  const key = now.getUTCFullYear() * 10000 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  const puzzle = mcqList[Math.abs(key) % Math.max(1, mcqList.length)] ?? mcqList[0];
  return {
    date: now.toISOString().slice(0, 10),
    id: puzzle.id,
    topic: puzzle.topic,
    prompt: puzzle.prompt,
    options: puzzle.options ?? [],
    correctAnswer: String(puzzle.correctAnswer),
    explanation: puzzle.englishExplanation,
  };
}

/**
 * GET /api/bot/daily
 * Public endpoint returning today's Daily Dabba puzzle (without the answer)
 * for Telegram, WhatsApp, or cron-driven student reminders.
 */
export async function GET() {
  const puzzle = getTodayPuzzle();
  return NextResponse.json({
    date: puzzle.date,
    id: puzzle.id,
    topic: puzzle.topic,
    prompt: puzzle.prompt,
    options: puzzle.options,
    url: "https://codeverse-learn.vercel.app/arcade",
  });
}

/**
 * POST /api/bot/daily
 * Handles either:
 * 1) Direct JSON check: { answer: "..." }
 * 2) Telegram Bot API webhook payload: { message: { chat: { id }, text } }
 */
export async function POST(req: NextRequest) {
  let body: { answer?: string; message?: { chat?: { id?: number | string }; text?: string } };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const puzzle = getTodayPuzzle();
  const rawText = String(body.message?.text ?? body.answer ?? "").trim();

  let replyText: string;
  if (!rawText || rawText.toLowerCase().startsWith("/daily") || rawText.toLowerCase() === "/start") {
    const opts = puzzle.options.map((o, i) => `${i + 1}. ${o}`).join("\n");
    replyText = `Daily Dabba (${puzzle.topic}):\n\n${puzzle.prompt}\n\n${opts}\n\nReply with your answer or /answer <choice number>.`;
  } else {
    const cleaned = rawText.replace(/^\/answer\s+/i, "").trim();
    const numericIdx = /^\d+$/.test(cleaned) ? Number(cleaned) - 1 : -1;
    const guessed = numericIdx >= 0 && puzzle.options[numericIdx] ? puzzle.options[numericIdx] : cleaned;
    const isCorrect = guessed.toLowerCase() === puzzle.correctAnswer.toLowerCase();
    replyText = isCorrect
      ? `Correct! ${puzzle.explanation}\n\nKeep your streak going: https://codeverse-learn.vercel.app/arcade`
      : `Not quite. Correct answer: ${puzzle.correctAnswer}\n\n${puzzle.explanation}`;
  }

  const chatId = body.message?.chat?.id;
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (chatId && botToken) {
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: replyText }),
      });
    } catch {
      // Non-fatal; still return structured JSON reply below
    }
  }

  return NextResponse.json({
    ok: true,
    telegramSent: Boolean(chatId && botToken),
    reply: replyText,
    date: puzzle.date,
  });
}
