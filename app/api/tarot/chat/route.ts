import { READINGS } from "@/lib/store";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4-mini";
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";

type ChatRequest = {
  readingId: string;
  message: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
};

export async function POST(req: Request) {
  const { readingId, message, history = [] } = (await req.json().catch(
    () => ({})
  )) as ChatRequest;

  if (!readingId || !message) {
    return Response.json(
      { error: "Missing readingId or message" },
      { status: 400 }
    );
  }

  const reading = READINGS.get(readingId);
  if (!reading) {
    return Response.json({ error: "Reading not found" }, { status: 404 });
  }

  if (!OPENAI_API_KEY) {
    return Response.json(
      {
        role: "assistant",
        content:
          "AI is not configured. Please set OPENAI_API_KEY in your environment.",
      },
      { status: 503 }
    );
  }

  const cardsSummary = reading.cards
    .map((c) => `${c.position}: ${c.card.name} (${c.reversed ? "Reversed" : "Upright"})`)
    .join("\n");

  const systemPrompt =
    "You are a tarot reader and spiritual guide. Use this reading as context. " +
    "You are balanced: mystical but grounded, poetic but actionable. " +
    "Keep responses focused and warm. The user is asking follow-up questions about their reading.\n\n" +
    `Reading:\n${cardsSummary}`;

  const messages = [
    ...history,
    { role: "user" as const, content: message },
  ];

  try {
    const res = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.8,
        messages: [{ role: "system", content: systemPrompt }, ...messages],
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenAI error: ${res.statusText}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No response from OpenAI");
    }

    return Response.json({
      role: "assistant",
      content: content.trim(),
    });
  } catch (err: any) {
    return Response.json(
      { error: err?.message || "Failed to get response" },
      { status: 500 }
    );
  }
}
