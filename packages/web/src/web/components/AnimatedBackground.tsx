import { motion } from 'motion/react';

type Variant = 'warm' | 'violet' | 'mixed' | 'sage';

interface Blob {
  className: string;
  size: string;
  pos: string;
  anim: { x: number[]; y: number[]; scale: number[] };
  duration: number;
}

const PALETTES: Record<Variant, string[]> = {
  // soft brand tints — kept low-opacity so text stays readable
  warm: [
    'bg-[var(--brand-orange-2)]/25',
    'bg-[var(--brand-orange-4)]/20',
    'bg-[var(--brand-violet-5)]/15',
  ],
  violet: [
    'bg-[var(--brand-violet-4)]/25',
    'bg-[var(--brand-violet-5)]/20',
    'bg-[var(--brand-orange-2)]/12',
  ],
  mixed: [
    'bg-[var(--brand-orange-2)]/22',
    'bg-[var(--brand-violet-4)]/20',
    'bg-[var(--brand-orange-4)]/18',
  ],
  sage: [
    'bg-sage-300/40',
    'bg-sage-400/30',
    'bg-sand-300/40',
  ],
};

/**
 * Slow, floating, blurred colour blobs that drift behind a section to give it a
 * living, "flowing" feel. Purely decorative and non-interactive. Sits above the
 * section's solid background colour but below its content (needs the section to
 * be `relative overflow-hidden` and the content to be `relative z-10`).
 */
export default function AnimatedBackground({
  variant = 'warm',
  className = '',
}: {
  variant?: Variant;
  className?: string;
}) {
  const colors = PALETTES[variant];

  const blobs: Blob[] = [
    {
      className: colors[0],
      size: 'w-[46vw] h-[46vw] max-w-[640px] max-h-[640px]',
      pos: '-top-[12%] -left-[8%]',
      anim: { x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.12, 0.95, 1] },
      duration: 22,
    },
    {
      className: colors[1],
      size: 'w-[40vw] h-[40vw] max-w-[560px] max-h-[560px]',
      pos: 'top-[20%] -right-[10%]',
      anim: { x: [0, -50, 30, 0], y: [0, 60, -30, 0], scale: [1, 0.9, 1.15, 1] },
      duration: 26,
    },
    {
      className: colors[2],
      size: 'w-[38vw] h-[38vw] max-w-[520px] max-h-[520px]',
      pos: '-bottom-[15%] left-[25%]',
      anim: { x: [0, 40, -40, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.92, 1] },
      duration: 30,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.className} ${b.size} ${b.pos}`}
          animate={b.anim}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
        />
      ))}
    </div>
  );
}
