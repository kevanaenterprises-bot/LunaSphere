export default function HomePage() {
  return (
    <main className="min-h-screen px-6 pb-20">
      <div className="max-w-6xl mx-auto pt-10">
        <nav className="flex items-center justify-between text-xs uppercase tracking-[0.32em] text-[color:var(--ink-muted)]">
          <div className="font-[family:var(--font-display)] text-lg tracking-[0.3em] text-[color:var(--ink)]">
            LunaSphere
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="hover:text-[color:var(--ink)]" href="/tarot">
              Tarot
            </a>
            <a className="hover:text-[color:var(--ink)]" href="#how">
              How It Works
            </a>
            <a className="hover:text-[color:var(--ink)]" href="#spreads">
              Spreads
            </a>
          </div>
          <a
            className="px-4 py-2 rounded-full bg-[color:var(--accent)] text-white text-[11px] tracking-[0.24em]"
            href="/tarot"
          >
            Begin Reading
          </a>
        </nav>

        <section className="mt-16 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--ink-muted)]">
              Intuition, framed
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight text-[color:var(--ink)] font-[family:var(--font-display)]">
              A tarot studio for decisive, luminous mornings.
            </h1>
            <p className="mt-5 text-lg text-[color:var(--ink-muted)] max-w-xl">
              LunaSphere blends ritual and clarity. Draw cards, read the arc, and
              unlock a deeper conversation when you are ready to go further.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/tarot"
                className="px-6 py-3 rounded-full bg-[color:var(--accent)] text-white font-medium shadow-[0_18px_40px_rgba(198,107,47,0.2)]"
              >
                Start a reading
              </a>
              <a
                href="#spreads"
                className="px-6 py-3 rounded-full border border-black/10 text-[color:var(--ink)] font-medium"
              >
                Explore spreads
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-[color:var(--ink-muted)]">
              <div>
                <span className="text-[color:var(--ink)] font-semibold">3</span>
                {" "}day window for reflections
              </div>
              <div>
                <span className="text-[color:var(--ink)] font-semibold">0</span>
                {" "}doom scrolling
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-6 h-24 w-24 rounded-full bg-[color:var(--accent-soft)] blur-2xl opacity-70" />
            <div className="absolute -bottom-8 left-0 h-20 w-20 rounded-full bg-[color:var(--accent-cool)] blur-2xl opacity-50" />
            <div className="relative rounded-[32px] border border-black/10 bg-white/70 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
              <div className="rounded-2xl border border-black/10 bg-[color:var(--paper)] p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--ink-muted)]">
                  Today
                </p>
                <h3 className="mt-3 text-2xl font-semibold font-[family:var(--font-display)]">
                  Three-card timeline
                </h3>
                <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                  Past, present, future. A concise map for what is unfolding and
                  the step that matters most.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {["Past", "Present", "Future"].map((label) => (
                    <div
                      key={label}
                      className="h-28 rounded-2xl border border-black/10 bg-gradient-to-b from-white to-[color:var(--paper-muted)] text-xs uppercase tracking-[0.28em] text-[color:var(--ink-muted)] flex items-center justify-center"
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-xs uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">
                <span>Reading unlocked</span>
                <span className="text-[color:var(--accent)]">Premium</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Signal over noise",
              body: "Clean spreads, clear arcs, and no algorithmic clutter.",
            },
            {
              title: "Gentle guidance",
              body: "Readings are grounded, insightful, and built for action.",
            },
            {
              title: "Private ritual",
              body: "Your draws stay in your session, available when you return.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            >
              <h3 className="text-xl font-semibold font-[family:var(--font-display)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        <section id="how" className="mt-20">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <h2 className="text-3xl md:text-4xl font-semibold font-[family:var(--font-display)]">
              A ritual in three beats
            </h2>
            <p className="max-w-xl text-sm text-[color:var(--ink-muted)]">
              Set an intention, draw, and sit with the arc. Premium deep dives
              expand on symbolism, connections, and prompts to act on.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Choose a spread",
                body: "Pick a single spark or a timeline view.",
              },
              {
                step: "02",
                title: "Reveal the cards",
                body: "Tap to flip and let the story arrange itself.",
              },
              {
                step: "03",
                title: "Read and reflect",
                body: "Save your notes or dive deeper with premium guidance.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-black/10 bg-[color:var(--paper)] p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                  {item.step}
                </p>
                <h3 className="mt-3 text-xl font-semibold font-[family:var(--font-display)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="spreads" className="mt-20">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <h2 className="text-3xl md:text-4xl font-semibold font-[family:var(--font-display)]">
              Choose your spread
            </h2>
            <a
              href="/tarot"
              className="text-sm uppercase tracking-[0.32em] text-[color:var(--accent)]"
            >
              View tarot selector
            </a>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-black/10 bg-white/70 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                One card
              </p>
              <h3 className="mt-3 text-2xl font-semibold font-[family:var(--font-display)]">
                A single spark
              </h3>
              <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                Clarity in a minute. Ask one focused question and hold the
                answer in one image.
              </p>
              <a
                href="/tarot/draw?spread=one"
                className="mt-6 inline-flex px-5 py-3 rounded-full bg-[color:var(--accent)] text-white text-sm"
              >
                Draw one card
              </a>
            </div>
            <div className="rounded-3xl border border-black/10 bg-[color:var(--paper)] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">
                Three cards
              </p>
              <h3 className="mt-3 text-2xl font-semibold font-[family:var(--font-display)]">
                A timeline view
              </h3>
              <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
                Past, present, future for a more dimensional perspective.
              </p>
              <a
                href="/tarot/draw?spread=ppf"
                className="mt-6 inline-flex px-5 py-3 rounded-full border border-black/15 text-sm"
              >
                Draw three cards
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
