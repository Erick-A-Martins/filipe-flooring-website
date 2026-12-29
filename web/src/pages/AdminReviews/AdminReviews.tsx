import type { AdminStats, ModerationAction, ModerationStatus } from "@/types/moderation";
import { useState } from "react";
import {
    ActionError,
    BulkActionBar,
    ModerationList,
    StatCards,
    StatusTabs
} from "@/pages/AdminReviews/components";
import { useAdminStats } from "@/pages/AdminReviews/hooks/useAdminStats.ts";
import { useAdminReviews } from "@/pages/AdminReviews/hooks/useAdminReviews.ts";
import { Button } from "@/components/ui/button.tsx";
import { useAdminAuth } from "@/auth/useAdminAuth.ts";
import { useTranslation } from "react-i18next";
import { AdminHeader, AdminGate } from "@/components/admin";

const emptyStats: AdminStats = { pending: 0, approved: 0, rejected: 0, average: 0 };

function AdminPanel({ token, email, onSignOut }: { token: string; email: string; onSignOut: () => void }) {
    const { t } = useTranslation();
    const [tab, setTab] = useState<ModerationStatus>("pending");
    const [selected, setSelected] = useState<Set<string>>(new Set());

    const { stats, status: statsStatus, refresh } = useAdminStats(token, onSignOut);
    const list = useAdminReviews(token, tab, refresh, onSignOut);

    const bulkBusy = [...selected].some((id) => list.busyIds.has(id));

    function changeTab(next: ModerationStatus) {
        if (next === tab) return;

        list.beginTabLoad();
        setTab(next);
        setSelected(new Set());
    }

    function select(id: string, checked: boolean) {
        setSelected((prev) => {
            const next = new Set(prev);
            if (checked) next.add(id);
            else next.delete(id);

            return next;
        });
    }

    async function moderate(action: ModerationAction, id: string) {
        await list.moderate(action === "restore" ? "restore" : action, id);
        setSelected((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    }

    async function bulk(action: "approve" | "reject") {
        await list.moderateMany(action, [...selected]);
        setSelected(new Set());
    }

    return (
        <div className="min-h-svh bg-paper dark:bg-brand-900">
            <AdminHeader
                email={email}
                activeSection="reviews"
                onSignOut={onSignOut}
            />

            <main className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 xl:px-10 xl:py-10">
                {statsStatus === "error" && <ActionError message={t("admin.loadTotalsError")} onDismiss={refresh} />}
                <StatCards stats={stats ?? emptyStats} />
                <StatusTabs counts={stats ?? emptyStats} active={tab} onChange={changeTab} />

                {list.actionError && <ActionError message={list.actionError} onDismiss={list.dismissError} />}

                <div className="space-y-4">
                    {tab === "pending" && (
                        <BulkActionBar
                            selectedCount={selected.size}
                            total={list.items.length}
                            busy={bulkBusy}
                            onToggleAll={(checked) =>
                                setSelected(checked ? new Set(list.items.map((r) => r.id)) : new Set())}
                            onApprove={() => bulk("approve")}
                            onReject={() => bulk("reject")}
                        />
                    )}

                    {list.status === "loading" && (
                        <div role="status" className="space-y-3">
                            <span className="sr-only">{t("admin.loadingReviews")}</span>
                            {[0, 1, 2].map((i) => (
                                <div key={i} className="h-32 animate-pulse rounded-2xl bg-white ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700" />
                            ))}
                        </div>
                    )}

                    {list.status === "error" && (
                        <div role="alert" className="rounded-2xl bg-white p-8 text-center ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700">
                            <p className="font-semibold text-brand-800 dark:text-wood">{t("admin.loadReviewsError")}</p>
                            <Button variant="outline" className="mt-4" onClick={list.retry}>{t("admin.tryAgain")}</Button>
                        </div>
                    )}

                    {list.status === "ready" && (
                        <>
                            <ModerationList
                                reviews={list.items}
                                status={tab}
                                selectedIds={selected}
                                busyIds={list.busyIds}
                                onSelect={select}
                                onAction={moderate}
                            />
                            {list.hasMore && (
                                <Button variant="outline" className="w-full sm:w-auto" disabled={list.loadingMore} onClick={list.loadMore}>
                                    {list.loadingMore ? t("admin.loading") : t("admin.loadMore")}
                                </Button>
                            )}
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default function AdminReviews() {
    const auth = useAdminAuth();
    const { t } = useTranslation();

    return (
        <>
            <title>{t("admin.reviewsTitle")}</title>
            <meta name="robots" content="noindex" />

            <AdminGate
                status={auth.status}
                email={auth.email}
                onSignIn={auth.signIn}
                onSignOut={auth.signOut}
            >
                {auth.token && <AdminPanel token={auth.token} email={auth.email} onSignOut={auth.signOut} />}
            </AdminGate>
        </>
    );
}
