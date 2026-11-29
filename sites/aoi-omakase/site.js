// Troque os dados abaixo pelos do restaurante. Textos, cardápio e preços ficam no index.html.
const SITE = {
  nome: 'Aoi',
  bairro: 'Botafogo',
  rua: 'Rua Voluntários da Pátria',   // só a rua, sem número, ou com número se quiser mostrar
  cidade: 'Rio de Janeiro',
  whatsapp: '',                        // só dígitos, com 55 e DDD, ex.: 5521999990000
  instagram: '',                       // ex.: https://www.instagram.com/seu_perfil/
  diasAbertos: [2, 3, 4, 5, 6],        // dias com sessão (0 = domingo ... 6 = sábado)
};

const $$ = (s, raiz = document) => raiz.querySelectorAll(s);

// ---------- dados ----------
$$('[data-nome]').forEach(el => { el.textContent = SITE.nome; });
$$('[data-bairro]').forEach(el => { el.textContent = SITE.bairro; });
$$('[data-rua]').forEach(el => { el.textContent = SITE.rua; });
$$('[data-cidade]').forEach(el => { el.textContent = SITE.cidade; });
$$('[data-ano]').forEach(el => { el.textContent = new Date().getFullYear(); });
$$('[data-mapa]').forEach(a => {
  a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${SITE.nome} ${SITE.rua}, ${SITE.bairro}, ${SITE.cidade}`);
});
const remover = el => (el.closest('[data-opcional]') || el).remove();
const wa = texto => SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}` : '';
$$('[data-whatsapp]').forEach(a => { const u = wa(`Olá! Quero saber mais sobre o ${SITE.nome} Omakase.`); if (u) a.href = u; else remover(a); });
$$('[data-instagram]').forEach(a => { if (SITE.instagram) a.href = SITE.instagram; else remover(a); });
if (SITE.instagram) {
  const perfil = SITE.instagram.replace(/\/+$/, '').split('/').pop();
  $$('[data-instagram-nome]').forEach(el => { el.textContent = '@' + perfil; });
}

// ---------- topo: fica sólido depois da abertura; menu no celular ----------
const topo = document.getElementById('topo');
const entrada = document.getElementById('inicio');
const botaoMenu = topo.querySelector('.nav__botao');
const atualizaTopo = () => {
  const limite = entrada ? entrada.offsetHeight - topo.offsetHeight - 40 : 40;
  topo.classList.toggle('solido', window.scrollY > limite);
};
window.addEventListener('scroll', atualizaTopo, { passive: true });
window.addEventListener('resize', atualizaTopo);
atualizaTopo();

const fechaMenu = () => { topo.classList.remove('aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); };
botaoMenu.addEventListener('click', () => {
  const abrir = botaoMenu.getAttribute('aria-expanded') !== 'true';
  topo.classList.toggle('aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', String(abrir));
});
$$('.nav__lista a').forEach(a => a.addEventListener('click', fechaMenu));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && topo.classList.contains('aberto')) { fechaMenu(); botaoMenu.focus(); }
});
window.matchMedia('(min-width: 820px)').addEventListener('change', e => { if (e.matches) fechaMenu(); });

// ---------- cardápio em abas (sem JS, todas as categorias aparecem uma embaixo da outra) ----------
const abas = [...$$('.aba')];
const paineis = abas.map(a => document.getElementById(a.getAttribute('aria-controls')));
const escolhe = (i, foco) => {
  abas.forEach((a, j) => {
    const ativa = i === j;
    a.setAttribute('aria-selected', String(ativa));
    a.tabIndex = ativa ? 0 : -1;
    paineis[j].hidden = !ativa;
  });
  if (foco) abas[i].focus();
};
abas.forEach((a, i) => {
  a.addEventListener('click', () => escolhe(i));
  a.addEventListener('keydown', e => {
    const passos = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in passos) { e.preventDefault(); escolhe((i + passos[e.key] + abas.length) % abas.length, true); }
    else if (e.key === 'Home') { e.preventDefault(); escolhe(0, true); }
    else if (e.key === 'End') { e.preventDefault(); escolhe(abas.length - 1, true); }
  });
});
if (abas.length) escolhe(0);

// ---------- reserva: confere os campos e abre o WhatsApp com o pedido pronto ----------
const form = document.getElementById('form-reserva');
if (form) {
  const status = form.querySelector('.status');
  const campos = [...form.querySelectorAll('input, select')];
  const dia = form.querySelector('#r-dia');
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  dia.min = iso(new Date());
  const diaOk = () => {
    if (!dia.value) return true; // "obrigatório" é conferido pelo próprio campo
    const [a, m, d] = dia.value.split('-').map(Number);
    const data = new Date(a, m - 1, d);
    return dia.value >= dia.min && SITE.diasAbertos.includes(data.getDay());
  };
  const confere = el => {
    if (el === dia) el.setCustomValidity(diaOk() ? '' : 'dia fechado');
    const ok = el.checkValidity();
    const erro = document.getElementById(el.getAttribute('aria-describedby'));
    if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
    if (erro) erro.hidden = ok;
    return ok;
  };
  campos.forEach(el => el.addEventListener(el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input', () => {
    if (el.getAttribute('aria-invalid') === 'true' || el === dia) confere(el);
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ruins = campos.filter(el => !confere(el));
    if (ruins.length) {
      status.textContent = ruins.length === 1 ? 'Falta corrigir 1 campo.' : `Faltam corrigir ${ruins.length} campos.`;
      ruins[0].focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const [a, m, dd] = d.dia.split('-');
    const linhas = [`Olá! Quero reservar o balcão do ${SITE.nome}.`, `Nome: ${d.nome.trim()}`, `Dia: ${dd}/${m}/${a}`, `Sessão: ${d.sessao}`, `Pessoas: ${d.pessoas}`];
    if (d.obs && d.obs.trim()) linhas.push(`Restrições: ${d.obs.trim()}`);
    const link = wa(linhas.join('\n'));
    if (!link) { status.textContent = 'As reservas ainda não estão abertas por aqui. Configure o número do WhatsApp em site.js.'; return; }
    status.textContent = 'Abrindo o WhatsApp com o pedido de reserva.';
    const janela = window.open(link, '_blank');
    if (janela) janela.opener = null; else window.location.href = link;
  });
}
