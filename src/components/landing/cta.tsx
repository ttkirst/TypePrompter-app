import Link from "next/link";

export default function CTA() {
  return (
    <section className="border-t border-white/5 py-24 px-4">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-emerald-500/20 bg-zinc-900 px-8 py-16 text-center shadow-2xl shadow-black/40">
        {/* Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to type at the{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              speed of thought?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
            Join thousands of people who upgraded their typing with targeted AI
            feedback. Start for free — no credit card, no commitment.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
            >
              Create your free account
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-xl px-8 text-sm font-medium text-gray-400 transition-colors hover:text-white"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
