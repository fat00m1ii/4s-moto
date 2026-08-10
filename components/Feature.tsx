'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  id?: string;
  index: string;
  kicker: string;
  title: React.ReactNode;
  body: string;
  image: string;
  side?: 'left' | 'right';
  red?: boolean;
  note?: string;
};

export default function Feature({
  id,
  index,
  kicker,
  title,
  body,
  image,
  side = 'right',
  red = false,
  note,
}: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.to('[data-parallax]', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('[data-fade]', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 72%' },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      className={`section feature ${side === 'left' ? 'feature-left' : ''} ${red ? 'feature-red' : ''}`}
      ref={root}
    >
      <div className="feature-media">
        <div className="feature-media-inner" data-parallax>
          <Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className={red ? 'scrim-full feature-tint' : 'scrim-full'} />
        <div className="sandwash" />
      </div>

      <div className="feature-copy pad">
        <div className="feature-copy-inner">
          <span className="feature-index display" data-fade>{index}</span>
          <p className="kicker" data-fade>{kicker}</p>
          <h2 className="display h-md feature-title" data-fade>{title}</h2>
          <p className="lead" data-fade>{body}</p>
          {note && <p className="feature-note" data-fade>{note}</p>}
        </div>
      </div>
    </section>
  );
}
