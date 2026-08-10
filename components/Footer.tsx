import Reveal from './Reveal';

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
            <a href="/offers">Offers</a>
            <a href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener">Instagram</a>
            <a href="https://maps.app.goo.gl/9ApVX5s4npW2B1qd9" target="_blank" rel="noopener">Location</a>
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
