import { useMemo } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  CalendarCheck,
  Check,
  CheckCheck,
  Clock,
  Globe,
  Headset,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Sparkles,
  Star,
  Store,
  Users,
  Video,
  X,
} from 'lucide-react';
import { FaInstagram, FaMeta, FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import FaqAccordion, { buildFaqJsonLd } from '../components/FaqAccordion';
import { FadeUp } from '../components/MotionPrimitives';
import TextTestimonialsSection from '../components/TextTestimonialsSection';
import ClientLogosMarquee from '../components/ClientLogosMarquee';
import {
  FacebookBlueIcon,
  GoogleAdsIcon,
  GoogleBusinessProfileIcon,
  InstagramGradientIcon,
} from '../components/ServiceIcon';
import {
  clientLogos,
  contact,
  heroClientBadges,
  products,
  type ProductIncludedIconKey,
} from '../data/site';
import NotFoundPage from './NotFoundPage';

function renderIncludedIcon(icon: ProductIncludedIconKey, accent: string) {
  switch (icon) {
    case 'message-circle':
      return (
        <MessageCircle className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'calendar-check':
      return (
        <CalendarCheck className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'users':
      return (
        <Users className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'brain':
      return (
        <Brain className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'map':
      return (
        <MapIcon className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'google-business':
      return <GoogleBusinessProfileIcon className="w-10 h-10 shrink-0" />;
    case 'search':
      return (
        <Search className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'instagram':
      return <InstagramGradientIcon className="w-10 h-10 shrink-0" />;
    case 'video':
      return (
        <Video className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'globe':
      return (
        <Globe className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'meta-google-ads':
      return (
        <div className="inline-flex items-center gap-3" aria-hidden="true">
          <FaMeta className="w-8 h-8 text-[#0866FF] shrink-0" />
          <GoogleAdsIcon className="w-8 h-8 shrink-0" />
        </div>
      );
    case 'headset':
      return (
        <Headset className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'sparkles':
      return (
        <Sparkles className="w-8 h-8" style={{ color: accent }} strokeWidth={1.75} aria-hidden="true" />
      );
    case 'instagram-facebook':
      return (
        <div className="inline-flex items-center gap-3" aria-hidden="true">
          <InstagramGradientIcon className="w-8 h-8 shrink-0" />
          <FacebookBlueIcon className="w-8 h-8 shrink-0" />
        </div>
      );
  }
}

function getBentoSpanClass(slug: string, index: number): string {
  if (slug === 'secretaria-lucrativa') {
    if (index === 0 || index === 3) return 'lg:col-span-2';
    return '';
  }
  if (slug === 'consultorio-5-estrelas') {
    if (index === 0 || index === 6) return 'lg:col-span-2';
    if (index === 8) return 'md:col-span-2 lg:col-span-2';
    return '';
  }
  if (slug === 'vitrine-lucrativa') {
    if (index === 2) return 'md:col-span-2';
    return '';
  }
  return '';
}

function HeroProductMockup({ slug, accent }: { slug: string; accent: string }) {
  if (slug === 'secretaria-lucrativa') {
    return (
      <div className="relative mx-auto max-w-[380px] animate-float-gentle">
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-[36px] blur-3xl opacity-30 pointer-events-none"
          style={{ background: accent }}
        />

        {/* Phone Frame */}
        <div className="relative rounded-[28px] bg-[#14181D] border border-white/15 p-3 shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
          {/* Chat header */}
          <div className="bg-[#20262C] rounded-t-[20px] px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs text-[#20262C] shrink-0"
                style={{ backgroundColor: accent }}
              >
                AT
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">Atendimento Clínica</div>
                <div className="text-[11px] text-[#22C55E] font-medium">online agora</div>
              </div>
            </div>
            <FaWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
          </div>

          {/* Messages */}
          <div className="bg-[#181D22] rounded-b-[20px] p-4 space-y-3">
            {/* Incoming */}
            <div className="max-w-[82%] bg-[#28313A] text-white/95 rounded-[14px] rounded-tl-[4px] px-3.5 py-2.5 text-[13px] leading-snug shadow-sm">
              Olá! Quanto custa a consulta?
              <div className="text-[10px] text-white/45 text-right mt-1">14:12</div>
            </div>

            {/* Outgoing */}
            <div className="ml-auto max-w-[88%] bg-[#20382C] border border-[#25D366]/25 text-white rounded-[14px] rounded-tr-[4px] px-3.5 py-2.5 text-[13px] leading-snug shadow-sm">
              Oi! Tudo bem? Na avaliação definimos o plano ideal para você e explicamos todos os detalhes. Tenho horário terça às 15h ou quinta às 10h. Qual prefere?
              <div className="flex items-center justify-end gap-1 text-[10px] text-white/55 mt-1">
                <span>14:13</span>
                <CheckCheck className="w-3.5 h-3.5 text-[#5EC4B6]" aria-hidden="true" />
              </div>
            </div>

            {/* Incoming reply */}
            <div className="max-w-[72%] bg-[#28313A] text-white/95 rounded-[14px] rounded-tl-[4px] px-3.5 py-2.5 text-[13px] leading-snug shadow-sm">
              Pode ser às 15h!
              <div className="text-[10px] text-white/45 text-right mt-1">14:14</div>
            </div>

            {/* Confirmation */}
            <div className="pt-1 flex justify-end">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#22C55E] text-[#09150D] font-bold text-xs px-3.5 py-1.5 shadow-lg">
                <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Agendado ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'consultorio-5-estrelas') {
    return (
      <div className="relative mx-auto max-w-[440px] animate-float-gentle">
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-[36px] blur-3xl opacity-25 pointer-events-none"
          style={{ background: accent }}
        />

        <div className="relative space-y-4">
          {/* Google Maps Business Card */}
          <div className="rounded-[20px] bg-[#181D22] border border-white/15 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/60 mb-1">
                  <MapPin className="w-3.5 h-3.5" style={{ color: accent }} aria-hidden="true" />
                  <span>Google Maps</span>
                </div>
                <div className="font-display font-bold text-lg text-white">
                  Dr(a). · Especialidade
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-sm font-bold text-white tabular-nums">5,0</span>
                  <div className="flex items-center gap-0.5 text-[#FBBF24]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-white/55">(128 avaliações)</span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#22C55E] bg-[#22C55E]/15 border border-[#22C55E]/30 px-2.5 py-1 rounded-full shrink-0">
                Aberto agora
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
              {[
                { label: 'Ligar', icon: Phone },
                { label: 'Rotas', icon: Navigation },
                { label: 'Site', icon: Globe },
              ].map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-[10px] bg-[#252D35] border border-white/10 py-2 px-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-white/90"
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: accent }} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instagram + Stories Magnetico overlapping card */}
          <div className="md:ml-10 rounded-[20px] bg-[#303942] border border-white/15 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="w-12 h-12 rounded-full p-[2.5px] shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${accent}, #FFFFFF)`,
                  boxShadow: `0 0 18px ${accent}55`,
                }}
              >
                <div className="w-full h-full rounded-full bg-[#20262C] flex items-center justify-center">
                  <FaInstagram className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-display font-bold text-white truncate">
                  @seuconsultorio
                </div>
                <div className="text-xs text-white/70 truncate">
                  Autoridade, vídeos e Stories Magnético
                </div>
              </div>
            </div>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full shrink-0 border"
              style={{
                color: accent,
                backgroundColor: `${accent}18`,
                borderColor: `${accent}45`,
              }}
            >
              5 Estrelas
            </span>
          </div>
        </div>
      </div>
    );
  }

  // vitrine-lucrativa
  return (
    <div className="relative mx-auto max-w-[440px] animate-float-gentle">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[36px] blur-3xl opacity-25 pointer-events-none"
        style={{ background: accent }}
      />

      <div className="relative space-y-4">
        {/* Storefront + 3x2 Instagram Product Grid */}
        <div className="rounded-[22px] bg-[#181D22] border border-white/15 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${accent}20`, border: `1px solid ${accent}45` }}
              >
                <Store className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
              </div>
              <div>
                <div className="font-display font-bold text-base text-white leading-tight">
                  Sua Loja no Centro
                </div>
                <div className="text-xs text-white/65 mt-0.5">
                  Google Maps · Instagram · Tráfego Local
                </div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#FBBF24]">★ 4,9</span>
          </div>

          {/* 3x2 Instagram Posts Grid */}
          <div className="grid grid-cols-3 gap-2 pt-4">
            {[
              { tag: 'Novidade', bg: 'from-[#F2B544]/35 to-[#303942]' },
              { tag: 'Oferta', bg: 'from-[#5EC4B6]/30 to-[#303942]' },
              { tag: 'Loja física', bg: 'from-[#E8B4A0]/30 to-[#303942]' },
              { tag: 'Coleção', bg: 'from-white/15 to-[#303942]' },
              { tag: 'Reels', bg: 'from-[#F2B544]/25 to-[#303942]' },
              { tag: 'Catálogo', bg: 'from-[#5EC4B6]/25 to-[#303942]' },
            ].map((tile) => (
              <div
                key={tile.tag}
                className={`aspect-square rounded-[10px] bg-gradient-to-br ${tile.bg} border border-white/10 p-2 flex flex-col justify-between`}
              >
                <span className="w-4 h-4 rounded-full bg-white/15 block" aria-hidden="true" />
                <span className="text-[11px] font-semibold text-white/90 leading-tight">
                  {tile.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Notification Ping */}
        <div className="md:ml-8 rounded-[16px] bg-[#303942] border border-white/15 px-4 py-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/45 flex items-center justify-center shrink-0">
            <FaWhatsapp className="w-5 h-5 text-[#25D366]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#25D366]">
              Nova mensagem
            </div>
            <div className="text-sm font-medium text-white truncate">
              “Vi o anúncio, ainda tem disponível na loja?”
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionDivider({
  iconSrc,
  iconWidth = 553,
  iconHeight = 609,
  bgClass = 'bg-[#20262C]',
}: {
  iconSrc: string;
  iconWidth?: number;
  iconHeight?: number;
  bgClass?: string;
}) {
  return (
    <div aria-hidden="true" className={`w-full ${bgClass}`}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/[0.08]" />
        <img
          src={iconSrc}
          alt=""
          width={iconWidth}
          height={iconHeight}
          loading="lazy"
          className="hidden sm:block w-5 h-5 object-contain opacity-35 shrink-0 select-none pointer-events-none"
        />
        <div className="h-px flex-1 bg-white/[0.08]" />
      </div>
    </div>
  );
}

function EyebrowLabel({
  label,
  accent,
  iconSrc,
  iconWidth = 553,
  iconHeight = 609,
  className = '',
}: {
  label: string;
  accent: string;
  iconSrc?: string;
  iconWidth?: number;
  iconHeight?: number;
  className?: string;
}) {
  return (
    <p
      className={`eyebrow ${iconSrc ? 'inline-flex items-center gap-2' : ''} ${className}`}
      style={{ color: accent }}
    >
      {iconSrc && (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={iconWidth}
          height={iconHeight}
          className="w-4 h-4 object-contain opacity-90 shrink-0"
        />
      )}
      <span>{label}</span>
    </p>
  );
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { search } = useLocation();
  const product = products.find((item) => item.slug === slug);

  const retailClients = useMemo(() => {
    if (!product?.marqueeClientIds || product.marqueeClientIds.length === 0) {
      return [];
    }
    const byId = new Map(clientLogos.map((logo) => [logo.id, logo]));
    return product.marqueeClientIds
      .map((id) => byId.get(id))
      .filter((logo): logo is (typeof clientLogos)[number] => Boolean(logo));
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const params = new URLSearchParams(search);
  const utmSource = params.get('utm_source')?.trim();
  const baseWhatsappMsg = `Olá! Quero saber mais sobre o ${product.name}.`;
  const whatsappMessage = utmSource
    ? `${baseWhatsappMsg} (origem: ${utmSource})`
    : baseWhatsappMsg;

  const productWhatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const faqJsonLd = buildFaqJsonLd(product.faq);
  const hasTestimonials = product.testimonialNames.length > 0;
  const hasProductIcon = Boolean(product.iconWhite);
  const faviconBySlug: Record<string, { icon: string; apple: string }> = {
    'consultorio-5-estrelas': {
      icon: '/images/produtos/consultorio-5-estrelas/favicon-consultorio-64.png',
      apple: '/images/produtos/consultorio-5-estrelas/favicon-consultorio-180.png',
    },
    'vitrine-lucrativa': {
      icon: '/images/produtos/vitrine-lucrativa/favicon-vitrine-64.png',
      apple: '/images/produtos/vitrine-lucrativa/favicon-vitrine-180.png',
    },
  };
  const productFavicon = faviconBySlug[product.slug];

  return (
    <>
      <Seo
        title={`${product.name} | BM Assessoria`}
        description={product.subtitle}
        canonicalPath={`/produtos/${product.slug}`}
        ogImage={product.ogImage}
        favicon={productFavicon?.icon}
        appleTouchIcon={productFavicon?.apple}
        jsonLd={faqJsonLd}
      />

      {/* a + b) Hero (above the fold, ~90vh desktop, two columns) */}
      <section className="relative overflow-hidden bg-[#20262C] pt-[112px] pb-16 md:pt-[132px] md:pb-24 lg:min-h-[90vh] flex items-center border-b border-white/10">
        {/* Subtle radial accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[640px] rounded-full blur-[120px] opacity-20"
          style={{ background: product.accent }}
        />

        {/* Faint background grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          }}
        />

        <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left column */}
            <div className="lg:col-span-6 space-y-6 relative z-10">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] border"
                  style={{
                    color: product.accent,
                    backgroundColor: `${product.accent}1A`,
                    borderColor: `${product.accent}4D`,
                  }}
                >
                  {product.eyebrow}
                </span>

                {product.badge && (
                  <span className="text-xs font-bold uppercase tracking-[0.14em] bg-white text-[#20262C] px-3 py-1.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>

              {product.logoWhite ? (
                <div className={hasProductIcon ? 'mb-[28px]' : undefined}>
                  <img
                    src={product.logoWhite}
                    alt={product.logoAlt ?? product.name}
                    width={product.logoWidth ?? 1213}
                    height={product.logoHeight ?? 195}
                    className={`${
                      hasProductIcon ? 'max-h-[64px] md:max-h-[90px]' : 'max-h-[40px] md:max-h-[56px]'
                    } max-w-full w-auto object-contain object-left`}
                  />
                  <h1 className="sr-only">{product.name}</h1>
                </div>
              ) : (
                <h1 className="text-[36px] md:text-[56px] font-display font-extrabold leading-[1.05] text-white">
                  {product.name}
                </h1>
              )}

              <p className="text-white/80 text-lg md:text-[20px] leading-relaxed max-w-xl">
                {product.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={productWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Quero saber mais</span>
                </a>

                <Link
                  to="/diagnostico"
                  className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <span>Fazer diagnóstico</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Trust line: 7-client icon stack + "+240 empresas já confiam na BM" */}
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-center gap-3 min-[380px]:gap-4 pt-2">
                <div className="flex flex-nowrap items-center shrink-0">
                  {heroClientBadges.map((badge, idx) => (
                    <div
                      key={badge.id}
                      className={`w-[36px] h-[36px] md:w-[40px] md:h-[40px] rounded-full bg-white ring-2 ring-[#20262C] shadow-[0_4px_14px_rgba(0,0,0,0.25)] inline-flex items-center justify-center shrink-0 overflow-hidden ${
                        idx > 0 ? '-ml-[10px]' : ''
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
                    </div>
                  ))}
                </div>
                <p className="text-[14px] font-semibold text-white/90">
                  +240 empresas já confiam na BM
                </p>
              </div>
            </div>

            {/* Right column: Custom HTML/CSS product mockup */}
            <div className="lg:col-span-6 relative">
              {product.iconWhite && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                >
                  <div
                    className="absolute w-[340px] h-[340px] lg:w-[560px] lg:h-[560px] rounded-full blur-[110px] opacity-[0.18]"
                    style={{ background: product.accent }}
                  />
                  <img
                    src={product.iconWhite}
                    alt=""
                    width={product.iconWidth ?? 553}
                    height={product.iconHeight ?? 609}
                    className="relative w-[360px] lg:w-[720px] max-w-none h-auto opacity-[0.05] animate-c5e-hero-rotate"
                  />
                </div>
              )}

              <div className="relative z-10">
                <HeroProductMockup slug={product.slug} accent={product.accent} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* c) Client logos marquee right below hero */}
      <ClientLogosMarquee heading="Empresas que já confiaram na BM" />

      {/* d) Você se identifica? (4 pain cards) */}
      <section className="py-[72px] md:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <EyebrowLabel
              label="CENÁRIO ATUAL"
              accent={product.accent}
              iconSrc={product.iconWhite}
              iconWidth={product.iconWidth}
              iconHeight={product.iconHeight}
              className="mb-3"
            />
            <h2 className="text-white">Você se identifica?</h2>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.pains.map((pain, idx) => (
              <FadeUp key={idx} delay={idx * 0.06} className="h-full">
                <div className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:border-white/20">
                  <div
                    className="w-11 h-11 rounded-[12px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${product.accent}18`,
                      borderColor: `${product.accent}40`,
                    }}
                  >
                    <X className="w-5 h-5" style={{ color: product.accent }} aria-hidden="true" />
                  </div>
                  <p className="text-white/90 text-[17px] leading-relaxed font-medium">{pain}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-black"
        />
      )}

      {/* e) A solução (Split layout: text left + highlighted box right) */}
      <section
        className={`py-[72px] md:py-[120px] ${
          hasProductIcon ? '' : 'border-t border-white/10'
        } bg-black`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <FadeUp className="lg:col-span-6 space-y-5">
              <EyebrowLabel
                label="A SOLUÇÃO"
                accent={product.accent}
                iconSrc={product.iconWhite}
                iconWidth={product.iconWidth}
                iconHeight={product.iconHeight}
              />
              <h2 className="text-white">Como o {product.name} resolve isso</h2>
              <p className="text-white/80 text-lg md:text-[19px] leading-relaxed">
                {product.solution}
              </p>
            </FadeUp>

            <FadeUp delay={0.08} className="lg:col-span-6">
              <div
                className="relative rounded-[20px] bg-[#303942] p-7 md:p-9 border overflow-hidden space-y-5"
                style={{ borderColor: `${product.accent}55` }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-20"
                  style={{ background: product.accent }}
                />

                <div className="relative space-y-2">
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-[0.14em]"
                    style={{ color: product.accent }}
                  >
                    {product.name}
                  </span>
                  <p className="text-xl md:text-2xl font-display font-bold text-white leading-snug">
                    {product.tagline}
                  </p>
                </div>

                <ul className="relative space-y-3 pt-4 border-t border-white/10">
                  {product.solutionBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-[15px] text-white/90">
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: `${product.accent}24` }}
                      >
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: product.accent }}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-[#20262C]"
        />
      )}

      {/* f) O que está incluso (Bento grid) */}
      <section className={`py-[72px] md:py-[120px] ${hasProductIcon ? '' : 'border-t border-white/10'}`}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <EyebrowLabel
              label="ENTREGAS"
              accent={product.accent}
              iconSrc={product.iconWhite}
              iconWidth={product.iconWidth}
              iconHeight={product.iconHeight}
              className="mb-3"
            />
            <h2 className="text-white">O que está incluso</h2>
          </FadeUp>

          <div
            className={`grid gap-6 ${
              product.slug === 'vitrine-lucrativa'
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {product.included.map((item, idx) => {
              const spanClass = getBentoSpanClass(product.slug, idx);
              const isStoriesExclusive =
                product.slug === 'consultorio-5-estrelas' && item.title === 'Stories Magnético';
              const isFeaturedBentoCard =
                isStoriesExclusive || (product.slug === 'vitrine-lucrativa' && idx === 2);

              return (
                <FadeUp key={item.title} delay={idx * 0.05} className={`h-full ${spanClass}`}>
                  <article
                    className="group h-full bg-[#303942] rounded-[16px] p-[28px] flex flex-col justify-between gap-5 border transition-all duration-200 hover:-translate-y-1 hover:border-white/25"
                    style={{
                      borderColor: isStoriesExclusive
                        ? `${product.accent}70`
                        : 'rgba(255,255,255,0.1)',
                      boxShadow: isStoriesExclusive
                        ? `0 16px 40px -12px ${product.accent}25`
                        : undefined,
                    }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="w-14 h-14 rounded-[14px] flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: `${product.accent}14`,
                            borderColor: `${product.accent}35`,
                          }}
                        >
                          {renderIncludedIcon(item.icon, product.accent)}
                        </div>

                        {(isStoriesExclusive || (isFeaturedBentoCard && product.iconWhite)) && (
                          <div className="flex items-center gap-3 shrink-0">
                            {isStoriesExclusive && (
                              <span
                                className="text-xs font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full shrink-0 border"
                                style={{
                                  color: product.accent,
                                  backgroundColor: `${product.accent}1A`,
                                  borderColor: `${product.accent}55`,
                                }}
                              >
                                Exclusivo BM
                              </span>
                            )}
                            {isFeaturedBentoCard && product.iconWhite && (
                              <img
                                src={product.iconWhite}
                                alt=""
                                aria-hidden="true"
                                width={product.iconWidth ?? 553}
                                height={product.iconHeight ?? 609}
                                loading="lazy"
                                className="w-10 h-10 object-contain opacity-25 transition-all duration-300 group-hover:opacity-60 group-hover:rotate-[15deg] shrink-0"
                              />
                            )}
                          </div>
                        )}
                      </div>

                      <h3 className="text-xl font-display font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-white/75 text-[15px] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-black"
        />
      )}

      {/* g) Como funciona (Horizontal timeline desktop / vertical mobile) */}
      <section
        className={`py-[72px] md:py-[120px] ${
          hasProductIcon ? '' : 'border-t border-white/10'
        } bg-black`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-14">
            <EyebrowLabel
              label="PASSO A PASSO"
              accent={product.accent}
              iconSrc={product.iconWhite}
              iconWidth={product.iconWidth}
              iconHeight={product.iconHeight}
              className="mb-3"
            />
            <h2 className="text-white">Como funciona</h2>
          </FadeUp>

          {/* Desktop Horizontal Timeline */}
          <div className="hidden lg:block relative">
            <div
              aria-hidden="true"
              className={`absolute ${hasProductIcon ? 'top-[22px]' : 'top-[24px]'} left-[40px] right-[40px] h-[2px]`}
              style={{
                background: `linear-gradient(90deg, ${product.accent}, ${product.accent}40)`,
              }}
            />
            <div className="grid grid-cols-4 gap-6 relative">
              {product.steps.map((step, idx) => (
                <FadeUp key={step} delay={idx * 0.08} className="h-full">
                  <div className="h-full flex flex-col gap-5">
                    {product.iconWhite ? (
                      <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-full bg-black border border-white/15 relative z-10 w-fit">
                        <img
                          src={product.iconWhite}
                          alt=""
                          aria-hidden="true"
                          width={product.iconWidth ?? 553}
                          height={product.iconHeight ?? 609}
                          loading="lazy"
                          className="w-7 h-7 object-contain shrink-0"
                        />
                        <span
                          className="w-6 h-6 rounded-full font-display font-extrabold text-[11px] flex items-center justify-center tabular-nums text-[#20262C] shrink-0"
                          style={{ backgroundColor: product.accent }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    ) : (
                      <div
                        className="w-12 h-12 rounded-full font-display font-extrabold text-base flex items-center justify-center tabular-nums shrink-0 border-2 bg-[#20262C] text-white relative z-10"
                        style={{ borderColor: product.accent }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                    )}
                    <div className="flex-1 bg-[#303942] rounded-[16px] border border-white/10 p-6 transition-transform duration-200 hover:-translate-y-1">
                      <p className="text-white font-display font-bold text-lg leading-snug">
                        {step}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className={`lg:hidden relative ${hasProductIcon ? 'pl-[84px]' : 'pl-14'} space-y-5`}>
            <div
              aria-hidden="true"
              className={`absolute ${hasProductIcon ? 'left-[34px]' : 'left-[23px]'} top-6 bottom-6 w-[2px]`}
              style={{
                background: `linear-gradient(180deg, ${product.accent}, ${product.accent}40)`,
              }}
            />
            {product.steps.map((step, idx) => (
              <FadeUp key={step} delay={idx * 0.06} className="relative">
                {product.iconWhite ? (
                  <div className="absolute -left-[84px] top-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black border border-white/15 z-10">
                    <img
                      src={product.iconWhite}
                      alt=""
                      aria-hidden="true"
                      width={product.iconWidth ?? 553}
                      height={product.iconHeight ?? 609}
                      loading="lazy"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <span
                      className="w-5 h-5 rounded-full font-display font-extrabold text-[10px] flex items-center justify-center tabular-nums text-[#20262C] shrink-0"
                      style={{ backgroundColor: product.accent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                ) : (
                  <div
                    className="absolute -left-14 top-4 w-12 h-12 rounded-full font-display font-extrabold text-sm flex items-center justify-center tabular-nums border-2 bg-[#20262C] text-white z-10"
                    style={{ borderColor: product.accent }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                )}
                <div className="bg-[#303942] rounded-[16px] border border-white/10 p-5">
                  <p className="text-white font-display font-bold text-lg leading-snug">{step}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-[#20262C]"
        />
      )}

      {/* h) Para quem é (2-column checklist) */}
      <section className={`py-[72px] md:py-[120px] ${hasProductIcon ? '' : 'border-t border-white/10'}`}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-10">
            <EyebrowLabel
              label="INDICAÇÃO"
              accent={product.accent}
              iconSrc={product.iconWhite}
              iconWidth={product.iconWidth}
              iconHeight={product.iconHeight}
              className="mb-3"
            />
            <h2 className="text-white">Para quem é</h2>
          </FadeUp>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            {product.forWhom.map((item, idx) => (
              <li
                key={idx}
                className="bg-[#303942] rounded-[16px] border border-white/10 p-5 flex items-start gap-3.5 transition-colors hover:border-white/20"
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: `${product.accent}24` }}
                >
                  <Check
                    className="w-4 h-4"
                    style={{ color: product.accent }}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-white/90 text-[16px] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {product.iconWhite && hasTestimonials && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-[#20262C]"
        />
      )}

      {/* i) Testimonials slider (Secretaria/Consultorio) OR Retail 8-logo grid (Vitrine Lucrativa) */}
      {hasTestimonials ? (
        <TextTestimonialsSection
          filterNames={product.testimonialNames}
          showTopBorder={!hasProductIcon}
        />
      ) : (
        <section className="py-[72px] md:py-[120px] bg-white text-[#20262C] border-t border-[#E5E7EB]">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <FadeUp className="max-w-2xl mb-12 text-center mx-auto">
              <p className="eyebrow-light mb-3">CLIENTES DE VAREJO</p>
              <h2 className="text-[#20262C]">
                Empresas de varejo e negócios locais que confiam na BM
              </h2>
            </FadeUp>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {retailClients.map((logo) => (
                <div
                  key={logo.id}
                  className="bg-white rounded-[16px] border border-[#E5E7EB] px-5 py-6 h-[108px] flex items-center justify-center shadow-[0_4px_18px_rgba(0,0,0,0.03)]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    className="max-h-[54px] w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-[#20262C]"
        />
      )}

      {/* j) FAQ accordion */}
      <section className={`py-[72px] md:py-[120px] ${hasProductIcon ? '' : 'border-t border-white/10'}`}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3" style={{ color: product.accent }}>
              DÚVIDAS FREQUENTES
            </p>
            <h2 className="text-white">Perguntas sobre o {product.name}</h2>
          </FadeUp>

          <div className="max-w-3xl">
            <FaqAccordion items={product.faq} />
          </div>
        </div>
      </section>

      {product.iconWhite && (
        <SectionDivider
          iconSrc={product.iconWhite}
          iconWidth={product.iconWidth}
          iconHeight={product.iconHeight}
          bgClass="bg-black"
        />
      )}

      {/* k) Final CTA band with accent gradient glow */}
      <section
        className={`relative overflow-hidden py-[72px] pb-28 md:py-[120px] ${
          hasProductIcon ? '' : 'border-t border-white/10'
        } bg-black`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background: `radial-gradient(ellipse at center, ${product.accent}55 0%, transparent 65%)`,
          }}
        />

        <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative">
          <FadeUp>
            {product.iconWhite && product.logoWhite ? (
              <div
                className="relative overflow-hidden bg-[#303942] rounded-[20px] border p-8 md:p-14 max-w-5xl mx-auto"
                style={{ borderColor: `${product.accent}4D` }}
                aria-label="Chamada final"
              >
                <img
                  src={product.iconWhite}
                  alt=""
                  aria-hidden="true"
                  width={product.iconWidth ?? 553}
                  height={product.iconHeight ?? 609}
                  loading="lazy"
                  className="pointer-events-none select-none absolute -right-8 -bottom-10 md:right-6 md:top-1/2 md:-translate-y-1/2 w-[180px] sm:w-[240px] md:w-[320px] h-auto opacity-[0.06]"
                />

                <div className="relative z-10 max-w-xl text-left space-y-6">
                  <img
                    src={product.logoWhite}
                    alt={product.logoAlt ?? product.name}
                    width={product.logoWidth ?? 1261}
                    height={product.logoHeight ?? 393}
                    loading="lazy"
                    className="max-h-[56px] md:max-h-[72px] max-w-full w-auto object-contain object-left"
                  />
                  <h2 className="text-white">{product.finalCta}</h2>
                  <div>
                    <a
                      href={productWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base px-7 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Quero saber mais</span>
                    </a>
                  </div>
                  <p className="text-sm text-white/70 inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                    <span>Atendimento de segunda a sexta, das 8h às 18h</span>
                  </p>
                </div>
              </div>
            ) : (
              <div
                className="bg-[#303942] rounded-[20px] border p-8 md:p-14 text-center max-w-4xl mx-auto space-y-6"
                style={{ borderColor: `${product.accent}4D` }}
                aria-label="Chamada final"
              >
                {product.logoWhite && (
                  <div className="flex justify-center">
                    <img
                      src={product.logoWhite}
                      alt={product.logoAlt ?? product.name}
                      width={product.logoWidth ?? 1213}
                      height={product.logoHeight ?? 195}
                      loading="lazy"
                      className="max-h-[34px] md:max-h-[44px] w-auto object-contain"
                    />
                  </div>
                )}
                <h2 className="text-white">{product.finalCta}</h2>
                <div>
                  <a
                    href={productWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base px-7 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Quero saber mais</span>
                  </a>
                </div>
                <p className="text-sm text-white/70 inline-flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                  <span>Atendimento de segunda a sexta, das 8h às 18h</span>
                </p>
              </div>
            )}
          </FadeUp>
        </div>
      </section>

      {/* l) Sticky mobile CTA bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-black/95 backdrop-blur-md border-t border-white/10 px-4 py-3">
        <a
          href={productWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base min-h-[48px] px-6 rounded-[12px] transition-colors hover:bg-[#E6E8EA]"
        >
          <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Quero saber mais</span>
        </a>
      </div>
    </>
  );
}
