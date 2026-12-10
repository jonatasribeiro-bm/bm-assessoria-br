import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { FadeUp } from './MotionPrimitives';

const founderHighlights = [
  '+14 anos de experiência em vendas',
  '+240 empresas atendidas',
  'Marketing e vendas no mesmo plano',
  'Atuação no Brasil e nos Estados Unidos',
];

export default function FounderSection() {
  return (
    <section
      aria-label="Quem está por trás da BM"
      className="relative overflow-hidden bg-[#20262C] text-white border-t border-white/10 lg:min-h-[720px]"
    >
      {/* Desktop (>=1024px): full-bleed wide background image aligned right center */}
      <img
        src="/assets/aistudio/jonatas-banner-wide_fffce697.webp"
        alt="Jonatas Ribeiro, fundador da BM Assessoria"
        width={1920}
        height={1080}
        loading="lazy"
        className="hidden lg:block absolute inset-0 w-full h-full object-cover object-[right_center] pointer-events-none select-none"
      />

      {/* Mobile & Tablet (<1024px): full-width 6:7 portrait on top */}
      <div className="lg:hidden relative">
        <img
          src="/assets/aistudio/jonatas-banner-mobile_38123686.webp"
          alt="Jonatas Ribeiro, fundador da BM Assessoria"
          width={1200}
          height={1400}
          loading="lazy"
          className="w-full aspect-[6/7] object-cover object-[center_top] block select-none"
        />
        <div
          aria-hidden="true"
          className="h-16 -mt-16 relative z-10 pointer-events-none bg-gradient-to-t from-[#20262C] via-[#20262C]/45 to-transparent"
        />
      </div>

      {/* Text Container: Left side on desktop, aligned with 1200px container */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full relative z-10 lg:min-h-[720px] lg:flex lg:items-center lg:justify-start">
        <div className="w-full lg:max-w-[540px] pt-2 pb-16 md:pb-20 lg:py-16">
          <FadeUp className="space-y-5">
            <div className="space-y-2">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                QUEM ESTÁ POR TRÁS DA BM
              </p>
              <h2 className="text-[34px] lg:text-[48px] font-display font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                Jonatas Ribeiro
              </h2>
              <p className="text-[18px] font-medium text-[#C9CED6]">
                Fundador da BM Assessoria
              </p>
            </div>

            <p className="text-white/80 text-[16px] md:text-[17px] leading-relaxed">
              Mais de 14 anos em vendas e mais de 240 empresas atendidas. Criei a BM para unir o
              que normalmente anda separado: marketing que gera demanda e um processo comercial que
              transforma essa demanda em venda.
            </p>

            <ul className="space-y-2.5 pt-1">
              {founderHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] md:text-[16px] text-white/90"
                >
                  <Check
                    className="w-5 h-5 text-white shrink-0 mt-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Quero falar com a BM</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
