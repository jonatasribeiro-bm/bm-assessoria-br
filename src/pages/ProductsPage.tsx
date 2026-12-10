import { Link } from 'react-router-dom';
import { ArrowRight, Check, Headset, Sparkles, Store } from 'lucide-react';
import Seo from '../components/Seo';
import { FadeUp } from '../components/MotionPrimitives';
import { products, type ProductItem } from '../data/site';

function renderProductCardIcon(icon: ProductItem['cardIcon'], accent: string) {
  switch (icon) {
    case 'headset':
      return <Headset className="w-7 h-7" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-7 h-7" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
    case 'store':
      return <Store className="w-7 h-7" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function ProductWordmark({ name, accent }: { name: string; accent: string }) {
  const spaceIdx = name.indexOf(' ');
  const firstWord = spaceIdx > 0 ? name.slice(0, spaceIdx) : name;
  const rest = spaceIdx > 0 ? name.slice(spaceIdx) : '';

  return (
    <h2 className="text-2xl font-display font-extrabold text-white leading-tight">
      <span style={{ color: accent }}>{firstWord}</span>
      {rest}
    </h2>
  );
}

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="Produtos | BM Assessoria de Marketing e Vendas"
        description="Conheça os produtos da BM Assessoria: Secretária Lucrativa, Consultório 5 Estrelas e Vitrine Lucrativa."
        canonicalPath="/produtos"
      />

      <section className="pt-[128px] pb-16 md:pt-[156px] md:pb-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="eyebrow">PRODUTOS</p>
            <h1 className="text-white">Produtos BM Assessoria</h1>
            <p className="text-white/75 text-lg md:text-[19px] leading-relaxed">
              Soluções desenhadas para o momento e o segmento da sua empresa, do atendimento ao
              posicionamento completo.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {products.map((product, index) => (
              <FadeUp key={product.slug} delay={index * 0.08} className="h-full">
                <article
                  className="relative h-full rounded-[16px] p-[28px] flex flex-col justify-between gap-6 border bg-[#303942] overflow-hidden transition-all duration-200 hover:-translate-y-1"
                  style={{
                    borderColor: `${product.accent}55`,
                    boxShadow: `0 18px 42px -18px ${product.accent}30`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full blur-[70px] opacity-25"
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
                          <h2 className="sr-only">{product.name}</h2>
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
                        <ProductWordmark name={product.name} accent={product.accent} />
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
            ))}
          </div>

          <FadeUp delay={0.16} className="mt-16">
            <div className="bg-[#303942] rounded-[16px] border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                  Não sabe qual escolher?
                </h2>
                <p className="text-white/75 text-base md:text-lg">
                  Agende um diagnóstico gratuito e nossa equipe indica a estrutura ideal para a sua
                  operação.
                </p>
              </div>
              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Agendar diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
