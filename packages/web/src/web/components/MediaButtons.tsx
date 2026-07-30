import { motion } from 'motion/react';
import { t } from '@/lib/i18n';
import AnimatedBackground from '@/components/AnimatedBackground';

// TODO: replace href="#" with the real Worship & Podcast links once available.
const items = [
  {
    id: 'worship',
    label: 'entry.worship.title' as const,
    href: '#', // TODO: Worship link
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: 'podcast',
    label: 'entry.podcast.title' as const,
    href: '#', // TODO: Podcast link
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 10a7 7 0 0014 0M12 17v4M8 21h8" />
      </svg>
    ),
  },
];

export default function MediaButtons() {
  return (
    <section className="relative overflow-hidden bg-background py-10 md:py-14 px-6">
      <AnimatedBackground variant="warm" />
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
        {items.map((item, i) => (
          <motion.a
            key={item.id}
            id={item.id}
            href={item.href}
            data-todo="link"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -3 }}
            className="group inline-flex items-center gap-3 rounded-full border border-[var(--brand-violet-5)]/30 bg-white px-6 py-3 shadow-sm hover:shadow-md hover:border-[var(--brand-orange-2)] transition-all duration-300"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-violet-1)] text-[var(--brand-orange-3)] group-hover:bg-[var(--brand-orange-2)] group-hover:text-white transition-colors duration-300">
              {item.icon}
            </span>
            <span className="font-heading font-bold tracking-wide text-[var(--brand-violet-1)] uppercase text-sm">
              {t(item.label)}
            </span>
            <svg className="w-4 h-4 text-[var(--brand-violet-5)] group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        ))}
      </div>

      {/* Balloon-style COMMUNITY lettering directly under the two buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-10 md:mt-14 flex justify-center"
      >
        <motion.img
          src="/community-balloon.png"
          alt="Community"
          className="w-[82%] max-w-[560px] md:max-w-[680px] h-auto select-none drop-shadow-[0_12px_34px_rgba(255,106,26,0.28)]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
