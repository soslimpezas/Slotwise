/* Beauty Experience — apresentação comercial (interações apenas locais) */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  /* ---------- Decoração ---------- */
  $$('[data-i]').forEach(function(el){ el.insertAdjacentHTML('afterbegin', icon(el.dataset.i, el.classList.contains('ib') ? '' : 'sm')); });
  $$('[data-logo]').forEach(function(el){ el.innerHTML = logoHTML(false); });
  $$('[data-bracelet]').forEach(function(el){ el.innerHTML = bracelet(el.dataset.bracelet); });
  $$('svg[data-lotus]').forEach(function(el){ el.outerHTML = lotus({mono:true, cls:'wm'}); });
  hydratePhotos();

  var nav = $('#nav');
  function onScroll(){ nav.classList.toggle('solid', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* ---------- Marquee ---------- */
  var words = ['Pulseiras NFC personalizadas','Marcações em segundos','Programa de fidelização','Carteira digital','Campanhas e lembretes','Publicidade no salão','Painel empresarial'];
  var one = words.map(function(w){ return '<span>' + w + '</span>'; }).join('');
  $('#mq').innerHTML = one + one;

  /* ---------- Cinco telemóveis ---------- */
  var five = [['inicio','Início','Hero, vagas, catálogo e novidades'],['beneficios','Benefícios','Cartão de membro e recompensas'],['marcacoes','Marcações','Reserva guiada em 5 passos'],['carteira','Carteira','Saldo, vouchers e pacotes'],['historico','Histórico','Visitas, recompensas e filtros']];
  $('#phones').innerHTML = five.map(function(f, i){
    return '<div class="mini"><div class="iphone"><iframe data-src="app.html?embed=1#' + f[0] + '" title="Appsite BellaVita — ' + f[1] + '" loading="lazy"></iframe></div><span class="num">' + (i+1) + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></div>';
  }).join('');

  /* ---------- Lazy iframes ---------- */
  function load(fr){ if (fr.dataset.src && !fr.src){ fr.src = fr.dataset.src; } }
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ load(e.target); io.unobserve(e.target); } }); }, {rootMargin:'400px'});
    $$('iframe[data-src]').forEach(function(f){ if (!f.closest('#dev-lap')) io.observe(f); });
  } else $$('iframe[data-src]').forEach(load);

  /* ---------- Alternar cliente / empresária ---------- */
  var BEN = {
    client: [
      ['calendar-check','Marcações em segundos','Escolhe tratamento, profissional e horário diretamente no telemóvel.'],
      ['gift','Recompensas e pontos','Cada visita aproxima a cliente da próxima oferta.'],
      ['wallet','Carteira digital','Saldo, vouchers, cartões de oferta e pacotes sempre à mão.'],
      ['cake','Ofertas personalizadas','Aniversário, campanhas e benefícios exclusivos do seu nível.'],
      ['history','Histórico completo','Visitas, tratamentos e benefícios utilizados num só lugar.'],
      ['gem','Experiência exclusiva','Uma pulseira elegante que faz parte do ritual BellaVita.']
    ],
    owner: [
      ['repeat','Incentivar novas visitas','Recompensas e lembretes que convidam a cliente a regressar.'],
      ['heart','Fidelizar clientes','Programa de pontos e níveis com a identidade do salão.'],
      ['sparkles','Promover tratamentos','Destaque experiências e novidades no appsite e no ecrã do salão.'],
      ['calendar-clock','Reduzir horários vazios','Divulgue vagas disponíveis e campanhas de horários calmos.'],
      ['message-circle','Melhorar a comunicação','Lembretes, aniversários e campanhas organizados num painel.'],
      ['shopping-bag','Divulgar produtos','Recomendações de produtos na área de cada cliente.'],
      ['crown','Experiência exclusiva','Um momento de marca que distingue o salão.'],
      ['wand-sparkles','Modernizar a imagem','Uma presença digital premium, alinhada com a qualidade do serviço.']
    ]
  };
  var QUOTE = {
    client: 'Um toque na pulseira e <em>tudo o que é meu</em> está ali — marcações, pontos e ofertas.<small>Experiência da cliente · Mariana, membro Gold (persona fictícia)</small>',
    owner: 'Conheço melhor as minhas clientes e comunico com elas <em>de forma elegante</em>.<small>Visão da empresária · Helena, proprietária (persona fictícia)</small>'
  };
  var view = 'client';
  function setView(v){
    view = v;
    document.body.classList.toggle('v-owner', v === 'owner');
    $$('[data-toggle]').forEach(function(t){
      var bs = $$('button', t), on = bs.find(function(b){ return b.dataset.v === v; }), pill = $('.pill', t);
      bs.forEach(function(b){ b.classList.toggle('on', b === on); });
      pill.style.left = on.offsetLeft + 'px'; pill.style.width = on.offsetWidth + 'px';
    });
    $('#dev-phone').classList.toggle('off', v !== 'client');
    $('#dev-lap').classList.toggle('off', v !== 'owner');
    if (v === 'owner') load($('#dev-lap iframe'));
    $('#vis-client').classList.toggle('off', v !== 'client');
    $('#vis-owner').classList.toggle('off', v !== 'owner');
    $('#quote').innerHTML = QUOTE[v];
    $('#benefits').innerHTML = BEN[v].map(function(b, i){ return '<div class="bcard" style="animation-delay:' + (i*60) + 'ms"><span class="ib">' + icon(b[0]) + '</span><b>' + b[1] + '</b><span>' + b[2] + '</span></div>'; }).join('');
    $('#disc').innerHTML = v === 'owner' ? icon('info','sm') + '<span>Os resultados dependem da utilização e da estratégia de cada estabelecimento. Esta solução não garante aumentos de faturação.</span>' : '';
  }
  $$('[data-toggle] button').forEach(function(b){ b.addEventListener('click', function(){ setView(b.dataset.v); }); });
  window.addEventListener('resize', function(){ setView(view); });
  setView('client');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ setView(view); });

  /* ---------- Pulseiras ---------- */
  $('#bigband').innerHTML = bracelet('light').replace('class="bracelet ', 'class="bracelet b-light ') + bracelet('dark').replace('class="bracelet ', 'class="bracelet b-dark off ');
  $('#tagd').innerHTML = tagDetail();
  $$('[data-color]').forEach(function(b){ b.addEventListener('click', function(){
    $$('[data-color]').forEach(function(x){ x.classList.toggle('on', x === b); });
    $('#bigband .b-light').classList.toggle('off', b.dataset.color !== 'light');
    $('#bigband .b-dark').classList.toggle('off', b.dataset.color !== 'dark');
  }); });

  /* ---------- Pulso + simulação NFC ---------- */
  var arm = '<div class="armbox" style="position:absolute;left:0;top:96px;width:100%;aspect-ratio:520/330">' +
    '<svg class="arm" viewBox="0 0 520 330" style="position:absolute;inset:0;width:100%;height:100%" aria-label="Pulseira BellaVita no pulso de uma cliente"><defs>' +
    '<linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DCCF"/><stop offset=".55" stop-color="#EBC3B1"/><stop offset="1" stop-color="#D9A894"/></linearGradient>' +
    '<linearGradient id="skinS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9A894" stop-opacity=".0"/><stop offset="1" stop-color="#C99582" stop-opacity=".35"/></linearGradient>' +
    '<pattern id="aw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(55)"><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,.4)" stroke-width="1.4"/></pattern>' +
    '<linearGradient id="bandF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9AEB8"/><stop offset=".6" stop-color="#F4C9CF"/><stop offset="1" stop-color="#DDA0AB"/></linearGradient>' +
    '<filter id="ash" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#1a0509" flood-opacity=".45"/></filter></defs>' +
    '<path d="M330 150A20 50 0 0 0 330 250" stroke="#C98894" stroke-width="22" fill="none"/>' +
    '<g filter="url(#ash)"><path d="M-10 140C110 136 240 150 330 163C360 166 385 150 420 142C455 134 492 138 508 158C520 172 512 192 494 196C470 200 448 204 430 214C410 226 396 236 372 240C358 242 344 240 330 238C240 248 110 262 -10 280Z" fill="url(#skin)"/></g>' +
    '<path d="M-10 280C110 262 240 248 330 238C344 240 358 242 372 240C396 236 410 226 430 214L430 230C400 246 360 252 330 250C240 258 110 272 -10 290Z" fill="url(#skinS)" opacity=".6"/>' +
    '<path d="M-10 146C110 142 240 156 330 168" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M420 214C440 222 454 236 448 247C442 256 420 248 402 236Z" fill="#E3B4A1"/>' +
    '<path d="M462 146C484 152 498 166 503 178M448 150C470 160 486 176 490 188" stroke="#C99582" stroke-opacity=".35" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="503" cy="180" rx="8" ry="5.5" transform="rotate(62 503 180)" fill="#C4587B"/><ellipse cx="501.5" cy="177.5" rx="2.5" ry="1.4" transform="rotate(62 501 177)" fill="#fff" opacity=".6"/>' +
    '<path d="M330 150A20 50 0 0 1 330 250" stroke="url(#bandF)" stroke-width="24" fill="none" stroke-linecap="round"/>' +
    '<path d="M330 150A20 50 0 0 1 330 250" stroke="url(#aw)" stroke-width="24" fill="none" opacity=".8"/>' +
    '<path d="M322 156A14 44 0 0 1 322 244" stroke="rgba(255,255,255,.7)" stroke-width="1" stroke-dasharray="3 4" fill="none"/>' +
    '<path d="M339 152A24 48 0 0 1 339 248" stroke="rgba(255,255,255,.7)" stroke-width="1" stroke-dasharray="3 4" fill="none"/>' +
    '<g transform="translate(351 200)"><rect x="-12" y="-26" width="24" height="52" rx="4" fill="#FFFBF8" stroke="#C98476" stroke-width="1.6"/>' +
    '<text transform="rotate(-90)" x="0" y="3.5" text-anchor="middle" font-family="Cormorant, Georgia, serif" font-size="10" font-weight="500" fill="#6B1C33">Bella<tspan font-style="italic">Vita</tspan></text></g>' +
    '</svg><div class="waves" style="left:67.5%;top:60.6%"><i></i><i></i><i></i></div></div>';
  var wrist = $('#wrist');
  $('.waves', wrist).remove();
  wrist.insertAdjacentHTML('afterbegin', arm);
  $('#ready').innerHTML = lotus({mono:true}) + '<span>Pulseira reconhecida</span><b>Bella<i>Vita</i></b><small>Bem-vinda, Mariana</small>';

  var STEPS = [['nfc','Aproximar','A cliente aproxima o telemóvel da pulseira.'],['smartphone','Aceder','A área BellaVita abre de imediato, sem app.'],['sparkles','Explorar','Tratamentos, novidades e benefícios.'],['calendar-check','Reservar','Marcação em poucos toques.'],['heart','Fidelizar','Pontos e recompensas a cada visita.']];
  $('#steps').innerHTML = STEPS.map(function(s, i){ return '<div class="stp' + (i===0?' on':'') + '"><div class="ib">' + icon(s[0]) + '<span class="n">' + (i+1) + '</span></div><b>' + s[1] + '</b><span>' + s[2] + '</span>' + (i<4 ? '<span class="arrow">' + icon('chevron-right','sm') + '</span>' : '') + '</div>'; }).join('');
  var stepI = 0, stepT = setInterval(nextStep, 2200);
  function nextStep(){ stepI = (stepI + 1) % 5; $$('.stp').forEach(function(s, i){ s.classList.toggle('on', i === stepI); }); }

  var sim = $('#sim'), simBtn = $('#simbtn'), simOn = false;
  simBtn.addEventListener('click', function(){
    simOn = !simOn;
    sim.classList.toggle('go', simOn);
    simBtn.innerHTML = icon(simOn ? 'rotate-ccw' : 'nfc', 'sm') + (simOn ? 'Repetir simulação' : 'Simular aproximação');
    if (simOn){
      clearInterval(stepT); stepI = -1; nextStep();
      setTimeout(function(){ stepI = 0; nextStep(); }, 1500);
      setTimeout(function(){ toast('Pulseira reconhecida · a abrir o appsite BellaVita (simulação)', 'nfc'); }, 1500);
      stepT = setInterval(nextStep, 2200);
    }
  });

  /* ---------- Painel: funcionalidades ---------- */
  var F = [['overview','layout-dashboard','Visão geral','Indicadores e gráficos de desempenho'],['clientes','users','Clientes','Fichas, preferências e frequência'],['agenda','calendar-days','Agenda','Marcações do dia por profissional'],['pulseiras','nfc','Pulseiras NFC','Inventário, ativação e associação'],['fidelizacao','crown','Fidelização','Pontos, níveis e recompensas'],['campanhas','megaphone','Campanhas','Aniversários, inativas e lembretes'],['publicidade','tv','Publicidade digital','Ecrã de promoções no salão']];
  $('#feats').innerHTML = F.map(function(f){ return '<a href="painel.html#' + f[0] + '"><span class="ib">' + icon(f[1],'sm') + '</span><div>' + f[2] + '<span>' + f[3] + '</span></div>' + icon('arrow-right','sm go') + '</a>'; }).join('');

  /* ---------- Proposta ---------- */
  $('#offer-list').innerHTML = [['nfc','30 pulseiras NFC personalizadas'],['smartphone','Área digital personalizada'],['heart','Programa de fidelização'],['layout-dashboard','Painel empresarial'],['settings','Configuração inicial']].map(function(o){ return '<li><span class="ib">' + icon(o[0],'sm') + '</span>' + o[1] + '</li>'; }).join('');
  var modal = $('#lmodal');
  $('#pilot').addEventListener('click', function(){ modal.classList.add('open'); });
  modal.addEventListener('click', function(e){ if (e.target === modal || e.target.closest('[data-close]')) modal.classList.remove('open'); });

  initReveal();
})();
