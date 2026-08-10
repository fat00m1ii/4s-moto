'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (!reduce) {
        tl.from('[data-hero-media]', { scale: 1.18, opacity: 0.2, duration: 1.6, ease: 'power2.out' })
          .from('[data-hero-kicker]', { opacity: 0, y: 20, duration: 0.8 }, 0.5)
          .from('[data-hero-line]', { yPercent: 120, opacity: 0, duration: 1, stagger: 0.12 }, 0.6)
          .from('[data-hero-cue]', { opacity: 0, y: 16, duration: 0.8 }, 1.3);
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="section vh hero" ref={root}>
      <div className="bg-media" data-hero-media>
        <Image
          src="/assets/hero-desktop.jpg"
          alt="4s.moto — the most extreme road-legal motorcycle"
          fill
          priority
          sizes="100vw"
          className="hero-desktop-img"
          style={{ objectFit: 'cover', objectPosition: 'center 42%' }}
        />
        <Image
          src="/assets/hero-mobile.jpg"
          alt="4s.moto"
          fill
          priority
          sizes="100vw"
          className="hero-mobile-img"
          style={{ objectFit: 'cover', objectPosition: 'center 45%' }}
        />
        <div className="scrim-b" />
      </div>

      <div className="hero-inner pad wrap">
        <p className="kicker" data-hero-kicker>A landmark moment · 2026</p>
        <h1 className="display h-xl hero-title">
          <span className="line-mask"><span data-hero-line>We are proud</span></span>
          <span className="line-mask"><span data-hero-line>to share this</span></span>
          <span className="line-mask"><span data-hero-line className="accent">landmark moment</span></span>
          <span className="line-mask"><span data-hero-line>with you.</span></span>
        </h1>
      </div>

      <div className="hero-cue" data-hero-cue>
        <span className="cue">
          Scroll down
          <span className="cue-line" />
        </span>
      </div>

      <div className="tricolore hero-tri"><i /><i /><i /></div>
    </section>
  );
}
