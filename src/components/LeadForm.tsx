import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { contact, whatsappUrl } from '../data/site';

interface LeadFormProps {
  id?: string;
  heading?: string;
  subheading?: string;
}

const segmentOptions = [
  'Clínica de Estética',
  'Consultório',
  'Serviço',
  'Varejo',
  'Alimentação',
  'Outro',
];

const revenueOptions = [
  'Até R$ 50 mil',
  'R$ 50 mil a R$ 100 mil',
  'R$ 100 mil a R$ 300 mil',
  'R$ 300 mil a R$ 1 milhão',
  'Acima de R$ 1 milhão',
];

export default function LeadForm({
  id = 'lead-form',
  heading = 'Agende seu diagnóstico gratuito',
  subheading = 'Preencha os dados abaixo para falar com a nossa equipe.',
}: LeadFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [segment, setSegment] = useState('');
  const [revenue, setRevenue] = useState('');
  const [socialOrSite, setSocialOrSite] = useState('');
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [honey, setHoney] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError('');

    if (honey.trim() !== '') {
      setStatus('success');
      return;
    }

    if (
      !name.trim() ||
      !whatsapp.trim() ||
      !email.trim() ||
      !company.trim() ||
      !segment ||
      !revenue ||
      !lgpdAccepted
    ) {
      setValidationError(
        'Por favor, preencha todos os campos obrigatórios e aceite a Política de Privacidade.'
      );
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Nome: name.trim(),
          WhatsApp: whatsapp.trim(),
          Email: email.trim(),
          Empresa: company.trim(),
          Segmento: segment,
          'Faturamento mensal': revenue,
          'Instagram ou site': socialOrSite.trim() || 'Não informado',
          'Consentimento LGPD': 'Aceito',
          _subject: 'Novo lead do site BM Assessoria',
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === true || data.success === 'true')) {
        setStatus('success');
        setName('');
        setWhatsapp('');
        setEmail('');
        setCompany('');
        setSegment('');
        setRevenue('');
        setSocialOrSite('');
        setLgpdAccepted(false);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id={id}
      className="bg-[#303942] rounded-[16px] border border-white/10 p-[28px] scroll-mt-24"
    >
      <div className="mb-6">
        <h2 className="text-[22px] md:text-[24px] font-display font-bold text-white leading-tight">
          {heading}
        </h2>
        <p className="text-sm text-white/70 mt-2">{subheading}</p>
      </div>

      {status === 'success' ? (
        <div
          role="status"
          className="bg-[#20262C] border border-[#22C55E]/40 rounded-[12px] p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5 text-[#22C55E] font-semibold">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Solicitação enviada</span>
          </div>
          <p className="text-white/90 text-[15px] leading-relaxed">
            Recebemos seus dados. Nossa equipe vai falar com você em até 12 horas úteis.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`${uid}-honey`}>Não preencher</label>
            <input
              id={`${uid}-honey`}
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor={`${uid}-name`} className="block text-sm font-medium text-white/85 mb-1.5">
              Nome *
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-4 text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${uid}-whatsapp`}
                className="block text-sm font-medium text-white/85 mb-1.5"
              >
                WhatsApp *
              </label>
              <input
                id={`${uid}-whatsapp`}
                name="whatsapp"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(67) 99999-9999"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-4 text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              />
            </div>

            <div>
              <label
                htmlFor={`${uid}-email`}
                className="block text-sm font-medium text-white/85 mb-1.5"
              >
                E-mail *
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="voce@empresa.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-4 text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${uid}-company`}
              className="block text-sm font-medium text-white/85 mb-1.5"
            >
              Nome da empresa *
            </label>
            <input
              id={`${uid}-company`}
              name="company"
              type="text"
              required
              autoComplete="organization"
              placeholder="Nome da sua empresa"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-4 text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${uid}-segment`}
                className="block text-sm font-medium text-white/85 mb-1.5"
              >
                Segmento *
              </label>
              <select
                id={`${uid}-segment`}
                name="segment"
                required
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-3.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <option value="" disabled>
                  Selecione o segmento
                </option>
                {segmentOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${uid}-revenue`}
                className="block text-sm font-medium text-white/85 mb-1.5"
              >
                Faturamento mensal *
              </label>
              <select
                id={`${uid}-revenue`}
                name="revenue"
                required
                value={revenue}
                onChange={(e) => setRevenue(e.target.value)}
                className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-3.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <option value="" disabled>
                  Selecione a faixa
                </option>
                {revenueOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${uid}-social`}
              className="block text-sm font-medium text-white/85 mb-1.5"
            >
              Instagram ou site
            </label>
            <input
              id={`${uid}-social`}
              name="socialOrSite"
              type="text"
              placeholder="@suaempresa ou www.suaempresa.com.br"
              value={socialOrSite}
              onChange={(e) => setSocialOrSite(e.target.value)}
              className="w-full h-[48px] bg-[#20262C] border border-white/12 rounded-[10px] px-4 text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            />
          </div>

          <div className="pt-1">
            <label
              htmlFor={`${uid}-lgpd`}
              className="flex items-start gap-3 cursor-pointer text-xs text-white/75 leading-relaxed"
            >
              <input
                id={`${uid}-lgpd`}
                name="lgpd"
                type="checkbox"
                required
                checked={lgpdAccepted}
                onChange={(e) => setLgpdAccepted(e.target.checked)}
                className="mt-0.5 w-5 h-5 min-w-[20px] rounded border-white/25 bg-[#20262C] text-white accent-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              />
              <span>
                Concordo em ser contatado(a) pela BM Assessoria pelo WhatsApp, telefone ou
                e-mail informados e com o tratamento dos meus dados conforme a{' '}
                <Link
                  to="/privacidade"
                  className="text-white underline underline-offset-2 hover:text-white/90"
                >
                  Política de Privacidade
                </Link>
                .
              </span>
            </label>
          </div>

          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 text-sm text-amber-200 bg-[#20262C] border border-amber-300/30 rounded-[10px] p-3.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 text-sm text-red-200 bg-[#20262C] border border-red-400/35 rounded-[10px] p-3.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p>Não foi possível enviar seus dados agora.</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 font-semibold text-white underline underline-offset-4"
                >
                  Fale diretamente pelo WhatsApp
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-6 py-3 rounded-[12px] bg-white text-[#20262C] font-bold text-base inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
          >
            <span>{submitting ? 'Enviando...' : 'Quero meu diagnóstico gratuito'}</span>
            {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
          </button>
        </form>
      )}
    </div>
  );
}
