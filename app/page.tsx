import AuditForm from "@/components/audit-form";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO SECTION */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full border border-white/20 px-4 py-2 text-sm text-gray-300">
          AI Spend Audit for Startups
        </div>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Stop Overpaying For AI Tools
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400 md:text-xl">
          Audit your AI stack in 60 seconds. Discover hidden savings across
          ChatGPT, Claude, Cursor, Copilot, Gemini, and more.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200">
            Run Free Audit
          </button>

          <button className="rounded-xl border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10">
            See Example Report
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">Instant Audit</h3>
          <p className="mt-3 text-gray-400">
            Analyze your AI tool subscriptions and detect overspending in
            seconds.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">Smart Recommendations</h3>
          <p className="mt-3 text-gray-400">
            Find cheaper plans and alternative tools tailored to your team.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">Shareable Reports</h3>
          <p className="mt-3 text-gray-400">
            Generate beautiful public audit reports with estimated savings.
          </p>
        </div>
      </section>
      <AuditForm />
    </main>
  );
}