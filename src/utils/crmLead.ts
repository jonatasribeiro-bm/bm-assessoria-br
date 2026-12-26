export interface CrmLead {
  nome: string;
  telefone: string;
  email: string;
  empresa: string;
  campos: [string, string][];
}

let ultimo = { dados: '', envio: '' };

/**
 * Envia o lead ao CRM pela função /api/lead, em paralelo ao e-mail.
 * Nunca atrapalha o formulário: se falhar, o visitante não percebe e o e-mail segue normal.
 * Os mesmos dados enviados de novo levam o mesmo código, e o CRM não duplica.
 */
export function enviarAoCrm(lead: CrmLead): void {
  try {
    const dados = JSON.stringify(lead);
    if (dados !== ultimo.dados) ultimo = { dados, envio: crypto.randomUUID() };
    void fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ ...lead, envio: ultimo.envio }),
    }).catch(() => undefined);
  } catch {
    // o e-mail continua sendo enviado
  }
}
