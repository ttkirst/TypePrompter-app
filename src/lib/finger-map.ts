export type Finger =
  | "left-pinky"
  | "left-ring"
  | "left-middle"
  | "left-index"
  | "right-index"
  | "right-middle"
  | "right-ring"
  | "right-pinky"
  | "thumb";

export interface FingerStyle {
  hex: string;
  label: string;
  hand: "left" | "right" | "both";
}

// One distinct color per finger — vivid enough to tell apart at a glance
export const FINGER_STYLES: Record<Finger, FingerStyle> = {
  "left-pinky":   { hex: "#a78bfa", label: "L. Pinky",   hand: "left"  },
  "left-ring":    { hex: "#60a5fa", label: "L. Ring",    hand: "left"  },
  "left-middle":  { hex: "#22d3ee", label: "L. Middle",  hand: "left"  },
  "left-index":   { hex: "#34d399", label: "L. Index",   hand: "left"  },
  "right-index":  { hex: "#fbbf24", label: "R. Index",   hand: "right" },
  "right-middle": { hex: "#fb923c", label: "R. Middle",  hand: "right" },
  "right-ring":   { hex: "#fb7185", label: "R. Ring",    hand: "right" },
  "right-pinky":  { hex: "#f472b6", label: "R. Pinky",   hand: "right" },
  "thumb":        { hex: "#9ca3af", label: "Thumb",      hand: "both"  },
};

// ─── Base key → finger (lowercase / unshifted chars) ─────────────────────────
const KEY_FINGER_MAP: Record<string, Finger> = {
  // Number row
  "`": "left-pinky",
  "1": "left-pinky",
  "2": "left-ring",
  "3": "left-middle",
  "4": "left-index",
  "5": "left-index",
  "6": "right-index",
  "7": "right-index",
  "8": "right-middle",
  "9": "right-ring",
  "0": "right-pinky",
  "-": "right-pinky",
  "=": "right-pinky",
  // QWERTY row
  "q": "left-pinky",
  "w": "left-ring",
  "e": "left-middle",
  "r": "left-index",
  "t": "left-index",
  "y": "right-index",
  "u": "right-index",
  "i": "right-middle",
  "o": "right-ring",
  "p": "right-pinky",
  "[": "right-pinky",
  "]": "right-pinky",
  "\\": "right-pinky",
  // Home row
  "a": "left-pinky",
  "s": "left-ring",
  "d": "left-middle",
  "f": "left-index",
  "g": "left-index",
  "h": "right-index",
  "j": "right-index",
  "k": "right-middle",
  "l": "right-ring",
  ";": "right-pinky",
  "'": "right-pinky",
  // Bottom row
  "z": "left-pinky",
  "x": "left-ring",
  "c": "left-middle",
  "v": "left-index",
  "b": "left-index",
  "n": "right-index",
  "m": "right-index",
  ",": "right-middle",
  ".": "right-ring",
  "/": "right-pinky",
  // Space bar
  " ": "thumb",
};

// Shifted characters → their base key
const SHIFT_TO_BASE: Record<string, string> = {
  "~": "`", "!": "1", "@": "2", "#": "3", "$": "4", "%": "5",
  "^": "6", "&": "7", "*": "8", "(": "9", ")": "0", "_": "-", "+": "=",
  Q: "q", W: "w", E: "e", R: "r", T: "t", Y: "y",
  U: "u", I: "i", O: "o", P: "p", "{": "[", "}": "]", "|": "\\",
  A: "a", S: "s", D: "d", F: "f", G: "g", H: "h",
  J: "j", K: "k", L: "l", ":": ";", '"': "'",
  Z: "z", X: "x", C: "c", V: "v", B: "b",
  N: "n", M: "m", "<": ",", ">": ".", "?": "/",
};

/** Which finger types this character? */
export function getFingerForChar(char: string): Finger | null {
  return KEY_FINGER_MAP[char] ?? KEY_FINGER_MAP[SHIFT_TO_BASE[char] ?? ""] ?? null;
}

/** The physical key to highlight on the keyboard (always lowercase/base). */
export function getBaseKey(char: string): string {
  return SHIFT_TO_BASE[char] ?? char;
}

/** Does this character require Shift? */
export function needsShift(char: string): boolean {
  return char in SHIFT_TO_BASE;
}
