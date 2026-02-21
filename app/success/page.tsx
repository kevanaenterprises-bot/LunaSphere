"use client";

import { useEffect, useState } from "react";

export default function SuccessPage() {
  const [status, setStatus] = useState<"checking" | "ok" | "fail">("checking");
  const [msg, setMsg] = useState<string>("Confirming your payment...");

  useEffect(() => {
    const session_id = new URLSearchParams(window.location.search).get(
      "session_id"
    );
    if (!session_id) {
      setStatus("fail");
      setMsg("Missing session_id. Please return and try again.");
      return;
    }

    (async () => {
      const res = await fetch("/api/stripe/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id }),
        credentials: "include",
      });
      const data = await res.json();

      if (data.ok) {
        setStatus("ok");
        setMsg("Premium unlocked ✅ You can now access deeper readings.");
      } else {
        setStatus("fail");
        setMsg(
          "Payment not confirmed yet. If this persists, try again in a minute."
        );
      }
    })();
  }, []);

  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--ink-muted)]">
          Payment status
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold font-[family:var(--font-display)]">
          Payment successful.
        </h1>

        <p className="mt-5 text-lg text-[color:var(--ink-muted)]">{msg}</p>

        {status === "ok" && (
          <a
            href="/tarot"
            className="mt-8 inline-flex px-8 py-3 rounded-full bg-[color:var(--accent)] text-white text-sm"
          >
            Return to tarot
          </a>
        )}
      </div>
    </main>
  );
}

