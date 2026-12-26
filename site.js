/* Contato: grava no CRM (form-intake) com os mesmos campos do formulário anterior. Se falhar, segue pelo WhatsApp. */
(() => {
  const form = document.getElementById('form');
  const aviso = document.getElementById('aviso');
  if (!form) return;
  const INTAKE_URL = 'https://wlwutasdvwxfsbyxggfd.supabase.co/functions/v1/form-intake';
  const NAO_INFORMADO = 'Não informado';

  const mostrar = (texto, link) => {
    aviso.textContent = texto;
    if (link) {
      const a = document.createElement('a');
      a.href = link;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Enviar pelo WhatsApp';
      aviso.append(' ', a);
    }
    aviso.hidden = false;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    const btn = form.querySelector('button');
    btn.disabled = true;
    btn.textContent = 'Enviando…';
    try {
      const res = await fetch(INTAKE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...d,
          momento: NAO_INFORMADO,
          investimento: NAO_INFORMADO,
          user_agent: navigator.userAgent.slice(0, 250),
          pagina_origem: document.referrer || location.href
        })
      });
      if (!res.ok) throw new Error('form-intake ' + res.status);
      if (window.fbq) fbq('track', 'Lead');
      form.reset();
      mostrar('Recebi sua mensagem. Respondo pelo WhatsApp ou e-mail informado.');
    } catch {
      const texto = `Nome: ${d.nome}\nEmpresa: ${d.empresa}\nE-mail: ${d.email}\n\n${d.busca}`;
      mostrar('Não consegui registrar por aqui. O texto já está pronto para seguir por outro caminho.', 'https://wa.me/5521920509475?text=' + encodeURIComponent(texto));
    } finally {
      btn.disabled = false;
      btn.textContent = 'Enviar';
    }
  });
})();
