import { cookies } from "next/headers";
import { READINGS } from "@/lib/store";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
const AI_TONE = "balanced";

function baseInterpretation(reading: any) {
  const lines = reading.cards.map((c: any) => {
    const text = c.reversed ? c.card.reversed : c.card.upright;
    const orient = c.reversed ? "Reversed" : "Upright";
    return `**${c.position} — ${c.card.name} (${orient})**\n${text}\nKeywords: ${c.card.keywords.join(", ")}`;
  });
  return lines.join("\n\n");
}

async function getAiPremium(reading: any, preview: string) {
  if (!OPENAI_API_KEY) return null;

  const cards = reading.cards.map((c: any) => ({
    position: c.position,
    name: c.card.name,
    reversed: c.reversed,
    keywords: c.card.keywords,
    upright: c.card.upright,
    reversedText: c.card.reversed,
  }));

  const system =
    "You are a tarot reader. Tone: balanced (mystical flavor with clear, actionable advice). " +
    "Use the provided card meanings and do not contradict them. " +
    "Return markdown with headings and bullets. No preamble or disclaimers.";

  const user =
    "Reading window (days): " +
    String(reading.windowDays) +
    "\n" +
    "Cards (with meanings):\n" +
    JSON.stringify(cards, null, 2) +
    "\n\n" +
    "Base interpretation:\n" +
    preview +
    "\n\n" +
    "Write a Deep Dive that expands the preview with: " +
    "connections across cards, watch-outs (especially reversed), and 2-3 journaling prompts.";

  try {
    const res = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.7,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    return typeof content === "string" ? content.trim() : null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const { readingId } = await req.json();
  const reading = READINGS.get(readingId);

  if (!reading) {
    return Response.json({ error: "Reading not found" }, { status: 404 });
  }

  const cookieStore = await cookies();
  const isPremium = cookieStore.get("premium")?.value === "1";

  const preview = `Here’s the core message for the next ${reading.windowDays} days:\n\n${baseInterpretation(reading)}\n\n**One step to take:** Pick one small action aligned with the “Present” card today.`;

  if (!isPremium) {
    return Response.json({
      preview,
      premiumLocked: true,
    });
  }

  const aiPremium = await getAiPremium(reading, preview);
  const premium = aiPremium
    ? `${preview}\n\n${aiPremium}`
    : `${preview}\n\n**Deep Dive:**\n- How the cards connect: look for repeating themes in keywords.\n- Watch-outs: reversed cards show friction or delay.\n- Journaling prompts:\n  1) What choice am I avoiding?\n  2) What would “alignment” look like this week?\n\n**Ask the Reader:** You can add a follow-up chat next.`;

  return Response.json({
    preview,
    premiumLocked: false,
    premium,
  });
}
