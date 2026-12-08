/* Dados 100% fictícios — demonstração comercial BellaVita Beauty Experience */
window.BV = {
  today: new Date(2026, 11, 7), // segunda-feira, 7 de dezembro de 2026
  client: {
    name: 'Mariana Costa', first: 'Mariana', level: 'Gold', memberNo: 'BV · 0427 · 2026',
    since: 'março 2024', points: 1240, nextLevelPts: 2000, visits: 3, visitsGoal: 5,
    email: 'mariana.demo@exemplo.pt', phone: '+351 912 *** 427', birthday: '14 de março',
    braceletId: 'NFC-BV-0427', braceletColor: 'Rosa claro'
  },
  categories: [
    {id:'cabelo',  name:'Cabelo',  ic:'scissors',  ph:'hair1',  desc:'Cortes, cor e tratamentos'},
    {id:'unhas',   name:'Unhas',   ic:'brush',     ph:'nails1', desc:'Manicure e pedicure'},
    {id:'estetica',name:'Estética',ic:'sparkles',  ph:'face1',  desc:'Rosto e corpo'},
    {id:'spa',     name:'Spa',     ic:'flower-2',  ph:'spa1',   desc:'Relaxamento e bem-estar'}
  ],
  services: [
    {id:'s1', cat:'cabelo',  name:'Corte & Brushing',            min:60,  price:35, ph:'svc2'},
    {id:'s2', cat:'cabelo',  name:'Brushing de assinatura',      min:40,  price:18, ph:'salon'},
    {id:'s3', cat:'cabelo',  name:'Coloração de raiz',           min:90,  price:45, ph:'hair2'},
    {id:'s4', cat:'cabelo',  name:'Balayage iluminado',          min:150, price:95, ph:'hair2'},
    {id:'s5', cat:'cabelo',  name:'Ritual de hidratação profunda',min:45, price:30, ph:'hair1'},
    {id:'s6', cat:'unhas',   name:'Manicure clássica',           min:40,  price:15, ph:'svc1'},
    {id:'s7', cat:'unhas',   name:'Manicure gel',                min:60,  price:25, ph:'nails2'},
    {id:'s8', cat:'unhas',   name:'Pedicure spa',                min:60,  price:30, ph:'nails2'},
    {id:'s9', cat:'unhas',   name:'Nail art personalizada',      min:30,  price:12, ph:'nails1'},
    {id:'s10',cat:'estetica',name:'Limpeza de pele profunda',    min:75,  price:55, ph:'svc3'},
    {id:'s11',cat:'estetica',name:'Glow Facial BellaVita',       min:60,  price:65, ph:'face2'},
    {id:'s12',cat:'estetica',name:'Design de sobrancelhas',      min:20,  price:12, ph:'face1'},
    {id:'s13',cat:'estetica',name:'Lifting de pestanas',         min:60,  price:40, ph:'face2'},
    {id:'s14',cat:'spa',     name:'Massagem relaxante',          min:60,  price:50, ph:'spa2'},
    {id:'s15',cat:'spa',     name:'Ritual Lótus · 90 min',       min:90,  price:85, ph:'spa1'},
    {id:'s16',cat:'spa',     name:'Massagem com pedras quentes', min:75,  price:70, ph:'spa3'},
    {id:'s17',cat:'spa',     name:'Drenagem linfática',          min:60,  price:55, ph:'spa2'}
  ],
  staff: [
    {id:'ana',     name:'Ana Ribeiro',    role:'Hair Stylist sénior', cats:['cabelo'],            rating:4.9, ini:'AR'},
    {id:'carla',   name:'Carla Sousa',    role:'Colorista',           cats:['cabelo'],            rating:4.8, ini:'CS'},
    {id:'sofia',   name:'Sofia Martins',  role:'Nail Artist',         cats:['unhas'],             rating:5.0, ini:'SM'},
    {id:'ines',    name:'Inês Carvalho',  role:'Esteticista',         cats:['estetica'],          rating:4.9, ini:'IC'},
    {id:'beatriz', name:'Beatriz Lopes',  role:'Terapeuta de spa',    cats:['spa','estetica'],    rating:4.9, ini:'BL'}
  ],
  slots: [
    {day:'Hoje',   time:'11:30', svc:'s2',  staff:'ana'},
    {day:'Hoje',   time:'14:00', svc:'s7',  staff:'sofia'},
    {day:'Hoje',   time:'16:30', svc:'s10', staff:'ines'},
    {day:'Amanhã', time:'10:00', svc:'s14', staff:'beatriz'},
    {day:'Amanhã', time:'15:30', svc:'s1',  staff:'carla'}
  ],
  highlights: [
    {title:'Hair Beauty Experience', sub:'Um cuidado especial para o teu cabelo.', tag:'Assinatura', ph:'hair2', svc:'s5'},
    {title:'Glow Facial', sub:'Um momento de cuidado e renovação.', tag:'Novo', ph:'face2', svc:'s11'},
    {title:'Nail Experience', sub:'Detalhes que fazem a diferença.', tag:'Tendência', ph:'nails2', svc:'s7'}
  ],
  products: [
    {name:'Sérum Glow Iluminador', brand:'BellaVita Skin', price:38, ph:'prod3', tag:'Recomendado para ti'},
    {name:'Óleo Capilar Seda',     brand:'BellaVita Hair', price:24, ph:'prod2', tag:'Mais vendido'},
    {name:'Creme de Mãos Lótus',   brand:'BellaVita Spa',  price:16, ph:'prod1', tag:'Edição limitada'},
    {name:'Máscara Hidratante',    brand:'BellaVita Skin', price:29, ph:'prod4', tag:'Novo'}
  ],
  upcoming: [
    {svc:'s11', staff:'ines',  date:'Qui, 10 dez', time:'15:00', status:'Confirmada'},
    {svc:'s7',  staff:'sofia', date:'Sáb, 19 dez', time:'11:00', status:'Confirmada'}
  ],
  rewards: [
    {name:'Brushing de assinatura oferecido', pts:600,  ic:'scissors'},
    {name:'Manicure clássica oferecida',      pts:700,  ic:'brush'},
    {name:'Upgrade para Ritual Lótus',        pts:1200, ic:'flower-2'},
    {name:'Glow Facial BellaVita',            pts:2200, ic:'sparkles'}
  ],
  history: [
    {type:'visita',     cat:'estetica', title:'Limpeza de pele profunda', sub:'Inês Carvalho · 55,00 €', date:'28 nov 2026', ic:'sparkles'},
    {type:'recompensa', cat:'unhas',    title:'Carimbo de fidelização 3/5', sub:'+150 pontos', date:'28 nov 2026', ic:'award'},
    {type:'carteira',   cat:'todos',    title:'Carregamento de saldo', sub:'+25,00 € · MB WAY (demo)', date:'20 nov 2026', ic:'wallet'},
    {type:'marcacao',   cat:'cabelo',   title:'Marcação · Corte & Brushing', sub:'Ana Ribeiro · 14 nov, 10:30', date:'09 nov 2026', ic:'calendar-check'},
    {type:'visita',     cat:'cabelo',   title:'Corte & Brushing', sub:'Ana Ribeiro · 35,00 €', date:'14 nov 2026', ic:'scissors'},
    {type:'beneficio',  cat:'spa',      title:'Happy Hour Spa −15%', sub:'Massagem relaxante · poupou 7,50 €', date:'02 nov 2026', ic:'badge-percent'},
    {type:'visita',     cat:'spa',      title:'Massagem relaxante', sub:'Beatriz Lopes · 42,50 €', date:'02 nov 2026', ic:'flower-2'},
    {type:'recompensa', cat:'unhas',    title:'Manicure clássica oferecida', sub:'−700 pontos', date:'18 out 2026', ic:'gift'},
    {type:'visita',     cat:'unhas',    title:'Manicure gel', sub:'Sofia Martins · 25,00 €', date:'18 out 2026', ic:'brush'},
    {type:'carteira',   cat:'todos',    title:'Pagamento com saldo', sub:'−25,00 € · Manicure gel', date:'18 out 2026', ic:'wallet'},
    {type:'beneficio',  cat:'cabelo',   title:'Oferta de boas-vindas Gold', sub:'Ritual de hidratação oferecido', date:'30 set 2026', ic:'crown'}
  ],
  movements: [
    {t:'Carregamento de saldo', d:'20 nov', v:25, ic:'plus'},
    {t:'Crédito de fidelização', d:'28 nov', v:5, ic:'sparkles'},
    {t:'Pagamento · Manicure gel', d:'18 out', v:-25, ic:'brush'},
    {t:'Cartão de oferta recebido', d:'02 out', v:20, ic:'gift'}
  ],

  /* ----- Painel da empresária ----- */
  owner: {name:'Helena Duarte', role:'Proprietária'},
  clients: [
    {name:'Mariana Costa',   lvl:'Gold',     visits:23, last:'28 nov', spent:1180, fav:'Estética', bracelet:'NFC-BV-0427', freq:[1,2,1,2,2,1,2,3,2,2,3,2], pref:'Glow Facial · Inês · chá de jasmim'},
    {name:'Rita Fernandes',  lvl:'Privé',    visits:41, last:'05 dez', spent:2960, fav:'Cabelo',   bracelet:'NFC-BV-0112', freq:[3,3,4,3,3,4,3,4,3,4,4,3], pref:'Balayage · Carla · manhãs'},
    {name:'Joana Almeida',   lvl:'Silver',   visits:12, last:'21 nov', spent:540,  fav:'Unhas',    bracelet:'NFC-BV-0233', freq:[1,1,0,1,1,1,2,1,1,1,1,1], pref:'Manicure gel · Sofia · tons nude'},
    {name:'Catarina Pires',  lvl:'Gold',     visits:19, last:'03 dez', spent:1420, fav:'Spa',      bracelet:'NFC-BV-0318', freq:[2,1,2,1,2,2,1,2,2,1,2,1], pref:'Ritual Lótus · Beatriz · sexta'},
    {name:'Sofia Rodrigues', lvl:'Rose',     visits:4,  last:'12 out', spent:160,  fav:'Estética', bracelet:'—',           freq:[0,0,0,0,0,0,1,1,1,0,1,0], pref:'Sobrancelhas · sem preferência'},
    {name:'Inês Gomes',      lvl:'Silver',   visits:9,  last:'30 nov', spent:610,  fav:'Cabelo',   bracelet:'NFC-BV-0274', freq:[1,0,1,1,0,1,1,1,0,1,1,1], pref:'Coloração · Carla · sábado'},
    {name:'Beatriz Santos',  lvl:'Gold',     visits:17, last:'01 dez', spent:1090, fav:'Unhas',    bracelet:'NFC-BV-0350', freq:[1,2,1,1,2,1,2,1,2,1,2,2], pref:'Pedicure spa · Sofia'},
    {name:'Ana Marques',     lvl:'Rose',     visits:2,  last:'19 set', spent:85,   fav:'Spa',      bracelet:'—',           freq:[0,0,0,0,0,0,0,1,1,0,0,0], pref:'Massagem relaxante'},
    {name:'Carolina Silva',  lvl:'Privé',    visits:36, last:'06 dez', spent:3380, fav:'Estética', bracelet:'NFC-BV-0101', freq:[3,3,3,3,2,3,3,3,4,3,3,3], pref:'Glow Facial · Inês · terça'},
    {name:'Teresa Oliveira', lvl:'Silver',   visits:8,  last:'15 nov', spent:470,  fav:'Cabelo',   bracelet:'NFC-BV-0289', freq:[1,1,0,1,1,0,1,1,0,1,1,0], pref:'Corte & Brushing · Ana'},
    {name:'Leonor Ferreira', lvl:'Gold',     visits:15, last:'27 nov', spent:980,  fav:'Spa',      bracelet:'NFC-BV-0341', freq:[1,1,2,1,1,1,2,1,1,2,1,1], pref:'Pedras quentes · Beatriz'},
    {name:'Marta Lopes',     lvl:'Rose',     visits:3,  last:'02 out', spent:120,  fav:'Unhas',    bracelet:'NFC-BV-0402', freq:[0,0,0,0,0,0,0,1,1,1,0,0], pref:'Manicure clássica'}
  ],
  months: ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
  bookingsByMonth: [412,436,471,458,503,522,489,455,531,566,598,638],
  revenueByCat: [{c:'Cabelo',v:9840},{c:'Estética',v:6420},{c:'Spa',v:5310},{c:'Unhas',v:3290}],
  levels: [{n:'Rose',v:178},{n:'Silver',v:142},{n:'Gold',v:121},{n:'Privé',v:45}]
};
BV.svc = function(id){ return BV.services.find(function(s){return s.id===id}); };
BV.person = function(id){ return BV.staff.find(function(s){return s.id===id}); };
BV.cat = function(id){ return BV.categories.find(function(s){return s.id===id}); };
