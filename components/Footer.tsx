import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="footer pad">
      <div className="wrap">
        <Reveal className="footer-top">
          <div className="footer-brand">
            <img src="/assets/logo.jpg" alt="4s.moto" />
            <span className="display">4s.moto</span>
          </div>
          <p className="footer-tag">
            The most authentic and exclusive 4s.moto experience. Al Hebab, Dubai.
          </p>
        </Reveal>

        <p className="footer-disc">
          Homologation, specifications and availability may vary by market and are subject to change.
          Figures shown reflect racing configuration; road-legal configuration differs. This vehicle
          is intended for use in accordance with local regulations. Always ride within your limits
          and wear appropriate protective equipment.
        </p>

        <div className="footer-bar">
          <div className="tricolore footer-tri"><i /><i /><i /></div>
          <nav className="footer-links">
            <a href="#">Cookie policy</a>
            <a href="#">Privacy policy</a>
            <a href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener">Instagram</a>
          </nav>
          <span className="footer-copy">© 2026 4s.moto · Crafted with love by 4s.moto</span>
        </div>
      </div>
    </footer>
  );
}
