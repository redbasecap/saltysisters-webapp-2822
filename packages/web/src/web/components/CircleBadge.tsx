interface CircleBadgeProps {
  text?: string;
  size?: number;
  /** tailwind text color class for the rotating text */
  textClassName?: string;
  /** content in the middle */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Rotating circular text badge (SVG textPath). Slow continuous spin,
 * respects prefers-reduced-motion via the .animate-spin-slow rule.
 */
export default function CircleBadge({
  text = 'SALTY SISTERS • GANZ FRAU • GANZ FREI • ',
  size = 140,
  textClassName = 'fill-[var(--brand-violet-1)]',
  children,
  className = '',
}: CircleBadgeProps) {
  const id = `circle-${text.length}-${size}`;
  const r = 42;
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-spin-slow absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id={id}
            d={`M 50,50 m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`}
          />
        </defs>
        <text
          className={`${textClassName} font-heading`}
          style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.5px' }}
        >
          <textPath href={`#${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="relative z-10 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
