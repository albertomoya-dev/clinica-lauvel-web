import googleReviews from './google-reviews.json';

export interface Testimonial {
  author: string;
  date: string;
  text: string;
  rating: number;
}

const MAX_TESTIMONIALS = 10;
const MIN_RATING = 4;

const PENDING_TEXT = 'Aquí aparecerá una reseña real de Google cuando el cliente facilite las suyas (spec §15).';

// Criterio de la clienta: las 10 reseñas más recientes con texto y 4-5 estrellas.
// google-reviews.json va ordenado de la más reciente a la más antigua.
export const selectTestimonials = (reviews: Testimonial[]): Testimonial[] =>
  reviews.filter((r) => r.rating >= MIN_RATING && r.text.trim() !== '').slice(0, MAX_TESTIMONIALS);

const selected = selectTestimonials(googleReviews);

// Reseñas reales de Google: se actualizan a mano o con scripts/fetch-reviews.mjs (npm run fetch-reviews).
// Mientras no haya ninguna, el carrusel muestra placeholders PENDIENTE_*.
export const testimonials: Testimonial[] =
  selected.length > 0
    ? selected
    : Array.from({ length: 9 }, (_, i) => ({
        author: `PENDIENTE_RESEÑA_${i + 1}`,
        date: 'Reseña de Google',
        text: PENDING_TEXT,
        rating: 5,
      }));
