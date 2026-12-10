import { useEffect, useRef, useState } from 'react';

export interface StatBoxItem {
  id: string;
  target: number;
  prefix: string;
  currencyPrefix?: string;
  suffix: string;
  label: string;
}

interface CountUpStatsProps {
  items: StatBoxItem[];
  className?: string;
  threshold?: number;
}

export default function CountUpStats({
  items,
  className = '',
  threshold = 0.4,
}: CountUpStatsProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(() => items.map((s) => s.target));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts(items.map((s) => s.target));
      return;
    }

    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Reset post-hydration so numbers animate cleanly from 0 -> target on scroll into view
    setCounts(items.map(() => 0));

    let hasTriggered = false;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (!isIntersecting || hasTriggered) return;
        hasTriggered = true;
        observer.disconnect();

        const duration = 2000;
        const startTime = performance.now();

        function tick(now: number) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(items.map((s) => Math.round(eased * s.target)));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        }

        rafId = requestAnimationFrame(tick);
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [items, threshold]);

  return (
    <div
      ref={statsRef}
      className={`flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 ${className}`}
    >
      {items.map((stat, idx) => (
        <div
          key={stat.id}
          className="shrink-0 min-w-[200px] sm:min-w-0 snap-start bg-[#303942] border border-white/[0.08] rounded-[12px] p-5 flex flex-col justify-between overflow-hidden"
        >
          <div className="font-display font-extrabold text-[clamp(36px,3.6vw,56px)] leading-none tracking-[-0.03em] text-white tabular-nums whitespace-nowrap flex items-start">
            <span>{stat.prefix}</span>
            {stat.currencyPrefix && (
              <span className="text-[20px] sm:text-[24px] font-bold leading-none mt-1 mr-1 text-white/95">
                {stat.currencyPrefix}
              </span>
            )}
            <span>{`${counts[idx] ?? stat.target}${stat.suffix}`}</span>
          </div>
          <div className="text-[13px] md:text-[14px] text-white/75 mt-3 leading-snug">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
