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
        tl.from('[data-hero-media]', { scale: 1.16, opacity: 0.2, duration: 1.6, ease: 'power2.out' })
          .from('[data-hero-kicker]', { opacity: 0, y: 20, duration: 0.8 }, 0.5)
          .from('[data-hero-line]', { yPercent: 120, opacity: 0, duration: 1, stagger: 0.12 }, 0.6)
          .from('[data-hero-sub]', { opacity: 0, y: 20, duration: 0.8 }, 1.1)
          .from('[data-hero-actions]', { opacity: 0, y: 20, duration: 0.8 }, 1.25)
          .from('[data-hero-cue]', { opacity: 0, y: 16, duration: 0.8 }, 1.4);
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="section vh hero" ref={root}>
      <div className="bg-media" data-hero-media>
        <Image
          src="/assets/desert-desktop.jpg"
          alt="A 4s.moto rider on a Honda CRF in the Dubai desert"
          fill
          priority
          sizes="100vw"
          className="hero-desktop-img"
          style={{ objectFit: 'cover', objectPosition: 'center 60%' }}
        />
        <Image
          src="/assets/desert-mobile.jpg"
          alt="A 4s.moto rider on a Honda CRF in the Dubai desert"
          fill
          priority
          sizes="100vw"
          className="hero-mobile-img"
          style={{ objectFit: 'cover', objectPosition: 'center 55%' }}
        />
        <div className="scrim-b" />
      </div>

      <div className="hero-inner pad wrap">
        <p className="kicker" data-hero-kicker>Al Hebab · Dubai</p>
        <h1 className="display h-xl hero-title">
          <span className="line-mask"><span data-hero-line>Ride the</span></span>
          <span className="line-mask"><span data-hero-line className="accent">Dubai desert.</span></span>
        </h1>
        <p className="hero-sub lead" data-hero-sub>
          Motocross rentals, coaching and monthly memberships on open desert sand — the bike and full
          safety gear are included. You just show up and ride.
        </p>
        <div className="hero-actions" data-hero-actions>
          <a href="/offers" className="pill solid">View offers &amp; pricing</a>
          <a href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener" className="pill">Book a ride</a>
        </div>
      </div>

      <div className="hero-cue" data-hero-cue>
        <span className="cue">
          Scroll
          <span className="cue-line" />
        </span>
      </div>
    </section>
  );
}
