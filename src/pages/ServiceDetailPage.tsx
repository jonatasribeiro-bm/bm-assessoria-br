import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Compass,
  FileText,
  Layers,
  MapPin,
  Megaphone,
  MessageSquare,
  Palette,
  RefreshCw,
  Scissors,
  Search,
  Share2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import FaqAccordion, { buildFaqJsonLd } from '../components/FaqAccordion';
import { FadeUp } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { contact, services } from '../data/site';
import NotFoundPage from './NotFoundPage';

function renderDeliverableIcon(text: string) {
  const lower = text.toLowerCase();
  const iconClass = 'w-5 h-5 text-white shrink-0';

  if (lower.includes('planejamento') || lower.includes('calendário')) {
    return <Calendar className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('anúncio') || lower.includes('campanha')) {
    return <Megaphone className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('segmentação') || lower.includes('público')) {
    return <Target className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('relatório') || lower.includes('análise') || lower.includes('acompanhamento')) {
    return <BarChart3 className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('roteiro') || lower.includes('legenda') || lower.includes('script')) {
    return <FileText className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('captação') || lower.includes('gravação') || lower.includes('vídeo')) {
    return <Video className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('edição')) {
    return <Scissors className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('adaptação') || lower.includes('rede') || lower.includes('post') || lower.includes('social')) {
    return <Share2 className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('perfil') || lower.includes('maps') || lower.includes('fotos')) {
    return <MapPin className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('avaliaç')) {
    return <Star className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('seo') || lower.includes('busca') || lower.includes('diagnóstico')) {
    return <Search className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('whatsapp') || lower.includes('atendimento')) {
    return <MessageSquare className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('treinamento')) {
    return <Users className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('follow-up') || lower.includes('recuperação')) {
    return <RefreshCw className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('logotipo') || lower.includes('marca') || lower.includes('aplicações')) {
    return <Sparkles className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('paleta') || lower.includes('tipografia')) {
    return <Palette className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('manual')) {
    return <BookOpen className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('modelos')) {
    return <Layers className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  if (lower.includes('objetivo')) {
    return <Compass className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
  }
  return <TrendingUp className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
}

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const faqJsonLd = buildFaqJsonLd(service.faq);
  const serviceWhatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Olá! Quero saber mais sobre ${service.name}.`
  )}`;

  return (
    <>
      <Seo
        title={`${service.name} | Serviços | BM Assessoria`}
        description={service.heroSubtitle}
        canonicalPath={`/servicos/${service.slug}`}
        jsonLd={faqJsonLd}
      />

      {/* 1. Hero with icons + title + subtitle */}
      <section className="pt-[128px] pb-16 md:pt-[156px] md:pb-24 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="min-h-[48px] flex items-center">
              <ServiceIcon icon={service.icon} />
            </div>

            <p className="eyebrow">SERVIÇO BM</p>
            <h1 className="text-white">{service.heroTitle}</h1>
            <p className="text-white/80 text-lg md:text-[20px] leading-relaxed">
              {service.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={serviceWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Quero esse serviço</span>
              </a>

              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Agendar diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. O que inclui (list with icons) */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">ENTREGAS</p>
            <h2 className="text-white">O que inclui</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.deliverables.map((item, idx) => (
              <FadeUp key={item} delay={idx * 0.06} className="h-full">
                <div className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-6 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-[12px] bg-[#20262C] border border-white/12 flex items-center justify-center shrink-0">
                    {renderDeliverableIcon(item)}
                  </div>
                  <span className="text-white/90 text-[17px] font-medium leading-snug">
                    {item}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Para quem é */}
      <section className="py-20 md:py-28 bg-black border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">INDICAÇÃO</p>
            <h2 className="text-white">Para quem é</h2>
          </FadeUp>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.forWho.map((item, idx) => (
              <FadeUp key={item} delay={idx * 0.08} className="h-full">
                <li className="h-full bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col justify-between gap-5">
                  <div className="w-10 h-10 rounded-full bg-[#20262C] border border-white/12 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-white" strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <p className="text-white/90 text-[17px] leading-relaxed font-medium">{item}</p>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Como funciona (3 steps) */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-14">
            <p className="eyebrow mb-3">PASSO A PASSO</p>
            <h2 className="text-white">Como funciona</h2>
          </FadeUp>

          {/* Desktop 3-step horizontal timeline */}
          <div className="hidden lg:block relative">
            <div
              aria-hidden="true"
              className="absolute top-[24px] left-[40px] right-[40px] h-[2px] bg-gradient-to-r from-white/70 to-white/20"
            />
            <div className="grid grid-cols-3 gap-6 relative">
              {service.steps.map((step, idx) => (
                <FadeUp key={step} delay={idx * 0.08} className="h-full">
                  <div className="h-full flex flex-col gap-5">
                    <div className="w-12 h-12 rounded-full font-display font-extrabold text-base flex items-center justify-center tabular-nums shrink-0 border-2 border-white bg-[#20262C] text-white relative z-10">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1 bg-[#303942] rounded-[16px] border border-white/10 p-6">
                      <p className="text-white font-display font-bold text-xl leading-snug">
                        {step}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet vertical timeline */}
          <div className="lg:hidden relative pl-14 space-y-5">
            <div
              aria-hidden="true"
              className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-white/70 to-white/20"
            />
            {service.steps.map((step, idx) => (
              <FadeUp key={step} delay={idx * 0.06} className="relative">
                <div className="absolute -left-14 top-4 w-12 h-12 rounded-full font-display font-extrabold text-sm flex items-center justify-center tabular-nums border-2 border-white bg-[#20262C] text-white z-10">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="bg-[#303942] rounded-[16px] border border-white/10 p-5">
                  <p className="text-white font-display font-bold text-lg leading-snug">{step}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ (3 questions) */}
      <section className="py-20 md:py-28 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">DÚVIDAS FREQUENTES</p>
            <h2 className="text-white">Perguntas sobre {service.name}</h2>
          </FadeUp>

          <div className="max-w-3xl">
            <FaqAccordion items={service.faq} />
          </div>
        </div>
      </section>

      {/* 6. Service CTA -> WhatsApp prefilled */}
      <section className="py-20 md:py-28 bg-black border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp className="bg-[#303942] rounded-[20px] border border-white/12 p-8 md:p-14 text-center max-w-4xl mx-auto space-y-6">
            <p className="eyebrow">PRÓXIMO PASSO</p>
            <h2 className="text-white">
              Quer estruturar {service.name} na sua empresa?
            </h2>
            <p className="text-white/75 text-lg max-w-2xl mx-auto leading-relaxed">
              Fale agora com a equipe da BM Assessoria pelo WhatsApp e entenda como implementar
              no seu negócio.
            </p>
            <div className="pt-1">
              <a
                href={serviceWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-[#20262C] font-bold text-base px-7 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Quero esse serviço</span>
              </a>
            </div>
            <p className="text-sm text-white/65 inline-flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
              <span>Atendimento de segunda a sexta, das 8h às 18h</span>
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
