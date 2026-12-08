/* Beauty Experience — apresentação comercial (interações apenas locais) */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  /* ---------- Decoração ---------- */
  $$('[data-i]').forEach(function(el){ el.insertAdjacentHTML('afterbegin', icon(el.dataset.i, el.classList.contains('ib') ? '' : 'sm')); });
  $$('[data-logo]').forEach(function(el){ el.innerHTML = logoHTML(false); });
  $$('[data-band]').forEach(function(el){ el.innerHTML = bandImg(el.dataset.band); });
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
    return '<div class="mini"><div class="iphone"><iframe data-src="frame.html#' + f[0] + '" title="Appsite BellaVita — ' + f[1] + '" loading="lazy"></iframe></div><span class="num">' + (i+1) + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></div>';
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
  var GAL = [['bands','Duas cores','Rosa claro e rosé'],['bandtag','Design elegante','Etiqueta com o logótipo'],['bandwrist','Confortável','Leve no dia a dia'],['bandnfc','Tecnologia NFC','Chip integrado']];
  $('#bigband').innerHTML = GAL.map(function(g, i){ return bandImg(g[0], i ? 'off' : ''); }).join('');
  $('#gal').innerHTML = GAL.map(function(g, i){ return '<button class="' + (i ? '' : 'on') + '" data-g="' + i + '"><img src="' + photoURL(g[0]) + '" alt="" loading="lazy"><b>' + g[1] + '</b><span>' + g[2] + '</span></button>'; }).join('');
  $$('#gal button').forEach(function(b){ b.addEventListener('click', function(){
    var i = +b.dataset.g;
    $$('#gal button').forEach(function(x){ x.classList.toggle('on', x === b); });
    $$('#bigband .band-img').forEach(function(im, j){ im.classList.toggle('off', j !== i); });
  }); });

  /* ---------- Pulso + simulação NFC ---------- */
  var arm = '<div class="armbox">' + bandImg('bandwrist', 'wristph') + '<div class="waves"><i></i><i></i><i></i></div></div>';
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
