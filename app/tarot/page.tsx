export default function TarotHome() {
    return (
        <main className="min-h-screen px-6 py-16">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between gap-6 flex-wrap">
                    <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--ink-muted)]">
                            Tarot selector
                        </p>
                        <h1 className="mt-3 text-4xl md:text-5xl font-semibold font-[family:var(--font-display)]">
                            Choose the spread that fits your question.
                        </h1>
                        <p className="mt-4 text-sm text-[color:var(--ink-muted)] max-w-xl">
                            Start with one card for clarity or open the timeline with a
                            three-card spread.
                        </p>
                    </div>
                    <a
                        href="/"
                        className="text-xs uppercase tracking-[0.32em] text-[color:var(--accent)]"
                    >
                        Back to home
                    </a>
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div className="rounded-3xl border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                        <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                            One card
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold font-[family:var(--font-display)]">
                            The focused spark
                        </h2>
                        <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                            Perfect for a quick pulse check or a single, precise question.
                        </p>
                        <ul className="mt-5 text-sm text-[color:var(--ink-muted)] space-y-2">
                            <li>One card, one answer</li>
                            <li>Ideal for daily clarity</li>
                            <li>Fast to reveal and reflect</li>
                        </ul>
                        <a
                            className="mt-6 inline-flex px-6 py-3 rounded-full bg-[color:var(--accent)] text-white text-sm"
                            href="/tarot/draw?spread=one"
                        >
                            Start one-card reading
                        </a>
                    </div>

                    <div className="rounded-3xl border border-black/10 bg-[color:var(--paper)] p-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                            Three cards
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold font-[family:var(--font-display)]">
                            Past, present, future
                        </h2>
                        <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                            Trace the arc of what led here, what is current, and what wants to
                            emerge next.
                        </p>
                        <ul className="mt-5 text-sm text-[color:var(--ink-muted)] space-y-2">
                            <li>Three cards, one story</li>
                            <li>Great for momentum and patterns</li>
                            <li>Includes premium deep dive</li>
                        </ul>
                        <a
                            className="mt-6 inline-flex px-6 py-3 rounded-full border border-black/15 text-sm"
                            href="/tarot/draw?spread=ppf"
                        >
                            Start three-card reading
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
