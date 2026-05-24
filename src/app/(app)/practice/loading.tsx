export default function PracticeLoading() {
  return (
    <div className="mx-auto max-w-3xl animate-pulse">
      <div className="mb-6">
        <div className="h-7 w-32 rounded-lg bg-white/5" />
        <div className="mt-2 h-4 w-64 rounded bg-white/5" />
      </div>
      {/* Stats bar skeleton */}
      <div className="flex gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 w-20 rounded-xl bg-white/5" />
        ))}
      </div>
      {/* Prompt card skeleton */}
      <div className="mt-6 h-48 rounded-2xl bg-white/5" />
    </div>
  );
}
