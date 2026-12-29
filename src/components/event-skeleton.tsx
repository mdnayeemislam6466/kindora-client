type EventSkeletonProps = {
  count?: number;
};

export function EventSkeleton({ count = 3 }: EventSkeletonProps) {
  return (
    <div
      className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading events"
      role="status"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-black/5 dark:border-white/10"
        >
          <div className="h-48 animate-pulse bg-black/5 dark:bg-white/10" />

          <div className="space-y-4 p-5">
            <div className="h-5 w-3/4 animate-pulse rounded bg-black/5 dark:bg-white/10" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-black/5 dark:bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-black/5 dark:bg-white/10" />
            <div className="h-10 w-1/3 animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading events...</span>
    </div>
  );
}
