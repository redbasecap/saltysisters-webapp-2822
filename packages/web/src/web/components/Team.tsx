import { motion } from 'motion/react';
import { t } from '@/lib/i18n';
import { useTeam } from '@/queries/community';
import AnimatedBackground from '@/components/AnimatedBackground';

/**
 * Team grid. Uses `whileInView` (not useInView+ref) so reveal animations fire
 * correctly when members are loaded asynchronously / added later via the admin.
 */
export default function Team() {
  const { data: team = [] } = useTeam();

  // Section is hidden entirely until the admin adds members.
  if (team.length === 0) return null;

  return (
    <section id="team" className="relative bg-background overflow-hidden">
      <AnimatedBackground variant="warm" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="text-center mb-14 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.5 }}
            className="font-heading text-sm tracking-[0.3em] text-[var(--brand-orange-2)] uppercase mb-4"
          >
            {t('team.tagline')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="headline-balloon text-4xl md:text-6xl leading-[0.9] tracking-tight"
          >
            {t('team.headline')}
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 relative shadow-sm bg-sage-50">
                {m.photoUrl ? (
                  <img
                    src={m.photoUrl}
                    alt={m.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-poster text-5xl text-sage-200">{m.name.charAt(0)}</span>
                  </div>
                )}
              </div>
              <h4 className="font-heading font-bold text-lg text-dark">{m.name}</h4>
              {m.role && <p className="font-body text-sm text-[var(--brand-violet-4)]">{m.role}</p>}
              {m.bio && <p className="font-body text-sm text-dark-muted mt-2 leading-relaxed">{m.bio}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
