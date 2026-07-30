import { motion } from 'motion/react';
import { t } from '@/lib/i18n';
import { useFounders } from '@/queries/community';
import AnimatedBackground from '@/components/AnimatedBackground';

/**
 * Compact, low-key founders block. Sits at the very bottom after the (larger)
 * Team section so the ~11 team members are the main focus and the two founders
 * stay present but understated.
 *
 * Uses `whileInView` (not useInView+ref) so reveal animations still fire when the
 * data arrives asynchronously and the element mounts after the observer would run.
 */
export default function Founders() {
  const { data: founders = [] } = useFounders();

  if (founders.length === 0) return null;

  return (
    <section id="founders" className="relative overflow-hidden bg-warm-white">
      <AnimatedBackground variant="violet" />
      {/* Clear separator between Team and Founders */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="border-t border-[var(--brand-violet-5)]/15" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.5 }}
          className="text-center font-heading text-[11px] tracking-[0.35em] text-[var(--brand-violet-4)]/70 uppercase mb-8 md:mb-10"
        >
          {t('founders.label')}
        </motion.p>

        <div className="flex flex-col sm:flex-row items-stretch justify-center gap-6 md:gap-8">
          {founders.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="flex-1 max-w-sm mx-auto sm:mx-0 flex flex-col items-center text-center sm:items-start sm:text-left sm:flex-row gap-4"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden shrink-0 bg-sage-50 ring-2 ring-[var(--brand-orange-2)]/20">
                {f.photoUrl ? (
                  <img
                    src={f.photoUrl}
                    alt={f.name}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '50% 20%' }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-poster text-2xl text-sage-300">{f.name.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div>
                <h4 className="font-heading font-bold text-base md:text-lg text-dark leading-tight">{f.name}</h4>
                <p className="font-body text-[var(--brand-violet-4)] text-xs mt-0.5 mb-2 tracking-wide">{f.role}</p>
                <p className="font-body text-dark-muted/80 text-[13px] leading-relaxed whitespace-pre-line">{f.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
