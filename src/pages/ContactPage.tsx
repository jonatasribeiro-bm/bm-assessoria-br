import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BR, US } from 'country-flag-icons/react/3x2';
import Seo from '../components/Seo';
import LeadForm from '../components/LeadForm';
import { FadeUp } from '../components/MotionPrimitives';
import { contact, contactUS, siteMeta, whatsappUrl } from '../data/site';

export default function ContactPage() {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteMeta.name,
    legalName: siteMeta.legalName,
    url: `${siteMeta.domain}/contato`,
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
  };

  const mapQuery = encodeURIComponent(contact.address);

  return (
    <>
      <Seo
        title="Contato | Fale com a BM Assessoria em Campo Grande - MS"
        description="Fale com a BM Assessoria pelo WhatsApp, e-mail ou formulário. Atendimento de segunda a sexta, das 8h às 18h, em Campo Grande - MS."
        canonicalPath="/contato"
        jsonLd={localBusinessJsonLd}
      />

      <section className="pt-[128px] pb-20 md:pt-[156px] md:pb-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">CONTATO</p>
            <h1 className="text-white">Fale com a BM</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left column (~58%): contact form */}
            <div className="lg:col-span-7">
              <LeadForm
                heading="Envie uma mensagem"
                subheading="Preencha os dados abaixo e retornaremos em até 12 horas úteis."
              />
            </div>

            {/* Right column (~42%): Brazil + USA blocks stacked, sticky on desktop */}
            <div className="lg:col-span-5 lg:sticky lg:top-[104px] flex flex-col gap-[20px]">
              {/* Brasil */}
              <FadeUp>
                <div className="bg-[#303942] rounded-[16px] border border-white/10 p-[24px] space-y-4">
                  <h2 className="text-[17px] font-display font-bold text-white flex items-center gap-2.5 leading-snug">
                    <span className="inline-flex w-[28px] h-[20px] rounded-[3px] border border-white/15 overflow-hidden shrink-0 items-center justify-center">
                      <BR
                        aria-hidden="true"
                        preserveAspectRatio="xMidYMid slice"
                        className="w-full h-full"
                      />
                    </span>
                    <span>Canais de atendimento - Brasil</span>
                  </h2>

                  <div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-[#0A140D] font-bold text-[15px] min-h-[46px] px-4 rounded-[12px] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                      <span>Chamar no WhatsApp · {contact.phoneLabel}</span>
                    </a>
                  </div>

                  <ul className="space-y-[12px] pt-3 border-t border-white/10 text-[15px] text-white/80 leading-snug">
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="w-[18px] h-[18px] text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-[0.14em] text-white/55 font-semibold mb-0.5">
                          E-mail
                        </div>
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-white hover:underline underline-offset-4 break-all"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="w-[18px] h-[18px] text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xs uppercase tracking-[0.14em] text-white/55 font-semibold mb-0.5">
                          Endereço
                        </div>
                        <p>{contact.address}</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <Clock
                        className="w-[18px] h-[18px] text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xs uppercase tracking-[0.14em] text-white/55 font-semibold mb-0.5">
                          Horário de atendimento
                        </div>
                        <p>{contact.hours}</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </FadeUp>

              {/* Estados Unidos */}
              <FadeUp delay={0.08}>
                <div className="bg-[#303942] rounded-[16px] border border-white/10 p-[24px] space-y-4">
                  <h2 className="text-[17px] font-display font-bold text-white flex items-center gap-2.5 leading-snug">
                    <span className="inline-flex w-[28px] h-[20px] rounded-[3px] border border-white/15 overflow-hidden shrink-0 items-center justify-center">
                      <US
                        aria-hidden="true"
                        preserveAspectRatio="xMidYMid slice"
                        className="w-full h-full"
                      />
                    </span>
                    <span>Atendimento nos Estados Unidos</span>
                  </h2>

                  <div>
                    <a
                      href={contactUS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-[#0A140D] font-bold text-[15px] min-h-[46px] px-4 rounded-[12px] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                      <span>Chamar no WhatsApp · {contactUS.phone}</span>
                    </a>
                  </div>

                  <ul className="space-y-[12px] pt-3 border-t border-white/10 text-[15px] text-white/80 leading-snug">
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="w-[18px] h-[18px] text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-[0.14em] text-white/55 font-semibold mb-0.5">
                          E-mail
                        </div>
                        <a
                          href={`mailto:${contactUS.email}`}
                          className="text-white hover:underline underline-offset-4 break-all"
                        >
                          {contactUS.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="w-[18px] h-[18px] text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xs uppercase tracking-[0.14em] text-white/55 font-semibold mb-0.5">
                          Endereço
                        </div>
                        <a
                          href={contactUS.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/90 hover:text-white hover:underline underline-offset-4 block"
                        >
                          <span className="block">{contactUS.address}</span>
                          <span className="block">{contactUS.city}</span>
                        </a>
                      </div>
                    </li>
                  </ul>

                  <div className="pt-3 border-t border-white/10">
                    <a
                      href={contactUS.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-white hover:text-white/80 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
                    >
                      <span>Conheça a BM nos EUA →</span>
                    </a>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>

          {/* Google Maps lazy-loaded iframe */}
          <FadeUp delay={0.12} className="mt-12">
            <div className="bg-[#303942] rounded-[16px] border border-white/10 overflow-hidden">
              <iframe
                title="Localização da BM Assessoria em Campo Grande - MS"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[360px] md:h-[420px] border-0"
              />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
