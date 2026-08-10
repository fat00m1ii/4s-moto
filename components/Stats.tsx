'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';

type Stat = { value: number; suffix?: string; prefix?: string; label: string; text?: string };

const STATS: Stat[] = [
  { value: 80, suffix: ' min', label: 'On the sand, every rental' },
  { value: 100, suffix: '%', label: 'Bike & full gear included' },
  { value: 3, suffix: '', label: 'Ways to ride — rent, train, join' },
  { value: 0, text: 'ALL', label: 'Skill levels welcome' },
];

export default function Stats() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray<HTMLElement>('[data-num]');
      nums.forEach((node) => {
        const text = node.dataset.text;
        if (text) {
          gsap.to(node, {
            scrollTrigger: { trigger: node, start: 'top 88%', once: true },
            onStart: () => { node.textContent = text; },
          });
          return;
        }
        const target = parseFloat(node.dataset.num || '0');
        const suffix = node.dataset.suffix || '';
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
          onUpdate: () => { node.textContent = Math.round(obj.v) + suffix; },
          onComplete: () => { node.textContent = target + suffix; },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section stats pad" ref={root}>
      <div className="wrap">
        <Reveal>
          <p className="kicker">Everything included</p>
          <h2 className="display h-lg stats-title">
            No kit. No experience.<br />
            <span className="accent">Just ride.</span>
          </h2>
          <p className="lead stats-lead">
            We put you on a race-ready motocross bike with full safety gear and give you the open
            Dubai desert to ride it in. Turn up, gear up, go.
          </p>
        </Reveal>

        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value display">
                <span data-num={s.value} data-suffix={s.suffix ?? ''} data-text={s.text}>
                  0
                </span>
              </div>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
