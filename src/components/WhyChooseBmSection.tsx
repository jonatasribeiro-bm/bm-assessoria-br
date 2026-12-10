import { Compass, Layers, Users } from 'lucide-react';
import CountUpStats, { type StatBoxItem } from './CountUpStats';
import { FadeUp } from './MotionPrimitives';

const whyStats: StatBoxItem[] = [
  { id: 'years', target: 14, prefix: '+', suffix: '', label: 'Anos de experiência' },
  { id: 'projects', target: 240, prefix: '+', suffix: '', label: 'Projetos realizados' },
  {
    id: 'spend',
    target: 100,
    prefix: '+',
    currencyPrefix: 'R$',
    suffix: 'M',
    label: 'Mais de R$ 100 milhões investidos em tráfego pago',
  },
];

const featureCards = [
  {
    icon: Layers,
    title: 'Marketing e vendas no mesmo plano',
    description:
      'Não paramos no post ou no anúncio: estruturamos o caminho até a venda.',
  },
  {
    icon: Compass,
    title: 'Estratégia sob medida',
    description:
      'Cada plano é construído a partir do diagnóstico do seu negócio.',
  },
  {
    icon: Users,
    title: 'Time especializado',
    description:
      'Conteúdo, vídeo, tráfego pago, Google e treinamento comercial no mesmo time.',
  },
];

export default function WhyChooseBmSection() {
  return (
    <section className="py-20 md:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        {/* Top Row: Title left + 3 counting stat boxes right */}
        <div className="grid grid-cols-1 lg:grid-cols-[36fr_64fr] gap-8 lg:gap-10 items-end mb-12 md:mb-16">
          <FadeUp>
            <h2 className="font-display font-extrabold text-[32px] md:text-[42px] leading-[1.1] text-[#C9CED6]">
              Por que escolher a <span className="text-white font-bold">BM</span>?
            </h2>
            <p className="text-white/75 text-base md:text-lg mt-3 leading-relaxed">
              Experiência e método para o seu negócio vender mais.
            </p>
          </FadeUp>

          <CountUpStats items={whyStats} />
        </div>

        {/* Bottom Row: Device mockup left (~55%, overlapping -80px left & scaled 115%) + 3 stacked cards right (~45%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 items-center">
          {/* Left column: edge-to-edge full width on mobile, larger overhang on desktop */}
          <div className="relative flex items-center justify-center -mx-4 md:-mx-8 lg:mx-0 lg:-ml-[80px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-white/15 blur-[80px]"
            />
            <div className="relative w-full lg:scale-[1.15] origin-center animate-float-device">
              <img
                src="/images/bm-dispositivos.webp"
                alt="Sites criados pela BM Assessoria em computador, tablet e celular"
                width={2244}
                height={1596}
                loading="lazy"
                className="w-full h-auto block relative z-10 select-none"
              />
            </div>
          </div>

          {/* Right column: 3 feature cards stacked */}
          <div className="space-y-4 relative z-10">
            {featureCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <FadeUp key={card.title} delay={index * 0.08}>
                  <article className="bg-[#303942] border border-white/[0.08] rounded-[16px] p-6 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="w-10 h-[2px] bg-white rounded-full mb-4"
                    />
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-[12px] bg-[#20262C] border border-white/12 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-white" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg md:text-xl font-display font-bold text-white leading-snug mb-1.5">
                          {card.title}
                        </h3>
                        <p className="text-white/75 text-[15px] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
