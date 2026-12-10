import Seo from '../components/Seo';
import HeroSection from '../components/HeroSection';
import ClientLogosMarquee from '../components/ClientLogosMarquee';
import MethodPath from '../components/MethodPath';
import FaqAccordion, { buildFaqJsonLd } from '../components/FaqAccordion';
import { FadeUp } from '../components/MotionPrimitives';
import TextTestimonialsSection from '../components/TextTestimonialsSection';
import { cases, homeFaq } from '../data/site';

export default function DiagnosticoPage() {
  const faqJsonLd = buildFaqJsonLd(homeFaq);
  const jsonLdList = [faqJsonLd];

  return (
    <>
      <Seo
        title="Diagnóstico Gratuito de Marketing e Vendas | BM Assessoria"
        description="Agende um diagnóstico gratuito de marketing e vendas com a equipe da BM Assessoria para descobrir o que falta para a sua empresa vender mais."
        canonicalPath="/diagnostico"
        noindex={true}
        jsonLd={jsonLdList}
      />

      {/* Hero identical to Início */}
      <HeroSection />

      {/* Client logos marquee */}
      <ClientLogosMarquee />

      {/* 3-step Método path */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-14">
            <p className="eyebrow mb-3">MÉTODO BM</p>
            <h2 className="text-white">
              Três frentes trabalhando juntas para a sua empresa vender.
            </h2>
          </FadeUp>

          <MethodPath />
        </div>
      </section>

      {/* 3 case cards (light section) */}
      <section className="py-20 md:py-28 bg-white text-[#20262C]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-12">
            <p className="eyebrow-light mb-3">CASES</p>
            <h2 className="text-[#20262C]">
              Resultados de quem já trabalha com a BM
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cases.map((item, index) => (
              <FadeUp key={item.id} delay={index * 0.08} className="h-full">
                <article className="h-full bg-[#F3F4F5] rounded-[16px] border border-[#20262C]/10 p-[28px] flex flex-col justify-between gap-6">
                  <div>
                    <div className="mb-6">
                      <img
                        src={item.logo}
                        alt={`Logo ${item.client}, cliente da BM Assessoria`}
                        width={140}
                        height={44}
                        loading="lazy"
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#20262C]/60 mb-2">
                      {item.segment}
                    </p>
                    <div className="text-[28px] md:text-[32px] font-display font-extrabold text-[#20262C] tabular-nums leading-tight mb-4">
                      {item.result}
                    </div>
                    <p className="text-[#20262C]/80 leading-relaxed text-[16px]">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="text-sm font-semibold text-[#20262C]/70 pt-4 border-t border-[#20262C]/10">
                    {item.client}
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Text Testimonials */}
      <TextTestimonialsSection />

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">DÚVIDAS FREQUENTES</p>
            <h2 className="text-white">Perguntas que mais recebemos</h2>
          </FadeUp>

          <div className="max-w-3xl">
            <FaqAccordion items={homeFaq} />
          </div>
        </div>
      </section>
    </>
  );
}
