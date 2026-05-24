"use server";

import { createClient } from "@/lib/supabase/server";

export interface SessionPayload {
  promptText: string;
  typedText: string;
  wpm: number;
  accuracy: number;
  durationMs: number;
  completed: boolean;
}

export interface SavedSession {
  id: string;
  user_id: string;
  prompt_text: string;
  typed_text: string;
  wpm: number;
  accuracy: number;
  duration_ms: number;
  completed: boolean;
  created_at: string;
}

export async function saveSession(payload: SessionPayload): Promise<SavedSession> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { data, error } = await supabase
    .from("typing_sessions")
    .insert({
      user_id: user.id,
      prompt_text: payload.promptText,
      typed_text: payload.typedText,
      wpm: payload.wpm,
      accuracy: payload.accuracy,
      duration_ms: payload.durationMs,
      completed: payload.completed,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as SavedSession;
}
