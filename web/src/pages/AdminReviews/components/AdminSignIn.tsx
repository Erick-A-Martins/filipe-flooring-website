
import { Button } from "@/components/ui/button";
import { LuLoader, LuLock } from "react-icons/lu";
import { logo } from "@/assets/images";

function Screen({ children }: { children: React.ReactNode }) {
    return (
        <main className="grid min-h-svh place-items-center bg-paper p-5 dark:bg-brand-900">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5 dark:bg-brand-800 dark:shadow-brand-900/50 dark:ring-brand-700">
                <img src={logo} alt="Filipe Flooring" className="mx-auto size-20" />
                {children}
            </div>
        </main>
    );
}

export function AdminSignIn({ onSignIn }: { onSignIn?: () => void }) {
    return (
        <Screen>
            <h1 className="mt-5 text-2xl font-bold text-brand-800 dark:text-paper">Admin sign in</h1>
            <p className="mt-2 text-gray-muted-200 dark:text-paper/70">Sign in with your admin account.</p>
            <Button size="lg" className="mt-6 w-full dark:bg-wood dark:text-brand-900 dark:hover:bg-wood/90" onClick={onSignIn}>
                <LuLock /> Sign in
            </Button>
            <p className="mt-4 text-sm text-gray-muted-200 dark:text-paper/60">Only authorized staff can access this area.</p>
        </Screen>
    );
}

export function AccessDenied({ email, onSignOut }: { email: string; onSignOut?: () => void }) {
    return (
        <Screen>
            <h1 className="'mt-5 text-2xl font-bold text-brand-800 dark:text-paper">Access denied</h1>
            <p className="mt-2 text-gray-muted-200 dark:text-paper/70">
                <span className="font-medium text-gray-muted dark:text-paper">{email}</span> doesn't have permission to moderate.
            </p>
            <Button
                variant="outline"
                size="lg"
                className="mt-6 w-full dark:border-brand-500/50 dark:text-paper dark:hover:bg-brand-700"
                onClick={onSignOut}
            >
                Sign out
            </Button>
        </Screen>
    );
}

export function AuthLoading() {
    return (
        <main className="grid min-h-svh place-items-center bg-paper dark:bg-brand-900">
            <LuLoader
                className="size-8 animate-spin text-primary dark:text-wood motion-reduce:animate-none"
                role="status"
                aria-label="laoding"
            />
        </main>
    );
}
