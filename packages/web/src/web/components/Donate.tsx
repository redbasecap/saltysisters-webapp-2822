import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { t } from '@/lib/i18n';
import AnimatedBackground from '@/components/AnimatedBackground';

export default function Donate() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section id="donate" className="relative bg-warm-white py-24 md:py-36 overflow-hidden">
      {/* Decorative animated background blobs */}
      <AnimatedBackground variant="warm" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-14 md:mb-20">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display text-sm tracking-[0.3em] text-sage-500 uppercase mb-4"
          >
            {t('donate.tagline')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="headline-balloon text-5xl sm:text-6xl md:text-7xl leading-[0.85] tracking-tight whitespace-pre-line mb-6"
          >
            {t('donate.headline')}
          </motion.h2>
          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 w-24 bg-orange-accent rounded-full mb-6 origin-left"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body text-dark-muted text-lg md:text-xl leading-relaxed"
          >
            {t('donate.desc')}
          </motion.p>
        </div>

        {/* TWINT + QR-Code (placeholders) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {/* TWINT block */}
            <div className="relative rounded-2xl bg-sage-700 text-white p-8 md:p-10 shadow-xl shadow-sage-700/20 flex flex-col">
              <span className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-sage-200 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-accent" /> {t('donate.twint.label')}
              </span>
              {/* TWINT logo placeholder */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="8" cy="12" r="4" opacity="0.9" />
                    <circle cx="16" cy="12" r="4" opacity="0.55" />
                  </svg>
                </div>
                <span className="font-display text-2xl md:text-3xl font-bold tracking-wide">TWINT</span>
              </div>
              <p className="font-body text-white/80 leading-relaxed mb-6">{t('donate.twint.desc')}</p>
              <div className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-dashed border-white/30 bg-white/5 px-4 py-2 font-display text-xs tracking-widest uppercase text-white/70">
                {t('donate.placeholder')}
              </div>
            </div>

            {/* QR-Code block */}
            <div className="relative rounded-2xl bg-sand-100 border border-sand-200 p-8 md:p-10 shadow-md flex flex-col items-center text-center">
              <span className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-sage-600 mb-6 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-accent" /> {t('donate.qr.label')}
              </span>
              {/* QR placeholder */}
              <div className="w-40 h-40 md:w-44 md:h-44 rounded-2xl bg-white border-2 border-dashed border-sage-300 flex flex-col items-center justify-center gap-2 mb-5">
                <svg className="w-10 h-10 text-sage-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h6v6H4V4zM14 4h6v6h-6V4zM4 14h6v6H4v-6zM14 14h2v2h-2v-2zM18 14h2v2h-2v-2zM14 18h2v2h-2v-2zM18 18h2v2h-2v-2z" />
                </svg>
                <span className="font-display text-[10px] tracking-widest uppercase text-sage-400">QR-Code</span>
              </div>
              <p className="font-body text-dark-muted text-sm leading-relaxed">{t('donate.qr.desc')}</p>
            </div>
          </div>
        </motion.div>

        {/* Where do donations go */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-dark-muted/60 mb-3">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-display text-xs tracking-[0.2em] uppercase">Wohin?</span>
          </div>
          <p className="font-body text-dark-muted text-sm md:text-base leading-relaxed">
            {t('donate.where')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
