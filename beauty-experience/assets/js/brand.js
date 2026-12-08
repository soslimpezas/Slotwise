/* BellaVita · brand helpers (logo, pulseiras NFC, fotografias, toast) — demo only */
(function(){
  var uid = 0;

  /* ---------- Lotus logo ---------- */
  window.lotus = function(opts){
    opts = opts || {}; var id = 'lg' + (++uid);
    var stroke = opts.mono ? 'currentColor' : 'url(#' + id + ')';
    return '<svg class="lotus ' + (opts.cls||'') + '" viewBox="0 0 64 50" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="64" y2="50" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#E9B6A4"/><stop offset=".45" stop-color="#B9776C"/><stop offset=".75" stop-color="#E2A996"/><stop offset="1" stop-color="#A9665C"/></linearGradient></defs>' +
      '<g stroke="' + stroke + '" stroke-width="' + (opts.w || 1.6) + '" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M32 5C38.5 13 39 27 32 39C25 27 25.5 13 32 5Z"/>' +
      '<path d="M32 39C24 35.5 18.5 25.5 19.5 14.5C26.5 18 31 27 32 39Z"/>' +
      '<path d="M32 39C40 35.5 45.5 25.5 44.5 14.5C37.5 18 33 27 32 39Z"/>' +
      '<path d="M32 39C20.5 39.5 10 33 5.5 23.5C16 22.5 26 28.5 32 39Z"/>' +
      '<path d="M32 39C43.5 39.5 54 33 58.5 23.5C48 22.5 38 28.5 32 39Z"/>' +
      '<path d="M13 44.5C24 47.5 40 47.5 51 44.5" />' +
      '</g></svg>';
  };

  window.logoHTML = function(light, sub){
    return '<span class="logo' + (light ? ' light' : '') + '">' + lotus({mono: !!light}) +
      '<span class="wm"><b>Bella<i>Vita</i></b><small>' + (sub || 'Beauty Salon') + '</small></span></span>';
  };

  /* ---------- Pulseira NFC em tecido ---------- */
  var tones = {
    light: {main:'#F4C9CF', mid:'#E9AEB8', back:'#D4929E', edge:'#CF8794', stitch:'rgba(255,255,255,.7)'},
    dark:  {main:'#C4587B', mid:'#A8445F', back:'#7F2B46', edge:'#8E3452', stitch:'rgba(255,220,228,.55)'}
  };
  window.bracelet = function(tone, opts){
    opts = opts || {}; var t = tones[tone] || tones.light; var id = 'br' + (++uid);
    var front = 'M36 108A144 64 0 0 0 324 108';
    var back  = 'M36 108A144 64 0 0 1 324 108';
    return '<svg class="bracelet ' + (opts.cls||'') + '" viewBox="0 0 360 230" fill="none" aria-label="Pulseira NFC BellaVita em tecido ' + (tone==='dark'?'rosa escuro':'rosa claro') + '">' +
      '<defs>' +
        '<pattern id="' + id + 'w" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="transparent"/><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,.38)" stroke-width="1.4"/><line x1="3" y1="0" x2="3" y2="6" stroke="rgba(0,0,0,.07)" stroke-width="1.2"/></pattern>' +
        '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="' + t.mid + '"/><stop offset=".35" stop-color="' + t.main + '"/><stop offset=".65" stop-color="' + t.main + '"/><stop offset="1" stop-color="' + t.mid + '"/></linearGradient>' +
        '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D3C4"/><stop offset=".4" stop-color="#C98476"/><stop offset=".7" stop-color="#F0C2B1"/><stop offset="1" stop-color="#A8655B"/></linearGradient>' +
        '<linearGradient id="' + id + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDFB"/><stop offset="1" stop-color="#F3E6DE"/></linearGradient>' +
        '<filter id="' + id + 's" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#5A1529" flood-opacity=".22"/></filter>' +
      '</defs>' +
      '<g filter="url(#' + id + 's)">' +
        '<path d="' + back + '" stroke="' + t.back + '" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="' + back + '" stroke="url(#' + id + 'w)" stroke-width="30" opacity=".5"/>' +
        '<path d="' + front + '" stroke="url(#' + id + 'f)" stroke-width="34" stroke-linecap="round"/>' +
        '<path d="' + front + '" stroke="url(#' + id + 'w)" stroke-width="34" opacity=".8"/>' +
        '<path d="M36 96A144 64 0 0 0 324 96" stroke="' + t.stitch + '" stroke-width="1.1" stroke-dasharray="4 5" fill="none"/>' +
        '<path d="M36 121A144 64 0 0 0 324 121" stroke="' + t.stitch + '" stroke-width="1.1" stroke-dasharray="4 5" fill="none"/>' +
        /* rose gold clasp */
        '<g transform="translate(296 140) rotate(-34)"><rect x="-9" y="-21" width="18" height="42" rx="5" fill="url(#' + id + 'g)"/><rect x="-5" y="-15" width="10" height="30" rx="3" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1"/></g>' +
        /* woven label */
        '<g transform="translate(180 170)">' +
          '<rect x="-52" y="-25" width="104" height="50" rx="7" fill="url(#' + id + 't)" stroke="url(#' + id + 'g)" stroke-width="2"/>' +
          '<rect x="-47" y="-20" width="94" height="40" rx="4.5" fill="none" stroke="#E2BBAD" stroke-width=".8" stroke-dasharray="2 2.4"/>' +
          '<g transform="translate(-11 -18) scale(.34)">' + lotus({w:3.4}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'') + '</g>' +
          '<text x="0" y="9" text-anchor="middle" font-family="Cormorant, Georgia, serif" font-size="17" font-weight="500" fill="#6B1C33">Bella<tspan font-style="italic">Vita</tspan></text>' +
          '<text x="0" y="19" text-anchor="middle" font-family="Jost, Helvetica, sans-serif" font-size="5.2" letter-spacing="2.2" fill="#B9776C">MEMBERS CLUB</text>' +
        '</g>' +
      '</g></svg>';
  };

  /* NFC tag detail (macro) */
  window.tagDetail = function(){
    var id = 'td' + (++uid);
    return '<svg viewBox="0 0 320 200" class="tag-detail" aria-label="Etiqueta personalizada BellaVita">' +
      '<defs><pattern id="' + id + 'w" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="rgba(255,255,255,.4)" stroke-width="1.6"/><line x1="3.5" y1="0" x2="3.5" y2="7" stroke="rgba(0,0,0,.06)" stroke-width="1.4"/></pattern>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D3C4"/><stop offset=".4" stop-color="#C98476"/><stop offset=".7" stop-color="#F0C2B1"/><stop offset="1" stop-color="#A8655B"/></linearGradient>' +
      '<linearGradient id="' + id + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDFB"/><stop offset="1" stop-color="#F1E3DA"/></linearGradient></defs>' +
      '<rect x="0" y="62" width="320" height="76" fill="#EDB5BE"/><rect x="0" y="62" width="320" height="76" fill="url(#' + id + 'w)"/>' +
      '<line x1="0" y1="70" x2="320" y2="70" stroke="rgba(255,255,255,.75)" stroke-dasharray="5 6"/><line x1="0" y1="130" x2="320" y2="130" stroke="rgba(255,255,255,.75)" stroke-dasharray="5 6"/>' +
      '<g transform="translate(160 100)"><rect x="-92" y="-52" width="184" height="104" rx="12" fill="url(#' + id + 't)" stroke="url(#' + id + 'g)" stroke-width="3"/>' +
      '<rect x="-84" y="-44" width="168" height="88" rx="8" fill="none" stroke="#E2BBAD" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<g transform="translate(-19 -40) scale(.6)">' + lotus({w:2.4}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'') + '</g>' +
      '<text x="0" y="16" text-anchor="middle" font-family="Cormorant, Georgia, serif" font-size="31" font-weight="500" fill="#6B1C33">Bella<tspan font-style="italic">Vita</tspan></text>' +
      '<text x="0" y="34" text-anchor="middle" font-family="Jost, Helvetica, sans-serif" font-size="8.5" letter-spacing="3.6" fill="#B9776C">MEMBERS CLUB</text>' +
      '<g transform="translate(66 -32)" stroke="#C98476" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M0 -5a7 7 0 0 1 0 10"/><path d="M4 -9a12 12 0 0 1 0 18"/></g></g></svg>';
  };

  /* ---------- Fotografias ----------
     Fotografias locais em assets/photos (imagens de referência BellaVita).
     Se alguma faltar, aparece automaticamente a ilustração da marca (assets/art). */
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/js\/brand\.js.*$/,'') : 'assets/';
  window.PHOTOS = {
    hero:   {src:'hero-facial', art:'face'},
    salon:  {src:'cat-spa', art:'salon'},
    hair1:  {src:'cat-hair', art:'hair'},
    hair2:  {src:'hl-hair', art:'hair'},
    nails1: {src:'cat-nails', art:'nails'},
    nails2: {src:'hl-nails', art:'nails'},
    face1:  {src:'cat-face', art:'face'},
    face2:  {src:'hl-glow', art:'face'},
    spa1:   {src:'cat-spa', art:'spa'},
    spa2:   {src:'hero-facial', art:'spa', pos:'72% 40%'},
    spa3:   {src:'svc-1', art:'stones'},
    svc1:   {src:'svc-1', art:'nails'},
    svc2:   {src:'svc-2', art:'hair'},
    svc3:   {src:'svc-3', art:'face'},
    prod1:  {src:'cat-spa', art:'products', pos:'78% 50%'},
    prod2:  {src:'news', art:'products', pos:'30% 50%'},
    prod3:  {src:'news', art:'serum', pos:'58% 50%'},
    prod4:  {src:'news', art:'serum', pos:'96% 50%'},
    news:   {src:'news', art:'products'},
    bands:  {src:'bands-pair', art:'products'},
    club:   {src:'club-bands', art:'products'},
    bandtag:{src:'band-tag', art:'products'},
    bandwrist:{src:'band-wrist', art:'products'},
    bandnfc:{src:'band-nfc', art:'products'}
  };
  window.photoURL = function(key){ var p = PHOTOS[key]; return p ? base + 'photos/' + p.src + '.jpg' : ''; };
  window.ph = function(key){
    var p = PHOTOS[key] || {art:'face'};
    var s = '--art:url(\'' + base + 'art/' + p.art + '.svg\');';
    if (p.src) s += '--ph:url(\'' + base + 'photos/' + p.src + '.jpg\');';
    if (p.pos) s += 'background-position:' + p.pos + ';';
    return s;
  };
  /* Pulseira original BellaVita (fotografia) */
  var BAND_ALT = {bands:'Pulseiras BellaVita em rosa claro e rosé', club:'Pulseiras BellaVita Members Club', bandtag:'Etiqueta BellaVita Beauty Salon na pulseira', bandwrist:'Pulseira BellaVita no pulso', bandnfc:'Chip NFC integrado na pulseira BellaVita'};
  window.bandImg = function(key, cls){
    return '<img class="band-img' + (cls ? ' ' + cls : '') + '" src="' + photoURL(key || 'bands') + '" alt="' + (BAND_ALT[key || 'bands'] || 'Pulseira BellaVita') + '" loading="lazy" decoding="async">';
  };
  window.hydratePhotos = function(root){
    (root || document).querySelectorAll('[data-ph]').forEach(function(el){
      el.setAttribute('style', (el.getAttribute('style')||'') + ';' + ph(el.getAttribute('data-ph')));
      el.removeAttribute('data-ph');
    });
  };

  /* ---------- Toast ---------- */
  window.toast = function(msg, ic){
    var w = document.querySelector('.toast-wrap');
    if (!w){ w = document.createElement('div'); w.className = 'toast-wrap'; (document.getElementById('app') || document.body).appendChild(w); }
    var t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = (window.icon ? icon(ic || 'sparkles','sm') : '') + '<span>' + msg + '</span>';
    w.appendChild(t);
    setTimeout(function(){ t.classList.add('out'); setTimeout(function(){ t.remove(); }, 400); }, 2600);
  };

  /* ---------- Reveal on scroll ---------- */
  window.initReveal = function(){
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')}); return; }
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(e){ io.observe(e); });
  };

  window.eur = function(v){ return v.toLocaleString('pt-PT',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' €'; };
})();
