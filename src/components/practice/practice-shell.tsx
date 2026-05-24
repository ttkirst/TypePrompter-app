"use client";

import { useState, useCallback } from "react";
import TypingInterface from "./typing-interface";
import type { Prompt } from "@/lib/prompts";

export default function PracticeShell({
  initialPrompt,
  allPrompts,
}: {
  initialPrompt: Prompt;
  allPrompts: Prompt[];
}) {
  const [prompt, setPrompt] = useState<Prompt>(initialPrompt);

  const handleNewPrompt = useCallback(() => {
    const others = allPrompts.filter((p) => p.id !== prompt.id);
    const next = others[Math.floor(Math.random() * others.length)] ?? allPrompts[0];
    setPrompt(next);
  }, [allPrompts, prompt.id]);

  return <TypingInterface prompt={prompt} onRequestNewPrompt={handleNewPrompt} />;
}
