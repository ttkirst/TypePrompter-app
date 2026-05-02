"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

const DEMO_PROMPT =
  "The quick brown fox jumps over the lazy dog near the river bank.";

const DEMO_WPM = 94;
const DEMO_ACCURACY = 98.6;
const TYPE_SPEED_MS = 55; // ms per character

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "done" | "resetting">(
    "typing"
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phase === "typing") {
      if (typed.length < DEMO_PROMPT.length) {
        timeoutRef.current = setTimeout(() => {
          setTyped(DEMO_PROMPT.slice(0, typed.length + 1));
        }, TYPE_SPEED_MS);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("done"), 1200);
      }
    }

    if (phase === "done") {
      timeoutRef.current = setTimeout(() => setPhase("resetting"), 2800);
    }

    if (phase === "resetting") {
      timeoutRef.current = setTimeout(() => {
        setTyped("");
        setPhase("typing");
      }, 600);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [typed, phase]);

  const remaining = DEMO_PROMPT.slice(typed.length);
  const isDone = phase === "done";

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AI-Powered Typing Tutor
        </div>

        {/* Headline */}
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Type faster.{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Think sharper.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl text-lg leading-relaxed text-gray-400 sm:text-xl">
          TypePrompter analyzes your keystrokes in real time and delivers
          personalized AI feedback so you improve with every session — not just
          every month.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 hover:shadow-emerald-400/25"
          >
            Start typing for free
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <a
            href="#how-it-works"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-7 text-sm font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            See how it works
          </a>
        </div>

        {/* Typing demo card */}
        <div className="mt-6 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/40 backdrop-blur">
          {/* Card header */}
          <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
            <span className="ml-3 text-xs font-medium text-gray-500">
              typeprompter.app — practice session
            </span>
          </div>

          {/* Typing area */}
          <div className="px-6 py-5">
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-gray-600">
              Prompt
            </p>
            <div className="rounded-lg bg-zinc-800/60 p-4 font-mono text-base leading-relaxed">
              {/* Typed characters */}
              <span className="text-emerald-400">{typed}</span>
              {/* Cursor */}
              {!isDone && (
                <span className="inline-block w-0.5 h-5 bg-emerald-400 animate-pulse align-middle" />
              )}
              {/* Remaining */}
              <span className="text-gray-500">{remaining}</span>
            </div>

            {/* Stats row */}
            <div
              className={`mt-4 grid grid-cols-3 gap-3 transition-opacity duration-500 ${
                isDone ? "opacity-100" : "opacity-0"
              }`}
            >
              <Stat label="WPM" value={DEMO_WPM.toString()} accent />
              <Stat label="Accuracy" value={`${DEMO_ACCURACY}%`} />
              <Stat label="AI Feedback" value="Ready ✦" />
            </div>
          </div>
        </div>

        {/* Social proof */}
        <p className="text-xs text-gray-600">
          No credit card required &mdash; free forever on the starter plan
        </p>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border border-white/5 bg-zinc-800/50 px-3 py-2 text-center">
      <p className="text-xs text-gray-500">{label}</p>
      <p
        className={`mt-0.5 text-base font-semibold ${
          accent ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
