/* BellaVita — Painel da empresária (demonstração; todos os valores são fictícios) */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var CAT = {Cabelo:'#A3305A', Unhas:'#B8862F', 'Estética':'#E07A93', Spa:'#3A7FC4'};
  var CATID = {cabelo:'Cabelo', unhas:'Unhas', estetica:'Estética', spa:'Spa'};
  var LVL = {Rose:'#E07A93', Silver:'#3A7FC4', Gold:'#B8862F', 'Privé':'#A3305A'};
  var SECTIONS = [
    ['overview','layout-dashboard','Visão geral','Visão <em>geral</em>'],
    ['clientes','users','Clientes','As tuas <em>clientes</em>'],
    ['agenda','calendar-days','Agenda','Agenda do <em>salão</em>'],
    ['pulseiras','nfc','Pulseiras NFC','Pulseiras <em>NFC</em>'],
    ['fidelizacao','crown','Fidelização','Programa de <em>fidelização</em>'],
    ['campanhas','megaphone','Campanhas','Campanhas & <em>comunicação</em>'],
    ['publicidade','tv','Publicidade digital','Publicidade <em>digital</em>']
  ];
  var S = {sec:'overview', client:0, q:'', lvl:'Todos', day:7, camp:0, slide:0, playing:true, bands:null};

  /* ---------- Sidebar & topo ---------- */
  function renderSide(){
    $('#side').innerHTML = logoHTML(true) + '<div class="prod">Beauty Experience</div><nav class="nav">' +
      SECTIONS.map(function(s){ return '<button data-sec="' + s[0] + '" class="' + (S.sec===s[0]?'on':'') + '" title="' + s[2] + '">' + icon(s[1]) + '<span>' + s[2] + '</span>' + (s[0]==='agenda'?'<em class="count">' + genDay(7).length + '</em>':'') + '</button>'; }).join('') +
      '</nav><div class="side-foot"><div class="side-card"><b>Experiência da cliente</b>Veja o que a sua cliente vê ao aproximar o telemóvel da pulseira.<br><a href="app.html">' + icon('smartphone','sm') + 'Abrir appsite</a></div>' +
      '<div class="by">Demonstração comercial · dados fictícios<br>Evoluindo Empresas — Soluções Digitais</div></div>';
  }
  function renderTop(){
    var s = SECTIONS.find(function(x){return x[0]===S.sec});
    $('#top').innerHTML = '<div><h1>' + s[3] + '</h1><div class="date">Segunda-feira, 7 de dezembro de 2026 · BellaVita Beauty Salon</div></div><div class="sp"></div>' +
      '<span class="demo-pill">Demonstração</span>' +
      '<label class="search">' + icon('search','sm') + '<input placeholder="Pesquisar clientes, marcações…" aria-label="Pesquisar"></label>' +
      '<button class="icon-btn" data-act="toast" data-msg="3 novas marcações hoje através do appsite" aria-label="Notificações">' + icon('bell','sm') + '<i class="dot"></i></button>' +
      '<div class="owner"><span class="mono b">HD</span><div><b>Helena Duarte</b><span>Proprietária</span></div></div>';
  }
  function go(sec){
    S.sec = sec; renderSide(); renderTop();
    var pg = $('#page'); pg.className = 'page'; void pg.offsetWidth;
    pg.innerHTML = R[sec](); pg.classList.add('page');
    hydratePhotos(pg);
    if (after[sec]) after[sec]();
    window.scrollTo({top:0});
    try { history.replaceState(null, '', '#' + sec); } catch(e){}
  }
  function card(title, sub, body, extra, cls){
    return '<div class="panel-card ' + (cls||'') + '"><div class="pc-h"><div><h3>' + title + '</h3>' + (sub?'<p>' + sub + '</p>':'') + '</div>' + (extra||'') + '</div>' + body + '</div>';
  }
  function kpi(ic, lab, val, delta, feat){
    return '<div class="panel-card kpi' + (feat?' feat':'') + '">' + (feat ? lotus({mono:true, cls:'wm'}) : '') + '<div class="lab"><span class="ib">' + icon(ic,'sm') + '</span>' + lab + '</div><div class="val tnum">' + val + '</div><div class="delta">' + delta + '</div></div>';
  }
  var nf = function(n){ return n.toLocaleString('pt-PT'); };
  function initials(n){ return n.split(' ').map(function(p){return p[0]}).join('').slice(0,2); }

  /* ---------- Gráficos ---------- */
  function areaChart(labels, vals, unit){
    var W = 680, H = 250, pl = 40, pr = 12, pt = 16, pb = 30;
    var max = Math.ceil(Math.max.apply(null, vals) / 100) * 100 + 50, min = 300;
    var x = function(i){ return pl + i * (W - pl - pr) / (vals.length - 1); };
    var y = function(v){ return pt + (H - pt - pb) * (1 - (v - min) / (max - min)); };
    var line = vals.map(function(v, i){ return (i?'L':'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' ');
    var area = line + ' L' + x(vals.length-1) + ' ' + (H-pb) + ' L' + pl + ' ' + (H-pb) + ' Z';
    var g = '';
    for (var t = min; t <= max; t += 100){ g += '<line class="grid-l" x1="' + pl + '" x2="' + (W-pr) + '" y1="' + y(t) + '" y2="' + y(t) + '"/><text class="axis" x="' + (pl-8) + '" y="' + (y(t)+4) + '" text-anchor="end">' + t + '</text>'; }
    labels.forEach(function(l, i){ g += '<text class="axis" x="' + x(i) + '" y="' + (H-8) + '" text-anchor="middle">' + l + '</text>'; });
    var hits = vals.map(function(v, i){ return '<rect x="' + (x(i) - (W-pl-pr)/(vals.length-1)/2) + '" y="0" width="' + ((W-pl-pr)/(vals.length-1)) + '" height="' + H + '" fill="transparent" data-i="' + i + '"/>'; }).join('');
    return '<div class="chart" id="area"><svg viewBox="0 0 ' + W + ' ' + H + '"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B1C33" stop-opacity=".22"/><stop offset="1" stop-color="#6B1C33" stop-opacity="0"/></linearGradient></defs>' + g +
      '<path d="' + area + '" fill="url(#ag)"/><path d="' + line + '" fill="none" stroke="#6B1C33" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<line id="cross" x1="0" x2="0" y1="' + pt + '" y2="' + (H-pb) + '" stroke="#B9776C" stroke-dasharray="3 3" opacity="0"/><circle id="dotc" r="5" fill="#6B1C33" stroke="#fff" stroke-width="2" opacity="0"/>' +
      '<circle cx="' + x(vals.length-1) + '" cy="' + y(vals[vals.length-1]) + '" r="5" fill="#6B1C33" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + (x(vals.length-1)-8) + '" y="' + (y(vals[vals.length-1])-12) + '" text-anchor="end" style="font:500 12px Jost,sans-serif;fill:#2C1B20">' + vals[vals.length-1] + ' ' + unit + '</text>' + hits +
      '</svg><div class="tip" id="atip"></div></div>';
  }
  function bindArea(labels, vals, unit){
    var el = $('#area'); if (!el) return;
    var svg = el.querySelector('svg'), tip = $('#atip'), cross = $('#cross'), dot = $('#dotc');
    var W = 680, H = 250, pl = 40, pr = 12, pt = 16, pb = 30, max = Math.ceil(Math.max.apply(null, vals)/100)*100+50, min = 300;
    svg.addEventListener('mousemove', function(e){
      var r = e.target.closest('rect[data-i]'); if (!r) return;
      var i = +r.dataset.i, x = pl + i*(W-pl-pr)/(vals.length-1), y = pt + (H-pt-pb)*(1-(vals[i]-min)/(max-min));
      cross.setAttribute('x1', x); cross.setAttribute('x2', x); cross.setAttribute('opacity', 1);
      dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.setAttribute('opacity', 1);
      var k = svg.getBoundingClientRect().width / W;
      tip.style.left = (x*k) + 'px'; tip.style.top = (y*k) + 'px';
      tip.innerHTML = '<b>' + vals[i] + ' ' + unit + '</b>' + labels[i] + ' 2026' + (i ? ' · ' + ((vals[i]-vals[i-1])>=0?'+':'') + (vals[i]-vals[i-1]) + ' vs mês anterior' : '');
      tip.classList.add('show');
    });
    svg.addEventListener('mouseleave', function(){ tip.classList.remove('show'); cross.setAttribute('opacity', 0); dot.setAttribute('opacity', 0); });
  }
  function hbar(rows, fmt){
    var max = Math.max.apply(null, rows.map(function(r){return r.v}));
    return '<div class="hbar">' + rows.map(function(r){ return '<div class="r" title="' + r.c + ': ' + fmt(r.v) + '"><span>' + r.c + '</span><div class="track"><div class="fill" data-w="' + (r.v/max*100) + '" style="background:' + (r.col||'#6B1C33') + '"></div></div><b>' + fmt(r.v) + '</b></div>'; }).join('') + '</div>';
  }
  function growBars(){ setTimeout(function(){ document.querySelectorAll('.fill[data-w]').forEach(function(f){ f.style.width = f.dataset.w + '%'; }); }, 60); }

  /* ================= Secções ================= */
  var R = {}, after = {};

  R.overview = function(){
    var today = genDay(7);
    var h = '<div class="grid g5">' +
      kpi('users','Clientes registadas','486','<b>+18</b> este mês') +
      kpi('nfc','Pulseiras ativas','212 <small>/ 300</small>','<b>71%</b> do inventário') +
      kpi('calendar-check','Marcações · dezembro','638','<b>+6,7%</b> vs novembro') +
      kpi('euro','Faturação demonstrativa','24 860 €','Mês corrente <span class="fict">fictício</span>', true) +
      kpi('repeat','Clientes recorrentes','64%','<b>+3 p.p.</b> em 90 dias') + '</div>';
    h += '<div class="grid g21 mt">' +
      card('Marcações por <em>mês</em>', '2026 · total de marcações realizadas no salão', areaChart(BV.months, BV.bookingsByMonth, 'marcações'), '<span class="badge">' + icon('trending-up','xs') + 'Tendência positiva</span>') +
      card('Agenda de <em>hoje</em>', today.length + ' marcações · ' + today.filter(function(a){return a.app}).length + ' através do appsite', '<div>' + today.slice().sort(function(a,b){return a.s-b.s}).slice(0,6).map(function(a){ return '<div class="list-row"><span class="t">' + hhmm(a.s) + '</span><span class="cdot" style="background:' + CAT[a.cat] + '"></span><div class="i"><b>' + a.client + '</b><span>' + a.svc + ' · ' + a.staff.split(' ')[0] + '</span></div></div>'; }).join('') + '</div>', '<button class="btn btn-ghost btn-xs" data-sec="agenda">Ver agenda</button>') + '</div>';
    h += '<div class="grid g3 mt">' +
      card('Faturação por <em>categoria</em>', 'Dezembro · valores fictícios', hbar(BV.revenueByCat.map(function(r){ return {c:r.c, v:r.v, col:CAT[r.c]}; }), function(v){ return nf(v) + ' €'; })) +
      card('Membros por <em>nível</em>', '486 clientes no Members Club', '<div class="stack">' + BV.levels.map(function(l){ return '<i style="flex:' + l.v + ';background:' + LVL[l.n] + '" title="' + l.n + ': ' + l.v + '"></i>'; }).join('') + '</div><div class="legend">' + BV.levels.map(function(l){ return '<div class="l"><i style="background:' + LVL[l.n] + '"></i>' + l.n + '<b>' + l.v + '</b></div>'; }).join('') + '</div><div class="list-row" style="margin-top:14px;border-top:1px solid var(--line-2);border-bottom:0"><span class="rank">' + icon('nfc','xs') + '</span><div class="i"><b>37 leituras NFC hoje</b><span>Clientes que abriram o appsite no salão</span></div></div>') +
      card('Tratamentos mais <em>procurados</em>', 'Últimos 30 dias', ['Manicure gel|96','Corte & Brushing|81','Glow Facial BellaVita|64','Massagem relaxante|58','Coloração de raiz|47'].map(function(r, i){ var p = r.split('|'); return '<div class="list-row"><span class="rank">' + (i+1) + '</span><div class="i"><b>' + p[0] + '</b></div><span class="tnum" style="font-weight:500">' + p[1] + '</span></div>'; }).join('')) + '</div>';
    return h;
  };
  after.overview = function(){ bindArea(BV.months, BV.bookingsByMonth, 'marcações'); growBars(); };

  /* ---------- Clientes ---------- */
  R.clientes = function(){
    var h = '<div class="grid g4">' + kpi('users','Total de clientes','486','<b>+18</b> novas em dezembro') + kpi('repeat','Recorrentes','311','Visitaram 2+ vezes em 90 dias') + kpi('clock','Inativas > 60 dias','41','Alvo de campanha de regresso') + kpi('heart','Visitas médias / cliente','1,8 <small>/mês</small>','Clientes com pulseira: <b>2,3</b>') + '</div>';
    h += '<div class="grid g21 mt" style="align-items:start"><div class="panel-card"><div class="toolbar"><label class="search">' + icon('search','sm') + '<input id="cq" placeholder="Pesquisar cliente" value="' + S.q + '"></label>' +
      ['Todos','Rose','Silver','Gold','Privé'].map(function(l){ return '<button class="chip' + (S.lvl===l?' on':'') + '" data-lvl="' + l + '">' + l + '</button>'; }).join('') + '</div><div class="tbl-wrap" id="ctable">' + clientTable() + '</div></div><div id="ficha">' + ficha() + '</div></div>';
    return h;
  };
  function filtered(){ return BV.clients.map(function(c, i){ c.i = i; return c; }).filter(function(c){ return (S.lvl==='Todos' || c.lvl===S.lvl) && c.name.toLowerCase().indexOf(S.q.toLowerCase()) > -1; }); }
  function clientTable(){
    var rows = filtered();
    return '<table class="tbl"><thead><tr><th>Cliente</th><th>Nível</th><th class="num">Visitas</th><th>Última visita</th><th>Pulseira</th><th class="num">Total gasto</th></tr></thead><tbody>' +
      rows.map(function(c){ return '<tr data-c="' + c.i + '" class="' + (S.client===c.i?'sel':'') + '"><td><div class="who"><span class="mono ' + (c.lvl==='Privé'?'b':'') + '">' + initials(c.name) + '</span><div><b>' + c.name + '</b><span>Prefere ' + c.fav + '</span></div></div></td><td><span class="lvl ' + c.lvl + '">' + c.lvl + '</span></td><td class="num">' + c.visits + '</td><td>' + c.last + '</td><td>' + (c.bracelet==='—' ? '<span class="st stock">Sem pulseira</span>' : '<span class="st on">' + c.bracelet + '</span>') + '</td><td class="num">' + nf(c.spent) + ' €</td></tr>'; }).join('') +
      (rows.length ? '' : '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:30px">Nenhuma cliente encontrada.</td></tr>') + '</tbody></table>';
  }
  function ficha(){
    var c = BV.clients[S.client], max = Math.max.apply(null, c.freq);
    var hist = [['28 nov','Glow Facial BellaVita','65 €'],['10 nov','Design de sobrancelhas','12 €'],['22 out','Limpeza de pele profunda','55 €'],['01 out','Manicure gel','25 €']];
    return '<div class="panel-card ficha"><div class="ficha-top"><span class="mono ' + (c.lvl==='Privé'?'b':'') + '">' + initials(c.name) + '</span><div><h3>' + c.name + '</h3><p><span class="lvl ' + c.lvl + '">' + c.lvl + '</span>' + (c.bracelet!=='—' ? icon('nfc','xs') + c.bracelet : 'Sem pulseira associada') + '</p></div></div>' +
      '<div class="fstats"><div><b>' + c.visits + '</b><span>Visitas</span></div><div><b>' + nf(c.spent) + ' €</b><span>Total</span></div><div><b>' + Math.round(c.spent/c.visits) + ' €</b><span>Ticket médio</span></div><div><b>' + c.last + '</b><span>Última</span></div></div>' +
      '<div class="fsec"><h4>Preferências</h4><div class="prefs">' + c.pref.split(' · ').map(function(p){ return '<span class="chip">' + p + '</span>'; }).join('') + '<span class="chip">Categoria: ' + c.fav + '</span></div></div>' +
      '<div class="fsec"><h4>Frequência de visitas · 2026</h4><div class="freq">' + c.freq.map(function(v, i){ return '<div class="c" title="' + BV.months[i] + ': ' + v + ' visita(s)"><i class="' + (v?'':'z') + '" style="height:' + (v/Math.max(max,1)*70) + 'px"></i><span>' + BV.months[i][0].toUpperCase() + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="fsec"><h4>Histórico recente</h4>' + hist.map(function(x){ return '<div class="list-row"><span class="t" style="width:52px;font-weight:500;color:var(--muted)">' + x[0] + '</span><div class="i"><b>' + x[1] + '</b></div><span>' + x[2] + '</span></div>'; }).join('') + '</div>' +
      '<div class="fbtns"><button class="btn btn-primary btn-sm" data-act="toast" data-msg="Oferta preparada para ' + c.name.split(' ')[0] + ' — nenhuma mensagem enviada (demo)">' + icon('gift','sm') + 'Enviar oferta</button><button class="btn btn-ghost btn-sm" data-sec="agenda">' + icon('calendar','sm') + 'Nova marcação</button></div></div>';
  }

  /* ---------- Agenda ---------- */
  function rng(seed){ return function(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }
  var CL = BV.clients.map(function(c){return c.name}).concat(['Patrícia Reis','Filipa Matos','Vera Cunha','Daniela Nunes','Raquel Moura']);
  function genDay(d){
    var out = [], date = new Date(2026, 11, d);
    if (date.getDay() === 0) return out;
    BV.staff.forEach(function(p, si){
      var r = rng(d*31 + si*7 + 3), t = 9*60 + (r() < .4 ? 30 : 0);
      var svcs = BV.services.filter(function(s){ return p.cats.indexOf(s.cat) > -1; });
      while (t < 18*60 + 30){
        if (t >= 13*60 && t < 14*60){ t = 14*60; continue; }
        if (r() < .22){ t += 60; continue; }
        var s = svcs[Math.floor(r()*svcs.length)], dur = Math.max(30, Math.round(s.min/30)*30);
        if (t + dur > 19*60 + 30) break;
        out.push({staff:p.name, si:si, s:t, d:dur, svc:s.name, cat:CATID[s.cat], client:CL[(d*7 + si*3 + out.length*5) % CL.length], app: r() < .3});
        t += dur + (r() < .3 ? 30 : 0);
      }
    });
    return out;
  }
  function hhmm(m){ return String(Math.floor(m/60)).padStart(2,'0') + ':' + String(m%60).padStart(2,'0'); }
  R.agenda = function(){
    var appts = genDay(S.day), date = new Date(2026, 11, S.day), DW = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
    var booked = appts.reduce(function(a,x){return a+x.d}, 0), cap = 5 * 9.5 * 60;
    var h = '<div class="grid" style="grid-template-columns:320px 1fr;align-items:start" id="agwrap"><div style="display:flex;flex-direction:column;gap:18px">' +
      '<div class="panel-card cal"><div class="mh"><b>Dezembro 2026</b><div><button aria-label="Mês anterior" data-act="toast" data-msg="Demonstração: dezembro 2026">' + icon('chevron-left','sm') + '</button><button aria-label="Mês seguinte" data-act="toast" data-msg="Demonstração: dezembro 2026">' + icon('chevron-right','sm') + '</button></div></div>' +
      '<div class="dw">' + ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(function(x){return '<span>' + x + '</span>'}).join('') + '</div><div class="dd">';
    var first = (new Date(2026, 11, 1).getDay() + 6) % 7;
    for (var i=0;i<first;i++) h += '<button class="o">' + (30-first+i+1) + '</button>';
    for (var dd=1; dd<=31; dd++){ var sun = new Date(2026,11,dd).getDay()===0; h += '<button data-day="' + dd + '" class="' + (sun?'sun ':'has ') + (dd===7?'today ':'') + (dd===S.day?'sel':'') + '">' + dd + '</button>'; }
    h += '</div></div>' +
      card('Profissionais', 'Ocupação do dia selecionado', '<div class="staff-av">' + BV.staff.map(function(p, si){ var mine = appts.filter(function(a){return a.si===si}), occ = Math.round(mine.reduce(function(a,x){return a+x.d},0)/(9.5*60)*100); return '<div class="list-row"><span class="mono ' + (si%2?'b':'') + '">' + p.ini + '</span><div class="i"><b>' + p.name + '</b><span>' + p.role + ' · ' + mine.length + ' marcações</span></div><span class="tnum" style="font-weight:500">' + occ + '%</span></div>'; }).join('') + '</div>') + '</div>';
    h += '<div class="panel-card"><div class="pc-h"><div><h3 style="text-transform:capitalize">' + DW[date.getDay()] + ', <em>' + S.day + ' de dezembro</em></h3><p>Horário 09:00 – 19:30 · clique num horário livre para o promover na app</p></div><div class="cat-legend">' + Object.keys(CAT).map(function(k){ return '<span><i style="background:' + CAT[k] + '"></i>' + k + '</span>'; }).join('') + '</div></div>';
    if (!appts.length){ h += '<div style="text-align:center;padding:80px 20px;color:var(--muted)">' + icon('moon','xl') + '<p>Encerrado ao domingo.</p></div></div></div>'; return h; }
    h += '<div class="agenda-sum" style="margin-bottom:18px"><span class="pill"><b>' + appts.length + '</b>marcações</span><span class="pill"><b>' + Math.round(booked/cap*100) + '%</b>ocupação</span><span class="pill"><b>' + appts.filter(function(a){return a.app}).length + '</b>via appsite</span><span class="pill" id="freecount"></span></div>';
    h += '<div class="tbl-wrap"><div class="daygrid"><div class="hd"></div>' + BV.staff.map(function(p, si){ return '<div class="hd"><span class="mono ' + (si%2?'b':'') + '">' + p.ini + '</span><div>' + p.name.split(' ')[0] + '<span>' + p.role + '</span></div></div>'; }).join('');
    var HPX = 58, base = 9*60, px = function(m){ return (m - base) * HPX / 60; };
    h += '<div class="hours">'; for (var hr=9; hr<=19; hr++) h += '<div>' + hr + ':00</div>'; h += '</div>';
    var free = 0;
    BV.staff.forEach(function(p, si){
      var mine = appts.filter(function(a){return a.si===si}).sort(function(a,b){return a.s-b.s});
      h += '<div class="col" style="height:' + (HPX*10.5) + 'px">';
      var cur = base;
      mine.concat([{s:19*60+30, end:true}]).forEach(function(a, k){
        var gap = a.s - cur;
        if (gap >= 60 && !(cur >= 13*60 && cur < 14*60)){
          free++; h += '<button class="free-b" style="top:' + (px(cur)+3) + 'px;height:' + (Math.min(gap,90)*HPX/60-6) + 'px" data-act="toast" data-msg="Vaga das ' + hhmm(cur) + ' com ' + p.name.split(' ')[0] + ' destacada no appsite (demo)">' + icon('plus','xs') + 'Livre ' + hhmm(cur) + '</button>';
        }
        if (!a.end){
          h += '<div class="appt-b" style="top:' + (px(a.s)+2) + 'px;height:' + (a.d*HPX/60-4) + 'px;background:' + CAT[a.cat] + '1A;border-color:' + CAT[a.cat] + ';animation-delay:' + (k*30) + 'ms" title="' + a.client + ' · ' + a.svc + '" data-act="toast" data-msg="' + a.client + ' · ' + a.svc + ' · ' + hhmm(a.s) + '"><b>' + a.client + '</b><span>' + hhmm(a.s) + ' · ' + a.svc + '</span>' + (a.app && a.d >= 60 ? '<span style="color:var(--rosegold-d)">' + icon('smartphone','xs') + ' via appsite</span>' : '') + '</div>';
          cur = a.s + a.d;
        }
      });
      h += '</div>';
    });
    if (S.day === 7) h += '<div class="now-line" style="top:' + (px(11*60+42) + 48) + 'px"></div>';
    h += '</div></div></div></div>';
    S._free = free;
    return h;
  };
  after.agenda = function(){ var f = $('#freecount'); if (f) f.innerHTML = '<b>' + S._free + '</b>horários disponíveis'; agResp(); };
  function agResp(){ var w = $('#agwrap'); if (w) w.style.gridTemplateColumns = window.innerWidth < 1180 ? '1fr' : '320px 1fr'; }
  window.addEventListener('resize', agResp);

  /* ---------- Pulseiras ---------- */
  function bands(){
    if (S.bands) return S.bands;
    var b = [], st = ['Ativa','Ativa','Ativa','Ativa','Suspensa'];
    BV.clients.forEach(function(c, i){ if (c.bracelet !== '—') b.push({id:c.bracelet, cor:i%3?'Rosa claro':'Rosa escuro', estado: i===11?'Suspensa':'Ativa', cliente:c.name, leitura:['Hoje, 09:42','Hoje, 11:05','Ontem, 17:30','05 dez, 10:12','03 dez, 15:48','01 dez, 12:20'][i%6]}); });
    for (var k=0;k<4;k++) b.push({id:'NFC-BV-04' + (60+k), cor:k%2?'Rosa escuro':'Rosa claro', estado:'Por ativar', cliente:'—', leitura:'—'});
    return (S.bands = b);
  }
  R.pulseiras = function(){
    var h = '<div class="grid g21"><div class="panel-card band-hero"><div class="bands">' + bracelet('light') + bracelet('dark') + '</div><div><span class="eyebrow">Inventário BellaVita</span><h3>Pulseiras em tecido,<br><em>etiqueta personalizada</em></h3><p>Cada pulseira abre a área digital da cliente com um simples toque do telemóvel.</p>' +
      '<div class="inv"><div><b>300</b><span>Inventário</span></div><div><b>212</b><span>Ativas</span></div><div><b>58</b><span>Por ativar</span></div></div></div></div>' +
      card('Leituras <em>NFC</em>', 'Últimos 7 dias · aberturas do appsite', '<div class="readbars">' + [['Ter',31],['Qua',28],['Qui',42],['Sex',47],['Sáb',55],['Dom',0],['Seg',37]].map(function(x){ return '<div class="c"><em>' + x[1] + '</em><i style="height:' + (x[1]/55*110 || 2) + 'px;' + (x[1]?'':'background:var(--line)') + '"></i>' + x[0] + '</div>'; }).join('') + '</div>') + '</div>';
    h += '<div class="grid g4 mt">' + kpi('package','Inventário total','300','<span class="swatch" style="background:#F4C9CF"></span>160 claro · <span class="swatch" style="background:#C4587B"></span>140 escuro') + kpi('circle-check','Pulseiras ativas','212','Associadas e em utilização') + kpi('user-plus','Associadas a clientes','242','Inclui 30 suspensas ou perdidas') + kpi('sparkles','Por ativar','58','Prontas a entregar na receção', true) + '</div>';
    h += '<div class="panel-card mt"><div class="pc-h"><div><h3>Registo de <em>pulseiras</em></h3><p>Amostra do inventário · dados fictícios</p></div><button class="btn btn-primary btn-sm" data-act="assoc">' + icon('link','sm') + 'Associar pulseira</button></div><div class="tbl-wrap" id="btable">' + bandTable() + '</div></div>';
    return h;
  };
  function bandTable(){
    return '<table class="tbl"><thead><tr><th>ID</th><th>Cor</th><th>Estado</th><th>Cliente associada</th><th>Última leitura</th><th></th></tr></thead><tbody>' + bands().map(function(b){
      var cls = b.estado==='Ativa'?'on':(b.estado==='Suspensa'?'off':'stock');
      return '<tr class="' + (b.fresh?'fresh':'') + '"><td style="font-weight:500">' + b.id + '</td><td><span class="swatch" style="background:' + (b.cor==='Rosa claro'?'#F4C9CF':'#C4587B') + '"></span>' + b.cor + '</td><td><span class="st ' + cls + '">' + b.estado + '</span></td><td>' + b.cliente + '</td><td style="color:var(--muted)">' + b.leitura + '</td><td class="num"><button class="btn btn-ghost btn-xs" data-act="toast" data-msg="' + b.id + ': ' + (b.estado==='Por ativar'?'pronta a associar':'detalhes da pulseira (demo)') + '">' + (b.estado==='Por ativar'?'Ativar':'Detalhes') + '</button></td></tr>';
    }).join('') + '</tbody></table>';
  }
  function assocModal(){
    var stock = bands().filter(function(b){return b.estado==='Por ativar'}), free = BV.clients.filter(function(c){return c.bracelet==='—'});
    if (!stock.length){ toast('Sem pulseiras por ativar nesta amostra','package'); return; }
    $('#modal-body').innerHTML = '<h3>Associar <em>pulseira</em></h3><p>Simulação: em produção, bastaria aproximar a pulseira do telemóvel da receção.</p>' +
      '<label class="field">Pulseira disponível<select id="mb">' + stock.map(function(b){ return '<option>' + b.id + ' · ' + b.cor + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">Cliente<select id="mc">' + free.concat(BV.clients.filter(function(c){return c.bracelet!=='—'}).slice(0,3)).map(function(c){ return '<option>' + c.name + '</option>'; }).join('') + '</select></label>' +
      '<div class="acts"><button class="btn btn-ghost btn-sm" data-act="close">Cancelar</button><button class="btn btn-primary btn-sm" data-act="doassoc">' + icon('nfc','sm') + 'Associar (simulação)</button></div>';
    $('#modal').classList.add('open');
  }

  /* ---------- Fidelização ---------- */
  R.fidelizacao = function(){
    var h = card('Regras do <em>programa</em>', 'Configuração demonstrativa · ajustável a cada salão', '<div class="rules">' +
      '<div class="rule"><span class="ib">' + icon('euro') + '</span><div><b>1 € = 10 pontos</b><span>Em todos os serviços e produtos</span></div></div>' +
      '<div class="rule"><span class="ib">' + icon('flower-2') + '</span><div><b>5 visitas = 1 oferta</b><span>Cartão de carimbos digital na pulseira</span></div></div>' +
      '<div class="rule"><span class="ib">' + icon('cake') + '</span><div><b>Bónus de aniversário</b><span>−20% durante o mês de aniversário</span></div></div></div>');
    var L = [
      ['Rose','0 – 499 pontos',['Carimbos de fidelização','Oferta de boas-vindas','Lembretes de marcação'],178],
      ['Silver','500 – 999 pontos',['5% em produtos','Happy Hour Spa −15%','Oferta de aniversário'],142],
      ['Gold','1 000 – 1 999 pontos',['10% em produtos','Prioridade nas marcações','Upgrade surpresa a cada 5 visitas'],121],
      ['Privé','2 000+ pontos',['Profissional dedicada','Eventos e lançamentos privados','Ritual anual oferecido'],45]];
    h += '<div class="panel-card mt"><div class="pc-h"><div><h3>Níveis de <em>membros</em></h3><p>486 membros no BellaVita Members Club</p></div></div><div class="levels">' + L.map(function(l){ return '<div class="level ' + l[0] + '">' + lotus({mono:true, cls:'wm'}) + '<small>Nível</small><h4>' + l[0] + '</h4><div class="rng">' + l[1] + '</div><ul>' + l[2].map(function(x){ return '<li>' + icon('check') + x + '</li>'; }).join('') + '</ul><div class="n"><b>' + l[3] + '</b> membros</div></div>'; }).join('') + '</div></div>';
    h += '<div class="grid g2 mt">' + card('Catálogo de <em>recompensas</em>', 'Resgates em dezembro · simulação', '<table class="tbl"><thead><tr><th>Recompensa</th><th class="num">Pontos</th><th class="num">Resgates</th><th class="num">Ativa</th></tr></thead><tbody>' +
      BV.rewards.concat([{name:'Sérum Glow Iluminador', pts:900}]).map(function(r, i){ return '<tr><td style="font-weight:500">' + r.name + '</td><td class="num">' + nf(r.pts) + '</td><td class="num">' + [14,11,6,3,8][i] + '</td><td class="num"><span class="switch on" style="display:inline-block;cursor:pointer" data-act="sw" role="switch" aria-label="Ativar ' + r.name + '"></span></td></tr>'; }).join('') + '</tbody></table>') +
      card('Benefícios <em>em destaque</em>', 'Utilização no último mês', hbar([{c:'Happy Hour',v:64,col:'#6B1C33'},{c:'Aniversário',v:23,col:'#6B1C33'},{c:'Produtos',v:51,col:'#6B1C33'},{c:'Upgrades',v:17,col:'#6B1C33'},{c:'Prioridade',v:29,col:'#6B1C33'}], function(v){ return v + ' usos'; }) + '<p style="font-size:12px;color:var(--muted);margin:18px 0 0">Estes indicadores ajudam a perceber que benefícios mais motivam as visitas. Valores ilustrativos.</p>') + '</div>';
    return h;
  };
  after.fidelizacao = growBars;

  /* ---------- Campanhas ---------- */
  var CAMPS = [
    {ic:'cake', t:'Aniversários', s:'23 clientes fazem anos em dezembro', d:'Oferta automática: −20% num ritual à escolha e flute de espumante no salão.', on:true, m:['23','Destinatárias'], m2:['WhatsApp','Canal'], ph:'spa1', msg:'Feliz aniversário, Mariana! 🌸 Este mês oferecemos-te −20% em qualquer ritual BellaVita e uma flute de espumante. Reserva na tua área de cliente.'},
    {ic:'rotate-ccw', t:'Clientes inativas', s:'41 clientes sem visita há mais de 60 dias', d:'Convite personalizado para regressar, com sugestão do tratamento preferido.', on:true, m:['41','Destinatárias'], m2:['Email + SMS','Canal'], ph:'face2', msg:'Olá Ana, temos saudades tuas! Preparámos uma Massagem relaxante com 15% de desconto até ao fim do mês. Escolhe o teu horário na app.'},
    {ic:'badge-percent', t:'Promoções', s:'Happy Hour Spa · 14h–16h', d:'Preenche horários de menor procura com −15% em massagens para membros.', on:true, m:['3','Horários alvo/dia'], m2:['Appsite','Canal'], ph:'spa2', msg:'Happy Hour Spa ✨ Hoje entre as 14h e as 16h, −15% em massagens para membros BellaVita. Ainda há 2 horários livres!'},
    {ic:'bell', t:'Lembretes automáticos', s:'24h e 2h antes de cada marcação', d:'Reduz faltas e esquecimentos com lembretes e confirmação num toque.', on:true, m:['18','Lembretes hoje'], m2:['WhatsApp','Canal'], ph:'nails1', msg:'Lembrete BellaVita: amanhã, 10 dez às 15:00, Glow Facial com a Inês. Confirma a tua presença ou reagenda na app. Até já!'}
  ];
  R.campanhas = function(){
    var h = '<div class="grid g21" style="align-items:start"><div class="camps">' + CAMPS.map(function(c, i){ return '<div class="panel-card campc' + (S.camp===i?' sel':'') + '" data-camp="' + i + '"><div class="hd"><span class="ib">' + icon(c.ic) + '</span><div><b>' + c.t + '</b><span>' + c.s + '</span></div><span class="switch' + (c.on?' on':'') + '" data-act="campsw" data-i="' + i + '" role="switch" aria-label="Ativar ' + c.t + '"></span></div><p>' + c.d + '</p><div class="meta"><div><b>' + c.m[0] + '</b>' + c.m[1] + '</div><div><b>' + c.m2[0] + '</b>' + c.m2[1] + '</div><div><b>' + (c.on?'Ativa':'Pausada') + '</b>Estado</div></div></div>'; }).join('') + '</div>';
    var c = CAMPS[S.camp];
    h += '<div class="panel-card" style="position:sticky;top:96px"><div class="pc-h"><div><h3>Pré-visualização</h3><p>' + c.t + ' · ' + c.m2[0] + '</p></div></div><div class="phone-prev"><div class="scr"><div class="who"><span class="mono b">' + lotus({mono:true}).replace('class="lotus ', 'style="width:20px" class="lotus ') + '</span><div><b>BellaVita Beauty Salon</b><span>Mensagem automática</span></div></div><div class="bubble"><div class="ph" data-ph="' + c.ph + '"></div>' + c.msg + '<span class="cta">Abrir a minha área BellaVita</span><time>09:00</time></div></div></div>' +
      '<button class="btn btn-primary btn-block" style="margin-top:18px" data-act="toast" data-msg="Demonstração: nenhuma mensagem foi enviada" data-ic="send">' + icon('send','sm') + 'Simular envio</button><p style="font-size:11.5px;color:var(--muted);text-align:center;margin:10px 0 0">Nesta demonstração não são enviadas mensagens reais.</p></div></div>';
    return h;
  };

  /* ---------- Publicidade digital ---------- */
  var SLIDES = [
    {t:'Ritual Lótus', k:'Campanha de tratamento', dur:'12 s', ph:'spa1', html:function(){ return '<div class="ph" data-ph="spa1"></div><div class="fade"></div><div class="copy">' + logoHTML(true) + '<span class="eyebrow">Experiência assinatura</span><h2>Ritual <em>Lótus</em></h2><p>90 minutos de massagem, aromaterapia e chá de jasmim.</p><div class="price">85 €</div></div><div class="qr">' + icon('qr-code') + 'Reserve já<br>na sua pulseira</div>'; }},
    {t:'Sérum Glow Iluminador', k:'Divulgação de produto', dur:'10 s', ph:'prod3', html:function(){ return '<div class="ph l" data-ph="prod3"></div><div class="copy">' + logoHTML(false,'Skin') + '<span class="eyebrow">Novo na BellaVita</span><h2>Sérum <em>Glow</em></h2><p>Luminosidade e hidratação diárias. Peça uma amostra à sua esteticista.</p><div class="price">38 € · −10% membros</div></div>'; }, cls:'s-nude'},
    {t:'Happy Hour Spa', k:'Oferta especial', dur:'8 s', ph:'spa2', html:function(){ return '<div class="copy">' + logoHTML(true) + '<span class="eyebrow">Todos os dias · 14h – 16h</span><h2>Happy Hour <em>Spa</em></h2><p>−15% em massagens para membros do BellaVita Members Club.</p><div class="price">−15%</div></div><div class="big-bands" style="top:20%">' + lotus({mono:true}).replace('class="lotus ', 'style="width:70%;color:#F3CDBE;opacity:.5" class="lotus ') + '</div>'; }, cls:'s-bordo'},
    {t:'Members Club', k:'Pulseiras NFC', dur:'10 s', ph:'face1', html:function(){ return '<div class="copy">' + logoHTML(false,'Members Club') + '<span class="eyebrow">Peça a sua na receção</span><h2>A sua pulseira,<br><em>a sua chave.</em></h2><p>Aproxime o telemóvel e aceda a benefícios, pontos e marcações.</p></div><div class="big-bands">' + bracelet('light') + bracelet('dark') + '</div>'; }, cls:'s-nude'}
  ];
  var timer = null, t0 = 0, DUR = 5200;
  R.publicidade = function(){
    var h = '<div class="grid g21" style="align-items:start"><div><div class="tv"><div class="tv-scr" id="tv">' + SLIDES.map(function(s, i){ return '<div class="slide ' + (s.cls||'') + (i===S.slide?' on':'') + '">' + s.html() + '</div>'; }).join('') + '<div class="tv-prog" id="prog"></div></div>' +
      '<div class="tv-bar"><button data-act="prev" aria-label="Anterior">' + icon('chevron-left','sm') + '</button><button data-act="play" aria-label="Reproduzir ou pausar" id="playb">' + icon(S.playing?'pause':'play','sm') + '</button><button data-act="next" aria-label="Seguinte">' + icon('chevron-right','sm') + '</button><span id="slabel">' + SLIDES[S.slide].t + '</span><span class="live">Receção · em exibição</span></div></div><div class="tv-stand"></div></div>';
    h += '<div class="panel-card"><div class="pc-h"><div><h3>Lista de <em>reprodução</em></h3><p>Ecrã da receção · 4 conteúdos</p></div></div><div class="pl">' + SLIDES.map(function(s, i){ return '<div class="pl-i' + (i===S.slide?' on':'') + '" data-slide="' + i + '"><span class="th ph" data-ph="' + s.ph + '"></span><div><b>' + s.t + '</b><span>' + s.k + ' · ' + s.dur + '</span></div><span class="switch on" data-act="sw" role="switch" aria-label="Mostrar ' + s.t + '"></span></div>'; }).join('') + '</div>' +
      '<button class="btn btn-ghost btn-block" style="margin-top:16px" data-act="toast" data-msg="Editor de conteúdos (demonstração)">' + icon('plus','sm') + 'Novo conteúdo</button></div></div>';
    h += '<div class="grid g3 mt">' + kpi('monitor','Ecrãs no salão','2','Receção e zona de espera') + kpi('play','Exibições hoje','412','Ciclos completos da lista') + kpi('qr-code','Interações','29','Clientes que abriram a oferta na app', true) + '</div>';
    return h;
  };
  function show(i){
    S.slide = (i + SLIDES.length) % SLIDES.length;
    document.querySelectorAll('#tv .slide').forEach(function(s, k){ s.classList.toggle('on', k===S.slide); });
    document.querySelectorAll('.pl-i').forEach(function(s, k){ s.classList.toggle('on', k===S.slide); });
    var l = $('#slabel'); if (l) l.textContent = SLIDES[S.slide].t;
    t0 = performance.now();
  }
  after.publicidade = function(){
    t0 = performance.now(); cancelAnimationFrame(timer);
    (function tick(t){
      if (!$('#tv')) return;
      var p = $('#prog');
      if (S.playing){ var k = (t - t0) / DUR; if (k >= 1) { show(S.slide + 1); k = 0; } p.style.width = (k*100) + '%'; }
      timer = requestAnimationFrame(tick);
    })(t0);
  };

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function(e){
    var sec = e.target.closest('[data-sec]'); if (sec){ go(sec.dataset.sec); return; }
    var row = e.target.closest('tr[data-c]'); if (row){ S.client = +row.dataset.c; $('#ctable').innerHTML = clientTable(); $('#ficha').innerHTML = ficha(); if (window.innerWidth < 1180) $('#ficha').scrollIntoView({behavior:'smooth'}); return; }
    var lv = e.target.closest('[data-lvl]'); if (lv){ S.lvl = lv.dataset.lvl; document.querySelectorAll('[data-lvl]').forEach(function(b){ b.classList.toggle('on', b===lv); }); $('#ctable').innerHTML = clientTable(); return; }
    var day = e.target.closest('[data-day]'); if (day){ S.day = +day.dataset.day; go('agenda'); return; }
    var sl = e.target.closest('[data-slide]'); if (sl && !e.target.closest('.switch')){ show(+sl.dataset.slide); return; }
    var el = e.target.closest('[data-act]');
    var cp = e.target.closest('[data-camp]'); if (cp && !(el && el.dataset.act==='campsw')){ S.camp = +cp.dataset.camp; go('campanhas'); return; }
    if (!el) { if (e.target.id === 'modal') $('#modal').classList.remove('open'); return; }
    switch (el.dataset.act){
      case 'toast': toast(el.dataset.msg, el.dataset.ic); break;
      case 'sw': el.classList.toggle('on'); toast(el.classList.contains('on') ? 'Ativado' : 'Desativado', 'sliders-horizontal'); break;
      case 'campsw': var c = CAMPS[+el.dataset.i]; c.on = !c.on; el.classList.toggle('on', c.on); toast('Campanha “' + c.t + '” ' + (c.on?'ativada':'pausada') + ' (demo)', 'megaphone'); break;
      case 'assoc': assocModal(); break;
      case 'close': $('#modal').classList.remove('open'); break;
      case 'doassoc':
        var bid = $('#mb').value.split(' · ')[0], cname = $('#mc').value, b = bands().find(function(x){return x.id===bid});
        bands().forEach(function(x){ x.fresh = false; });
        b.estado = 'Ativa'; b.cliente = cname; b.leitura = 'Agora'; b.fresh = true;
        S.bands.splice(S.bands.indexOf(b), 1); S.bands.unshift(b);
        $('#modal').classList.remove('open'); $('#btable').innerHTML = bandTable();
        toast('Pulseira ' + bid + ' associada a ' + cname + ' (simulação)', 'nfc'); break;
      case 'prev': show(S.slide - 1); break;
      case 'next': show(S.slide + 1); break;
      case 'play': S.playing = !S.playing; el.innerHTML = icon(S.playing?'pause':'play','sm'); if (S.playing) t0 = performance.now(); break;
    }
  });
  document.addEventListener('input', function(e){ if (e.target.id === 'cq'){ S.q = e.target.value; $('#ctable').innerHTML = clientTable(); } });

  var start = (location.hash||'').replace('#','');
  go(SECTIONS.some(function(s){return s[0]===start}) ? start : 'overview');
})();
