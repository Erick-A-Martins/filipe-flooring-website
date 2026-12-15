import type { Review, ReviewStats } from "@/types/review.ts";

export const reviewStats: ReviewStats = {
    average: 4.9,
    total: 48,
    distribution: { 5: 41, 4: 5, 3: 1, 2: 1, 1: 0 },
};

// dados de exemplo mesmo
export const reviews: Review[] = [
    { id: '1', name: 'Kira McKenzie', rating: 5, createdAt: '2026-11-02', text: 'Filipe and his team did an amazing job installing LVP in our home. The work was high quality, on time, and the floor looks beautiful. Highly recommend!' },
    { id: '2', name: 'Tony R.', rating: 5, createdAt: '2026-10-21', text: 'Very professional, great communication and attention to detail. They removed our old carpet, prepared the floor and installed new LVP in one day. Excellent work!' },
    { id: '3', name: 'Sharon Ciaschini', rating: 5, createdAt: '2026-10-08', text: 'FILIPE Flooring was great from start to finish. Fair price, reliable and the results were better than I expected. I will definitely hire them again!' },
    { id: '4', name: 'Himanshu Jain', rating: 5, createdAt: '2026-09-27', text: 'Filipe provided a detailed estimate, helped with material selection, and the installation was flawless. Great experience overall!' },
    { id: '5', name: 'Daniel P.', rating: 5, createdAt: '2026-09-15', text: 'Clean job and very respectful of our home. The new floor made the whole living room feel brand new.' },
    { id: '6', name: 'Maria S.', rating: 5, createdAt: '2026-09-02', text: 'Quick response, fair quote and the crew finished a day early. Would recommend to friends and family.' },
];
