import Seo from '../components/Seo';

export default function PrivacidadePage() {
  return (
    <>
      <Seo
        title="Política de Privacidade | BM Assessoria"
        description="Política de Privacidade e tratamento de dados pessoais da BM Assessoria de Marketing e Vendas."
        canonicalPath="/privacidade"
        noindex={true}
      />

      <section className="pt-[128px] pb-20 md:pt-[156px] md:pb-28">
        <div className="max-w-[900px] mx-auto px-4 md:px-8">
          <p className="eyebrow mb-3">LGPD</p>
          <h1 className="text-white mb-10">Política de Privacidade</h1>

          <div className="bg-[#303942] rounded-[16px] border border-white/10 p-8 md:p-10 text-white/85 leading-relaxed">
            <p>[TEXTO DA POLÍTICA DE PRIVACIDADE - LGPD]</p>
          </div>
        </div>
      </section>
    </>
  );
}
