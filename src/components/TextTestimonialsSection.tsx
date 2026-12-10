import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { textTestimonials } from '../data/site';
import { FadeUp } from './MotionPrimitives';

interface TextTestimonialsSectionProps {
  filterNames?: string[];
  showTopBorder?: boolean;
}

export default function TextTestimonialsSection({
  filterNames,
  showTopBorder = true,
}: TextTestimonialsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const orderedTestimonials = useMemo(() => {
    if (filterNames && filterNames.length > 0) {
      const byName = new Map(textTestimonials.map((item) => [item.name, item]));
      return filterNames
        .map((name) => byName.get(name))
        .filter((item): item is (typeof textTestimonials)[number] => Boolean(item));
    }
    const featured = textTestimonials.filter((item) => item.featured);
    const others = textTestimonials.filter((item) => !item.featured);
    return [...featured, ...others];
  }, [filterNames]);

  function scrollToCard(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, orderedTestimonials.length - 1));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
    setActiveIndex(clamped);
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function handleScroll() {
      if (!track) return;
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;

      const currentLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Infinity;

      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    }

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      className={`py-20 md:py-28 bg-[#20262C] text-white ${
        showTopBorder ? 'border-t border-white/10' : ''
      } overflow-hidden`}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <FadeUp className="mb-12">
          <p className="eyebrow mb-3">DEPOIMENTOS</p>
          <h2 className="text-[28px] md:text-[40px] font-display font-extrabold leading-[1.15] text-white max-w-3xl text-left">
            Confira o que{' '}
            <span className="text-[#9CA3AF]">empresários como você</span> dizem sobre a{' '}
            <span className="text-[#9CA3AF]">BM</span>:
          </h2>
        </FadeUp>

        {/* Horizontal slider: 2.5 square cards desktop (right fade on 3rd peeking card), 1 + peek mobile */}
        <div className="relative">
          {/* Right edge fade over the peeking card */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-24 lg:w-32 bg-gradient-to-l from-[#20262C] via-[#20262C]/75 to-transparent z-10"
          />

          {/* Left arrow appears after the first slide */}
          {activeIndex > 0 && (
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              aria-label="Depoimento anterior"
              className="hidden md:flex w-[52px] h-[52px] rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          {/* Right arrow vertically centered over peeking card */}
          {activeIndex < orderedTestimonials.length - 1 && (
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              aria-label="Próximo depoimento"
              className="hidden md:flex w-[52px] h-[52px] rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          {/* Track: 400px square cards desktop (2 full + 3rd peeking), 84vw max 360px square mobile */}
          <div
            ref={trackRef}
            className="flex gap-[20px] overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 pr-[16vw] md:pr-[740px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {orderedTestimonials.map((item, idx) => {
              const isActive = idx === activeIndex;

              return (
                <article
                  key={item.name}
                  className={`snap-start shrink-0 aspect-square w-[84vw] max-w-[360px] md:w-[400px] md:max-w-none rounded-[20px] p-[24px] md:p-[32px] flex flex-col justify-between gap-3 transition-colors duration-300 ${
                    isActive ? 'bg-white text-[#20262C]' : 'bg-[#303942] text-white'
                  }`}
                >
                  <div className="space-y-2.5 md:space-y-3 min-h-0">
                    {/* Highlight: UPPERCASE, 13px, weight 800, max 2 lines */}
                    <h3
                      className={`text-[13px] font-extrabold uppercase tracking-[0.02em] leading-[1.3] line-clamp-2 ${
                        isActive ? 'text-[#20262C]' : 'text-white'
                      }`}
                    >
                      {item.highlight}
                    </h3>

                    {/* Thin divider (1px, 15% opacity) */}
                    <div
                      className={`border-t ${
                        isActive ? 'border-[#20262C]/15' : 'border-white/15'
                      }`}
                    />

                    {/* Quote in quotes: 15px desktop / 14px mobile, weight 500, line-height 1.5 */}
                    <blockquote
                      className={`text-[14px] md:text-[15px] font-medium leading-[1.5] ${
                        isActive ? 'text-[#20262C]' : 'text-white'
                      }`}
                    >
                      “{item.quote}”
                    </blockquote>
                  </div>

                  {/* Author row pinned to bottom: 44px avatar + name 15px weight 700 + role 12px gray */}
                  <div className="flex items-center gap-3 pt-1 shrink-0">
                    <div
                      className={`w-[44px] h-[44px] rounded-full shrink-0 overflow-hidden flex items-center justify-center ring-2 bg-[#20262C] text-white ${
                        isActive ? 'ring-[#E5E7EB]' : 'ring-white'
                      }`}
                    >
                      {item.photo && !failedPhotos[item.name] ? (
                        <img
                          src={item.photo}
                          alt={`Foto de ${item.name}, cliente da BM Assessoria`}
                          width={44}
                          height={44}
                          loading="lazy"
                          onError={() =>
                            setFailedPhotos((prev) => ({ ...prev, [item.name]: true }))
                          }
                          className="w-full h-full object-cover object-[center_top]"
                        />
                      ) : (
                        <span className="font-display font-bold text-xs select-none">
                          {item.initials}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div
                        className={`font-bold text-[15px] leading-tight truncate ${
                          isActive ? 'text-[#20262C]' : 'text-white'
                        }`}
                      >
                        {item.name}
                      </div>
                      <div
                        className={`text-[12px] leading-tight mt-0.5 truncate ${
                          isActive ? 'text-[#6B7280]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {item.role}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Dots below on mobile */}
        <div
          className="flex md:hidden items-center justify-center gap-0.5 mt-6"
          role="tablist"
          aria-label="Selecionar depoimento"
        >
          {orderedTestimonials.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir para depoimento de ${item.name}`}
                onClick={() => scrollToCard(idx)}
                className="min-w-[32px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-full"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    isActive ? 'w-6 bg-white' : 'w-2.5 bg-white/30'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
