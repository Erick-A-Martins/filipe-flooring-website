import { createReview } from "../src/features/reviews/reviews.service";
import { moderateReview } from "../src/features/reviews/admin.service";

// seed inicial
const reviews = [
    {
        name: 'Michael Anderson',
        rating: 5,
        date: '2025-01-18',
        text: 'FILIPE Flooring did an excellent job installing our new LVP flooring. The team was professional, punctual, and paid attention to every detail. Our floors look amazing',
    },
    {
        name: 'Jennifer Thompson',
        rating: 5,
        date: '2025-03-07',
        text: 'Great experience from start to finish Felipe helped us choose the right flooring and made the entire process easy. Highly recommend their services.',
    },
    {
        name: 'David Wilson',
        rating: 5,
        date: '2025-05-22',
        text: 'Very reliable and professional company. They removed our old carpet, prepared the subfloor, and installed beautiful new flooring. Everything was done perfectly.',
    },
    {
        name: 'Amanda Roberts',
        rating: 5,
        date: '2025-07-14',
        text: 'Excellent workmanship and fair pricing. The project was completed right on schedule. We couldn’t be happier!',
    },
    {
        name: 'Christopher Davis',
        rating: 5,
        date: '2025-09-29',
        text: 'Filipe and his team did an outstanding job with our hardwood flooring. Very clean installation and beautiful results. Would definitely recommend',
    },
    {
        name: 'Stephanie Miller',
        rating: 5,
        date: '2025-12-11',
        text: 'Professional, friendly, and trustworthy. They took great care of our home and made sure everything was finished properly. Five-star experience',
    },
    {
        name: 'Brian Mitchell',
        rating: 5,
        date: '2026-02-16',
        text: 'We are extremely happy with our new floors! The installation was smooth and the attention to detail was impressive.',
    },
    {
        name: 'Nicole Harris',
        rating: 5,
        date: '2026-04-25',
        text: 'Amazing service! Filipe was very helpful throughout the process, from choosing the material to completing the installation. Everything looks beautiful.',
    },
    {
        name: 'Matthew Clark',
        rating: 5,
        date: '2026-06-19',
        text: 'They installed LVP throughout several rooms in our house. The work was completed efficiently, and the finishing details were excellent. Highly recommended',
    },
    {
        name: 'Jessica Moore',
        rating: 5,
        date: '2026-09-08',
        text: 'Very satisfied with FILIPE Flooring! Great communication, competitive pricing, and excellent quality. I would absolutely use them again',
    },
    {
        name: 'Ryan Cooper',
        rating: 5,
        date: '2026-12-12',
        text: 'Fantastic experience! Filipe was professional, arrived on time, and delivered exactly what we expected. Our new floors completely transformed our home.',
    },
]

for (const { name, rating, date, text } of reviews) {
    const createdAt = new Date(`${date}T12:00:00Z`).toISOString();
    const id = await createReview({ name, rating, text }, createdAt);
    await moderateReview(id, "approve");
}

console.log(`Seeded ${reviews.length} reviews`)
