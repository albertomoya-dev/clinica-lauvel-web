import { describe, it, expect } from 'vitest';
import { selectTestimonials, type Testimonial } from './testimonials';

const review = (overrides: Partial<Testimonial> = {}): Testimonial => ({
  author: 'Paciente',
  date: 'Noviembre de 2026',
  text: 'Muy recomendable.',
  rating: 5,
  ...overrides,
});

describe('selectTestimonials', () => {
  it('keeps only reviews with text and 4 or 5 stars', () => {
    const selected = selectTestimonials([
      review({ author: 'cinco' }),
      review({ author: 'cuatro', rating: 4 }),
      review({ author: 'tres', rating: 3 }),
      review({ author: 'sin texto', text: '  ' }),
    ]);

    expect(selected.map((r) => r.author)).toEqual(['cinco', 'cuatro']);
  });

  it('keeps the first 10 in their original order', () => {
    const reviews = Array.from({ length: 12 }, (_, i) => review({ author: `r${i}` }));

    expect(selectTestimonials(reviews).map((r) => r.author)).toEqual(reviews.slice(0, 10).map((r) => r.author));
  });
});
