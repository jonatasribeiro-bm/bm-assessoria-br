import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { heroClientBadges, stats } from '../data/site';
import LeadForm from './LeadForm';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  function scrollToForm() {
    const target = document.getElementById('lead-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const textDelay = 0.3 + (heroClientBadges.length - 1) * 0.12 + 0.4;

  return (
    <section
      className="relative overflow-hidden pt-[108px] pb-20 md:pt-[132px] md:pb-24"
      style={{ clipPath: 'inset(0)' }}
    >
      {/* Fixed/parallax background layer compatible with iOS Safari via clip-path: inset(0) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
      >
        <picture className="block w-full h-full">
          <source
            media="(max-width: 767px)"
            srcSet="/images/hero-escritorio-bm-mobile.webp"
          />
          <img
            src="/images/hero-escritorio-bm.webp"
            alt="Escritório da BM Assessoria em Campo Grande"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </picture>

        {/* Mobile flat overlay 94% */}
        <div
          className="md:hidden absolute inset-0"
          style={{ backgroundColor: 'rgba(32, 38, 44, 0.94)' }}
        />

        {/* Desktop gradient overlay 95% left to 86% right */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(32, 38, 44, 0.95) 0%, rgba(32, 38, 44, 0.86) 100%)',
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <p className="eyebrow">ASSESSORIA DE MARKETING E VENDAS</p>

            <h1 className="text-white">
              Sua empresa precisa vender todos os dias.
            </h1>

            <p className="text-white/75 text-lg md:text-[19px] leading-relaxed max-w-xl">
              A BM estrutura o seu marketing e prepara o seu time para transformar atenção em
              venda.
            </p>

            {/* Client badges row */}
            <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-center gap-3 min-[380px]:gap-4 pt-1">
              <div className="flex flex-nowrap items-center shrink-0">
                {heroClientBadges.map((badge, idx) => (
                  <motion.div
                    key={badge.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.4, ease: 'easeOut', delay: 0.3 + idx * 0.12 }
                    }
                    className={`w-[38px] h-[38px] md:w-[44px] md:h-[44px] rounded-full bg-white ring-2 ring-[#20262C] shadow-[0_4px_14px_rgba(0,0,0,0.25)] inline-flex items-center justify-center shrink-0 overflow-hidden ${
                      idx > 0 ? '-ml-[12px]' : ''
                    }`}
                  >
                    <img
                      src={badge.src}
                      alt={badge.alt}
                      width={badge.width}
                      height={badge.height}
                      className={
                        badge.fullBleed
                          ? 'w-full h-full object-cover'
                          : 'w-[70%] h-[70%] object-contain'
                      }
                    />
                  </motion.div>
                ))}
              </div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.4, ease: 'easeOut', delay: textDelay }
                }
                className="text-[14px] font-semibold text-white"
              >
                +240 empresas já confiam na BM
              </motion.p>
            </div>

            {/* Mobile-only scroll CTA button before the form */}
            <div className="lg:hidden pt-2">
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full min-h-[48px] px-6 py-3 rounded-[12px] bg-white text-[#20262C] font-bold text-base inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-[#E6E8EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
              >
                <span>Agendar diagnóstico gratuito</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 mt-4 border-t border-white/12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[26px] md:text-[28px] font-display font-extrabold text-white tabular-nums leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Lead Form Card */}
          <div className="lg:col-span-5">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
