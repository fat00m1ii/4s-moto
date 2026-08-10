'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FRAMES = [
  '/assets/desert-desktop.jpg', // their rider, Dubai dunes
  '/assets/gear1.jpg',          // geared up, ready
  '/assets/gear2.jpg',          // helmet on
  '/assets/crew.jpg',           // the crew at sunset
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
      // Every frame is stacked; later frames render on top (see CSS z-index).
      // Only the top-most visible frame animates in; the frames beneath stay
      // fully opaque, so there is never a see-through blend between two frames.
      gsap.set(imgs, { autoAlpha: 1, scale: 1.04 });
      gsap.set(imgs.slice(1), { autoAlpha: 0 });

      if (reduce) {
        gsap.set(imgs, { autoAlpha: 0, scale: 1 });
        gsap.set(imgs[imgs.length - 1], { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=300%',
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 1; i < imgs.length; i++) {
        // fade the incoming frame in on top of the opaque frame beneath it
        tl.to(imgs[i], { autoAlpha: 1, duration: 0.8, ease: 'power1.inOut' }, i)
          // gentle push-in on the frame as it settles (no cross-blend, base is opaque)
          .fromTo(imgs[i], { scale: 1.08 }, { scale: 1.0, duration: 0.9, ease: 'power2.out' }, i);
      }

      tl.fromTo(
        '[data-seq-cap]',
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 0.6 },
        imgs.length - 0.8
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section seq" ref={wrap} aria-label="The ride">
      <div className="seq-pin" ref={pin}>
        <div className="seq-stack">
          {FRAMES.map((src, i) => (
            <div className="seq-frame" data-frame key={src} style={{ zIndex: i }}>
              <Image
                src={src}
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center 45%' }}
              />
            </div>
          ))}
          <div className="scrim-full" style={{ zIndex: 10 }} />
        </div>

        <div className="seq-cap pad" data-seq-cap>
          <p className="kicker">Open sand · every skill level</p>
          <h2 className="display h-lg">From first throttle<br />to full send</h2>
        </div>
      </div>
    </section>
  );
}
