'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FRAMES = [
  '/assets/mx3.jpg', // dune POV
  '/assets/mx2.jpg', // sand spray carve
  '/assets/mx4.jpg', // sand bowl
  '/assets/mx5.jpg', // beach wheelie
];

export default function FrameSequence() {
  const wrap = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const pinEl = pin.current;
    if (!el || !pinEl) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>('[data-frame]');
      // set initial: only first visible
      gsap.set(imgs, { autoAlpha: 0, scale: 1.12 });
      gsap.set(imgs[0], { autoAlpha: 1, scale: 1.06 });

      if (reduce) {
        gsap.set(imgs, { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=300%',
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 1; i < imgs.length; i++) {
        tl.to(imgs[i - 1], { autoAlpha: 0, scale: 1.14, duration: 1, ease: 'none' }, i - 1);
        tl.fromTo(
          imgs[i],
          { autoAlpha: 0, scale: 1.14 },
          { autoAlpha: 1, scale: 1.02, duration: 1, ease: 'none' },
          i - 1
        );
      }

      // caption reveal near the end
      tl.fromTo('[data-seq-cap]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, imgs.length - 1.4);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section seq" ref={wrap} aria-label="Product reveal">
      <div className="seq-pin" ref={pin}>
        <div className="seq-stack">
          {FRAMES.map((src, i) => (
            <div className="seq-frame" data-frame key={src}>
              <Image
                src={src}
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
              />
            </div>
          ))}
          <div className="scrim-full" />
        </div>

        <div className="seq-cap pad" data-seq-cap>
          <p className="kicker">Dive into the details</p>
          <h2 className="display h-lg">Engineered without compromise</h2>
        </div>

        <div className="tricolore" style={{ position: 'absolute', bottom: 0, left: 0, height: 5 }}>
          <i /><i /><i />
        </div>
      </div>
    </section>
  );
}
