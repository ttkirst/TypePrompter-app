export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-40 rounded-lg bg-white/5" />
          <div className="h-4 w-56 rounded bg-white/5" />
        </div>
        <div className="h-10 w-36 rounded-xl bg-white/5" />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-white/5" />
        ))}
      </div>

      {/* Session table */}
      <div className="h-64 rounded-2xl bg-white/5" />
    </div>
  );
}
