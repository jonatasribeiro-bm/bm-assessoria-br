import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Check,
  Headset,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Users,
} from 'lucide-react';
import Seo from '../components/Seo';
import HeroSection from '../components/HeroSection';
import ClientLogosMarquee from '../components/ClientLogosMarquee';
import BrazilPresenceSection from '../components/BrazilPresenceSection';
import MethodPath from '../components/MethodPath';
import FaqAccordion, { buildFaqJsonLd } from '../components/FaqAccordion';
import { FadeUp } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import FounderSection from '../components/FounderSection';
import WhyChooseBmSection from '../components/WhyChooseBmSection';
import TextTestimonialsSection from '../components/TextTestimonialsSection';
import VideoTestimonialsSection from '../components/VideoTestimonialsSection';
import {
  contact,
  forWhoHome,
  homeFaq,
  products,
  services,
  siteMeta,
  type ProductItem,
} from '../data/site';

function renderProductCardIcon(icon: ProductItem['cardIcon'], accent: string) {
  switch (icon) {
    case 'headset':
      return <Headset className="w-6 h-6" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
    case 'store':
      return <Store className="w-6 h-6" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function renderForWhoIcon(icon: (typeof forWhoHome)[number]['icon']) {
  switch (icon) {
    case 'users':
      return <Users className="w-8 h-8 text-[#C8CBD2]" strokeWidth={1.6} aria-hidden="true" />;
    case 'target':
      return <Target className="w-8 h-8 text-[#C8CBD2]" strokeWidth={1.6} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="w-8 h-8 text-[#C8CBD2]" strokeWidth={1.6} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className="w-8 h-8 text-[#C8CBD2]" strokeWidth={1.6} aria-hidden="true" />;
  }
}

export default function HomePage() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: siteMeta.name,
    legalName: siteMeta.legalName,
    url: `${siteMeta.domain}/`,
    logo: siteMeta.logoUrl,
    telephone: `+${contact.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'R. Mal. Rondon, 2083, Sala 104, Centro',
      addressLocality: 'Campo Grande',
      addressRegion: 'MS',
      postalCode: '79002-204',
      addressCountry: 'BR',
    },
    openingHours: 'Mo-Fr 08:00-18:00',
    sameAs: [contact.instagram, contact.youtube],
  };

  const faqJsonLd = buildFaqJsonLd(homeFaq);
  const jsonLdList = [organizationJsonLd, faqJsonLd];

  return (
    <>
      <Seo
        title={siteMeta.defaultTitle}
        description={siteMeta.defaultDescription}
        canonicalPath="/"
        jsonLd={jsonLdList}
      />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Black strip marquee */}
      <div
        aria-hidden="true"
        className="w-full h-[56px] bg-black border-y border-white/10 flex items-center overflow-hidden"
      >
        <div className="animate-marquee items-center gap-6 text-white font-display font-bold text-sm uppercase tracking-[0.18em] whitespace-nowrap">
          {Array.from({ length: 12 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-6">
              <span>BM ASSESSORIA · MARKETING E VENDAS ·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Client logos */}
      <ClientLogosMarquee />

      {/* 3b. Onde a BM já atua */}
      <BrazilPresenceSection />

      {/* 4. Para quem é */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">PARA QUEM É</p>
            <h2 className="text-white">Feito para empresas que:</h2>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {forWhoHome.map((item, index) => (
              <FadeUp key={item.id} delay={index * 0.08} className="h-full">
                <div className="h-full card-silver-gradient-border p-[28px] flex flex-col justify-between gap-6">
                  <div className="w-[72px] h-[72px] rounded-full border border-white/[0.12] bg-[#20262C] flex items-center justify-center">
                    {renderForWhoIcon(item.icon)}
                  </div>
                  <p className="text-white/90 text-[17px] leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Método BM teaser */}
      <section className="py-20 md:py-28 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-14">
            <p className="eyebrow mb-3">MÉTODO BM</p>
            <h2 className="text-white">
              Três frentes trabalhando juntas para a sua empresa vender.
            </h2>
          </FadeUp>

          <MethodPath />

          <FadeUp delay={0.16} className="mt-12">
            <Link
              to="/diagnostico"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Agendar diagnóstico gratuito</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* 6. Serviços (#000000) */}
      <section className="py-20 md:py-28 bg-black border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-12">
            <p className="eyebrow mb-3">O QUE FAZEMOS</p>
            <h2 className="text-white">
              Tudo o que a sua empresa precisa para crescer no digital.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <FadeUp key={service.slug} delay={index * 0.08} className="h-full">
                <article className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col justify-between gap-6">
                  <div>
                    <div className="mb-6 min-h-[48px] flex items-center">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-2.5">
                      {service.name}
                    </h3>
                    <p className="text-white/70 leading-relaxed text-[16px]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={`/servicos/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-white/80 underline-offset-4 hover:underline py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
                    >
                      <span>Saiba mais</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Por que escolher a BM? */}
      <WhyChooseBmSection />

      {/* 8. Produtos */}
      <section className="py-20 md:py-28 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-12">
            <p className="eyebrow mb-3">PRODUTOS</p>
            <h2 className="text-white">
              Soluções pensadas para o momento da sua empresa.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {products.map((product, index) => {
              const spaceIdx = product.name.indexOf(' ');
              const firstWord = spaceIdx > 0 ? product.name.slice(0, spaceIdx) : product.name;
              const restName = spaceIdx > 0 ? product.name.slice(spaceIdx) : '';

              return (
                <FadeUp key={product.slug} delay={index * 0.08} className="h-full">
                  <article
                    className="relative h-full rounded-[16px] p-[28px] flex flex-col justify-between gap-6 border bg-[#303942] overflow-hidden transition-all duration-200 hover:-translate-y-1"
                    style={{
                      borderColor: `${product.accent}55`,
                      boxShadow: `0 18px 42px -18px ${product.accent}28`,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[70px] opacity-25"
                      style={{ background: product.accent }}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div
                          className="w-12 h-12 rounded-[12px] border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${product.accent}18`,
                            borderColor: `${product.accent}45`,
                          }}
                        >
                          {renderProductCardIcon(product.cardIcon, product.accent)}
                        </div>
                        {product.badge && (
                          <span
                            className="text-xs font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full whitespace-nowrap border"
                            style={{
                              color: product.accent,
                              backgroundColor: `${product.accent}1A`,
                              borderColor: `${product.accent}55`,
                            }}
                          >
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <div className="min-h-[50px] md:min-h-[62px] flex items-center mb-2">
                        {product.logoWhite ? (
                          <>
                            <h3 className="sr-only">{product.name}</h3>
                            <img
                              src={product.logoWhite}
                              alt={product.logoAlt ?? product.name}
                              width={product.logoWidth ?? 1213}
                              height={product.logoHeight ?? 195}
                              loading="lazy"
                              className={`${
                                product.slug === 'secretaria-lucrativa'
                                  ? 'max-h-[32px] md:max-h-[40px]'
                                  : 'max-h-[50px] md:max-h-[62px]'
                              } max-w-full w-auto object-contain object-left`}
                            />
                          </>
                        ) : (
                          <h3 className="text-2xl font-display font-extrabold text-white leading-tight">
                            <span style={{ color: product.accent }}>{firstWord}</span>
                            {restName}
                          </h3>
                        )}
                      </div>
                      <p className="text-white/75 text-[15px] leading-relaxed pb-6 lg:min-h-[72px] border-b border-white/10">
                        {product.tagline}
                      </p>
                      <ul className="space-y-3 pt-6">
                        {product.cardHighlights.map((inc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[15px] text-white/85"
                          >
                            <span
                              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                              style={{ backgroundColor: `${product.accent}24` }}
                            >
                              <Check
                                className="w-3.5 h-3.5"
                                style={{ color: product.accent }}
                                aria-hidden="true"
                              />
                            </span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative pt-4">
                      <Link
                        to={`/produtos/${product.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-sm min-h-[48px] px-5 rounded-[12px] transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        <span>Conhecer o produto</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>

          <FadeUp delay={0.16} className="mt-10">
            <Link
              to="/produtos"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Ver todos os produtos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* 8. Quem está por trás da BM */}
      <FounderSection />

      {/* 9. Text Testimonials */}
      <TextTestimonialsSection />

      {/* 9c. Video Testimonials */}
      <VideoTestimonialsSection />

      {/* 11. FAQ */}
      <section className="py-20 md:py-28 border-t border-white/10">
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
