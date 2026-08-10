import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import Footer from '@/components/Footer';
import { IG_URL as IG, MAPS_URL as MAPS, HAS_WHATSAPP, WHATSAPP_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: '4s.moto — Offers & Pricing · Rentals, Training & Membership',
  description:
    'Ride the Dubai desert with 4s.moto. Bike rental AED 320+VAT, motocross training from AED 450, and monthly memberships from AED 1,099. Bike and full safety gear included.',
};

export default function OffersPage() {
  return (
    <main className="offers">
      {/* Header */}
      <header className="offers-hero pad">
        <div className="bg-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kenburns" src="/assets/desert-desktop.jpg" alt="" />
          <div className="scrim-b" />
          <div className="sandwash" />
        </div>
        <div className="wrap offers-hero-inner">
          <Reveal>
            <p className="kicker">Offers &amp; pricing · Al Hebab, Dubai</p>
            <h1 className="display h-xl offers-title">Ride with us</h1>
            <p className="lead offers-sub">
              Turn up and ride. Every option below includes the motorcycle and full safety gear —
              you just bring yourself. Book any of these straight through our Instagram.
            </p>
          </Reveal>
        </div>
      </header>

      {/* Offers */}
      <section className="offers-grid pad wrap">
        {/* Rental */}
        <Reveal className="offer-card" as="section">
          <div className="offer-head">
            <span className="offer-tag">Single ride</span>
            <h2 className="display offer-name">Bike Rental</h2>
            <div className="offer-price"><b>320</b><small>AED + VAT</small></div>
          </div>
          <p className="offer-desc">The quickest way onto the sand. Grab a fully-prepped bike and ride.</p>
          <ul className="offer-list">
            <li><span>Duration</span><em>1 hour 20 minutes</em></li>
            <li><span>Includes</span><em>Riding gear / clothing</em></li>
            <li><span></span><em>Full safety equipment</em></li>
            <li><span></span><em>Motorcycle</em></li>
            <li><span>Location</span><em>Al Hebab 2, Dubai</em></li>
          </ul>
          <a className="pill solid full" href={IG} target="_blank" rel="noopener">Book a rental</a>
        </Reveal>

        {/* Training */}
        <Reveal className="offer-card" as="section">
          <div className="offer-head">
            <span className="offer-tag">Coaching</span>
            <h2 className="display offer-name">Motocross Training</h2>
            <div className="offer-price"><b>450</b><small>AED / class</small></div>
          </div>
          <p className="offer-desc">Ride, learn, improve. Structured classes with no time limit — all gear and bike included.</p>
          <ul className="offer-tiers">
            <li><span>1 class</span><b>450 <i>AED</i></b></li>
            <li className="hot"><span>3 classes</span><b>1,200 <i>AED</i></b></li>
            <li><span>6 classes</span><b>2,280 <i>AED</i></b></li>
          </ul>
          <p className="offer-fine">Price includes all safety gear and the bike · no time limit.</p>
          <a className="pill solid full" href={IG} target="_blank" rel="noopener">Book training</a>
        </Reveal>

        {/* Membership */}
        <Reveal className="offer-card featured" as="section">
          <span className="offer-flag">🔥 Limited-time offer</span>
          <div className="offer-head">
            <span className="offer-tag">Monthly</span>
            <h2 className="display offer-name">Monthly Membership</h2>
            <div className="offer-price"><b>1,099</b><small>AED / month</small></div>
          </div>
          <p className="offer-desc">Pay one time, ride any time. One payment for the whole month — choose the days that suit you.</p>
          <ul className="offer-tiers">
            <li><span>Once a week</span><b>1,099 <i>AED</i></b></li>
            <li className="hot"><span>Twice a week</span><b>1,999 <i>AED</i></b></li>
            <li><span>3× a week</span><b>2,880 <i>AED</i></b></li>
          </ul>
          <ul className="offer-perks">
            <li>One payment for the entire month</li>
            <li>Choose any 1 day per week that suits your schedule</li>
            <li>Ride every week for a full month</li>
            <li>Suitable for all skill levels</li>
            <li>Professional coaching · great track · safe &amp; fun</li>
            <li>All safety gear and the bike included</li>
          </ul>
          <a className="pill solid full" href={IG} target="_blank" rel="noopener">Join membership</a>
        </Reveal>
      </section>

      {/* Location / CTA */}
      <section className="offers-cta pad wrap">
        <Reveal className="offers-cta-inner">
          <h2 className="display h-md">Find us at <span className="accent">Al Hebab 2, Dubai</span></h2>
          <p className="lead">Message us on Instagram to lock in your slot — we&rsquo;ll send the exact meeting point and everything you need to know.</p>
          <div className="offers-cta-actions">
            {HAS_WHATSAPP && (
              <a className="pill solid wa" href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp us</a>
            )}
            <a className={`pill ${HAS_WHATSAPP ? '' : 'solid'}`} href={IG} target="_blank" rel="noopener">Message @4s.moto</a>
            <a className="pill" href={MAPS} target="_blank" rel="noopener">Get directions</a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
