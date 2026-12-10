import { useMemo } from 'react';
import { clientLogos, type ClientLogoItem } from '../data/site';

interface ClientLogosMarqueeProps {
  filterIds?: string[];
  heading?: string;
}

function getLogoMaxHeightClass(shape: ClientLogoItem['shape']) {
  if (shape === 'square') {
    return 'h-[48px] md:h-[64px]';
  }
  return 'h-[42px] md:h-[56px]';
}

export default function ClientLogosMarquee({
  filterIds,
  heading = 'Empresas que já confiaram na BM',
}: ClientLogosMarqueeProps) {
  const logos = useMemo(() => {
    if (!filterIds || filterIds.length === 0) return clientLogos;
    const byId = new Map(clientLogos.map((logo) => [logo.id, logo]));
    return filterIds.map((id) => byId.get(id)).filter((l): l is ClientLogoItem => Boolean(l));
  }, [filterIds]);

  return (
    <section className="py-16 md:py-20 bg-white text-[#20262C] border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-10 text-center">
        <h2 className="text-[22px] md:text-[28px] font-display font-bold text-[#20262C]">
          {heading}
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="relative overflow-hidden marquee-pause-on-hover py-2">
          {/* White edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="animate-marquee-slow items-center">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={`${logo.id}-${index}`}
                className="shrink-0 mr-4 md:mr-5 bg-white border-0 rounded-[16px] px-[20px] md:px-[28px] py-[12px] md:py-[16px] h-[76px] md:h-[96px] flex items-center justify-center select-none"
              >
                <img
                  src={logo.src}
                  alt={index < logos.length ? logo.alt : ''}
                  aria-hidden={index >= logos.length}
                  width={logo.width}
                  height={logo.height}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className={`${getLogoMaxHeightClass(
                    logo.shape
                  )} w-auto object-contain opacity-100`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
