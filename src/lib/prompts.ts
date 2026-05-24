export type Difficulty = "easy" | "medium" | "hard";

export interface Prompt {
  id: string;
  text: string;
  difficulty: Difficulty;
  category: string;
}

const PROMPTS: Prompt[] = [
  // Easy
  {
    id: "e1",
    difficulty: "easy",
    category: "prose",
    text: "The sun sets slowly over the calm lake. Birds fly home as the sky turns pink and gold. A gentle wind stirs the tall grass by the shore.",
  },
  {
    id: "e2",
    difficulty: "easy",
    category: "prose",
    text: "She picked up the book and turned to the first page. The story began on a cold winter night in a small village far from the city.",
  },
  {
    id: "e3",
    difficulty: "easy",
    category: "prose",
    text: "Every morning he walks to the corner store to buy a cup of coffee and a fresh newspaper. It is a simple habit that brings him great joy.",
  },
  {
    id: "e4",
    difficulty: "easy",
    category: "prose",
    text: "The dog ran across the yard and jumped into the pile of leaves. It shook its head and sneezed, then wagged its tail with delight.",
  },

  // Medium
  {
    id: "m1",
    difficulty: "medium",
    category: "prose",
    text: "Consistency is the foundation of any skill worth having. Whether you're learning an instrument, a language, or how to type — small daily improvements compound into remarkable results over time.",
  },
  {
    id: "m2",
    difficulty: "medium",
    category: "prose",
    text: "The quickest route to mastery isn't talent — it's deliberate practice combined with honest feedback. You must know exactly where you're failing before you can fix it.",
  },
  {
    id: "m3",
    difficulty: "medium",
    category: "prose",
    text: "In the age of keyboards and touchscreens, fast and accurate typing has become one of the most underrated professional skills. A 20 WPM difference can mean hours saved every single week.",
  },
  {
    id: "m4",
    difficulty: "medium",
    category: "prose",
    text: "Attention is the scarcest resource in the modern world. Every notification, every tab, every distraction chips away at the deep focus required to do genuinely good work.",
  },
  {
    id: "m5",
    difficulty: "medium",
    category: "technical",
    text: "A function should do one thing, do it well, and do it only. When a function grows beyond a single clear purpose, it becomes harder to test, debug, and reason about.",
  },

  // Hard
  {
    id: "h1",
    difficulty: "hard",
    category: "technical",
    text: "The trade-off between premature optimization and maintainable code is real: profile first, optimize second, and document why — future maintainers (including yourself) will thank you.",
  },
  {
    id: "h2",
    difficulty: "hard",
    category: "technical",
    text: "Asynchronous programming introduces subtle bugs: race conditions, unhandled rejections, and state mutations mid-flight. Always await your promises and handle errors explicitly — never swallow them silently.",
  },
  {
    id: "h3",
    difficulty: "hard",
    category: "code",
    text: "const debounce = (fn: (...args: unknown[]) => void, ms: number) => { let timer: ReturnType<typeof setTimeout>; return (...args: unknown[]) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; };",
  },
  {
    id: "h4",
    difficulty: "hard",
    category: "prose",
    text: "Exceptional engineers aren't those who know every API or framework — they're those who can quickly reason about unfamiliar systems, identify constraints, and communicate trade-offs clearly to non-technical stakeholders.",
  },
];

/** Return a random prompt, optionally filtered by difficulty. */
export function getRandomPrompt(difficulty?: Difficulty): Prompt {
  const pool = difficulty
    ? PROMPTS.filter((p) => p.difficulty === difficulty)
    : PROMPTS;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Return all prompts, optionally filtered by difficulty. */
export function getPrompts(difficulty?: Difficulty): Prompt[] {
  return difficulty ? PROMPTS.filter((p) => p.difficulty === difficulty) : PROMPTS;
}
