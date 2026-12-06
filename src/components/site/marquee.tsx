import { cn } from '@/lib/utils';

/**
 * Continuous marquee. 28s loop per the motion spec; duplicated track so the
 * translate can wrap seamlessly. Pauses on hover and respects reduced motion.
 */
export function Marquee({
  items,
  className,
  reverse = false,
  separator = '✳',
  ariaLabel,
}: {
  items: readonly string[];
  className?: string;
  reverse?: boolean;
  separator?: string;
  ariaLabel?: string;
}) {
  const track = [...items, ...items];
  return (
    <div
      className={cn('relative overflow-hidden border-y border-white/15 bg-void py-3', className)}
      role="group"
      aria-label={ariaLabel ?? 'Ticker'}
    >
      <div className={reverse ? 'gz-marquee-reverse' : 'gz-marquee'} aria-hidden="true">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {track.map((item, i) => (
              <span
                key={`${dup}-${i}`}
                className="flex items-center whitespace-nowrap px-5 font-mono text-[11px] uppercase tracking-[0.22em] text-industrial"
              >
                {item}
                <span className="ml-5 text-acid">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
