import Hero from '@/components/Hero';
import FrameSequence from '@/components/FrameSequence';
import Stats from '@/components/Stats';
import Feature from '@/components/Feature';
import VideoBlock from '@/components/VideoBlock';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main>
      <Hero />

      <FrameSequence />

      <Stats />

      <Feature
        id="worldfirsts"
        index="500"
        kicker="500 landmark masterpieces"
        title={<>The GP26 <span className="accent">Rosso</span> livery</>}
        body="Just 500 numbered examples, each finished in the GP26 Rosso livery — a deep, race-forged red drawn straight from the grid. A collector's masterpiece, engineered to be ridden."
        image="/assets/mx1.jpg"
        side="right"
        red
      />

      <Feature
        index="01"
        kicker="World-first · Braking"
        title={<>Road-legal carbon-<span className="accent">ceramic</span> discs</>}
        body="For the first time on a production motorbike, road-legal carbon-ceramic brake discs. Extraordinary thermal stability and dramatically reduced unsprung mass — braking performance previously reserved for the racetrack."
        image="/assets/mx4.jpg"
        side="left"
      />

      <Feature
        index="02"
        kicker="World-first · Suspension"
        title={<>Carbon fiber <span className="accent">front fork</span></>}
        body="The 4s.moto NPX 25/30 Carbon fork — a world-first carbon fiber front end delivering a 10% weight reduction over the finest aluminium units, sharpening steering response and front-end feel."
        image="/assets/mx6.jpg"
        side="right"
      />

      <Feature
        index="03"
        kicker="Race-bred aerodynamics"
        title={<>Wings from the <span className="accent">V4 R</span></>}
        body="Aerodynamic wings developed directly from the WorldSBK-competing 4s.moto V4 R. Downforce that plants the front wheel under hard acceleration and stabilises the bike at the limit."
        image="/assets/mx5.jpg"
        side="left"
      />

      <Feature
        index="04"
        kicker="A heart without equals"
        title={<>The Stradale R <span className="accent">1100</span></>}
        body="At its core, the 4s.moto Stradale R 1100 engine — 247 hp of unrestrained, high-revving character. A powerplant crafted exclusively for this project, and unlike anything else on the road."
        image="/assets/mx2.jpg"
        side="right"
        note="247 hp · racing configuration with full exhaust"
      />

      <Feature
        index="05"
        kicker="A carbon fiber manifesto"
        title={<>Frame. Swingarm. <span className="accent">Subframe.</span></>}
        body="Frame, swingarm and subframe — all in carbon fiber. An obsessive pursuit of lightness that redefines what a road-legal motorcycle can be, dropping the wet weight to just 167 kg."
        image="/assets/mx3.jpg"
        side="left"
      />

      <VideoBlock
        kicker="Extreme engineering"
        title={<>The world&rsquo;s most extreme<br />road-legal components</>}
        image="/assets/mx4.jpg"
      />

      <VideoBlock
        kicker="A new engine"
        title={<>A unique 4s.moto engine,<br />crafted only for this project</>}
        image="/assets/mx6.jpg"
        align="left"
      />

      <VideoBlock
        id="collector"
        kicker="A collector&rsquo;s dream"
        title={<>The most authentic and<br />exclusive 4s.moto experience</>}
        image="/assets/mx5.jpg"
      />

      <section className="section vh videoblock center celebrate">
        <div className="bg-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kenburns vb-img" src="/assets/mx1.jpg" alt="" />
          <div className="scrim-full" />
          <div className="sandwash" />
        </div>
        <div className="celebrate-inner">
          <div className="tricolore celebrate-tri"><i /><i /><i /></div>
          <p className="kicker" style={{ justifyContent: 'center' }}>Tricolore</p>
          <h2 className="display h-xl">Celebrate more</h2>
          <div className="celebrate-actions">
            <a className="pill solid" href="/offers">View offers &amp; pricing</a>
            <a className="pill" href="https://www.instagram.com/4s.moto" target="_blank" rel="noopener">
              Enquire now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
