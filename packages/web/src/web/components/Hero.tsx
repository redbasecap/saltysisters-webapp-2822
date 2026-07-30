import { motion } from 'motion/react';
import { t } from '@/lib/i18n';
import { useRef, useEffect, useState } from 'react';
import CircleBadge from '@/components/CircleBadge';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  const [line1, line2] = t('hero.headline').split('\n');

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-dark">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          src="/hero-video.mp4"
          poster="/hero-poster.jpg"
          muted
          loop
          playsInline
          autoPlay
          onLoadedData={() => setVideoLoaded(true)}
        />
        {/* Gradient overlays: violet-tinted for the brand look + readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[var(--brand-violet-1)]/70 via-[var(--brand-violet-1)]/35 to-[var(--brand-violet-1)]/85" />
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-[var(--brand-violet-2)]/40 via-transparent to-[var(--brand-orange-2)]/15" />
      </div>

      {/* Rotating badge — top right corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-24 right-6 md:top-28 md:right-12 z-20"
      >
        <CircleBadge
          size={120}
          textClassName="fill-white"
          className="drop-shadow-lg"
        >
          <div className="w-9 h-9 rounded-full bg-[var(--brand-orange-2)] flex items-center justify-center">
            <span className="font-poster text-white text-sm leading-none">SS</span>
          </div>
        </CircleBadge>
      </motion.div>

      {/* Main statement — bottom left, bold poster type */}
      <div className="relative z-20 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-28 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-heading text-[var(--brand-orange-1)] text-xs md:text-sm tracking-[0.4em] uppercase mb-4"
        >
          {t('hero.kicker')}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="headline-balloon leading-[0.85] text-[16vw] sm:text-[13vw] md:text-8xl lg:text-9xl xl:text-[10rem] tracking-tight"
        >
          {line1}
          <br />
          <span>{line2}</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl"
        >
          <p className="font-body text-white/85 text-base md:text-lg">{t('hero.sub')}</p>
          <a
            href="#founders"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--brand-orange-2)] text-white font-heading font-bold uppercase tracking-wide text-sm px-7 py-3.5 hover:bg-[var(--brand-orange-3)] transition-colors"
          >
            {t('hero.cta')}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 font-body text-[10px] tracking-[0.4em] uppercase">
          {t('hero.scroll')}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-9 rounded-full border border-white/30 flex items-start justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-white/60"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
