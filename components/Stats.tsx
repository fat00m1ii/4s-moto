'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';

type Stat = { value: number; decimals?: number; unit: string; label: string };

const STATS: Stat[] = [
  { value: 247, unit: 'hp', label: 'With full racing exhaust' },
  { value: 167, unit: 'kg', label: 'Wet weight, racing configuration' },
  { value: 1.48, decimals: 2, unit: 'hp/kg', label: 'Power-to-weight ratio' },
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
        const target = parseFloat(node.dataset.num || '0');
        const dec = parseInt(node.dataset.dec || '0', 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
          onUpdate: () => {
            node.textContent = obj.v.toFixed(dec);
          },
          onComplete: () => {
            node.textContent = target.toFixed(dec);
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="specs" className="section stats pad" ref={root}>
      <div className="wrap">
        <Reveal>
          <p className="kicker">The numbers</p>
          <h2 className="display h-lg stats-title">
            4s.moto: the most extreme<br />
            <span className="accent">road-legal bike ever</span>
          </h2>
          <p className="lead stats-lead">
            Unrestrained technology, introducing three world-firsts never before seen on a
            production motorbike.
          </p>
        </Reveal>

        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value display">
                <span data-num={s.value} data-dec={s.decimals ?? 0}>
                  0
                </span>
                <em>{s.unit}</em>
              </div>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>

        <Reveal>
          <p className="stats-foot">
            Road data: 228 hp (EU specs), 173 kg, 1.32 hp/kg.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
