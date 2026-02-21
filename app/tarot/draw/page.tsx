"use client";

import { useEffect, useMemo, useState } from "react";

type DrawResp = {
  id: string;
  reading: {
    id: string;
    spread: "one" | "ppf";
    windowDays: number;
    cards: { position: string; reversed: boolean; card: { name: string } }[];
  };
};

export default function TarotDrawPage() {
  const spread = useMemo(() => {
    const s =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("spread")
        : null;
    return s === "one" ? "one" : "ppf";
  }, []);

  const [readingId, setReadingId] = useState<string>("");
  const [cards, setCards] = useState<DrawResp["reading"]["cards"]>([]);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [preview, setPreview] = useState<string>("");
  const [premium, setPremium] = useState<string>("");
  const [locked, setLocked] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/tarot/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spread, windowDays: 3 }),
      });
      const data: DrawResp = await res.json();
      setReadingId(data.id);
      setCards(data.reading.cards);
      setFlipped({});
      setPreview("");
      setPremium("");
      setLocked(false);
    })();
  }, [spread]);

  const allFlipped = cards.length > 0 && cards.every((_, i) => flipped[i]);

  useEffect(() => {
    if (!allFlipped || !readingId) return;
    (async () => {
      const res = await fetch("/api/tarot/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ readingId }),
        credentials: "include",
      });
      const data = await res.json();
      setPreview(data.preview || "");
      setLocked(!!data.premiumLocked);
      setPremium(data.premium || "");
    })();
  }, [allFlipped, readingId]);

  const goPremium = async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    const data = await res.json();
    window.location.href = data.url;
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading || !readingId) return;

    const userMessage = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setChatLoading(true);

    try {
      const res = await fetch("/api/tarot/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          readingId,
          message: userMessage,
          history: chatMessages,
        }),
      });
      const data = await res.json();

      if (data.error) {
        setChatMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Error: ${data.error}. Try again or contact support.`,
          },
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.content },
        ]);
      }
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. Please try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--ink-muted)]">
              Reading studio
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-semibold font-[family:var(--font-display)]">
              Draw your cards.
            </h1>
            <p className="mt-3 text-sm text-[color:var(--ink-muted)] max-w-xl">
              Tap each card to reveal it. Once all are revealed, your reading
              appears in the display.
            </p>
          </div>
          <a
            href="/tarot"
            className="text-xs uppercase tracking-[0.32em] text-[color:var(--accent)]"
          >
            Change spread
          </a>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-10">
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cards.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setFlipped((p) => ({ ...p, [i]: true }))}
                  className="rounded-2xl border border-black/10 bg-white/70 p-5 text-left hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.1)] transition min-h-[150px]"
                >
                  <div className="text-xs uppercase tracking-[0.28em] text-[color:var(--ink-muted)] mb-3">
                    {c.position}
                  </div>
                  {flipped[i] ? (
                    <div className="text-lg font-semibold text-[color:var(--ink)]">
                      {c.card.name} {c.reversed ? "(Reversed)" : ""}
                    </div>
                  ) : (
                    <div className="text-[color:var(--ink-muted)]">
                      Face down — tap to reveal
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold font-[family:var(--font-display)]">
                Reading display
              </h2>
              <span className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                {spread === "one" ? "One card" : "Three cards"}
              </span>
            </div>

            {!preview && (
              <div className="mt-6 rounded-2xl border border-dashed border-black/15 p-6 text-sm text-[color:var(--ink-muted)]">
                Reveal all cards to open your reading.
              </div>
            )}

            {preview && (
              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                    Overview
                  </p>
                  <div className="mt-3 rounded-2xl bg-[color:var(--paper)] p-5 text-sm whitespace-pre-wrap text-[color:var(--ink)]">
                    {preview}
                  </div>
                </div>

                {locked ? (
                  <div className="rounded-2xl border border-black/10 p-5">
                    <p className="text-sm text-[color:var(--ink-muted)]">
                      Want the deeper interpretation, connections, and prompts?
                    </p>
                    <button
                      onClick={goPremium}
                      className="mt-4 px-6 py-3 rounded-full bg-[color:var(--accent)] text-white text-sm"
                    >
                      Go Premium
                    </button>
                  </div>
                ) : (
                  premium && (
                    <div className="rounded-2xl border border-black/10 p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                        Premium deep dive
                      </p>
                      <div className="mt-3 rounded-2xl bg-white/80 p-5 text-sm whitespace-pre-wrap text-[color:var(--ink)]">
                        {premium}
                      </div>

                      <div className="mt-6 border-t border-black/10 pt-6">
                        <h3 className="text-lg font-semibold font-[family:var(--font-display)]">
                          Ask the reader
                        </h3>
                        <div className="mt-4 space-y-4 max-h-96 overflow-y-auto">
                          {chatMessages.length === 0 && (
                            <p className="text-sm text-[color:var(--ink-muted)]">
                              Ask a follow-up question about your reading.
                            </p>
                          )}
                          {chatMessages.map((msg, i) => (
                            <div
                              key={i}
                              className={`p-3 rounded-xl ${
                                msg.role === "user"
                                  ? "bg-[color:var(--accent)] text-white ml-6"
                                  : "bg-[color:var(--paper)] text-[color:var(--ink)] mr-6"
                              }`}
                            >
                              <p className="text-xs uppercase tracking-[0.24em] opacity-70 mb-1">
                                {msg.role === "user" ? "You" : "Reader"}
                              </p>
                              <p className="text-sm whitespace-pre-wrap">
                                {msg.content}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                          <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                sendChat();
                              }
                            }}
                            placeholder="Your question..."
                            className="flex-1 min-w-[220px] rounded-full bg-white border border-black/10 px-4 py-2 text-sm text-[color:var(--ink)] placeholder-[color:var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[color:var(--ring)]"
                            disabled={chatLoading}
                          />
                          <button
                            onClick={sendChat}
                            disabled={chatLoading || !chatInput.trim()}
                            className="px-6 py-2 rounded-full bg-[color:var(--accent)] text-white text-sm disabled:opacity-50 transition"
                          >
                            {chatLoading ? "..." : "Ask"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
