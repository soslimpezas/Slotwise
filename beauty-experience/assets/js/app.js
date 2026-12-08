/* BellaVita Appsite — experiência da cliente (demonstração; estado apenas local) */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var app = $('#app');
  var C = BV.client;

  /* ---------- Modo de apresentação ---------- */
  var embed = !!window.BV_EMBED || /[?&]embed=1/.test(location.search);
  if (embed) document.body.classList.add('embed');
  else if (window.innerWidth >= 700) document.body.classList.add('framed');
  function fit(){
    if (!document.body.classList.contains('framed')) return;
    var s = Math.min(1, (window.innerHeight - 40) / 860);
    $('#device').style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', fit); fit();
  $('#si').innerHTML = '<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' + icon('wifi','sm') + '<span class="bat"></span>';

  $('#side').innerHTML =
    '<span class="demo-pill">Demonstração interativa</span>' +
    '<div class="bracelets-mini" style="margin:24px 0 26px">' + bandImg('bands') + '</div>' +
    '<span class="eyebrow">BellaVita · Beauty Experience</span>' +
    '<h1>A tua beleza.<br><em>O teu momento.</em></h1>' +
    '<p>O appsite que a cliente abre ao aproximar o telemóvel da pulseira NFC: marcações, benefícios, carteira e histórico — com a imagem do salão.</p>' +
    '<div class="links"><a class="btn btn-primary" href="painel.html">' + icon('layout-dashboard','sm') + 'Ver painel empresarial</a>' +
    '<a class="btn btn-ghost" href="index.html">' + icon('arrow-left','sm') + 'Voltar à apresentação</a></div>' +
    '<div class="hint">' + icon('info','sm') + 'Navegue no telemóvel ao lado. Todos os dados são fictícios.</div>';

  /* ---------- Estado ---------- */
  var S = {
    tab: 'inicio', catalog: 'cabelo', mode: 'new',
    bk: {step:1, cat:null, svc:null, staff:null, date:null, time:null, pay:'salao'},
    appts: BV.upcoming.slice(), newAppt: null,
    balance: 25, moves: BV.movements.slice(), topup: {amt:25, method:'mbway'},
    hType: 'todos', hCat: 'todos',
    prefs: {lembretes:true, campanhas:true, aniversario:true, canal:'WhatsApp'}
  };

  /* ---------- Helpers ---------- */
  function phead(sub, title, extra){
    return '<header class="phead"><div><div class="sub">' + sub + '</div><h1>' + title + '</h1></div>' +
      '<div class="acts">' + (extra||'') + '<button class="icon-btn" data-act="notif" aria-label="Notificações">' + icon('bell','sm') + '<i class="dot"></i></button>' +
      '<button class="avatar-btn" data-act="perfil" aria-label="Perfil"><span>M</span></button></div></header>';
  }
  function secH(eyebrow, title, link){
    return '<div class="sec-h"><div><span class="eyebrow">' + eyebrow + '</span><h2>' + title + '</h2></div>' + (link||'') + '</div>';
  }
  function mono(p, size, cls){ return '<span class="mono ' + (cls||'') + '" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size*.4) + 'px">' + p.ini + '</span>'; }
  function fmtMin(m){ return m >= 60 ? (Math.floor(m/60) + 'h' + (m%60 ? (' ' + m%60) : '')) : (m + ' min'); }
  function money(v){ return v.toLocaleString('pt-PT',{minimumFractionDigits:2}) + ' €'; }

  /* ================= INÍCIO ================= */
  function renderInicio(){
    var h = '';
    h += '<header class="home-top"><div class="row1">' + logoHTML(false) + '<div class="acts"><button class="icon-btn" data-act="notif" aria-label="Notificações">' + icon('bell','sm') + '<i class="dot"></i></button><button class="icon-btn user" data-act="perfil" aria-label="Perfil">' + icon('user','sm') + '</button></div></div>' +
      '<div class="row2"><span class="hello">Olá, ' + C.first + ' <span aria-hidden="true">👋</span></span><button class="where" data-act="toast" data-msg="BellaVita Beauty Salon · Rua das Camélias, 27 · Lisboa" data-ic="map-pin">' + icon('map-pin','xs') + 'O teu salão</button></div></header>';

    h += '<div class="hcard"><div class="ph" data-ph="hero"></div><div class="copy"><span class="kick">BellaVita · Beauty Experience</span>' +
      '<h1>A tua beleza.<br><em>O teu momento.</em></h1>' +
      '<p>Descobre experiências exclusivas de beleza, cuidado e bem-estar.</p>' +
      '<div class="btns"><button class="btn-dr" data-act="book">Reservar agora' + icon('arrow-right','xs') + '</button>' +
      '<button class="btn-link" data-act="scroll" data-to="catalogo">Explorar serviços</button></div></div></div>';

    // Hoje na BellaVita
    h += '<div class="sec">' + secH('Segunda, 7 de dezembro', 'Hoje na <em>BellaVita</em>', '<span class="live">Aberto agora</span>') +
      '<div class="hscroll today">' +
      '<div class="card today-card feat"><span class="ib">' + icon('badge-percent','sm') + '</span><div><b>Happy Hour Spa</b><span>14h–16h · −15% em massagens para membros</span></div></div>' +
      '<div class="card today-card"><span class="ib">' + icon('clock','sm') + '</span><div><b>Aberto até às 20h</b><span>Rua das Camélias, 27 · Lisboa</span></div></div>' +
      '<div class="card today-card"><span class="ib">' + icon('coffee','sm') + '</span><div><b>Chá de jasmim</b><span>Oferta de boas-vindas em todas as visitas</span></div></div>' +
      '<div class="card today-card"><span class="ib">' + icon('palette','sm') + '</span><div><b>Coleção Inverno</b><span>Novos tons de verniz bordô e nude</span></div></div>' +
      '</div></div>';

    // Explora o salão
    h += '<div class="sec">' + secH('', 'Explora o <em>salão</em>', '<button data-act="scroll" data-to="catalogo">VER TUDO' + icon('arrow-right','xs') + '</button>') + '<div class="explore">';
    BV.categories.forEach(function(c){ h += '<button class="xcard" data-act="bookcat" data-cat="' + c.id + '"><span class="ph" data-ph="' + c.ph + '"></span><b>' + c.name + '</b><small>' + c.desc + '</small></button>'; });
    h += '</div></div>';

    // Próximas vagas
    h += '<div class="sec">' + secH('Reserva rápida', 'Próximas <em>vagas</em>', '<button data-act="book">AGENDA' + icon('arrow-right','xs') + '</button>') + '<div class="hscroll">';
    BV.slots.forEach(function(s, i){
      var sv = BV.svc(s.svc), p = BV.person(s.staff);
      h += '<button class="card slot" data-act="slot" data-i="' + i + '"><div class="day">' + s.day + '</div><div class="tm">' + s.time + '</div><div class="svc">' + sv.name + '</div><div class="who">' + mono(p,22) + p.name.split(' ')[0] + ' · ' + sv.price + ' €</div></button>';
    });
    h += '</div></div>';

    // Experiências em destaque
    h += '<div class="sec">' + secH('', 'Experiências em <em>destaque</em>') + '<div class="hscroll">';
    BV.highlights.forEach(function(x){
      var sv = BV.svc(x.svc);
      h += '<div class="card xp"><div class="ph" data-ph="' + x.ph + '"><span class="badge">' + x.tag + '</span></div><div class="b"><h3>' + x.title + '</h3><p>' + x.sub + '</p><span class="meta">' + fmtMin(sv.min) + ' · desde ' + sv.price + ' €</span><button class="btn-dr block" data-act="booksvc" data-svc="' + sv.id + '">RESERVAR</button></div></div>';
    });
    h += '</div></div>';

    // Os nossos serviços (catálogo)
    h += '<div class="sec" id="catalogo">' + secH('', 'Os nossos <em>serviços</em>', '<button data-act="book">CATÁLOGO' + icon('arrow-right','xs') + '</button>') + '<div class="chips" id="cat-chips">';
    BV.categories.forEach(function(c){ h += '<button class="chip' + (c.id===S.catalog?' on':'') + '" data-act="catalog" data-cat="' + c.id + '">' + icon(c.ic,'xs') + c.name + '</button>'; });
    h += '</div><div class="svc-list" id="cat-list">' + catalogList() + '</div></div>';

    // BellaVita Club
    h += '<div class="sec"><div class="club"><img class="band-img" src="' + photoURL('club') + '" alt="Pulseiras BellaVita Members Club" loading="lazy"><div class="b"><span class="pill">BELLAVITA CLUB</span><h3>Cada visita traz<br><em>novas vantagens.</em></h3><p>A tua pulseira exclusiva dá acesso ao clube de benefícios, pontos e experiências BellaVita.</p><button class="btn-dr block" data-act="go" data-to="beneficios">DESCOBRIR BENEFÍCIOS</button></div></div></div>';

    // Produtos
    h += '<div class="sec">' + secH('Leva o ritual para casa', 'Produtos <em>recomendados</em>') + '<div class="hscroll">';
    BV.products.forEach(function(p){
      h += '<div class="card prod"><div class="ph" data-ph="' + p.ph + '"><span class="tag">' + p.tag + '</span></div><small>' + p.brand + '</small><b>' + p.name + '</b><div class="row"><span>' + p.price + ' €</span><button data-act="toast" data-msg="Produto reservado para levantar na próxima visita" aria-label="Reservar produto">' + icon('plus','sm') + '</button></div></div>';
    });
    h += '</div></div>';

    // Novidades
    h += '<div class="sec">' + secH('', 'Novidades <em>BellaVita</em>') +
      '<div class="card news"><div class="ph" data-ph="news"></div><div class="b"><b>Cuidados especiais para ti.</b><p>Descobre novidades, campanhas e ofertas exclusivas para clientes do clube.</p></div></div>' +
      '<div class="promo bordo"><span class="eyebrow">Natal BellaVita</span><h3>Oferece um <em>momento</em>.</h3><p>Cartões de oferta com 10% de saldo extra até 24 de dezembro.</p><button class="btn btn-light btn-sm" data-act="go" data-to="carteira">' + icon('gift','sm') + 'Cartões de oferta</button>' + lotus({mono:true, cls:'deco'}) + '</div>' +
      '</div>';

    h += '<div class="foot">' + lotus() + '<b>BellaVita Beauty Salon</b>Rua das Camélias, 27 · Lisboa · 210 000 000<br>Powered by Beauty Experience · Evoluindo Empresas</div>';
    $('#v-inicio').innerHTML = h; hydratePhotos($('#v-inicio'));
  }
  function catalogList(){
    return BV.services.filter(function(s){ return s.cat === S.catalog; }).map(function(s){
      return '<button class="card svc-row" data-act="booksvc" data-svc="' + s.id + '"><span class="ph" style="' + ph(s.ph) + '"></span><span class="i"><b>' + s.name + '</b><span>' + fmtMin(s.min) + ' · ' + s.price + ' €</span></span><span class="mk">MARCAR</span></button>';
    }).join('');
  }

  /* ================= BENEFÍCIOS ================= */
  function renderBeneficios(){
    var h = phead('Members Club', 'Os teus <em>benefícios</em>');
    h += '<div class="mcard-wrap"><div class="mcard" data-act="flip" id="mcard">' +
      '<div class="mface front">' + lotus({mono:true, cls:'wmark'}) +
        '<div class="top">' + logoHTML(true,'Members Club') + '<span class="lvl">GOLD</span></div>' +
        '<div class="chipnfc"><i></i>' + icon('nfc','lg') + '</div>' +
        '<div class="bot"><div><small>Membro</small><b>' + C.name + '</b></div><div class="no"><small>Desde ' + C.since + '</small>' + C.memberNo + '</div></div>' +
      '</div>' +
      '<div class="mface back"><div class="ring">' + icon('nfc','xl') + '</div><b>Pulseira associada</b><span>' + C.braceletId + ' · ' + C.braceletColor + '</span><span>Aproxima o telemóvel para validar</span></div>' +
      '</div></div><div class="flip-hint">' + icon('rotate-ccw','xs') + 'Toca no cartão para o virar</div>';

    var pct = Math.round(C.points / C.nextLevelPts * 100);
    h += '<div class="pts"><div class="card"><small>Pontos</small><b class="tnum">' + C.points.toLocaleString('pt-PT') + '</b><div class="bar"><i style="width:' + pct + '%"></i></div><span style="font-size:11px;color:var(--muted)">Faltam ' + (C.nextLevelPts - C.points) + ' para Privé</span></div>' +
      '<div class="card"><small>Nível</small><b>Gold</b><div class="bar"><i style="width:62%"></i></div><span style="font-size:11px;color:var(--muted)">Próximo nível: Privé</span></div></div>';

    // Stamps
    h += '<div class="sec"><div class="card stamps"><span class="eyebrow">Programa de fidelização</span><h3><em>3 de 5</em> visitas</h3><div class="row">';
    for (var i=1;i<=5;i++){ h += '<span class="stamp ' + (i<=C.visits?'on':(i===5?'gift':'')) + '">' + (i===5 ? icon('gift') : lotus({mono:true})) + '</span>'; }
    h += '</div><p>Faltam <b>2 visitas</b> para desbloquear a próxima recompensa.</p>' +
      '<div class="next-rw" style="margin-top:14px"><span class="ib">' + icon('gift') + '</span><div><b>Ritual de hidratação profunda oferecido</b><span>Próxima recompensa · valor de 30 €</span></div></div></div></div>';

    // Aniversário
    h += '<div class="sec"><div class="bday"><span class="ib">' + icon('cake','lg') + '</span><div><span class="eyebrow">Oferta de aniversário</span><h3>Março é o teu mês</h3><p>−20% em qualquer ritual + flute de espumante durante todo o mês de março.</p></div></div></div>';

    // Benefícios exclusivos
    h += '<div class="sec">' + secH('Nível Gold', 'Benefícios <em>exclusivos</em>') + '<div class="card perks">' +
      perk('crown','Prioridade nas marcações','Acesso antecipado a vagas de fim de semana') +
      perk('shopping-bag','10% em produtos','Em toda a linha BellaVita Skin & Hair') +
      perk('sparkles','Upgrade surpresa','Um mimo extra em cada 5.ª visita') +
      perk('calendar-days','Eventos privados','Convites para lançamentos e masterclasses') + '</div></div>';

    // Campanhas especiais
    h += '<div class="sec">' + secH('Só para membros', 'Campanhas <em>especiais</em>') + '<div class="hscroll">' +
      '<div class="camp ph scrim" data-ph="spa2"><span>Até 31 dez</span><b>Happy Hour Spa −15%</b></div>' +
      '<div class="camp ph scrim" data-ph="nails2"><span>Dezembro</span><b>Nail art de Natal oferecida</b></div>' +
      '<div class="camp ph scrim" data-ph="face1"><span>Traz uma amiga</span><b>+300 pontos para ambas</b></div></div></div>';

    // Pulseira
    h += '<div class="sec">' + secH('A tua chave', 'Pulseira <em>NFC</em>') + '<div class="card band-card">' + bandImg('bandwrist') + '<div><span class="badge ok">' + icon('circle-check','xs') + 'Ativa</span><h3>BellaVita Members</h3><p>Aproxima o telemóvel da etiqueta para abrir a tua área exclusiva.</p><button class="btn btn-ghost btn-xs" data-act="perfil">Ver estado</button></div></div></div>';

    h += '<div class="sec pad"><button class="btn btn-primary btn-block" data-act="rewards">' + icon('gift','sm') + 'Consultar recompensas</button></div>';
    $('#v-beneficios').innerHTML = h; hydratePhotos($('#v-beneficios'));
  }
  function perk(ic, t, s){ return '<div class="perk"><span class="ib">' + icon(ic,'sm') + '</span><div><b>' + t + '</b><span>' + s + '</span></div></div>'; }

  /* ================= MARCAÇÕES ================= */
  var STEPS = ['Categoria','Tratamento','Profissional','Data','Resumo'];
  var DOW = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  var MON = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  var TIMES_M = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30'];
  var TIMES_T = ['14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00'];
  function days(){
    var out = [];
    for (var i=0;i<14;i++){ var d = new Date(BV.today); d.setDate(d.getDate()+i); out.push(d); }
    return out;
  }
  function dateLabel(d){ return DOW[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  function busy(di, ti){ return ((di*7 + ti*3) % 5 === 0) || (di===0 && ti<3); }

  function renderMarcacoes(){
    var h = phead('Agenda BellaVita', 'As tuas <em>marcações</em>');
    if (S.mode === 'done'){ $('#v-marcacoes').innerHTML = successHTML(); return; }
    h += '<div class="seg"><button class="' + (S.mode==='new'?'on':'') + '" data-act="mode" data-m="new">Nova marcação</button><button class="' + (S.mode==='list'?'on':'') + '" data-act="mode" data-m="list">As minhas marcações</button></div>';
    if (S.mode === 'list') h += listHTML(); else h += flowHTML();
    $('#v-marcacoes').innerHTML = h; hydratePhotos($('#v-marcacoes'));
  }
  function flowHTML(){
    var b = S.bk, h = '<div class="stepper">';
    STEPS.forEach(function(s, i){ h += '<div class="st ' + (i+1<b.step?'done':(i+1===b.step?'cur':'')) + '"><i></i>' + s + '</div>'; });
    h += '</div><div class="step" key="' + b.step + '">';
    var back = b.step > 1 ? '<button data-act="back" aria-label="Voltar">' + icon('arrow-left','sm') + '</button>' : '';
    if (b.step === 1){
      h += '<div class="step-h">' + back + '<div><small>Passo 1 de 5</small><h2>O que te apetece <em>hoje?</em></h2></div></div><div class="cat-grid">';
      BV.categories.forEach(function(c){
        var n = BV.services.filter(function(s){return s.cat===c.id}).length;
        h += '<button class="cat-tile ph scrim" data-ph="' + c.ph + '" data-act="pickcat" data-cat="' + c.id + '"><span class="n">' + icon(c.ic,'sm') + '</span><b>' + c.name + '</b><span>' + n + ' tratamentos · ' + c.desc + '</span></button>';
      });
      h += '</div>';
    } else if (b.step === 2){
      var c = BV.cat(b.cat);
      h += '<div class="step-h">' + back + '<div><small>Passo 2 de 5 · ' + c.name + '</small><h2>Escolhe o <em>tratamento</em></h2></div></div><div class="svc-list" style="margin-top:0">';
      BV.services.filter(function(s){return s.cat===b.cat}).forEach(function(s){
        h += '<button class="card svc-row' + (b.svc===s.id?' sel':'') + '" data-act="picksvc" data-svc="' + s.id + '"><span class="ph" data-ph="' + s.ph + '"></span><span class="i"><b>' + s.name + '</b><span>' + icon('clock','xs') + fmtMin(s.min) + '</span></span><span class="p">' + s.price + ' €</span><span class="add">' + icon(b.svc===s.id?'check':'plus','sm') + '</span></button>';
      });
      h += '</div>';
    } else if (b.step === 3){
      var sv = BV.svc(b.svc);
      h += '<div class="step-h">' + back + '<div><small>Passo 3 de 5 · ' + sv.name + '</small><h2>Escolhe a tua <em>profissional</em></h2></div></div><div class="staff-list">';
      BV.staff.filter(function(p){ return p.cats.indexOf(b.cat) > -1; }).forEach(function(p){
        h += '<button class="card staff' + (b.staff===p.id?' sel':'') + '" data-act="pickstaff" data-id="' + p.id + '">' + mono(p,52) + '<div><b>' + p.name + '</b><span>' + p.role + '</span></div><span class="rt">' + icon('star','xs') + p.rating.toFixed(1) + '</span></button>';
      });
      h += '<button class="card staff' + (b.staff==='any'?' sel':'') + '" data-act="pickstaff" data-id="any"><span class="mono n" style="width:52px;height:52px">' + icon('sparkles') + '</span><div><b>Sem preferência</b><span>Mostramos mais horários disponíveis</span></div></button></div>';
    } else if (b.step === 4){
      var ds = days(); if (b.date === null) b.date = 1;
      h += '<div class="step-h">' + back + '<div><small>Passo 4 de 5 · Dezembro 2026</small><h2>Data e <em>horário</em></h2></div></div><div class="dates">';
      ds.forEach(function(d, i){ h += '<button class="date' + (d.getDay()===0?' off':'') + (b.date===i?' sel':'') + '" data-act="pickdate" data-i="' + i + '"><small>' + DOW[d.getDay()] + '</small><b>' + d.getDate() + '</b><i>' + (i===0?'Hoje':MON[d.getMonth()]) + '</i></button>'; });
      h += '</div><div class="times-h">' + icon('sun','xs') + 'Manhã</div><div class="times">';
      TIMES_M.forEach(function(t, ti){ h += '<button class="time' + (busy(b.date,ti)?' off':'') + (b.time===t?' sel':'') + '" data-act="picktime" data-t="' + t + '">' + t + '</button>'; });
      h += '</div><div class="times-h">' + icon('clock','xs') + 'Tarde</div><div class="times">';
      TIMES_T.forEach(function(t, ti){ h += '<button class="time' + (busy(b.date,ti+8)?' off':'') + (b.time===t?' sel':'') + '" data-act="picktime" data-t="' + t + '">' + t + '</button>'; });
      h += '</div><div class="sticky-cta"><button class="btn btn-primary btn-block" data-act="tosummary"' + (b.time?'':' disabled style="opacity:.45"') + '>Continuar' + icon('arrow-right','sm') + '</button></div>';
    } else if (b.step === 5){
      var s5 = BV.svc(b.svc), p5 = b.staff==='any' ? {name:'Primeira disponível'} : BV.person(b.staff), d5 = days()[b.date];
      h += '<div class="step-h">' + back + '<div><small>Passo 5 de 5</small><h2>Resumo da <em>marcação</em></h2></div></div>' +
        '<div class="card summary"><div class="ph scrim" data-ph="' + s5.ph + '"><span class="badge">' + BV.cat(s5.cat).name + '</span></div><div class="body"><h3>' + s5.name + '</h3>' +
        '<div class="sum-row">' + icon('user','sm') + '<span>Profissional</span><b>' + p5.name + '</b></div>' +
        '<div class="sum-row">' + icon('calendar','sm') + '<span>Data</span><b>' + dateLabel(d5) + '</b></div>' +
        '<div class="sum-row">' + icon('clock','sm') + '<span>Horário</span><b>' + b.time + ' · ' + fmtMin(s5.min) + '</b></div>' +
        '<div class="sum-row">' + icon('map-pin','sm') + '<span>Local</span><b>BellaVita · Lisboa</b></div></div>' +
        '<div class="sum-total"><span>Total estimado</span><b>' + s5.price + ',00 €</b></div></div>' +
        '<div class="pay-opts"><button class="pay-opt' + (b.pay==='salao'?' sel':'') + '" data-act="pay" data-p="salao"><b>Pagar no salão</b>No dia do tratamento</button><button class="pay-opt' + (b.pay==='saldo'?' sel':'') + '" data-act="pay" data-p="saldo"><b>Usar saldo</b>Disponível: ' + money(S.balance) + '</button></div>' +
        '<div class="earn">' + icon('sparkles','sm') + 'Esta visita soma <b>&nbsp;+' + (s5.price*10) + ' pontos&nbsp;</b> e 1 carimbo de fidelização.</div>' +
        '<div class="sticky-cta"><button class="btn btn-rg btn-block" data-act="confirm">' + icon('check','sm') + 'Confirmar marcação</button></div>';
    }
    return h + '</div>';
  }
  function successHTML(){
    var a = S.newAppt, s = BV.svc(a.svc);
    return '<div class="success"><div class="halo">' + icon('check') + '</div><span class="eyebrow">Marcação confirmada</span><h2>Até já,<br><em>' + C.first + '!</em></h2>' +
      '<p>' + s.name + '<br><b>' + a.date + ' · ' + a.time + '</b> com ' + a.staffName + '</p>' +
      '<div class="earn" style="margin:0 0 20px">' + icon('bell','sm') + 'Vais receber um lembrete 24h antes (simulação).</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px"><button class="btn btn-primary" data-act="mode" data-m="list">Ver as minhas marcações</button>' +
      '<button class="btn btn-ghost" data-act="toast" data-msg="Adicionado ao calendário (demonstração)" data-ic="calendar-check">' + icon('calendar-check','sm') + 'Adicionar ao calendário</button></div></div>';
  }
  function listHTML(){
    var h = '<div class="sec" style="margin-top:22px">' + secH('Agendadas', 'Próximas <em>marcações</em>');
    S.appts.forEach(function(a, i){
      var s = BV.svc(a.svc), p = a.staffName || BV.person(a.staff).name;
      var parts = a.date.split(' ');
      h += '<div class="card appt' + (a === S.newAppt ? ' new' : '') + '"><div class="d"><small>' + parts[0].replace(',','') + '</small><b>' + parts[1] + '</b><small>' + parts[2] + '</small></div><div class="i"><b>' + s.name + '</b><span>' + a.time + ' · ' + p + '</span><span class="badge ok" style="margin-top:6px">' + icon('circle-check','xs') + a.status + '</span><div class="acts"><button class="btn btn-ghost btn-xs" data-act="toast" data-msg="Reagendamento simulado — escolha um novo horário" data-ic="calendar-clock">Reagendar</button><button class="btn btn-xs" style="color:var(--muted)" data-act="cancel" data-i="' + i + '">Cancelar</button></div></div></div>';
    });
    if (!S.appts.length) h += '<div class="empty">Sem marcações agendadas.</div>';
    h += '</div><div class="sec">' + secH('Concluídas', 'Visitas <em>anteriores</em>') +
      '<div class="card appt past"><div class="d"><small>Sáb</small><b>28</b><small>nov</small></div><div class="i"><b>Limpeza de pele profunda</b><span>16:00 · Inês Carvalho</span></div><button class="btn btn-ghost btn-xs" data-act="booksvc" data-svc="s10">Repetir</button></div>' +
      '<div class="card appt past"><div class="d"><small>Sáb</small><b>14</b><small>nov</small></div><div class="i"><b>Corte & Brushing</b><span>10:30 · Ana Ribeiro</span></div><button class="btn btn-ghost btn-xs" data-act="booksvc" data-svc="s1">Repetir</button></div></div>' +
      '<div class="sec pad"><button class="btn btn-primary btn-block" data-act="mode" data-m="new">' + icon('plus','sm') + 'Nova marcação</button></div>';
    return h;
  }

  /* ================= CARTEIRA ================= */
  function renderCarteira(){
    var h = phead('Pagamentos & ofertas', 'A tua <em>carteira</em>');
    h += '<div class="wallet-card">' + lotus({mono:true, cls:'wmark'}) + '<small>Saldo disponível</small><div class="bal tnum" id="bal">' + S.balance.toLocaleString('pt-PT',{minimumFractionDigits:2}) + '<span>€</span></div><div class="meta">Atualizado hoje · Conta ' + C.memberNo + '</div>' +
      '<div class="btns"><button class="btn btn-rg" data-act="topup">' + icon('plus','sm') + 'Carregar saldo</button><button class="btn btn-glass" data-act="toast" data-msg="Escolha um cartão de oferta para enviar (demonstração)" data-ic="gift">' + icon('gift','sm') + 'Oferecer</button></div></div>';
    h += '<div class="wstats"><div class="card wstat">' + icon('sparkles','sm') + '<b>5,00 €</b><span>Créditos</span></div><div class="card wstat">' + icon('ticket','sm') + '<b>2</b><span>Vouchers</span></div><div class="card wstat">' + icon('gift','sm') + '<b>1</b><span>Cartões oferta</span></div><div class="card wstat">' + icon('package','sm') + '<b>1</b><span>Pacotes</span></div></div>';
    h += '<div class="sec">' + secH('Prontos a usar', 'Vouchers') + '<div class="hscroll">' +
      '<div class="voucher"><div class="l"><b>15%</b><small>Desconto</small></div><div class="r"><b>Happy Hour Spa</b><span>Válido até 31 dez 2026</span><button class="btn btn-ghost btn-xs" data-act="booksvc" data-svc="s14">Usar</button></div></div>' +
      '<div class="voucher b"><div class="l">' + icon('scissors','lg') + '<small>Oferta</small></div><div class="r"><b>Brushing de assinatura</b><span>Recompensa · 600 pontos</span><button class="btn btn-ghost btn-xs" data-act="booksvc" data-svc="s2">Usar</button></div></div></div></div>';
    h += '<div class="sec">' + secH('Recebidos', 'Cartões de <em>oferta</em>') + '<div class="giftcard">' + lotus({cls:'wmark'}) + '<span class="eyebrow">Cartão oferta BellaVita</span><h3>Um momento <em>para ti</em></h3><p>De: Sofia · “Feliz Natal, mereces!”</p><div class="gamt">20,00 €<small>de 50,00 € restantes</small></div></div></div>';
    h += '<div class="sec">' + secH('Em curso', 'Pacotes de <em>tratamentos</em>') + '<div class="card pack"><span class="ph" data-ph="spa2"></span><div style="flex:1"><b>Pack 5 Massagens relaxantes</b><span>2 de 5 sessões usadas · válido até jun 2027</span><div class="dots"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div></div></div></div>';
    h += '<div class="sec">' + secH('Créditos', 'Créditos de <em>fidelização</em>') + '<div class="card pack"><span class="mono" style="width:56px;height:56px;border-radius:18px">' + icon('sparkles','lg') + '</span><div><b>5,00 € em créditos</b><span>Ganhos com as tuas visitas · aplicáveis em qualquer serviço</span></div></div></div>';
    h += '<div class="sec">' + secH('Últimos movimentos', 'Histórico de <em>movimentos</em>') + '<div class="card mv" id="mv">' + movesHTML() + '</div></div>';
    $('#v-carteira').innerHTML = h; hydratePhotos($('#v-carteira'));
  }
  function movesHTML(){
    return S.moves.map(function(m, i){
      return '<div class="mv-row' + (m.fresh?' new':'') + '"><span class="ib">' + icon(m.ic,'sm') + '</span><div class="i"><b>' + m.t + '</b><span>' + m.d + '</span></div><span class="v ' + (m.v>0?'pos':'') + '">' + (m.v>0?'+':'−') + money(Math.abs(m.v)) + '</span></div>';
    }).join('');
  }

  /* ================= HISTÓRICO ================= */
  var TYPES = [['todos','Tudo'],['visita','Visitas'],['marcacao','Marcações'],['recompensa','Recompensas'],['beneficio','Benefícios'],['carteira','Carteira']];
  function renderHistorico(){
    var h = phead('Desde março 2024', 'O teu <em>histórico</em>');
    h += '<div class="hstats"><div class="card hstat"><b>23</b><span>Visitas</span></div><div class="card hstat"><b>4</b><span>Recompensas</span></div><div class="card hstat"><b>186 €</b><span>Poupados</span></div></div>';
    h += '<div class="filters"><div class="chips">';
    TYPES.forEach(function(t){ h += '<button class="chip sm' + (S.hType===t[0]?' on':'') + '" data-act="htype" data-v="' + t[0] + '">' + t[1] + '</button>'; });
    h += '</div><div class="chips"><button class="chip sm' + (S.hCat==='todos'?' on':'') + '" data-act="hcat" data-v="todos">Todas as categorias</button>';
    BV.categories.forEach(function(c){ h += '<button class="chip sm' + (S.hCat===c.id?' on':'') + '" data-act="hcat" data-v="' + c.id + '">' + icon(c.ic,'xs') + c.name + '</button>'; });
    h += '</div></div><div class="tl" id="tl">' + timelineHTML() + '</div>';
    $('#v-historico').innerHTML = h;
  }
  function timelineHTML(){
    var items = BV.history.filter(function(x){
      return (S.hType==='todos' || x.type===S.hType) && (S.hCat==='todos' || x.cat===S.hCat || (x.cat==='todos' && S.hType==='carteira'));
    });
    if (!items.length) return '<div class="empty">' + icon('history','lg') + '<br>Sem registos para este filtro.</div>';
    var h = '', month = '';
    items.forEach(function(x, i){
      var m = x.date.split(' ').slice(1).join(' ');
      var mName = {nov:'Novembro', out:'Outubro', set:'Setembro', dez:'Dezembro'}[m.split(' ')[0]] + ' ' + m.split(' ')[1];
      if (mName !== month){ h += '<div class="tl-m">' + mName + '</div>'; month = mName; }
      h += '<div class="card tl-item" style="animation-delay:' + (i*40) + 'ms"><span class="ib ' + x.type + '">' + icon(x.ic==='award'?'trophy':x.ic,'sm') + '</span><div class="i"><b>' + x.title + '</b><span>' + x.sub + '</span></div><small>' + x.date.split(' ').slice(0,2).join(' ') + '</small></div>';
    });
    return h;
  }

  /* ================= PERFIL ================= */
  function renderPerfil(){
    var P = S.prefs;
    var h = '<header class="phead"><button class="icon-btn" data-act="closeperfil" aria-label="Voltar">' + icon('arrow-left','sm') + '</button><div style="text-align:center"><div class="sub">Área pessoal</div><h1 style="font-size:24px">Perfil</h1></div><button class="icon-btn" data-act="toast" data-msg="Definições (demonstração)" aria-label="Definições">' + icon('settings','sm') + '</button></header>';
    h += '<div class="prof-top"><div class="av"><span>M</span></div><h2>' + C.name + '</h2><p><span class="badge gold">' + icon('crown','xs') + 'Membro Gold</span> &nbsp;desde ' + C.since + '</p></div>';
    h += '<div class="sec">' + secH('Dados demonstrativos', 'Informações') + '<div class="card group">' +
      grow('mail','Email', C.email) + grow('phone','Telemóvel', C.phone) + grow('cake','Aniversário', C.birthday) + grow('map-pin','Salão', 'BellaVita · Lisboa') + '</div></div>';
    h += '<div class="sec">' + secH('Para te conhecermos melhor', 'Preferências') + '<div class="card group">' +
      grow('user','Profissional favorita','Inês Carvalho') + grow('coffee','Bebida de boas-vindas','Chá de jasmim') + grow('droplet','Notas de pele','Sensível · sem perfume') +
      '<div style="padding-top:12px;font-size:12px;color:var(--muted)">Tratamentos favoritos</div><div class="pref-chips"><span class="chip sm">Glow Facial</span><span class="chip sm">Manicure gel</span><span class="chip sm">Ritual Lótus</span></div></div></div>';
    h += '<div class="sec">' + secH('Members Club', 'Estado da <em>pulseira</em>') + '<div class="card band-status">' + bandImg('bandnfc') + '<div class="st"><span class="badge ok">' + icon('circle-check','xs') + 'Ativa</span><span class="badge">' + C.braceletId + '</span></div><div style="font-size:12.5px;color:var(--muted);margin-bottom:12px">Última leitura: hoje, 09:42 · Receção</div><button class="btn btn-ghost btn-xs" data-act="toast" data-msg="Pedido registado: a pulseira seria bloqueada (demonstração)" data-ic="lock">' + icon('lock','xs') + 'Reportar perda</button></div></div>';
    h += '<div class="sec">' + secH('Programa de fidelização', 'Nível <em>Gold</em>') + '<div class="card group" style="padding:16px"><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted)"><span>Gold · ' + C.points.toLocaleString('pt-PT') + ' pts</span><span>Privé · 2 000 pts</span></div><div class="bar" style="height:8px"><i style="width:62%"></i></div><div style="display:flex;gap:6px;margin-top:14px;flex-wrap:wrap"><span class="badge">Rose</span><span class="badge">Silver</span><span class="badge gold">Gold</span><span class="badge bordo">Privé</span></div></div></div>';
    h += '<div class="sec">' + secH('Comunicação', 'Configurações') + '<div class="card group">' +
      gtoggle('bell','Lembretes de marcações','lembretes', P.lembretes) + gtoggle('megaphone','Campanhas e novidades','campanhas', P.campanhas) + gtoggle('cake','Ofertas de aniversário','aniversario', P.aniversario) +
      '<div style="padding:12px 0 6px;font-size:12px;color:var(--muted)">Canal preferido</div><div class="pref-chips">' + ['WhatsApp','SMS','Email'].map(function(c){ return '<button class="chip sm' + (P.canal===c?' on':'') + '" data-act="canal" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div></div></div>';
    h += '<div class="sec pad"><button class="btn btn-ghost btn-block" data-act="toast" data-msg="Sessão demonstrativa — nada a terminar" data-ic="log-out">' + icon('log-out','sm') + 'Terminar sessão</button><p style="text-align:center;font-size:11px;color:var(--muted);margin-top:14px">Dados fictícios para demonstração · Beauty Experience</p></div>';
    $('#v-perfil').innerHTML = h;
  }
  function grow(ic, l, v){ return '<div class="g-row">' + icon(ic,'sm') + '<span>' + l + '</span><b>' + v + '</b></div>'; }
  function gtoggle(ic, l, k, on){ return '<div class="g-row">' + icon(ic,'sm') + '<span>' + l + '</span><button class="switch' + (on?' on':'') + '" data-act="pref" data-k="' + k + '" role="switch" aria-checked="' + on + '" aria-label="' + l + '"></button></div>'; }

  /* ================= Tab bar & navegação ================= */
  var TABS = [['inicio','house','Início'],['beneficios','gift','Benefícios'],['marcacoes','calendar','Marcações'],['carteira','wallet','Carteira'],['historico','history','Histórico']];
  $('#tabbar').innerHTML = TABS.map(function(t){ return '<button class="tab' + (t[0]==='inicio'?' active':'') + '" data-act="go" data-to="' + t[0] + '">' + icon(t[1]) + '<span>' + t[2] + '</span></button>'; }).join('');

  var renders = {inicio:renderInicio, beneficios:renderBeneficios, marcacoes:renderMarcacoes, carteira:renderCarteira, historico:renderHistorico, perfil:renderPerfil};
  function go(tab, keepScroll){
    closePerfil();
    S.tab = tab;
    document.querySelectorAll('.view').forEach(function(v){ if (!v.classList.contains('overlay')) v.classList.toggle('active', v.dataset.view === tab); });
    document.querySelectorAll('.tab').forEach(function(t){ t.classList.toggle('active', t.dataset.to === tab); });
    var v = $('#v-' + tab);
    if (tab === 'marcacoes' || tab === 'carteira') renders[tab]();
    if (!keepScroll) v.scrollTop = 0;
    statusTone();
    if (!embed) try { history.replaceState(null, '', '#' + tab); } catch(e){}
  }
  function openPerfil(){ renderPerfil(); $('#v-perfil').classList.add('active'); $('#v-perfil').scrollTop = 0; app.classList.add('dark-status'); }
  function closePerfil(){ $('#v-perfil').classList.remove('active'); statusTone(); }
  function statusTone(){
    var dark = true;
    app.classList.toggle('dark-status', dark);
  }
  $('#v-inicio').addEventListener('scroll', statusTone, {passive:true});

  function startBooking(pre){
    S.mode = 'new';
    S.bk = {step:1, cat:null, svc:null, staff:null, date:null, time:null, pay:'salao'};
    if (pre) for (var k in pre) S.bk[k] = pre[k];
    go('marcacoes');
  }

  /* ---------- Sheets ---------- */
  function openSheet(html){ $('#sheet-body').innerHTML = '<div class="grab"></div>' + html; $('#sheet').classList.add('open'); }
  function closeSheet(){ $('#sheet').classList.remove('open'); }
  $('#sheet').addEventListener('click', function(e){ if (e.target.id === 'sheet') closeSheet(); });

  function topupSheet(){
    var t = S.topup;
    var h = '<h3>Carregar <em>saldo</em></h3><p class="lead">Carregamentos a partir de 50 € recebem +5% de bónus.</p><div class="amounts">' +
      [10,25,50,100].map(function(a){ return '<button class="amt' + (t.amt===a?' sel':'') + '" data-act="amt" data-v="' + a + '">' + a + ' €</button>'; }).join('') + '</div><div class="methods">' +
      [['mbway','smartphone','MB WAY'],['apple','wallet','Apple Pay'],['card','credit-card','Cartão bancário']].map(function(m){ return '<button class="method' + (t.method===m[0]?' sel':'') + '" data-act="method" data-v="' + m[0] + '">' + icon(m[1],'sm') + m[2] + '<span class="r"></span></button>'; }).join('') +
      '</div><div class="demo-note">' + icon('info','sm') + '<span>Simulação de demonstração: nenhum pagamento real é efetuado e nenhum dado bancário é pedido.</span></div>' +
      '<div class="actions"><button class="btn btn-primary btn-block" data-act="dotopup" id="dotopup">Confirmar carregamento de ' + money(t.amt * (t.amt>=50?1.05:1)) + '</button></div>';
    openSheet(h);
  }
  function rewardsSheet(){
    var h = '<h3>As tuas <em>recompensas</em></h3><p class="lead">Tens <b>' + C.points.toLocaleString('pt-PT') + ' pontos</b> disponíveis.</p>';
    BV.rewards.forEach(function(r){
      var ok = C.points >= r.pts;
      h += '<div class="card rw"><span class="ib">' + icon(r.ic) + '</span><div class="i"><b>' + r.name + '</b><span>' + r.pts.toLocaleString('pt-PT') + ' pontos</span></div><button class="btn ' + (ok?'btn-primary':'btn-ghost') + ' btn-xs" data-act="redeem" data-n="' + r.name + '"' + (ok?'':' disabled') + '>' + (ok?'Resgatar':'Faltam ' + (r.pts - C.points)) + '</button></div>';
    });
    h += '<div class="demo-note">' + icon('info','sm') + '<span>Demonstração: o resgate é apenas simulado no ecrã.</span></div>';
    openSheet(h);
  }
  function notifSheet(){
    openSheet('<h3>Notificações</h3><p class="lead">Mensagens simuladas do salão.</p>' +
      '<div class="card notif"><span class="ib">' + icon('calendar-check','sm') + '</span><div><b>Lembrete: Glow Facial</b><span>Quinta, 10 dez às 15:00 com Inês. Até breve!</span></div></div>' +
      '<div class="card notif"><span class="ib">' + icon('gift','sm') + '</span><div><b>Faltam 2 visitas</b><span>Para o teu Ritual de hidratação oferecido.</span></div></div>' +
      '<div class="card notif"><span class="ib">' + icon('badge-percent','sm') + '</span><div><b>Happy Hour Spa</b><span>Hoje das 14h às 16h · −15% para membros.</span></div></div>');
  }

  function confetti(){
    var c = document.createElement('div'); c.className = 'confetti';
    var cols = ['#B9776C','#E7B9AF','#6B1C33','#F3CDBE','#D49A8E'];
    for (var i=0;i<46;i++){ var p = document.createElement('i'); p.style.left = Math.random()*100 + '%'; p.style.background = cols[i%5]; p.style.animationDelay = (Math.random()*.6) + 's'; p.style.transform = 'rotate(' + (Math.random()*180) + 'deg)'; c.appendChild(p); }
    app.appendChild(c); setTimeout(function(){ c.remove(); }, 3600);
  }

  /* ---------- Ações ---------- */
  app.addEventListener('click', function(e){
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.dataset.act, b = S.bk;
    switch (a){
      case 'go': closeSheet(); go(el.dataset.to); break;
      case 'perfil': closeSheet(); openPerfil(); break;
      case 'closeperfil': closePerfil(); break;
      case 'notif': notifSheet(); break;
      case 'book': startBooking(); break;
      case 'bookcat': startBooking({cat:el.dataset.cat, step:2}); break;
      case 'booksvc': var sv = BV.svc(el.dataset.svc); startBooking({cat:sv.cat, svc:sv.id, step:3}); break;
      case 'slot':
        var sl = BV.slots[+el.dataset.i], s1 = BV.svc(sl.svc);
        startBooking({cat:s1.cat, svc:s1.id, staff:sl.staff, date: sl.day==='Hoje'?0:1, time: sl.time, step:5}); break;
      case 'scroll': var t = $('#' + el.dataset.to); $('#v-inicio').scrollTo({top: t.offsetTop - 70, behavior:'smooth'}); break;
      case 'catalog': S.catalog = el.dataset.cat; document.querySelectorAll('#cat-chips .chip').forEach(function(c){ c.classList.toggle('on', c.dataset.cat === S.catalog); }); $('#cat-list').innerHTML = catalogList(); break;
      case 'toast': toast(el.dataset.msg, el.dataset.ic); break;
      case 'flip': el.classList.toggle('flip'); break;
      case 'rewards': rewardsSheet(); break;
      case 'redeem': closeSheet(); toast('“' + el.dataset.n + '” reservado · apresente a pulseira no salão', 'gift'); break;
      case 'mode': S.mode = el.dataset.m; if (S.mode==='new') S.bk = {step:1, cat:null, svc:null, staff:null, date:null, time:null, pay:'salao'}; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; break;
      case 'back': b.step = Math.max(1, b.step - 1); if (b.step===4 && !b.svc) b.step = 1; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; break;
      case 'pickcat': b.cat = el.dataset.cat; b.svc = null; b.staff = null; b.step = 2; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; break;
      case 'picksvc': b.svc = el.dataset.svc; b.staff = null; renderMarcacoes(); setTimeout(function(){ b.step = 3; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; }, 260); break;
      case 'pickstaff': b.staff = el.dataset.id; renderMarcacoes(); setTimeout(function(){ b.step = 4; b.time = null; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; }, 260); break;
      case 'pickdate': b.date = +el.dataset.i; b.time = null; keep(renderMarcacoes); break;
      case 'picktime': b.time = el.dataset.t; keep(renderMarcacoes); break;
      case 'tosummary': if (!b.time) { toast('Escolha um horário', 'clock'); break; } b.step = 5; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; break;
      case 'pay': b.pay = el.dataset.p; keep(renderMarcacoes); break;
      case 'confirm':
        el.innerHTML = '<span class="spinner"></span>A confirmar…';
        setTimeout(function(){
          var d = days()[b.date], p = b.staff==='any' ? 'Ana Ribeiro' : BV.person(b.staff).name;
          S.newAppt = {svc:b.svc, staff:b.staff, staffName:p, date: DOW[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()], time:b.time, status:'Confirmada'};
          S.appts.unshift(S.newAppt);
          if (b.pay === 'saldo'){ var pr = BV.svc(b.svc).price; S.balance = Math.max(0, S.balance - pr); S.moves.unshift({t:'Pagamento · ' + BV.svc(b.svc).name, d:'Hoje', v:-Math.min(pr, 25), ic:'calendar-check', fresh:true}); }
          S.mode = 'done'; renderMarcacoes(); $('#v-marcacoes').scrollTop = 0; confetti();
        }, 1100);
        break;
      case 'cancel': var ca = S.appts.splice(+el.dataset.i, 1)[0]; renderMarcacoes(); toast('Marcação de ' + BV.svc(ca.svc).name + ' cancelada (demo)', 'x'); break;
      case 'topup': topupSheet(); break;
      case 'amt': S.topup.amt = +el.dataset.v; topupSheet(); break;
      case 'method': S.topup.method = el.dataset.v; topupSheet(); break;
      case 'dotopup':
        el.innerHTML = '<span class="spinner"></span>A processar simulação…';
        setTimeout(function(){
          var add = Math.round(S.topup.amt * (S.topup.amt>=50?1.05:1) * 100) / 100, from = S.balance;
          S.balance += add;
          S.moves.forEach(function(m){ m.fresh = false; });
          S.moves.unshift({t:'Carregamento de saldo' + (S.topup.amt>=50?' (+5% bónus)':''), d:'Hoje · ' + {mbway:'MB WAY',apple:'Apple Pay',card:'Cartão'}[S.topup.method] + ' (demo)', v:add, ic:'plus', fresh:true});
          closeSheet(); renderCarteira(); countUp($('#bal'), from, S.balance);
          toast('Saldo carregado: +' + money(add) + ' (simulação)', 'circle-check');
        }, 1200);
        break;
      case 'htype': S.hType = el.dataset.v; keep(renderHistorico); break;
      case 'hcat': S.hCat = el.dataset.v; keep(renderHistorico); break;
      case 'pref': var k = el.dataset.k; S.prefs[k] = !S.prefs[k]; el.classList.toggle('on', S.prefs[k]); el.setAttribute('aria-checked', S.prefs[k]); toast((S.prefs[k]?'Ativado: ':'Desativado: ') + el.getAttribute('aria-label'), 'bell'); break;
      case 'canal': S.prefs.canal = el.dataset.v; keep(renderPerfil); break;
    }
  });
  function keep(fn){ var v = document.querySelector('.view.active:not(.overlay)'), p = $('#v-perfil'); var y = v.scrollTop, py = p.scrollTop; var hs = {}; document.querySelectorAll('.chips,.dates').forEach(function(c,i){ hs[i] = c.scrollLeft; }); fn(); v.scrollTop = y; p.scrollTop = py; document.querySelectorAll('.chips,.dates').forEach(function(c,i){ c.scrollLeft = hs[i] || 0; }); }
  function countUp(el, from, to){
    var t0 = performance.now();
    (function step(t){ var k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1-k, 3), v = from + (to-from)*e;
      el.innerHTML = v.toLocaleString('pt-PT',{minimumFractionDigits:2, maximumFractionDigits:2}) + '<span>€</span>'; if (k<1) requestAnimationFrame(step); })(t0);
  }

  /* ---------- Arranque ---------- */
  renderInicio(); renderBeneficios(); renderMarcacoes(); renderCarteira(); renderHistorico(); renderPerfil();
  var start = (location.hash || '').replace('#','');
  if (start === 'perfil') openPerfil(); else if (renders[start]) go(start);
  statusTone();

  // Simulação de leitura NFC (aberto a partir da apresentação)
  if (/[?&]nfc=1/.test(location.search) || location.hash === '#nfc'){
    var sp = $('#splash');
    sp.innerHTML = lotus({mono:true}) + logoHTML(true, 'Members Club') + '<p>Bem-vinda de volta, ' + C.first + '</p><div class="nfcline">' + icon('nfc','sm') + 'Pulseira reconhecida</div>';
    sp.style.color = '#F6CDBE'; sp.classList.remove('hide');
    setTimeout(function(){ sp.classList.add('hide'); }, 2300);
  }
  window.BVApp = {go:go, openPerfil:openPerfil};
})();
