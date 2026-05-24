"use client";

import {
  FINGER_STYLES,
  getFingerForChar,
  getBaseKey,
  needsShift,
  type Finger,
  type FingerStyle,
} from "@/lib/finger-map";

// ─── Layout data ──────────────────────────────────────────────────────────────

interface KeyDef {
  label: string;
  char?: string;      // Base (unshifted) char for finger lookup
  isSpecial?: boolean;
  flex: number;       // Relative width (1 = standard key unit)
  isHome?: boolean;   // F and J — show bump indicator
}

const ROWS: KeyDef[][] = [
  // Number row
  [
    { label: "`",  char: "`",  flex: 1 },
    { label: "1",  char: "1",  flex: 1 },
    { label: "2",  char: "2",  flex: 1 },
    { label: "3",  char: "3",  flex: 1 },
    { label: "4",  char: "4",  flex: 1 },
    { label: "5",  char: "5",  flex: 1 },
    { label: "6",  char: "6",  flex: 1 },
    { label: "7",  char: "7",  flex: 1 },
    { label: "8",  char: "8",  flex: 1 },
    { label: "9",  char: "9",  flex: 1 },
    { label: "0",  char: "0",  flex: 1 },
    { label: "-",  char: "-",  flex: 1 },
    { label: "=",  char: "=",  flex: 1 },
    { label: "⌫",  isSpecial: true, flex: 2 },
  ],
  // QWERTY row
  [
    { label: "tab", isSpecial: true, flex: 1.5 },
    { label: "Q",  char: "q",  flex: 1 },
    { label: "W",  char: "w",  flex: 1 },
    { label: "E",  char: "e",  flex: 1 },
    { label: "R",  char: "r",  flex: 1 },
    { label: "T",  char: "t",  flex: 1 },
    { label: "Y",  char: "y",  flex: 1 },
    { label: "U",  char: "u",  flex: 1 },
    { label: "I",  char: "i",  flex: 1 },
    { label: "O",  char: "o",  flex: 1 },
    { label: "P",  char: "p",  flex: 1 },
    { label: "[",  char: "[",  flex: 1 },
    { label: "]",  char: "]",  flex: 1 },
    { label: "\\", char: "\\", flex: 1.5 },
  ],
  // Home row
  [
    { label: "caps", isSpecial: true, flex: 1.75 },
    { label: "A",  char: "a",  flex: 1 },
    { label: "S",  char: "s",  flex: 1 },
    { label: "D",  char: "d",  flex: 1 },
    { label: "F",  char: "f",  flex: 1, isHome: true },
    { label: "G",  char: "g",  flex: 1 },
    { label: "H",  char: "h",  flex: 1 },
    { label: "J",  char: "j",  flex: 1, isHome: true },
    { label: "K",  char: "k",  flex: 1 },
    { label: "L",  char: "l",  flex: 1 },
    { label: ";",  char: ";",  flex: 1 },
    { label: "'",  char: "'",  flex: 1 },
    { label: "↵",  isSpecial: true, flex: 2.25 },
  ],
  // Bottom row
  [
    { label: "shift", isSpecial: true, flex: 2.25 },
    { label: "Z",  char: "z",  flex: 1 },
    { label: "X",  char: "x",  flex: 1 },
    { label: "C",  char: "c",  flex: 1 },
    { label: "V",  char: "v",  flex: 1 },
    { label: "B",  char: "b",  flex: 1 },
    { label: "N",  char: "n",  flex: 1 },
    { label: "M",  char: "m",  flex: 1 },
    { label: ",",  char: ",",  flex: 1 },
    { label: ".",  char: ".",  flex: 1 },
    { label: "/",  char: "/",  flex: 1 },
    { label: "shift", isSpecial: true, flex: 2.75 },
  ],
  // Space row
  [
    { label: "ctrl", isSpecial: true, flex: 1.25 },
    { label: "alt",  isSpecial: true, flex: 1.25 },
    { label: "",     char: " ",       flex: 6.25 },
    { label: "alt",  isSpecial: true, flex: 1.25 },
    { label: "ctrl", isSpecial: true, flex: 1.25 },
  ],
];

// ─── Single key ───────────────────────────────────────────────────────────────

function Key({
  keyDef,
  isActive,
  isShiftActive,
}: {
  keyDef: KeyDef;
  isActive: boolean;
  isShiftActive: boolean;
}) {
  const finger: Finger | null = keyDef.char
    ? getFingerForChar(keyDef.char)
    : null;
  const style: FingerStyle | null = finger ? FINGER_STYLES[finger] : null;

  const isShiftKey = keyDef.label === "shift";
  const shouldHighlight = isActive || (isShiftKey && isShiftActive);

  const bgColor = shouldHighlight
    ? `${style?.hex ?? "#ffffff"}55`
    : keyDef.isSpecial
    ? "rgba(255,255,255,0.03)"
    : `${style?.hex ?? "#6b7280"}18`;

  const borderColor = shouldHighlight
    ? (style?.hex ?? "#ffffff")
    : "rgba(255,255,255,0.07)";

  const textColor = keyDef.isSpecial
    ? shouldHighlight ? "#ffffff" : "#52525b"
    : (style?.hex ?? "#52525b");

  const boxShadow = shouldHighlight
    ? `0 0 10px ${style?.hex ?? "#ffffff"}50, inset 0 0 6px ${style?.hex ?? "#ffffff"}20`
    : "none";

  return (
    <div
      className="relative flex h-8 items-end justify-center rounded-md border pb-1 text-[9px] font-semibold uppercase tracking-wide transition-all duration-75 sm:h-9 sm:text-[10px]"
      style={{
        flex: keyDef.flex,
        backgroundColor: bgColor,
        borderColor,
        color: textColor,
        boxShadow,
      }}
    >
      {keyDef.label}

      {/* Home-row bump (F and J) */}
      {keyDef.isHome && (
        <span
          aria-hidden
          className="absolute bottom-0.5 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full"
          style={{ backgroundColor: style?.hex ?? "#ffffff" }}
        />
      )}
    </div>
  );
}

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend() {
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
      {(Object.entries(FINGER_STYLES) as [Finger, FingerStyle][]).map(
        ([finger, style]) => (
          <div key={finger} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: style.hex }}
            />
            <span className="text-[10px] text-gray-500">{style.label}</span>
          </div>
        )
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function KeyboardDisplay({
  currentChar,
}: {
  currentChar: string | null;
}) {
  const baseKey = currentChar !== null ? getBaseKey(currentChar) : null;
  const shiftNeeded = currentChar !== null ? needsShift(currentChar) : false;

  return (
    <div className="rounded-2xl border border-white/5 bg-zinc-900/60 p-4">
      {/* Shift hint */}
      {shiftNeeded && (
        <p className="mb-2 text-center text-[10px] font-medium text-amber-400">
          ⇧ Shift required
        </p>
      )}

      {/* Keyboard rows */}
      <div className="space-y-1 overflow-x-auto">
        <div className="min-w-[480px] space-y-1">
          {ROWS.map((row, i) => (
            <div key={i} className="flex gap-1">
              {row.map((key, j) => (
                <Key
                  key={j}
                  keyDef={key}
                  isActive={!!(baseKey !== null && key.char === baseKey)}
                  isShiftActive={shiftNeeded}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <Legend />
    </div>
  );
}
