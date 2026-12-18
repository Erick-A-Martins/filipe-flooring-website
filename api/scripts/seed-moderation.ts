import { createReview } from "../src/db/reviews";
import { moderateReview } from "../src/db/moderation";

// dados de TESTE, só para o ambiente local
const pending = [
    { name: 'Test Pending 1', rating: 5, text: 'Pending review used to test approval. (test data)' },
    { name: 'Test Pending 2', rating: 2, text: 'Pending review used to test rejection. (test data)' },
    { name: 'Test Pending 3', rating: 4, text: 'Another pending review for bulk actions. (test data)' },
]
const rejected = [
    { name: 'Test Spam 1', rating: 1, text: 'Rejected review used to test restore. (test data)' },
    { name: 'Test Spam 2', rating: 1, text: 'Another rejected review. (test data)' },
]

for (const r of pending) await createReview(r)
for (const r of rejected) await moderateReview(await createReview(r), 'reject')

console.log('Seeded 3 pending and 2 rejected reviews')
