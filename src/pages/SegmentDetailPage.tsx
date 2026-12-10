import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { FadeUp } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { cases, segments, services } from '../data/site';
import NotFoundPage from './NotFoundPage';

export default function SegmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const segment = segments.find((item) => item.slug === slug);

  if (!segment) {
    return <NotFoundPage />;
  }

  const recommended = services.filter((s) => segment.recommendedServices.includes(s.slug));
  const segmentCases = cases.filter((c) => c.segmentSlug === segment.slug);

  return (
    <>
      <Seo
        title={`Marketing e Vendas para ${segment.name} | BM Assessoria`}
        description={`Soluções da BM Assessoria para ${segment.name}: estratégia, conteúdo, tráfego pago e treinamento comercial.`}
        canonicalPath={`/segmentos/${segment.slug}`}
      />

      {/* Hero */}
      <section className="pt-[128px] pb-16 md:pt-[156px] md:pb-24 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="eyebrow">SEGMENTO</p>
            <h1 className="text-white">{segment.name}</h1>
            <div className="space-y-3 text-lg text-white/75 leading-relaxed">
              <p>{segment.pain}</p>
              <p className="text-white font-medium">{segment.promise}</p>
            </div>

            <div className="pt-2">
              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Agendar diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended services */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">ESTRUTURA RECOMENDADA</p>
            <h2 className="text-white">Serviços recomendados para {segment.name}</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommended.map((service, index) => (
              <FadeUp key={service.slug} delay={index * 0.08} className="h-full">
                <article className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col justify-between gap-6">
                  <div>
                    <div className="mb-5 min-h-[48px] flex items-center">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-2">
                      {service.name}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/servicos/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:underline underline-offset-4 py-1"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Segment cases */}
      <section className="py-20 md:py-28 bg-white text-[#20262C]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow-light mb-3">CASES DO SEGMENTO</p>
            <h2 className="text-[#20262C]">Resultados em {segment.name}</h2>
          </FadeUp>

          {segmentCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {segmentCases.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#F3F4F5] rounded-[16px] border border-[#20262C]/10 p-[28px] flex flex-col justify-between gap-6"
                >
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
                    <div className="text-2xl font-display font-extrabold text-[#20262C] tabular-nums mb-3">
                      {item.result}
                    </div>
                    <p className="text-[#20262C]/80 leading-relaxed">“{item.quote}”</p>
                  </div>
                  <div className="text-sm font-semibold text-[#20262C]/70 pt-4 border-t border-[#20262C]/10">
                    {item.client}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-[#F3F4F5] rounded-[16px] border border-[#20262C]/10 p-[28px] max-w-2xl">
              <p className="text-[#20262C]/80">
                [CASES DO SEGMENTO {segment.name.toUpperCase()}]
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
