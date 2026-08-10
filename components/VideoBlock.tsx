'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  id?: string;
  kicker: string;
  title: React.ReactNode;
  image: string;
  /** optional mp4 — plays muted/looped when scrolled into view */
  video?: string;
  align?: 'center' | 'left';
};

export default function VideoBlock({ id, kicker, title, image, video, align = 'center' }: Props) {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('[data-vb-fade]', {
        opacity: 0,
        y: 46,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 68%' },
      });

      if (video && vid.current) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          end: 'bottom 20%',
          onToggle: (self) => {
            const v = vid.current;
            if (!v) return;
            if (self.isActive) v.play().catch(() => {});
            else v.pause();
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [video]);

  return (
    <section
      id={id}
      className={`section vh videoblock ${align === 'left' ? 'videoblock-left' : 'center'}`}
      ref={root}
    >
      <div className="bg-media">
        {video ? (
          <video
            ref={vid}
            className="vb-video"
            src={video}
            poster={image}
            muted
            loop
            playsInline
            preload="none"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="kenburns vb-img" src={image} alt="" />
        )}
        <div className="scrim-full" />
        <div className="sandwash" />
      </div>

      <div className="videoblock-copy pad wrap">
        <p className="kicker" data-vb-fade>{kicker}</p>
        <h2 className="display h-lg videoblock-title" data-vb-fade>{title}</h2>
      </div>
    </section>
  );
}
