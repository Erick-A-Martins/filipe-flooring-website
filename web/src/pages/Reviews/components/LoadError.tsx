import { Button } from "@/components/ui/button.tsx";

export function LoadError({ onRetry }: { onRetry: () => void }) {
    return (
        <div role="alert" className="rounded-2xl bg-white p-8 text-center ring-1 ring-black/5">
            <p className="font-semibold text-brand-800">We couldn't load the reviews.</p>
            <p className="mt-1 text-sm text-gray-muted-200">Please check your connection and try again.</p>
            <Button variant="outline" className="mt-4" onClick={onRetry}>
                Try again
            </Button>
        </div>
    );
}
