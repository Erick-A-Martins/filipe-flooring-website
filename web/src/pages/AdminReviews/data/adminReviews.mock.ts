import type { AdminReview, AdminStats } from '@/types/moderation'

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()

export const adminStats: AdminStats = { pending: 3, approved: 45, rejected: 2, average: 4.9 }

export const adminReviews: AdminReview[] = [
    { id: 'p1', name: 'Rachel T.', rating: 5, status: 'pending', createdAt: ago(12),
        text: 'Crew arrived on time and finished the whole hallway in a single day. The LVP looks fantastic and the cleanup was spotless.' },
    { id: 'p2', name: 'Marcus W.', rating: 2, status: 'pending', createdAt: ago(180),
        text: 'Installation was fine, but communication before the job could have been better. Had to call twice to confirm the date.' },
    { id: 'p3', name: 'Elena G.', rating: 4, status: 'pending', createdAt: ago(1560),
        text: 'Very happy with the floor. Small delay at the start, but the team made up for it and the final result is great.' },
    { id: 'a1', name: 'Test Customer 1', rating: 5, status: 'approved', createdAt: ago(60 * 24 * 3),
        text: 'Great job on our floors, very professional. (test data)' },
    { id: 'a2', name: 'Test Customer 2', rating: 5, status: 'approved', createdAt: ago(60 * 24 * 6),
        text: 'On time and clean work, the result looks great. (test data)' },
    { id: 'r1', name: 'Test Sender', rating: 1, status: 'rejected', createdAt: ago(60 * 24 * 9),
        text: 'Spam message used to test the rejected tab. (test data)' },
]
