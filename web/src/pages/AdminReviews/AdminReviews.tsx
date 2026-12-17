import type { AuthStatus, ModerationStatus } from "@/types/moderation";
import { useState } from "react";
import { adminReviews, adminStats } from "@/pages/AdminReviews/data/adminReviews.mock";
import {
    AdminGate,
    AdminHeader,
    BulkActionBar,
    ModerationList,
    StatCards,
    StatusTabs
} from "@/pages/AdminReviews/components";

const MOCK_AUTH: AuthStatus = "signedIn";
const MOCK_EMAIL = "admin@example.com";

export default function AdminReviews() {
    const [tab, setTab] = useState<ModerationStatus>("pending");
    const [selected, setSelected] = useState<Set<string>>(new Set());

    const list = adminReviews.filter((review) => review.status === tab);

    function changeTab(next: ModerationStatus) {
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

    return (
        <>
            <title>Moderation</title>
            <meta name="robots" content="noindex" />

            <AdminGate status={MOCK_AUTH} email={MOCK_EMAIL}>
                <div className="min-h-svh bg-paper">
                    <AdminHeader email={MOCK_EMAIL} />

                    <main className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 xl:px-10 xl:py-10">
                        <StatCards stats={adminStats} />
                        <StatusTabs counts={adminStats} active={tab} onChange={changeTab} />

                        <div className="space-y-4">
                            {tab === "pending" && (
                                <BulkActionBar
                                    selectedCount={selected.size}
                                    total={list.length}
                                    onToggleAll={(checked) =>
                                        setSelected(checked ? new Set(list.map((r) => r.id)) : new Set())}
                                />
                            )}

                            <ModerationList reviews={list} status={tab} selectedIds={selected} onSelect={select} />
                        </div>
                    </main>
                </div>
            </AdminGate>
        </>
    );
}
