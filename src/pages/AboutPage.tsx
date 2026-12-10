import Seo from '../components/Seo';
import CountUpStats, { type StatBoxItem } from '../components/CountUpStats';
import FounderSection from '../components/FounderSection';
import { FadeUp } from '../components/MotionPrimitives';

const aboutStats: StatBoxItem[] = [
  { id: 'clients', target: 240, prefix: '+', suffix: '', label: 'Empresas atendidas' },
  { id: 'years', target: 14, prefix: '+', suffix: '', label: 'Anos de experiência' },
  {
    id: 'spend',
    target: 100,
    prefix: '+',
    currencyPrefix: 'R$',
    suffix: 'M',
    label: 'Mais de R$ 100 milhões investidos em tráfego pago',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="Sobre a BM Assessoria | Marketing e Vendas em Campo Grande - MS"
        description="Conheça a BM Assessoria, liderada por Jonatas Ribeiro, com mais de 14 anos de experiência em vendas e mais de 240 empresas atendidas."
        canonicalPath="/sobre"
      />

      {/* Hero + Intro text + Stats */}
      <section className="pt-[128px] pb-16 md:pt-[156px] md:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="eyebrow">SOBRE A BM</p>
            <h1 className="text-white">BM Assessoria de Marketing e Vendas</h1>
            <div className="space-y-4 text-white/80 text-lg md:text-[19px] leading-relaxed pt-1">
              <p>
                A BM nasceu de mais de 14 anos de experiência em vendas. Por isso, olhamos para o
                marketing com um objetivo claro: fazer a sua empresa vender.
              </p>
              <p>
                Mas aprendemos que venda consistente não acontece sem uma marca forte. Antes de
                anunciar, é preciso ser lembrado, transmitir confiança e mostrar por que você é a
                melhor escolha. É isso que construímos: um posicionamento de marca sólido, que atrai
                as pessoas certas, e um processo comercial preparado para transformar esse interesse
                em clientes.
              </p>
              <p className="text-white font-semibold">
                Marketing e vendas no mesmo plano. Esse é o Método BM.
              </p>
            </div>
          </div>

          <div className="mt-10 md:mt-12">
            <CountUpStats items={aboutStats} threshold={0.1} />
          </div>
        </div>
      </section>

      {/* Quem está por trás da BM */}
      <FounderSection />

      {/* Office photo */}
      <section className="py-20 md:py-28 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <FadeUp>
            <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#303942]">
              <img
                src="/assets/aistudio/escritorio-bm-realista_72531e67.webp"
                alt="Escritório da BM Assessoria em Campo Grande - MS"
                width={1280}
                height={720}
                loading="lazy"
                className="w-full h-[320px] md:h-[480px] object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
