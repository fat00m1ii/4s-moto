'use client';

import { useEffect, useState } from 'react';
import styles from './Nav.module.css';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [lang, setLang] = useState('EN');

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
    { href: '/offers', label: 'Offers' },
    { href: '/#specs', label: 'Tech specs' },
    { href: '/#worldfirsts', label: 'World-firsts' },
    { href: '/#collector', label: 'The bike' },
  ];

  const cycleLang = () => setLang((l) => (l === 'EN' ? 'IT' : l === 'IT' ? 'AR' : 'EN'));

  return (
    <header className={`${styles.nav} ${solid ? styles.solid : ''}`}>
      <a href="/" className={styles.brand} aria-label="4s.moto home">
        <img src="/assets/logo.jpg" alt="4s.moto" />
        <span className="display">4s.moto</span>
      </a>

      <nav className={styles.links}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <button className={styles.lang} onClick={cycleLang} aria-label="Language">
          <span>{lang}</span>
          <i className={styles.globe} aria-hidden />
        </button>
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
        <button className={styles.langMobile} onClick={cycleLang}>
          Language · {lang}
        </button>
        <div className="tricolore" style={{ marginTop: 'auto', height: 4 }}>
          <i /><i /><i />
        </div>
      </div>
    </header>
  );
}
