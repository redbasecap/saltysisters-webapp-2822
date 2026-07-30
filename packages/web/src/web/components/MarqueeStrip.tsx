import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface MarqueeStripProps {
  text?: string;
  /** color of the outline text */
  className?: string;
  /** background section class */
  bgClassName?: string;
  repeat?: number;
}

/**
 * Two-row scroll-coupled marquee (O'Bros style). The top row drifts left and the
 * bottom row drifts right as the user scrolls past the strip. Outline typography.
 */
export default function MarqueeStrip({
  text = 'SALTY SISTERS',
  className = 'text-[var(--brand-orange-2)]',
  bgClassName = 'bg-[var(--brand-violet-1)]',
  repeat = 6,
}: MarqueeStripProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Two rows drift in clearly opposite directions as the user scrolls past:
  // the top (outline) row moves strongly left, the bottom (filled) row moves right.
  const xLeft = useTransform(scrollYProgress, [0, 1], ['25%', '-55%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-55%', '25%']);

  const line = Array.from({ length: repeat })
    .map(() => text)
    .join('  •  ');

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden py-8 md:py-12 ${bgClassName} select-none`}
      aria-hidden="true"
    >
      <motion.div
        style={{ x: xLeft }}
        className={`font-poster text-outline whitespace-nowrap leading-[0.95] text-[16vw] md:text-[9vw] ${className}`}
      >
        {line}
      </motion.div>
      <motion.div
        style={{ x: xRight }}
        className={`font-poster whitespace-nowrap leading-[0.95] text-[16vw] md:text-[9vw] ${className} opacity-90`}
      >
        {line}
      </motion.div>
    </div>
  );
}
