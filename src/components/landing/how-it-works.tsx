const STEPS = [
  {
    step: "01",
    title: "Create a free account",
    description:
      "Sign up in seconds with your email or Google. No credit card required. Your typing history is saved automatically from session one.",
  },
  {
    step: "02",
    title: "Start a typing session",
    description:
      "Pick a difficulty, choose a prompt style (code, prose, or mixed), and start typing. The interface gets out of your way so you can focus.",
  },
  {
    step: "03",
    title: "Get your AI debrief",
    description:
      "When you finish, Claude reviews your session and delivers specific, actionable feedback. Not \"try harder\" — actual insight into your patterns.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-white/5 py-24 px-4"
    >
      {/* Subtle background accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From first keystroke to measurable progress
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Three steps. No fluff. Just practice that actually moves the needle.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              {/* Connector line (between steps) */}
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute left-[calc(50%+2rem)] top-5 hidden h-px w-[calc(100%-4rem)] border-t border-dashed border-white/10 md:block"
                  style={{ left: "calc(50% + 2.5rem)", width: "calc(100% - 1rem)" }}
                />
              )}

              {/* Step number bubble */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm font-bold text-emerald-400">
                {item.step}
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
