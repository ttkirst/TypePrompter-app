import Link from "next/link";

const FREE_FEATURES = [
  "10 typing sessions per day",
  "Real-time WPM & accuracy",
  "Basic progress history (30 days)",
  "Standard prompt library",
  "Public leaderboard access",
];

const PRO_FEATURES = [
  "Unlimited typing sessions",
  "AI feedback after every session",
  "Full progress history & analytics",
  "Personalized prompts targeting your weaknesses",
  "Per-key accuracy heatmaps",
  "Daily challenges & streak badges",
  "Priority support",
];

function Check() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-emerald-400"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-white/5 py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start free, upgrade when you&apos;re ready
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            The core experience is free — no trial, no expiry. Upgrade to Pro
            for AI feedback and unlimited practice.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 md:max-w-4xl md:mx-auto">
          {/* Free */}
          <div className="flex flex-col rounded-2xl border border-white/5 bg-zinc-900/50 p-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
                Starter
              </h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-bold text-white">$0</span>
                <span className="mb-1.5 text-sm text-gray-500">/month</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Free forever. No credit card needed.
              </p>
            </div>

            <ul className="mt-8 flex flex-col gap-3">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <Link
                href="/signup"
                className="block w-full rounded-xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Get started free
              </Link>
            </div>
          </div>

          {/* Pro */}
          <div className="relative flex flex-col rounded-2xl border border-emerald-500/30 bg-zinc-900 p-8 shadow-xl shadow-emerald-500/5">
            {/* Popular badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                Most Popular
              </span>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
                Pro
              </h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-bold text-white">$9</span>
                <span className="mb-1.5 text-sm text-gray-500">/month</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Everything in Starter, plus AI superpowers.
              </p>
            </div>

            <ul className="mt-8 flex flex-col gap-3">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <Link
                href="/signup?plan=pro"
                className="block w-full rounded-xl bg-emerald-500 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
              >
                Start Pro free for 7 days
              </Link>
              <p className="mt-2.5 text-center text-xs text-gray-600">
                Cancel anytime. No surprises.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
