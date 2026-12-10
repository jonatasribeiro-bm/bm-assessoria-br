import { Link } from 'react-router-dom';
import { ArrowRight, Check, Headset, Sparkles, Store } from 'lucide-react';
import Seo from '../components/Seo';
import { FadeUp } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { products, services, type ProductItem } from '../data/site';

function renderProductCardIcon(icon: ProductItem['cardIcon'], accent: string) {
  switch (icon) {
    case 'headset':
      return <Headset className="w-6 h-6" style={{ color: accent }} strokeWidth={1.8} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6" style={{ color: accent }} strokeWidth={1.8} aria-hidden="true" />;
    case 'store':
      return <Store className="w-6 h-6" style={{ color: accent }} strokeWidth={1.8} aria-hidden="true" />;
  }
}

function ProductWordmark({ name, accent }: { name: string; accent: string }) {
  const spaceIdx = name.indexOf(' ');
  const firstWord = spaceIdx > 0 ? name.slice(0, spaceIdx) : name;
  const rest = spaceIdx > 0 ? name.slice(spaceIdx) : '';

  return (
    <h3 className="font-display font-extrabold text-[30px] sm:text-[32px] leading-[1.08] tracking-[-0.03em] text-white">
      <span style={{ color: accent }}>{firstWord}</span>
      {rest}
    </h3>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Nossos Serviços | Marketing e Vendas | BM Assessoria"
        description="Conheça os serviços da BM Assessoria: Tráfego Pago, Social Media, Conteúdo e Edição de Vídeo, Google, Time de Vendas e Social Selling e Identidade Visual."
        canonicalPath="/servicos"
      />

      <section className="pt-[128px] pb-16 md:pt-[156px] md:pb-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="eyebrow">SERVIÇOS</p>
            <h1 className="text-white">Nossos serviços</h1>
            <p className="text-white/75 text-lg md:text-[19px] leading-relaxed">
              Tudo o que a sua empresa precisa para se posicionar, atrair o cliente certo e
              vender todos os dias.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <FadeUp key={service.slug} delay={index * 0.08} className="h-full">
                <article className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col justify-between gap-6">
                  <div>
                    <div className="mb-6 min-h-[48px] flex items-center">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white mb-3">
                      {service.name}
                    </h2>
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

      {/* Products highlight section */}
      <section className="py-20 md:py-28 bg-black border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-3xl mb-12 md:mb-14">
            <p className="eyebrow mb-3">PRODUTOS BM</p>
            <h2 className="text-white mb-3">Conheça os produtos BM</h2>
            <p className="text-white/75 text-lg md:text-[19px] leading-relaxed">
              Soluções completas, prontas para o seu segmento.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {products.map((product, index) => (
              <FadeUp key={product.slug} delay={index * 0.08} className="h-full">
                <article
                  className="relative rounded-[18px] bg-[#303942] border h-full p-8 md:p-9 flex flex-col justify-between gap-7 overflow-hidden transition-all duration-200 hover:-translate-y-1"
                  style={{
                    borderColor: `${product.accent}55`,
                    boxShadow: `0 20px 50px -18px ${product.accent}35`,
                  }}
                >
                  {/* Product accent glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[75px] opacity-30"
                    style={{ background: product.accent }}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div
                        className="w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0 border"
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

                    <div className="min-h-[50px] md:min-h-[70px] flex items-center mb-3">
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
                                ? 'max-h-[34px] md:max-h-[42px]'
                                : 'max-h-[50px] md:max-h-[62px]'
                            } max-w-full w-auto object-contain object-left`}
                          />
                        </>
                      ) : (
                        <ProductWordmark name={product.name} accent={product.accent} />
                      )}
                    </div>

                    <p className="text-white/80 text-[16px] leading-relaxed pb-6 lg:min-h-[84px] border-b border-white/10">
                      {product.tagline}
                    </p>

                    <ul className="space-y-3.5 pt-6">
                      {product.cardHighlights.slice(0, 3).map((inc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[15px] text-white/90 leading-snug"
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
                      className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base min-h-[48px] px-5 rounded-[12px] transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      <span>Conhecer o produto</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
