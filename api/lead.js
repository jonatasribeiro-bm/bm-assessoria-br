// Recebe o formulário do site e repassa ao CRM do App BM.
// A chave fica só nas variáveis do projeto na Vercel (CRM_LEAD_URL e CRM_LEAD_KEY).
// Nunca escreva a chave neste arquivo nem use o prefixo VITE_ (ele deixa a variável pública).
export const config = { maxDuration: 30 };

const texto = (v, n) => String(v ?? '').trim().slice(0, n);

async function gravar(url, corpo) {
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: corpo,
      signal: AbortSignal.timeout(14000),
    });
    const j = await r.json();
    return j.ok === true ? '' : texto(j.erro, 100) || 'resposta inesperada';
  } catch {
    return 'sem resposta do CRM';
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  // Só aceita pedidos feitos pelo próprio site
  let origem = '';
  try {
    origem = new URL(req.headers.origin).host;
  } catch {
    // sem origem válida
  }
  if (!origem || origem !== (req.headers['x-forwarded-host'] || req.headers.host)) {
    return res.status(403).json({ ok: false });
  }

  let b;
  try {
    b = req.body;
  } catch {
    b = null;
  }
  if (!b || typeof b !== 'object' || JSON.stringify(b).length > 10000) {
    return res.status(400).json({ ok: false });
  }

  const url = texto(process.env.CRM_LEAD_URL, 300);
  const chave = texto(process.env.CRM_LEAD_KEY, 200);
  if (!url || !chave) {
    console.error('CRM: faltam as variáveis CRM_LEAD_URL e CRM_LEAD_KEY');
    return res.status(503).json({ ok: false });
  }

  const corpo = JSON.stringify({
    acao: 'lead',
    k: chave,
    envio: texto(b.envio, 100),
    nome: texto(b.nome, 120),
    telefone: texto(b.telefone, 60),
    email: texto(b.email, 160),
    empresa: texto(b.empresa, 120),
    campos: (Array.isArray(b.campos) ? b.campos : [])
      .filter(Array.isArray)
      .slice(0, 25)
      .map((c) => [texto(c[0], 60), texto(c[1], 600)]),
  });

  // Uma nova tentativa é segura: o CRM reconhece o mesmo código de envio e não duplica
  let erro = await gravar(url, corpo);
  if (erro === 'sem resposta do CRM' || erro === 'Não foi possível gravar agora') erro = await gravar(url, corpo);
  if (erro) console.error('CRM: lead não gravado: ' + erro);
  return res.status(erro ? 502 : 200).json({ ok: !erro });
}
