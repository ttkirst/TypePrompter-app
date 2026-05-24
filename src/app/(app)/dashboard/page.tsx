import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export const metadata = {
  title: "Dashboard — TypePrompter",
};

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-zinc-900 p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-500">{label}</p>
      <p
        className={`mt-2 text-3xl font-bold tabular-nums ${
          accent ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-gray-600">{sub}</p>}
    </div>
  );
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: stats }, { data: sessions }] = await Promise.all([
    supabase
      .from("user_stats")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("typing_sessions")
      .select("id, wpm, accuracy, duration_ms, completed, created_at, prompt_text")
      .eq("user_id", user.id)
      .eq("completed", true)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const displayName =
    user.user_metadata?.full_name?.split(" ")[0] ??
    user.email?.split("@")[0] ??
    "there";

  const bestWpm = stats?.best_wpm ? Math.round(stats.best_wpm) : 0;
  const avgWpm = stats?.avg_wpm ? Math.round(stats.avg_wpm) : 0;
  const avgAccuracy = stats?.avg_accuracy
    ? `${(Math.round(stats.avg_accuracy * 10) / 10).toFixed(1)}%`
    : "–";
  const sessionsCount = stats?.sessions_count ?? 0;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Hi, {displayName} 👋</h1>
          <p className="mt-1 text-sm text-gray-500">
            {sessionsCount === 0
              ? "Complete your first session to see your stats."
              : `${sessionsCount} session${sessionsCount !== 1 ? "s" : ""} completed so far.`}
          </p>
        </div>
        <Link
          href="/practice"
          className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
        >
          Start Practice →
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Best WPM" value={bestWpm > 0 ? String(bestWpm) : "–"} accent />
        <StatCard label="Avg WPM" value={avgWpm > 0 ? String(avgWpm) : "–"} />
        <StatCard label="Avg Accuracy" value={avgAccuracy} />
        <StatCard label="Sessions" value={String(sessionsCount)} />
      </div>

      {/* Session history */}
      <div>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">
          Recent Sessions
        </h2>

        {!sessions || sessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center">
            <p className="text-sm text-gray-600">No sessions yet.</p>
            <Link
              href="/practice"
              className="mt-3 inline-block text-sm text-emerald-400 hover:text-emerald-300"
            >
              Start your first session →
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/5">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 bg-zinc-900">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Prompt
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                    WPM
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                    Accuracy
                  </th>
                  <th className="hidden px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 sm:table-cell">
                    Time
                  </th>
                  <th className="hidden px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 md:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-zinc-900/50">
                {sessions.map((session) => {
                  const durationSec = Math.round((session.duration_ms ?? 0) / 1000);
                  const durationMin = Math.floor(durationSec / 60);
                  const durationFormatted = `${durationMin}:${String(durationSec % 60).padStart(2, "0")}`;
                  const date = new Date(session.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });

                  return (
                    <tr key={session.id} className="transition hover:bg-white/[0.02]">
                      <td className="max-w-[160px] truncate px-4 py-3 text-gray-400 sm:max-w-[240px]">
                        {session.prompt_text}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-emerald-400 tabular-nums">
                        {Math.round(session.wpm ?? 0)}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-300 tabular-nums">
                        {session.accuracy != null
                          ? `${(Math.round(session.accuracy * 10) / 10).toFixed(1)}%`
                          : "–"}
                      </td>
                      <td className="hidden px-4 py-3 text-right text-gray-500 tabular-nums sm:table-cell">
                        {durationFormatted}
                      </td>
                      <td className="hidden px-4 py-3 text-right text-gray-600 md:table-cell">
                        {date}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
