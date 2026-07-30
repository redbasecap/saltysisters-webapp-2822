import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface LiquidHeadingProps {
  text: string;
  /** optional PNG asset path; when present it renders instead of the CSS placeholder */
  imageSrc?: string;
  subtitle?: string;
}

/**
 * Big "liquid" gradient headline. Until the final liquid PNG lettering arrives,
 * this renders a styled gradient-text placeholder (data-todo="liquid-asset").
 */
export default function LiquidHeading({ text, imageSrc, subtitle }: LiquidHeadingProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <div ref={ref} className="text-center px-6">
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs md:text-sm tracking-[0.4em] uppercase text-[var(--brand-violet-5)] mb-4"
        >
          {subtitle}
        </motion.p>
      )}
      {imageSrc ? (
        <img src={imageSrc} alt={text} className="mx-auto max-w-full" />
      ) : (
        <motion.h2
          data-todo="liquid-asset"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="headline-balloon leading-[0.85] text-[22vw] md:text-[16vw] lg:text-[13rem]"
        >
          {text}
        </motion.h2>
      )}
    </div>
  );
}
