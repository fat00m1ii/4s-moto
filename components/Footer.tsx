import Reveal from './Reveal';
import { IG_URL, MAPS_URL, HAS_WHATSAPP, WHATSAPP_URL } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer pad">
      <div className="wrap">
        <Reveal className="footer-top">
          <div className="footer-brand">
            <div className="footer-wordmark">
              <span className="footer-mark" aria-hidden><i /><i /><i /></span>
              <span className="display">4s.moto</span>
            </div>
            <p className="footer-tag">
              Motocross rentals, training &amp; monthly memberships in the Dubai desert. Al Hebab 2, Dubai.
            </p>
          </div>
          <nav className="footer-links">
            <a href="/#experience">The ride</a>
            <a href="/#training">Training</a>
            <a href="/#faq">FAQ</a>
            <a href="/offers">Offers</a>
            <a href={IG_URL} target="_blank" rel="noopener">Instagram</a>
            {HAS_WHATSAPP && <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>}
            <a href={MAPS_URL} target="_blank" rel="noopener">Location</a>
          </nav>
        </Reveal>

        <p className="footer-note-small">
          Ride within your limits and always wear the safety gear provided. Sessions run subject to
          weather and availability.
        </p>

        <div className="footer-bar">
          <span className="footer-copy">© 2026 4s.moto · Al Hebab, Dubai</span>
          <a href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener">@4s.moto</a>
        </div>
      </div>
    </footer>
  );
}
