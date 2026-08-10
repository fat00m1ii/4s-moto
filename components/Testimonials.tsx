'use client';

import Reveal from './Reveal';

// Real customer reviews only. Add entries here once provided — until then this
// section renders nothing (no invented testimonials ship).
type Review = { quote: string; name: string; handle?: string };

const REVIEWS: Review[] = [
  // { quote: '…', name: '…', handle: '@…' },
];

export default function Testimonials() {
  if (REVIEWS.length === 0) return null;

  return (
    <section id="reviews" className="section reviews pad">
      <div className="wrap">
        <Reveal className="reviews-head">
          <p className="kicker">From the riders</p>
          <h2 className="display h-lg">What people say</h2>
        </Reveal>
        <div className="reviews-grid">
          {REVIEWS.map((r) => (
            <Reveal className="review-card" key={r.quote} as="div">
              <p className="review-quote">“{r.quote}”</p>
              <p className="review-name">
                {r.name}
                {r.handle ? <span className="review-handle"> · {r.handle}</span> : null}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
