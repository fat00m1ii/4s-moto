'use client';

import Reveal from './Reveal';
import { IG_URL, HAS_WHATSAPP, WHATSAPP_URL } from '@/lib/site';

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Do I need any experience?',
    a: 'None at all. Rentals and classes suit complete first-timers right through to experienced riders — your coach sets the pace to match you.',
  },
  {
    q: 'What should I bring?',
    a: 'Just closed shoes, comfortable clothes and some water. The bike, helmet, boots and body protection are all included.',
  },
  {
    q: 'Do I need a licence?',
    a: 'No road licence is required — you ride off-road on desert terrain, not on public roads.',
  },
  {
    q: 'Is it suitable for younger riders?',
    a: 'Send us the rider’s age and experience and we’ll give you an honest answer — safety always comes first, so we’ll only put someone on a bike when it’s right for them.',
  },
  {
    q: 'What happens if the weather turns?',
    a: 'Sessions can be moved for weather or safety. Message us and we’ll find you another slot — no drama.',
  },
  {
    q: 'How do I book?',
    a: (
      <>
        Message us on{' '}
        <a href={IG_URL} target="_blank" rel="noopener">Instagram</a>
        {HAS_WHATSAPP ? (
          <> or <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a></>
        ) : null}
        . Weekend slots fill quickly, so it’s worth booking ahead.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section faq pad">
      <div className="wrap">
        <Reveal className="faq-head">
          <p className="kicker">Good to know</p>
          <h2 className="display h-lg">Questions, answered</h2>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((item, i) => (
            <Reveal className="faq-item" key={item.q} as="div">
              <details>
                <summary>
                  <span className="faq-q">{item.q}</span>
                  <span className="faq-icon" aria-hidden />
                </summary>
                <div className="faq-a">{item.a}</div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
