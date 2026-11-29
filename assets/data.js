/* ==========================================================================
   EB Agro 2.0 — dados de exemplo e helpers do modelo "mesa assistida"
   (Janelas, Oportunidades, Clientes, Funis, Pré-venda, Radar, Integrações)
   Carregar depois de main.js. Piloto: regiões Sul, Baixada e Guaporé do MT.
   ========================================================================== */
(function () {
  'use strict';
  const I = window.EBIcons;

  /* ---------- Ícones extras ---------- */
  Object.assign(I, {
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 001.5.86l12.5-7.5a1 1 0 000-1.72L8.5 3.64A1 1 0 007 4.5z"/></svg>',
    chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="M21 16l-5.5-5.5L5 20"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c3 0 5.5 1.6 5.5 4.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="M12 3v9l6.4 6.4"/></svg>',
    funnel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
    window: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 20V9"/></svg>',
    handshake2: I.handshake,
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5M15 8l4 4-4 4M9 12h10"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  });

  /* ---------- Ciclo da Janela e status ---------- */
  window.EBCycle = [
    { k: 'pre-demanda',  l: 'Pré-demanda',  s: 'compradores mapeados' },
    { k: 'pre-abertura', l: 'Pré-abertura', s: 'checklist bloqueante' },
    { k: 'aberta',       l: 'Aberta',       s: '8h às 20h' },
    { k: 'fechamento',   l: 'Fechamento',   s: 'aceite assistido' },
    { k: 'pos-janela',   l: 'Pós-Janela',   s: 'Acertos EB · SLI' },
  ];

  const S = {
    'pre-demanda':  { l: 'Pré-demanda',       c: 'status--pre' },
    'pre-abertura': { l: 'Pré-abertura',      c: 'status--pre' },
    'aberta':       { l: 'Aberta · 8h–20h',   c: 'status--aberta' },
    'fechamento':   { l: 'Em fechamento',     c: 'status--info' },
    'pos-janela':   { l: 'Pós-Janela',        c: 'status--pos' },
    'fechada':      { l: 'Encerrada',         c: 'status--fechada' },
    // Catálogo de Oportunidades
    'ativa':        { l: 'Medindo interesse', c: 'status--ok' },
    'em-analise':   { l: 'Em análise EB Agro',c: 'status--warn' },
    'migrada':      { l: 'Migrou p/ Janela',  c: 'status--info' },
    'expirada':     { l: 'Expirada · 10 dias',c: 'status--fechada' },
    // Cadastro
    'inicial':      { l: 'Cadastro inicial',  c: 'status--neutral' },
    'pendente':     { l: 'Em validação',      c: 'status--warn' },
    'validado':     { l: 'Completo · validado', c: 'status--ok' },
    // Ofertas
    'enviada':      { l: 'Enviada',           c: 'status--info' },
    'em-conducao':  { l: 'Em condução',       c: 'status--warn' },
    'superada':     { l: 'Superada',          c: 'status--warn' },
    'aceita':       { l: 'Aceita',            c: 'status--ok' },
    'recusada':     { l: 'Recusada',          c: 'status--fechada' },
    // Integrações / exceções
    'ativo':        { l: 'Ativo',             c: 'status--ok' },
    'homologacao':  { l: 'Em homologação',    c: 'status--warn' },
    'aprovada':     { l: 'Aprovada',          c: 'status--ok' },
    'negada':       { l: 'Negada',            c: 'status--danger' },
  };
  window.EBStatusMap = S;
  window.EBStatus = function (k) { const s = S[k] || { l: k, c: 'status--neutral' }; return '<span class="status ' + s.c + '">' + s.l + '</span>'; };

  /* ---------- Checklist bloqueante de abertura ---------- */
  window.EBChecklistItems = [
    { t: 'Lote filmado',                         s: 'vídeo validado pela equipe de campo',            who: 'Campo' },
    { t: 'Lote pesado',                          s: 'pesagem com método e controle',                  who: 'Campo' },
    { t: 'Lote validado',                        s: 'critério e clareza — padrão EB Agro',            who: 'Comercial' },
    { t: 'Preço calibrado',                      s: 'referência do Radar + alinhamento com vendedor', who: 'Comercial' },
    { t: 'Compradores compatíveis mapeados',     s: 'mín. 10 com interesse real (Pré-venda)',         who: 'Pré-venda' },
    { t: 'Responsável definido',                 s: 'consultor que conduz a Janela',                  who: 'Gestão' },
    { t: 'Horário definido',                     s: 'ofertas das 8h às 20h · até 5 dias',             who: 'Gestão' },
  ];

  /* ---------- Janelas de Ofertas ---------- */
  window.EBJanelas = [
    { id: 'JAN-0927', lote: '0004', title: '55 Machos Nelore',           cat: 'Corte',    sexo: 'Macho', qty: 55, peso: '370,00', raca: 'Nelore',           loc: 'Rondonópolis/MT',       regiao: 'Sul',     status: 'aberta',       data: '27/11/2026', precoRef: '14,60', melhor: '14,80', ofertas: 3, mapeados: 15, ativados: 10, resp: 'Ana P.',    ck: [1,1,1,1,1,1,1] },
    { id: 'JAN-0924', lote: '0224', title: '30 Machos Nelore',           cat: 'Corte',    sexo: 'Macho', qty: 30, peso: '223,00', raca: 'Nelore',           loc: 'Rosário Oeste/MT',      regiao: 'Baixada', status: 'aberta',       data: '24/09/2026', precoRef: '16,50', melhor: '16,80', ofertas: 4, mapeados: 14, ativados: 9,  resp: 'Carlos M.', ck: [1,1,1,1,1,1,1] },
    { id: 'JAN-0925', lote: '0242', title: '25 Machos ½ Angus',          cat: 'Genética', sexo: 'Macho', qty: 25, peso: '341,00', raca: '½ Aberdeen Angus', loc: 'Cáceres/MT',            regiao: 'Baixada', status: 'pre-abertura', data: '25/09/2026', precoRef: '18,40', melhor: null,    ofertas: 0, mapeados: 11, ativados: 0,  resp: 'Ana P.',    ck: [1,1,1,1,0,1,1] },
    { id: 'JAN-0926', lote: '0248', title: '60 Fêmeas Nelore P.O',       cat: 'Genética', sexo: 'Fêmea', qty: 60, peso: '295,00', raca: 'Nelore P.O',       loc: 'Pontes e Lacerda/MT',   regiao: 'Guaporé', status: 'pre-demanda',  data: '26/09/2026', precoRef: '19,10', melhor: null,    ofertas: 0, mapeados: 6,  ativados: 0,  resp: 'Carlos M.', ck: [1,1,0,0,0,1,0] },
    { id: 'JAN-0919', lote: '0270', title: '80 Machos Cruz. Industrial', cat: 'Corte',    sexo: 'Macho', qty: 80, peso: '245,00', raca: 'Cruzamento Industrial', loc: 'Rondonópolis/MT',  regiao: 'Sul',     status: 'fechamento',   data: '19/09/2026', precoRef: '17,30', melhor: '17,45', ofertas: 6, mapeados: 16, ativados: 12, resp: 'Ana P.',    ck: [1,1,1,1,1,1,1] },
    { id: 'JAN-0917', lote: '0259', title: '40 Machos Brahmanel',        cat: 'Corte',    sexo: 'Macho', qty: 40, peso: '278,00', raca: 'Brahmanel',        loc: 'Jaciara/MT',            regiao: 'Sul',     status: 'pos-janela',   data: '17/09/2026', precoRef: '17,00', melhor: '17,10', ofertas: 5, mapeados: 13, ativados: 10, resp: 'Carlos M.', ck: [1,1,1,1,1,1,1], fechado: true, valorFechado: '17,10' },
    { id: 'JAN-0912', lote: '0237', title: '72 Machos Senepol',          cat: 'Corte',    sexo: 'Macho', qty: 72, peso: '265,00', raca: 'Senepol',          loc: 'Vila Bela/MT',          regiao: 'Guaporé', status: 'fechada',      data: '12/09/2026', precoRef: '17,80', melhor: '17,60', ofertas: 3, mapeados: 12, ativados: 8,  resp: 'Ana P.',    ck: [1,1,1,1,1,1,1], fechado: false, motivoPerda: 'Preço abaixo do mínimo do vendedor' },
  ];

  /* ---------- Catálogo de Oportunidades (pré-cadastro, 10 dias) ---------- */
  window.EBOportunidades = [
    { id: 'OP-008', title: '25 Vacas Paridas Nelore', cat: 'Vaca parida', sexo: 'Fêmea', qty: 25, peso: '494,00', raca: 'Nelore',  loc: 'Gaúcha do Norte/MT',          regiao: 'Norte',   publicado: '23/11/2026', restam: 8,  interessados: 5,  status: 'ativa' },
    { id: 'OP-006', title: '120 Machos Nelore',     cat: 'Corte',    sexo: 'Macho', qty: 120, peso: '300,00', raca: 'Nelore',   loc: 'Pontes e Lacerda/MT',          regiao: 'Guaporé', publicado: '21/11/2026', restam: 6,  interessados: 11, status: 'ativa' },
    { id: 'OP-118', title: '48 Fêmeas Brangus',     cat: 'Genética', sexo: 'Fêmea', qty: 48, peso: '318,50', raca: 'Brangus',   loc: 'Poconé/MT',                    regiao: 'Baixada', publicado: '14/09/2026', restam: 6,  interessados: 9,  status: 'ativa' },
    { id: 'OP-121', title: '55 Fêmeas ½ Senepol',   cat: 'Corte',    sexo: 'Fêmea', qty: 55, peso: '302,00', raca: '½ Senepol', loc: 'Primavera do Leste/MT',        regiao: 'Sul',     publicado: '17/09/2026', restam: 9,  interessados: 3,  status: 'ativa' },
    { id: 'OP-115', title: '90 Machos Anelorado',   cat: 'Corte',    sexo: 'Macho', qty: 90, peso: '210,00', raca: 'Anelorado', loc: 'Comodoro/MT',                  regiao: 'Guaporé', publicado: '11/09/2026', restam: 2,  interessados: 14, status: 'ativa' },
    { id: 'OP-123', title: '35 Machos Nelore',      cat: 'Corte',    sexo: 'Macho', qty: 35, peso: '236,00', raca: 'Nelore',    loc: 'Sto. Antônio de Leverger/MT',  regiao: 'Baixada', publicado: '19/09/2026', restam: 10, interessados: 0,  status: 'em-analise' },
    { id: 'OP-109', title: '60 Fêmeas Nelore P.O',  cat: 'Genética', sexo: 'Fêmea', qty: 60, peso: '295,00', raca: 'Nelore P.O',loc: 'Pontes e Lacerda/MT',          regiao: 'Guaporé', publicado: '05/09/2026', restam: 0,  interessados: 12, status: 'migrada', janela: 'JAN-0926' },
    { id: 'OP-104', title: '22 Machos Brangus',     cat: 'Corte',    sexo: 'Macho', qty: 22, peso: '288,00', raca: 'Brangus',   loc: 'Alto Araguaia/MT',             regiao: 'Sul',     publicado: '01/09/2026', restam: 0,  interessados: 2,  status: 'expirada' },
  ];

  /* ==========================================================================
     Layout v2 (reunião nov/2026) — regras, permissões e dados das telas públicas
     ========================================================================== */

  /* Regras da Janela de Ofertas (slide 8). O slide 18 ainda pede decisão entre
     8h–20h / até 5 dias (Como Funciona) e corte às 18h / 1 a 3 dias (chamado). */
  window.EBRules = {
    horaAbre: 8, horaFecha: 20,      // ofertas das 8h às 20h
    diasMax: 5,                      // um lote fica até 5 dias no ar
    respostaH: 24,                   // oferta aceita ou recusada em até 24 h
    passo: 0.10,                     // passo dos botões − e + (R$/kg). A DEFINIR
    comissaoComprador: 0.025,        // exibida em R$ (slide 12: 2,5% → R$ 7.580,38)
    comissaoVendedor: 0.025,         // premissa: vendedor também vê a dele em R$
    radarNivel1: true,               // nível 1 no Radar: "A definir" (slide 6)
    pagamento: 'À vista',
  };

  /* Permissões por nível de cadastro (slide 6) */
  window.EBCan = function (action, lv) {
    lv = lv || window.EBSession.level;
    const completo = lv === 'validado';
    switch (action) {
      case 'verLotes':      return true;
      case 'verPreco':      return lv !== 'visitante';   // visitante não vê preço,
      case 'verDetalhes':   return lv !== 'visitante';   // nem detalhes,
      case 'verLocal':      return lv !== 'visitante';   // nem localização
      case 'ofertar':       return completo;
      case 'cadastrarLote': return completo;
      case 'radar':         return lv === 'visitante' ? false : (completo || window.EBRules.radarNivel1);
      default:              return completo;
    }
  };

  /* O que mostrar quando a ação não é permitida */
  window.EBGateInfo = function (action, next) {
    const lv = window.EBSession.level;
    const n = encodeURIComponent(next || (location.pathname.split('/').pop() + location.search));
    const verbo = { ofertar: 'fazer ofertas', cadastrarLote: 'anunciar seu lote', radar: 'usar o Radar de Oportunidades', verDetalhes: 'ver os detalhes do lote', verPreco: 'ver os valores' }[action] || 'continuar';
    if (lv === 'visitante') return { t: 'Entre para ' + verbo, p: 'Faça login ou crie sua conta grátis em 1 minuto. Depois você volta direto para cá.', cta: 'Entrar', href: 'login.html?next=' + n, cta2: 'Criar conta', href2: 'cadastrar.html?next=' + n };
    if (lv === 'inicial') return { t: 'Complete seu cadastro para ' + verbo, p: 'Envie documentos e dados da propriedade. Depois da validação da EB Agro, você pode ofertar, anunciar e negociar.', cta: 'Completar cadastro', href: 'cadastrar.html?step=2&next=' + n };
    return { t: 'Seu cadastro está em validação', p: 'Assim que a EB Agro validar seus dados você poderá ' + verbo + '. Acompanhe na Área do Cliente.', cta: 'Ir para a Área do Cliente', href: 'conta.html' };
  };

  /* Janela modal de aviso (login, cadastro completo, validação) */
  window.EBGate = function (action, next) {
    const g = window.EBGateInfo(action, next);
    let m = document.getElementById('ebGate');
    if (!m) { m = document.createElement('div'); m.id = 'ebGate'; m.className = 'eb-sheet'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); document.body.appendChild(m); }
    m.innerHTML = '<div class="eb-sheet__box"><button class="eb-sheet__x" type="button" aria-label="Fechar">' + I.close + '</button>' +
      '<span class="eb-sheet__ic">' + I.lock + '</span><h3>' + g.t + '</h3><p>' + g.p + '</p>' +
      '<div class="eb-sheet__act"><a class="btn btn--primary btn--block" href="' + g.href + '">' + g.cta + '</a>' + (g.href2 ? '<a class="btn btn--ghost btn--block" href="' + g.href2 + '">' + g.cta2 + '</a>' : '') + '</div></div>';
    const close = () => m.classList.remove('open');
    m.querySelector('.eb-sheet__x').onclick = close;
    m.onclick = e => { if (e.target === m) close(); };
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    requestAnimationFrame(() => m.classList.add('open'));
    m.querySelector('.btn').focus({ preventScroll: true });
    return false;
  };
  /* Atalho: true se pode; senão abre o aviso */
  window.EBAllow = function (action, next) { return window.EBCan(action) ? true : window.EBGate(action, next); };

  /* ---------- Dados extras dos lotes da Janela (visualizações, prazos, anotações, validação) ---------- */
  const LOTE_EXTRA = {
    'JAN-0927': { views: 30, fechaDias: 1, abreDiasAntes: 2, anot: 'Machos Nelore filhos de touros PO, criados a pasto. Lote homogêneo, com vacinação em dia e manejo sanitário completo. Animais disponíveis para embarque imediato após o fechamento da janela.', val: [1, 1, 1], pesoEmbarque: true },
    'JAN-0924': { views: 41, fechaDias: 3, abreDiasAntes: 1, anot: 'Machos Nelore desmamados, recria a pasto com suplementação. Vacinação contra aftosa e brucelose em dia. Embarque em até 5 dias após o aceite.', val: [1, 0, 1], pesoEmbarque: false },
    'JAN-0919': { views: 64, fechaDias: 0, abreDiasAntes: 4, anot: 'Cruzamento industrial (Angus × Nelore) em terminação. Lote uniforme, manejo sanitário completo e pesagem prevista no embarque.', val: [1, 1, 1], pesoEmbarque: true },
  };
  const pad6 = s => String(s).replace(/\D/g, '').padStart(6, '0');
  const brl = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  window.EBfmt = brl;

  function store(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  window.EBStore = { get: store, set: save };

  /* Lote público da Janela, com tudo calculado */
  window.EBLote = function (j) {
    const x = LOTE_EXTRA[j.id] || { views: 12, fechaDias: 2, abreDiasAntes: 1, anot: '', val: j.ck.slice(0, 3), pesoEmbarque: false };
    const code = 'LT-' + pad6(j.lote);
    const peso = num(j.peso);
    const minhas = store('eb_ofertas').filter(o => o.code === code);
    const minha = minhas.length ? Math.max.apply(null, minhas.map(o => o.preco)) : 0;
    const base = num(j.melhor || j.precoRef);
    const oferta = Math.max(base, minha);
    const fecha = new Date(); fecha.setHours(window.EBRules.horaFecha, 0, 0, 0); fecha.setDate(fecha.getDate() + x.fechaDias);
    const abre = new Date(fecha); abre.setDate(abre.getDate() - x.fechaDias - x.abreDiasAntes); abre.setHours(window.EBRules.horaAbre, 0, 0, 0);
    const ms = Math.max(0, fecha - new Date());
    return Object.assign({}, j, x, {
      code, pesoN: peso, oferta, porCabeca: oferta * peso, minha,
      ofertasN: j.ofertas + minhas.length,
      fecha, abre, restD: Math.floor(ms / 864e5), restH: Math.floor((ms % 864e5) / 36e5),
      aberta: j.status === 'aberta' || j.status === 'fechamento',
      sugerida: Math.round((oferta + window.EBRules.passo) * 100) / 100,
    });
  };
  window.EBLotesAbertos = () => window.EBJanelas.filter(j => j.status === 'aberta' || j.status === 'fechamento').map(window.EBLote);
  window.EBLotePorCodigo = function (c) {
    const j = window.EBJanelas.find(x => x.id === c || 'LT-' + pad6(x.lote) === c);
    return j ? window.EBLote(j) : null;
  };
  const dt = d => d.toLocaleDateString('pt-BR');
  const dth = d => dt(d) + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  window.EBdt = dt; window.EBdth = dth;

  /* Cronômetro "Encerra em" */
  window.EBTimer = function (l) {
    return '<div class="lt-timer"><span class="lt-timer__l">' + I.clock + 'Encerra em</span>' +
      '<span class="lt-timer__n"><b>' + String(l.restD).padStart(2, '0') + '</b><small>' + (l.restD === 1 ? 'dia' : 'dias') + '</small></span>' +
      '<span class="lt-timer__n"><b>' + String(l.restH).padStart(2, '0') + '</b><small>horas</small></span></div>';
  };
  window.EBValBadges = function (l) {
    const b = [['Filmado EB Agro', I.video], ['Pesagem ao Embarque', I.scale], ['Validado', I.shield]];
    return '<div class="lt-badges">' + b.filter((x, i) => i === 1 ? l.pesoEmbarque : l.val[i]).map(x => '<span class="lt-badge">' + x[1] + x[0] + '</span>').join('') + '</div>';
  };

  /* Card horizontal da listagem da Janela (slide 9) */
  window.EBLoteRow = function (l) {
    const can = window.EBCan('verPreco');
    const href = 'janela.html?lote=' + l.code;
    return '<article class="lt-row" data-raca="' + l.raca + '" data-cat="' + l.cat + '" data-regiao="' + l.regiao + '">' +
      '<a class="lt-row__media lt-pattern" href="' + href + '" data-need="verDetalhes" aria-label="Ver ' + l.title + '">' + window.EBTimer(l) +
        (l.val[2] ? '<span class="lt-valid">' + I.shield + 'Validado</span>' : '') + '</a>' +
      '<div class="lt-row__body">' +
        '<h3><a href="' + href + '" data-need="verDetalhes">' + l.title + '</a></h3>' +
        '<div class="lt-boxes">' +
          '<div class="lt-box"><span>' + (l.pesoEmbarque ? 'Peso médio estimado' : 'Peso médio') + '</span><b>' + l.peso + ' kg</b></div>' +
          '<div class="lt-box"><span>Localização</span><b>' + (window.EBCan('verLocal') ? l.loc.replace('/', ' / ') : '<i class="lt-lock">' + I.lock + 'Entre para ver</i>') + '</b></div>' +
        '</div>' +
        '<div class="lt-meta"><span class="lt-code">Lote ' + l.code + '</span><span>' + I.eye + '<b>' + l.views + '</b> visualizações</span></div>' +
      '</div>' +
      '<div class="lt-row__offer">' +
        '<span class="lt-k">Oferta atual</span>' +
        (can ? '<div class="lt-price">R$ ' + brl(l.oferta) + ' <small>/kg</small></div>' : '<div class="lt-price lt-price--lock">' + I.lock + ' Entre para ver</div>') +
        '<a class="btn btn--primary btn--lg lt-cta" href="' + href + '#ofertar" data-need="ofertar">Faça sua Oferta</a>' +
        '<span class="lt-props">' + I.user + '<b>' + String(l.ofertasN).padStart(2, '0') + '</b> propostas recebidas</span>' +
      '</div></article>';
  };

  /* ---------- Radar de Oportunidades: anúncios de venda (LT-) e demandas de compra (DC-) ---------- */
  const RADAR_EXTRA = {
    'OP-008': { preco: '14,50', obs: 'Vacas paridas com bezerro ao pé' },
    'OP-006': { preco: '14,20', obs: 'Machos desmamados, prontos para recria' },
    'OP-118': { preco: '15,20', obs: 'Fêmeas Brangus de cria, boa conformação' },
    'OP-121': { preco: '16,90', obs: 'Lote padronizado, vacinação em dia' },
    'OP-115': { preco: '16,10', obs: 'Machos anelorados para recria' },
    'OP-123': { preco: '15,80', obs: 'Aguardando validação EB Agro' },
  };
  window.EBDemandas = [
    { id: 'DC-000003', title: 'Compra de 300 bezerros', qty: 300, cat: 'Bezerro', pesoMin: 180, pesoMax: 240, regiao: 'Vale do Guaporé / MT', precoMin: '18,00', precoMax: '19,50', publicado: '22/11/2026', obs: 'Bezerros desmamados, preferência Nelore ou anelorados.', status: 'aberta' },
    { id: 'DC-000005', title: 'Compra de 80 novilhas', qty: 80, cat: 'Novilha', pesoMin: 250, pesoMax: 300, regiao: 'Baixada Cuiabana / MT', precoMin: '15,20', precoMax: '16,00', publicado: '25/11/2026', obs: 'Novilhas para reposição, aptas à reprodução.', status: 'aberta' },
  ];
  window.EBAnuncio = function (o) {
    const x = RADAR_EXTRA[o.id] || { preco: '15,00', obs: '' };
    const preco = num(x.preco), peso = num(o.peso);
    return Object.assign({}, o, x, { code: 'LT-' + pad6(o.id), tipo: 'venda', precoN: preco, pesoN: peso, porCabeca: preco * peso });
  };
  window.EBAnunciosAbertos = () => window.EBOportunidades.filter(o => o.status === 'ativa').map(window.EBAnuncio);
  window.EBRadarCount = () => window.EBAnunciosAbertos().length + window.EBDemandas.filter(d => d.status === 'aberta').length;
  window.EBRadarItem = function (code) {
    if (/^DC-/.test(code)) { const d = window.EBDemandas.find(x => x.id === code); return d ? Object.assign({ tipo: 'demanda', code: d.id }, d) : null; }
    const o = window.EBOportunidades.find(x => 'LT-' + pad6(x.id) === code || x.id === code);
    return o ? window.EBAnuncio(o) : null;
  };
  window.EBInteresse = {
    has: code => store('eb_interesses').indexOf(code) >= 0,
    toggle: code => { const l = store('eb_interesses'); const i = l.indexOf(code); if (i >= 0) l.splice(i, 1); else l.push(code); save('eb_interesses', l); return i < 0; },
  };
  window.EBInterestBtn = function (a, big) {
    const on = window.EBInteresse.has(a.code);
    if (a.tipo === 'demanda') return '<button type="button" class="btn rd-btn rd-btn--animais ' + (on ? 'is-on' : '') + '" data-int="' + a.code + '" data-kind="animais">' + (on ? I.check + ' Animais informados' : I.plus + ' Tenho animais') + '</button>';
    return '<button type="button" class="btn rd-btn ' + (on ? 'is-on' : '') + '" data-int="' + a.code + '" data-kind="venda">' + (on ? I.check + ' Interesse registrado' : I.heart + (big ? ' Tenho interesse neste lote' : ' Tenho interesse')) + '</button>';
  };
  /* Clique nos botões de interesse (delegado). Respeita a permissão do Radar. */
  window.EBBindInterest = function (root) {
    (root || document).addEventListener('click', function (e) {
      const b = e.target.closest('[data-int]'); if (!b) return;
      e.preventDefault();
      if (!window.EBAllow('radar')) return;
      const on = window.EBInteresse.toggle(b.dataset.int);
      b.classList.toggle('is-on', on);
      b.innerHTML = b.dataset.kind === 'animais'
        ? (on ? I.check + ' Animais informados' : I.plus + ' Tenho animais')
        : (on ? I.check + ' Interesse registrado' : I.heart + (b.classList.contains('rd-btn--big') ? ' Tenho interesse neste lote' : ' Tenho interesse'));
    });
  };
  window.EBRadarCard = function (a) {
    const href = 'anuncio.html?id=' + a.code;
    const dem = a.tipo === 'demanda';
    return '<article class="rd-card" data-tipo="' + a.tipo + '">' +
      '<a class="rd-card__media ' + (dem ? 'rd-pattern-dc' : 'lt-pattern') + '" href="' + href + '" data-need="radar"><span class="rd-code">' + a.code + '</span>' +
        (dem ? '<span class="rd-dc-ic">' + I.search + '</span><span class="rd-dc-t">Cliente procurando lote</span>' : '') + '</a>' +
      '<div class="rd-card__body">' +
        '<div class="rd-kind"><span>' + (dem ? 'Demanda de compra' : 'Oportunidade de venda') + '</span><span class="rd-open">Aberta</span></div>' +
        '<h3>' + a.title + '</h3>' +
        '<div class="lt-boxes lt-boxes--sm">' +
          (dem ? '<div class="lt-box"><span>Peso desejado</span><b>' + a.pesoMin + ' a ' + a.pesoMax + ' kg</b></div><div class="lt-box"><span>Região</span><b>' + a.regiao + '</b></div>'
               : '<div class="lt-box"><span>Peso estimado</span><b>' + a.peso + ' kg</b></div><div class="lt-box"><span>Localização</span><b>' + a.loc.replace('/', ' / ') + '</b></div>') +
        '</div>' +
        '<div class="rd-price"><span class="lt-k">' + (dem ? 'Preço pago' : 'Preço') + '</span>' +
          (dem ? '<div class="lt-price">R$ ' + a.precoMin + ' a ' + a.precoMax + ' <small>/kg</small></div>'
               : '<div class="lt-price">R$ ' + a.preco + ' <small>/kg</small></div><div class="lt-cab">R$ ' + brl(a.porCabeca) + '<small>/cabeça</small></div>') +
        '</div>' +
        '<div class="rd-foot">' + window.EBInterestBtn(a) + '<a class="rd-go" href="' + href + '" data-need="radar" aria-label="Ver ' + a.code + '">' + I.chev + '</a></div>' +
      '</div></article>';
  };

  /* Links que exigem permissão (data-need="acao"): abre o aviso em vez de navegar */
  document.addEventListener('click', function (e) {
    const a = e.target.closest('[data-need]'); if (!a) return;
    if (window.EBCan(a.dataset.need)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.EBGate(a.dataset.need, a.getAttribute('href'));
  }, true);

  /* ---------- CRM: clientes ---------- */
  window.EBClientes = [
    { nome: 'Fazenda Santa Luzia',     contato: 'João Almeida',  mun: 'Rosário Oeste/MT',   regiao: 'Baixada', nivel: 'validado', carteira: 'EB Leilões', resp: 'Carlos M.', perfil: 'Vendedor',  cat: 'Corte',                     ultimo: 'hoje',      sla: 'ok' },
    { nome: 'Agropecuária Vale Verde', contato: 'Marta Rocha',   mun: 'Rondonópolis/MT',    regiao: 'Sul',     nivel: 'validado', carteira: 'EB Agro',    resp: 'Ana P.',    perfil: 'Comprador', cat: 'Corte · Machos 180–260 kg', ultimo: 'ontem',     sla: 'ok' },
    { nome: 'Rancho Guaporé',          contato: 'Pedro Lima',    mun: 'Pontes e Lacerda/MT',regiao: 'Guaporé', nivel: 'pendente', carteira: 'EB Agro',    resp: 'Carlos M.', perfil: 'Ambos',     cat: 'Genética',                  ultimo: 'há 2 dias', sla: 'late' },
    { nome: 'Sítio Boa Esperança',     contato: 'Luciana Teles', mun: 'Cáceres/MT',         regiao: 'Baixada', nivel: 'inicial',  carteira: '—',          resp: '—',         perfil: 'Comprador', cat: '—',                         ultimo: 'há 3h',     sla: 'ok' },
    { nome: 'Fazenda Três Lagoas',     contato: 'Roberto Nunes', mun: 'Jaciara/MT',         regiao: 'Sul',     nivel: 'validado', carteira: 'EB Leilões', resp: 'Ana P.',    perfil: 'Comprador', cat: 'Corte · Fêmeas',            ultimo: 'hoje',      sla: 'ok' },
    { nome: 'Estância Rio Branco',     contato: 'Helena Prado',  mun: 'Vila Bela/MT',       regiao: 'Guaporé', nivel: 'validado', carteira: 'EB Agro',    resp: 'Carlos M.', perfil: 'Vendedor',  cat: 'Corte',                     ultimo: 'há 5 dias', sla: 'late' },
    { nome: 'Agro Leverger',           contato: 'Tiago Souza',   mun: 'Sto. A. de Leverger/MT', regiao: 'Baixada', nivel: 'pendente', carteira: 'EB Agro', resp: 'Ana P.',  perfil: 'Vendedor',  cat: 'Corte',                     ultimo: 'hoje',      sla: 'ok' },
    { nome: 'Fazenda Ipê Amarelo',     contato: 'Sérgio Matos',  mun: 'Cáceres/MT',         regiao: 'Baixada', nivel: 'validado', carteira: 'EB Leilões', resp: 'Carlos M.', perfil: 'Vendedor',  cat: 'Corte',                     ultimo: 'ontem',     sla: 'ok' },
  ];

  /* ---------- CRM: funis ---------- */
  window.EBFunilVendedores = {
    'Lead':                 [{ t: 'Faz. Água Limpa', m: 'Cáceres',        d: '2h',   sla: 'ok' }, { t: 'Sítio Recanto', m: 'Poconé', d: '5h', sla: 'ok' }],
    'Contato feito':        [{ t: 'Agro Leverger',   m: 'Leverger',       d: '1d',   sla: 'ok' }],
    'Lote pré-cadastrado':  [{ t: 'Faz. Santa Luzia',m: 'Rosário Oeste',  d: '3d',   sla: 'late' }, { t: 'Est. Rio Branco', m: 'Vila Bela', d: '2d', sla: 'ok' }],
    'Lote validado':        [{ t: 'Faz. Ipê Amarelo',m: 'Cáceres',        d: '1d',   sla: 'ok' }],
    'Em Janela':            [{ t: 'Faz. Boa Vista',  m: 'Rondonópolis',   d: 'hoje', sla: 'ok' }, { t: 'Faz. Santa Luzia', m: 'Rosário Oeste', d: 'hoje', sla: 'ok' }],
    'Fechado':              [{ t: 'Faz. Serra Azul', m: 'Jaciara',        d: '17/09',sla: 'ok' }],
  };
  window.EBFunilCompradores = {
    'Lead':                 [{ t: 'Sítio Boa Esperança', m: 'Cáceres',     d: '3h',   sla: 'ok' }, { t: 'Faz. Paraíso', m: 'Jaciara', d: '1d', sla: 'ok' }],
    'Qualificado':          [{ t: 'Rancho Guaporé',      m: 'P. e Lacerda',d: '2d',   sla: 'late' }],
    'Interesse em lote':    [{ t: 'Agrop. Vale Verde',   m: 'Rondonópolis',d: 'ontem',sla: 'ok' }, { t: 'Faz. Três Lagoas', m: 'Jaciara', d: 'hoje', sla: 'ok' }],
    'Ativado p/ Janela':    [{ t: 'Faz. Três Lagoas',    m: 'Jaciara',     d: 'hoje', sla: 'ok' }, { t: 'Agrop. Vale Verde', m: 'Rondonópolis', d: 'hoje', sla: 'ok' }, { t: 'Faz. Cachoeira', m: 'Cáceres', d: 'hoje', sla: 'ok' }],
    'Oferta registrada':    [{ t: 'Agrop. Vale Verde',   m: 'Rondonópolis',d: 'hoje', sla: 'ok' }],
    'Fechado':              [{ t: 'Faz. Monte Alto',     m: 'Rondonópolis',d: '17/09',sla: 'ok' }],
  };

  /* ---------- CRM: Pré-venda (compradores por categoria) ---------- */
  window.EBPreVenda = [
    { cat: 'Corte · Machos 180–260 kg',          compradores: 18, ativos: 11, regioes: 'Sul, Baixada',    janelas: 'JAN-0924' },
    { cat: 'Corte · Machos 260–350 kg',          compradores: 14, ativos: 9,  regioes: 'Sul',             janelas: 'JAN-0919, JAN-0917' },
    { cat: 'Corte · Fêmeas',                     compradores: 12, ativos: 7,  regioes: 'Baixada, Guaporé',janelas: '—' },
    { cat: 'Genética · Nelore P.O',              compradores: 9,  ativos: 5,  regioes: 'Guaporé',         janelas: 'JAN-0926' },
    { cat: 'Genética · Cruzados (Angus/Brangus)',compradores: 11, ativos: 6,  regioes: 'Sul, Baixada',    janelas: 'JAN-0925' },
  ];

  /* ---------- CRM: motivos de perda e exceções ---------- */
  window.EBMotivosPerda = [
    { m: 'Preço abaixo do mínimo do vendedor',      n: 7 },
    { m: 'Comprador sem cadastro completo a tempo', n: 4 },
    { m: 'Logística / frete inviável',              n: 3 },
    { m: 'Prazo de pagamento (somente à vista)',    n: 3 },
    { m: 'Lote reprovado na validação',             n: 2 },
    { m: 'Desistência do vendedor',                 n: 1 },
  ];
  window.EBExcecoes = [
    { data: '18/09/2026', janela: 'JAN-0919', tipo: 'Taxa 4%',   motivo: 'Volume relevante (80 cab.) + cliente estratégico', alcada: 'Gerência',              resp: 'Marlus C.', impacto: '−R$ 3,4 mil', status: 'aprovada' },
    { data: '12/09/2026', janela: 'JAN-0912', tipo: 'Taxa 3,5%', motivo: 'Solicitação do captador sem volume',              alcada: 'Diretoria (colegiado)', resp: '—',         impacto: '—',           status: 'negada' },
  ];

  /* ---------- Radar de Mercado (dados próprios) ---------- */
  window.EBRadar = {
    categorias: ['Machos 180–260', 'Machos 260–350', 'Fêmeas corte', 'Nelore P.O', 'Cruzados'],
    series: { 'Sul': [16.4, 17.1, 15.9, 18.8, 17.9], 'Baixada': [16.6, 17.3, 16.1, 19.0, 18.2], 'Guaporé': [16.1, 16.9, 15.7, 19.1, 17.6] },
    hist: [15.8, 16.0, 16.2, 16.1, 16.4, 16.5, 16.7, 16.6, 16.8, 16.9, 17.0, 16.9],
    fonte: 'Dados próprios: histórico Estância Bahia Leilões + negócios EB Agro, com validação humana. Sem IA e sem fontes externas nesta fase (piloto interno).',
    atualizado: '19/09/2026',
  };

  /* ---------- Integrações ---------- */
  window.EBIntegracoes = [
    { n: 'SLI',         d: 'Separação dos negócios EB Agro dentro do SLI · relatórios próprios', status: 'homologacao', resp: 'Jonathan Souza / Leopoldo', ultimo: 'sync há 12 min' },
    { n: 'Acertos EB',  d: 'Envio automático dos dados do negócio fechado ao setor de Acertos',  status: 'ativo',       resp: 'Financeiro',                ultimo: 'último envio: JAN-0917 · 17/09' },
    { n: 'CRM EB Agro', d: 'Registro de 100% dos eventos comerciais críticos',                   status: 'ativo',       resp: 'Rodrigo Costa',             ultimo: '0 lacunas de dado desde o MVP' },
  ];

  /* ==========================================================================
     Helpers de renderização
     ========================================================================== */
  const num = s => parseFloat(String(s).replace('.', '').replace(',', '.'));
  window.EBnum = num;
  window.EBbrl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  window.EBCycleHTML = function (status) {
    const order = ['pre-demanda', 'pre-abertura', 'aberta', 'fechamento', 'pos-janela'];
    let idx = order.indexOf(status); if (status === 'fechada') idx = 5;
    return '<div class="cycle">' + window.EBCycle.map((c, i) => {
      const cls = i < idx ? 'done' : (i === idx ? 'now' : '');
      return '<div class="c ' + cls + '"><span class="n">' + (i < idx ? I.check : (i + 1)) + '</span><b>' + c.l + '</b><small>' + c.s + '</small></div>';
    }).join('') + '</div>';
  };

  window.EBVBadges = function (ck) {
    const labels = [['Filmado', I.video], ['Pesado', I.scale], ['Validado', I.shield]];
    return '<div class="vbadges">' + labels.map((l, i) => '<span class="vbadge ' + (ck[i] ? '' : 'off') + '">' + l[1] + l[0] + '</span>').join('') + '</div>';
  };

  window.EBChecklistHTML = function (ck, editable) {
    return '<div class="checklist">' + window.EBChecklistItems.map((it, i) =>
      '<div class="ck ' + (ck[i] ? 'ok' : '') + '" data-i="' + i + '" ' + (editable ? '' : 'style="cursor:default"') + '>' +
      '<span class="box">' + I.check + '</span>' +
      '<span class="t">' + it.t + '<small>' + it.s + '</small></span>' +
      '<span class="who">' + it.who + '</span></div>').join('') + '</div>';
  };

  window.EBJanelaCard = function (j, i) {
    const done = j.ck.filter(Boolean).length;
    const right = j.status === 'aberta' || j.status === 'fechamento'
      ? '<span class="t">Melhor oferta</span><span class="big green">R$ ' + j.melhor + '<small style="font-size:.8rem;color:var(--muted)"> /kg</small></span><span class="small muted">' + j.ofertas + ' ofertas · ' + j.ativados + ' compradores ativados</span>'
      : j.status === 'pos-janela' || j.status === 'fechada'
        ? '<span class="t">' + (j.fechado ? 'Fechado em' : 'Encerrada') + '</span><span class="big">' + (j.fechado ? 'R$ ' + j.valorFechado : '—') + '</span><span class="small muted">' + (j.fechado ? 'aceite assistido · Acertos EB' : j.motivoPerda) + '</span>'
        : '<span class="t">Preço de referência</span><span class="big">R$ ' + j.precoRef + '<small style="font-size:.8rem;color:var(--muted)"> /kg</small></span><span class="small muted">checklist ' + done + '/7 · ' + j.mapeados + ' compradores mapeados</span>';
    return '<a class="jcard reveal in" href="janela.html?janela=' + j.id + '">' +
      '<div class="jm">' + window.EBStatus(j.status) + window.EBPasture(i % 3) + '</div>' +
      '<div class="jb"><span class="lot-code">' + j.id + ' · Lote ' + j.lote + '</span><h3>' + j.title + '</h3>' +
      '<div class="jmeta"><span>' + I.pin + ' ' + j.loc + '</span><span><b>' + j.peso + ' kg</b> médio</span><span><b>' + j.cat + '</b></span><span>Janela <b>' + j.data + '</b></span></div>' +
      window.EBVBadges(j.ck) + '</div>' +
      '<div class="jr">' + right + '</div></a>';
  };

  window.EBOpCard = function (o, i) {
    const pct = Math.round((o.restam / 10) * 100);
    const urgent = o.restam <= 2 && o.restam > 0;
    const foot = o.status === 'ativa'
      ? '<button class="btn btn--interest" data-op="' + o.id + '">' + I.heart + ' Tenho interesse</button>'
      : o.status === 'migrada' ? '<a class="btn btn--ghost" href="janela.html?janela=' + o.janela + '">Ver Janela</a>'
      : o.status === 'em-analise' ? '<span class="small muted">Aguardando validação EB Agro</span>'
      : '<span class="small muted">Prazo de 10 dias encerrado</span>';
    return '<article class="lot-card reveal in">' +
      '<div class="lot-media"><span class="lot-tag">' + o.id + '</span>' + window.EBPasture(i % 3) + '</div>' +
      '<div class="lot-body">' +
      '<div class="row between"><span class="lot-code">Oportunidade</span>' + window.EBStatus(o.status) + '</div>' +
      '<h3 class="lot-title" style="margin-top:.4rem">' + o.title + '</h3>' +
      '<span class="lot-loc">' + I.pin + ' ' + o.loc + ' · ' + o.regiao + '</span>' +
      '<div class="lot-specs">' +
      '<div class="spec"><span class="ic">' + I.animals + '</span><span><span class="k">Quantidade</span><span class="v">' + o.qty + ' ' + (o.sexo === 'Fêmea' ? 'Fêmeas' : 'Machos') + '</span></span></div>' +
      '<div class="spec"><span class="ic">' + I.breed + '</span><span><span class="k">Raça</span><span class="v">' + o.raca + '</span></span></div>' +
      '<div class="spec"><span class="ic">' + I.kg + '</span><span><span class="k">Peso méd.</span><span class="v">' + o.peso + ' kg</span></span></div>' +
      '<div class="spec"><span class="ic">' + I.users + '</span><span><span class="k">Interessados</span><span class="v">' + o.interessados + '</span></span></div>' +
      '</div>' +
      (o.status === 'ativa' ? '<div class="deadline ' + (urgent ? 'urgent' : '') + '"><div class="track"><div class="fill" style="width:' + pct + '%"></div></div><div class="meta"><span>Publicado ' + o.publicado + '</span><span><b>' + o.restam + ' dia' + (o.restam === 1 ? '' : 's') + '</b> restante' + (o.restam === 1 ? '' : 's') + '</span></div></div>' : '') +
      '<div class="lot-foot" style="margin-top:1rem">' + foot + '<a class="lot-cta" href="janela.html?op=' + o.id + '" aria-label="Ver oportunidade">' + I.arrow + '</a></div>' +
      '</div></article>';
  };

  /* ---------- CRM shell (sidebar + topo) ---------- */
  window.EBCrmShell = function (active, title, sub) {
    const items = [
      ['crm-dashboard.html', 'Dashboard', I.chart, 'dashboard'],
      ['crm-janelas.html',   'Janelas & Checklist', I.window, 'janelas'],
      ['crm-funil.html',     'Funis comerciais', I.funnel, 'funil'],
      ['crm-pre-venda.html', 'Pré-venda', I.users, 'pre-venda'],
      ['crm-clientes.html',  'Clientes', I.user, 'clientes'],
      ['crm-lotes.html',     'Lotes & Oportunidades', I.tag, 'lotes'],
      ['crm-excecoes.html',  'Perdas & Exceções', I.alert, 'excecoes'],
      ['radar.html',         'Radar de Mercado', I.radar, 'radar'],
    ];
    const side = '<aside class="crm-side">' +
      '<a class="logo-chip" href="index.html"><img src="assets/eb-agro-logo.png" alt="EB Agro"></a>' +
      '<div class="env">CRM EB Agro · interno</div>' +
      '<div class="sec">Operação</div>' +
      items.slice(0, 4).map(it => '<a href="' + it[0] + '" class="crm-item ' + (active === it[3] ? 'active' : '') + '">' + it[2] + it[1] + '</a>').join('') +
      '<div class="sec">Base</div>' +
      items.slice(4).map(it => '<a href="' + it[0] + '" class="crm-item ' + (active === it[3] ? 'active' : '') + '">' + it[2] + it[1] + '</a>').join('') +
      '<div class="sec">Site</div>' +
      '<a href="crm-site.html" class="crm-item ' + (active === 'site' ? 'active' : '') + '">' + I.image + 'Tela de início</a>' +
      '<div class="sec">Integrações</div>' +
      '<a class="crm-item" href="crm-dashboard.html#integracoes">' + I.plug + 'SLI · Acertos EB</a>' +
      '<div class="foot">Piloto MT · Sul, Baixada e Guaporé<br>Fase 3 — Set/2026<br><a href="index.html" style="padding:.5rem 0;font-size:.8rem">' + I.logout + 'Voltar ao site</a></div>' +
      '</aside>';
    const top = '<div class="crm-top"><div class="row"><button class="btn btn--ghost crm-toggle" id="crmToggle" style="padding:.5rem .7rem">' + I.list + '</button><div><h1>' + title + '</h1><div class="sub">' + (sub || '') + '</div></div></div>' +
      '<div class="who"><span>Rodrigo Costa · Ger. Tecnologia</span><span class="av">RC</span></div></div>';
    return { side, top };
  };

  window.EBMountCrm = function (active, title, sub) {
    const sh = window.EBCrmShell(active, title, sub);
    const root = document.querySelector('.crm');
    root.insertAdjacentHTML('afterbegin', sh.side);
    const main = root.querySelector('.crm-main');
    main.insertAdjacentHTML('afterbegin', sh.top);
    if (window.EBNavSlider) window.EBNavSlider(root.querySelector('.crm-side'), 'a.crm-item', 'crm-ind');
    const t = document.getElementById('crmToggle');
    if (t) t.addEventListener('click', () => document.body.classList.toggle('crm-open'));
    document.addEventListener('click', e => { if (document.body.classList.contains('crm-open') && !e.target.closest('.crm-side') && !e.target.closest('#crmToggle')) document.body.classList.remove('crm-open'); });
  };

  /* Tabs genéricas */
  window.EBTabs = function (root) {
    root = root || document;
    root.querySelectorAll('.tabs').forEach(tabs => {
      tabs.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        tabs.querySelectorAll('button').forEach(x => x.classList.remove('active')); b.classList.add('active');
        const wrap = tabs.parentElement;
        wrap.querySelectorAll(':scope > .tab-panel').forEach(p => p.classList.toggle('active', p.dataset.tab === b.dataset.tab));
      });
    });
  };

  /* Barra de demonstração: simula o nível de cadastro do visitante (protótipo) */
  window.EBDemoBar = function () {
    const lv = window.EBSession.level;
    const opts = [['visitante', 'Visitante'], ['inicial', 'Cadastro inicial'], ['pendente', 'Completo · em validação'], ['validado', 'Completo · validado']];
    const cur = (opts.find(o => o[0] === lv) || opts[0])[1];
    const el = document.createElement('div');
    el.className = 'eb-demo';
    el.style.cssText = 'position:fixed;left:.75rem;bottom:.75rem;z-index:400;background:#002846;color:#fff;border-radius:100px;padding:.3rem;font-size:.74rem;display:flex;align-items:center;gap:.4rem;box-shadow:0 10px 30px -10px rgba(0,40,70,.6);opacity:.88';
    el.innerHTML = '<button type="button" aria-expanded="false" title="Demonstração: simular nível de cadastro" style="color:#fff;font-weight:700;padding:.25rem .7rem;border-radius:100px;font-size:.74rem">Demo · ' + cur + '</button>' +
      '<select aria-label="Simular nível de cadastro" style="display:none;background:#fff;color:#002846;border:none;border-radius:100px;padding:.3rem .7rem;font-weight:700;font-size:.76rem;font-family:inherit">' +
      opts.map(o => '<option value="' + o[0] + '" ' + (o[0] === lv ? 'selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
    document.body.appendChild(el);
    const btn = el.querySelector('button'), sel = el.querySelector('select');
    btn.addEventListener('click', function () {
      const open = sel.style.display === 'none';
      sel.style.display = open ? '' : 'none'; el.style.opacity = open ? '1' : '.88';
      btn.setAttribute('aria-expanded', open);
      if (open) sel.focus();
    });
    sel.addEventListener('change', function () { window.EBSession.level = this.value; location.reload(); });
  };

  /* Estado local de "sessão" (mock): nível de cadastro do visitante */
  window.EBSession = {
    get level() { try { return localStorage.getItem('eb_level') || 'visitante'; } catch (e) { return 'visitante'; } },
    set level(v) { try { localStorage.setItem('eb_level', v); } catch (e) {} },
    get name() { try { return localStorage.getItem('eb_name') || 'João Almeida'; } catch (e) { return 'João Almeida'; } },
    set name(v) { try { localStorage.setItem('eb_name', v); } catch (e) {} },
  };
})();
