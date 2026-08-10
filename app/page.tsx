import Hero from '@/components/Hero';
import FrameSequence from '@/components/FrameSequence';
import Stats from '@/components/Stats';
import Feature from '@/components/Feature';
import VideoBlock from '@/components/VideoBlock';
import Faq from '@/components/Faq';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main>
      <Hero />

      <FrameSequence />

      <Stats />

      <Feature
        index="01"
        kicker="What's included"
        title={<>Bike and gear, <span className="accent">sorted</span></>}
        body="Every session comes with a fully-prepped motocross bike, riding kit and complete safety equipment — helmet, boots and body protection included. Bring yourself; we handle the rest."
        image="/assets/gear1.jpg"
        side="right"
      />

      <Feature
        id="training"
        index="02"
        kicker="Coaching"
        title={<>Ride, learn, <span className="accent">improve</span></>}
        body="Structured classes for every level — from first-timers finding their balance to riders chasing cleaner, faster laps. There's no clock on the session, so you ride until it clicks."
        image="/assets/gear2.jpg"
        side="left"
      />

      <Feature
        index="03"
        kicker="The location"
        title={<>Real desert, <span className="accent">minutes away</span></>}
        body="We ride from Al Hebab 2 on open Dubai sand — room to progress, dunes to respect and sunsets worth staying for. All skill levels welcome, solo riders and groups alike."
        image="/assets/crew.jpg"
        side="right"
      />

      <VideoBlock
        kicker="The crew · Al Hebab"
        title={<>Come for the ride,<br />stay for the crew</>}
        image="/assets/feel-sand.jpg"
      />

      <Testimonials />

      <Faq />

      <section className="section vh videoblock center celebrate">
        <div className="bg-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kenburns vb-img" src="/assets/desert-desktop.jpg" alt="" />
          <div className="scrim-full" />
          <div className="sandwash" />
        </div>
        <div className="celebrate-inner">
          <span className="emblem" aria-hidden><i /><i /><i /></span>
          <p className="kicker" style={{ justifyContent: 'center' }}>Al Hebab · Dubai</p>
          <h2 className="display h-xl">Ready to ride?</h2>
          <p className="lead celebrate-sub">Weekend slots fill up fast — message us to lock in your session, or see everything on offer.</p>
          <div className="celebrate-actions">
            <a className="pill solid" href="/offers">View offers &amp; pricing</a>
            <a className="pill" href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener">
              Message @4s.moto
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
