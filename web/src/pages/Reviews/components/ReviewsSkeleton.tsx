export function ReviewsSkeleton() {
    return (
        <div role="status" className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <span className="sr-only">Loading reviews...</span>
            {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="h-52 animate-pulse rounded-2xl bg-white ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700" />
            ))}
        </div>
    );
}
