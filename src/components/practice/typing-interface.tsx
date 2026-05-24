"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  useTransition,
} from "react";
import Link from "next/link";
import { saveSession } from "@/lib/actions/sessions";
import type { Prompt } from "@/lib/prompts";
import KeyboardDisplay from "./keyboard-display";
import { getFingerForChar, FINGER_STYLES } from "@/lib/finger-map";

type Phase = "idle" | "typing" | "done";

interface SessionResults {
  wpm: number;
  accuracy: number;
  durationMs: number;
  correctChars: number;
  totalChars: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function calcWpm(charCount: number, elapsedMs: number): number {
  const minutes = elapsedMs / 60000;
  if (minutes < 0.001) return 0;
  return Math.round(charCount / 5 / minutes);
}

function calcAccuracy(typed: string, prompt: string): number {
  if (typed.length === 0) return 100;
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === prompt[i]) correct++;
  }
  return Math.round((correct / typed.length) * 1000) / 10;
}

function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatPill({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-white/5 bg-zinc-900 px-5 py-3 min-w-[80px]">
      <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
      <span
        className={`mt-0.5 text-xl font-bold tabular-nums ${
          accent ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function ResultsPanel({
  results,
  onRetry,
  onNewPrompt,
  isSaving,
}: {
  results: SessionResults;
  onRetry: () => void;
  onNewPrompt: () => void;
  isSaving: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-6 py-6 animate-in fade-in duration-300">
      <div>
        <h2 className="text-center text-2xl font-bold text-white">Session complete!</h2>
        <p className="mt-1 text-center text-sm text-gray-500">
          {isSaving ? "Saving your results…" : "Results saved to your dashboard."}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <StatPill label="WPM" value={String(results.wpm)} accent />
        <StatPill label="Accuracy" value={`${results.accuracy}%`} />
        <StatPill label="Time" value={formatTime(results.durationMs)} />
        <StatPill
          label="Correct"
          value={`${results.correctChars}/${results.totalChars}`}
        />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={onRetry}
          className="rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          Same prompt again
        </button>
        <button
          onClick={onNewPrompt}
          className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
        >
          New prompt
        </button>
        <Link
          href="/dashboard"
          className="rounded-xl border border-white/10 px-6 py-2.5 text-sm font-medium text-gray-400 transition hover:text-white"
        >
          Dashboard →
        </Link>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TypingInterface({
  prompt,
  onRequestNewPrompt,
}: {
  prompt: Prompt;
  onRequestNewPrompt: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [liveWpm, setLiveWpm] = useState(0);
  const [results, setResults] = useState<SessionResults | null>(null);
  const [isSaving, startSaveTransition] = useTransition();

  const promptText = prompt.text;

  // Focus input on mount and when prompt changes
  useEffect(() => {
    setTyped("");
    setPhase("idle");
    setElapsedMs(0);
    setLiveWpm(0);
    setResults(null);
    startTimeRef.current = null;
    if (timerRef.current) clearInterval(timerRef.current);
    // Small delay so the DOM is ready after re-render
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [prompt.id]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startTimer = useCallback(() => {
    const start = Date.now();
    startTimeRef.current = start;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      setElapsedMs(elapsed);
      setLiveWpm((wpm) => {
        // We read typed length from the ref to avoid stale closure
        const chars = inputRef.current?.value.length ?? 0;
        return calcWpm(chars, elapsed) || wpm;
      });
    }, 300);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;

      // Don't allow typing beyond prompt length
      if (value.length > promptText.length) return;

      // Start timer on first character
      if (phase === "idle" && value.length > 0) {
        setPhase("typing");
        startTimer();
      }

      setTyped(value);

      // Check completion
      if (value.length === promptText.length) {
        stopTimer();
        const endTime = Date.now();
        const duration = endTime - (startTimeRef.current ?? endTime);
        const finalWpm = calcWpm(value.length, duration);
        const finalAccuracy = calcAccuracy(value, promptText);
        let correct = 0;
        for (let i = 0; i < value.length; i++) {
          if (value[i] === promptText[i]) correct++;
        }

        const sessionResults: SessionResults = {
          wpm: finalWpm,
          accuracy: finalAccuracy,
          durationMs: duration,
          correctChars: correct,
          totalChars: promptText.length,
        };

        setLiveWpm(finalWpm);
        setResults(sessionResults);
        setPhase("done");

        startSaveTransition(async () => {
          try {
            await saveSession({
              promptText,
              typedText: value,
              wpm: finalWpm,
              accuracy: finalAccuracy,
              durationMs: duration,
              completed: true,
            });
          } catch {
            // Non-fatal — results still show locally
          }
        });
      }
    },
    [phase, promptText, startTimer, stopTimer]
  );

  // Tab = restart same prompt, Escape = go idle from done
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Tab") {
        e.preventDefault();
        handleRetry();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const handleRetry = useCallback(() => {
    stopTimer();
    setTyped("");
    setPhase("idle");
    setElapsedMs(0);
    setLiveWpm(0);
    setResults(null);
    startTimeRef.current = null;
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [stopTimer]);

  // Render the prompt characters with colour coding
  const chars = promptText.split("");
  const accuracy = calcAccuracy(typed, promptText);

  return (
    <div className="flex flex-col gap-6">
      {/* ── Stats bar ── */}
      <div className="flex flex-wrap gap-3">
        <StatPill label="WPM" value={phase === "idle" ? "–" : String(liveWpm)} accent />
        <StatPill
          label="Accuracy"
          value={phase === "idle" ? "–" : `${accuracy}%`}
        />
        <StatPill
          label="Time"
          value={phase === "idle" ? "0:00" : formatTime(elapsedMs)}
        />
        <StatPill
          label="Progress"
          value={`${typed.length}/${promptText.length}`}
        />
      </div>

      {/* ── Prompt display / typing area ── */}
      <div
        className="relative cursor-text overflow-hidden rounded-2xl border border-white/5 bg-zinc-900 p-6 sm:p-8"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Difficulty badge */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
              prompt.difficulty === "easy"
                ? "bg-emerald-500/10 text-emerald-400"
                : prompt.difficulty === "medium"
                ? "bg-yellow-500/10 text-yellow-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {prompt.difficulty}
          </span>
          <span className="text-xs text-gray-600 capitalize">{prompt.category}</span>
        </div>

        {/* Character display */}
        <p
          className="break-words font-mono text-lg leading-relaxed tracking-wide select-none sm:text-xl"
          aria-label="Typing prompt"
        >
          {chars.map((char, i) => {
            const isTyped = i < typed.length;
            const isCurrent = i === typed.length;
            const isCorrect = isTyped && typed[i] === char;
            const isWrong = isTyped && typed[i] !== char;

            // Finger underline color for the cursor character
            const fingerHex = isCurrent && phase !== "done"
              ? (FINGER_STYLES[getFingerForChar(char) ?? "thumb"]?.hex ?? null)
              : null;

            // Only the cursor character needs relative positioning
            return (
              <span
                key={i}
                className={`${isCurrent ? "relative" : ""} ${
                  isCorrect
                    ? "text-white"
                    : isWrong
                    ? "rounded bg-red-500/20 text-red-400"
                    : "text-gray-600"
                }`}
              >
                {/* Blinking cursor caret */}
                {isCurrent && phase !== "done" && (
                  <span
                    aria-hidden
                    className="absolute -left-px top-0.5 h-[1.1em] w-0.5 animate-pulse rounded-full bg-emerald-400"
                  />
                )}
                {/* Finger colour underline on current character */}
                {fingerHex && (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                    style={{ backgroundColor: fingerHex }}
                  />
                )}
                {char === " " && isWrong ? "·" : char}
              </span>
            );
          })}
        </p>

        {/* Hidden input captures all keystrokes */}
        <input
          ref={inputRef}
          value={typed}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={phase === "done"}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type here"
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
        />

        {/* Idle hint */}
        {phase === "idle" && (
          <p className="mt-6 text-center text-xs text-gray-600">
            Click here or start typing to begin • <kbd className="rounded border border-white/10 px-1 py-0.5">Tab</kbd> to restart
          </p>
        )}
      </div>

      {/* ── Keyboard display ── */}
      {phase !== "done" && (
        <KeyboardDisplay
          currentChar={typed.length < promptText.length ? promptText[typed.length] : null}
        />
      )}

      {/* ── Results panel ── */}
      {phase === "done" && results && (
        <div className="rounded-2xl border border-emerald-500/20 bg-zinc-900 p-6">
          <ResultsPanel
            results={results}
            onRetry={handleRetry}
            onNewPrompt={onRequestNewPrompt}
            isSaving={isSaving}
          />
        </div>
      )}

      {/* ── Bottom controls (visible when typing or idle) ── */}
      {phase !== "done" && (
        <div className="flex items-center justify-between">
          <button
            onClick={onRequestNewPrompt}
            className="text-xs text-gray-600 transition hover:text-gray-400"
          >
            ↺ New prompt
          </button>
          {phase === "typing" && (
            <button
              onClick={handleRetry}
              className="text-xs text-gray-600 transition hover:text-gray-400"
            >
              Restart (Tab)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
