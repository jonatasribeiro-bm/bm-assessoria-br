import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Página não encontrada | BM Assessoria"
        description="A página que você procurou não existe ou foi movida."
        canonicalPath="/404"
        noindex={true}
      />

      <section className="pt-[148px] pb-28 min-h-[70vh] flex items-center">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="eyebrow">ERRO 404</p>
            <h1 className="text-white">Página não encontrada</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              O endereço acessado não está disponível. Volte para a página inicial ou fale com a
              nossa equipe.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Voltar para o início</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 bg-[#303942] text-white font-bold text-base px-6 min-h-[48px] rounded-[12px] border border-white/12 transition-colors hover:bg-[#3b4651] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Agendar diagnóstico</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
