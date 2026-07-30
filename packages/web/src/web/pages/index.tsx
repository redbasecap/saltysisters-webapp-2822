import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MediaButtons from '@/components/MediaButtons';
import PhotoStrip from '@/components/PhotoStrip';
import About from '@/components/About';
import LiquidHeading from '@/components/LiquidHeading';
import MarqueeStrip from '@/components/MarqueeStrip';
import Community from '@/components/Community';
import Team from '@/components/Team';
import Founders from '@/components/Founders';
import Donate from '@/components/Donate';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { t } from '@/lib/i18n';

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Durchgehender, leicht verschwommener grüner Samt-Hintergrund */}
      <div className="velvet-bg" aria-hidden="true" />

      <Navbar />
      <Hero />

      {/* Creme-Panel, das auf dem grünen Samt „schwebt" */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-2.5 sm:px-4 md:px-6 mt-3 sm:mt-4 md:mt-6 mb-4 sm:mb-6 md:mb-10">
        <div className="overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.75rem] shadow-2xl shadow-black/40 ring-1 ring-black/10">
          <MediaButtons />
          <PhotoStrip />
          <About />
          <MarqueeStrip text="SALTY SISTERS" />
          <section className="relative overflow-hidden bg-background py-16 md:py-24">
            <AnimatedBackground variant="mixed" />
            <div className="relative z-10">
              <LiquidHeading text="GANZ FREI" subtitle={t('community.tagline')} />
            </div>
          </section>
          <Community />
          <Team />
          <Founders />
          <MarqueeStrip text="GANZ FRAU · GANZ FREI" />
          <Donate />
        </div>
      </div>

      <Footer />
    </main>
  );
}
