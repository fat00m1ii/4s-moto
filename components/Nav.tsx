'use client';

import { useEffect, useState } from 'react';
import styles from './Nav.module.css';
import { IG_URL } from '@/lib/site';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const links = [
    { href: '/#experience', label: 'The ride' },
    { href: '/#training', label: 'Training' },
    { href: '/#faq', label: 'FAQ' },
    { href: '/offers', label: 'Offers' },
  ];

  return (
    <header className={`${styles.nav} ${solid ? styles.solid : ''}`}>
      <a href="/" className={styles.brand} aria-label="4s.moto home">
        <span className={styles.mark} aria-hidden><i /><i /><i /></span>
        <span className="display">4s.moto</span>
      </a>

      <nav className={styles.links}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <a className={styles.cta} href={IG_URL} target="_blank" rel="noopener">Book a ride</a>
      </nav>

      <button
        className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`${styles.sheet} ${open ? styles.sheetOpen : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className={styles.sheetCta} href={IG_URL} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
          Book a ride
        </a>
      </div>
    </header>
  );
}
