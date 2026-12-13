/* ================= Ghost Chess UI ================= */
/* Pos and LEVELS come from engine.js */
const $ = id => document.getElementById(id);

/* ---------- i18n ---------- */
const T = {
en:{back:'The Ghost',back_menu:'← Back',title:'Ghost Chess',subtitle:'Play, earn coins, and customize your board',
m_ai:'Play vs Computer',m_ai_d:'5 difficulty levels',m_online:'Online Room',m_online_d:'Play a friend on another device with a code',
m_local:'Two Players',m_local_d:'Pass and play on the same device',m_shop:'Shop',m_shop_d:'Boards, pieces and backgrounds',m_hist:'History',m_hist_d:'Review your past games',
wins:'Wins',draws:'Draws',losses:'Losses',points:'Points',coins:'Coins',rank:'Rank',
choose_level:'Choose difficulty',choose_color:'Play as',white:'⚪ White',black:'⚫ Black',random:'🎲 Random',start:'Start game',
lv1:'Beginner',lv2:'Easy',lv3:'Medium',lv4:'Hard',lv5:'Expert',
create_room:'Create a room',create_d:'You get a 5-character code. Send it to your friend.',create_btn:'Create room',
join_room:'Join a room',join_btn:'Join',room_code:'Room code',share_code:'Waiting for your friend to join with this code...',copy:'Copy code',copied:'Code copied',
connecting:'Connecting...',no_peer:'Online play could not load. Check your internet connection.',room_missing:'Room not found. Check the code.',conn_fail:'Could not connect. Try again.',
opp_left:'Your opponent left the game.',conn_lost:'Connection lost.',
you:'You',opp:'Opponent',computer:'Computer',friend:'Friend',pwhite:'White',pblack:'Black',
your_turn:'Your turn',turn_w:"White's turn",turn_b:"Black's turn",thinking:'Computer is thinking...',opp_turn:"Opponent's turn",
in_check:'Check!',
undo:'↩ Undo',flip:'🔄 Flip',hint:'💡 Hint (15🪙)',resign:'🏳 Resign',offer_draw:'🤝 Draw',menu:'Menu',rematch:'Rematch',review:'Review moves',
r_mate:'Checkmate',r_stale:'Stalemate',r_rep:'Threefold repetition',r_50:'50-move rule',r_ins:'Insufficient material',r_resign:'Resignation',r_agree:'Draw by agreement',
you_win:'You won!',you_lose:'You lost',is_draw:'Draw',white_wins:'White wins',black_wins:'Black wins',
earned:'Earned',promote:'Promote to',
confirm_resign:'Resign this game?',yes:'Yes',no:'No',cancel:'Cancel',
draw_offered:'Your opponent offers a draw.',accept:'Accept',decline:'Decline',offer_sent:'Draw offer sent',offer_declined:'Draw declined',
rematch_wait:'Waiting for opponent...',
tab_boards:'Boards',tab_pieces:'Pieces',tab_bgs:'Backgrounds',buy:'Buy',equip:'Equip',equipped:'Equipped',no_coins:'Not enough coins',bought:'Purchased!',
h_empty:'No games yet. Play one!',replay:'Replay',view:'View',md_ai:'vs Computer',md_local:'Two players',md_online:'Online',
hint_none:'Not enough coins for a hint',hint_busy:'Wait for the computer',
rk0:'Pawn',rk1:'Knight',rk2:'Bishop',rk3:'Rook',rk4:'Queen',rk5:'King',
b_ghost:'Ghost Purple',b_wood:'Classic Wood',b_emerald:'Emerald',b_ocean:'Ocean',b_rose:'Rose',b_ice:'Ice',b_neon:'Neon Night',b_gold:'Royal Gold',
p_classic:'Classic',p_gold:'Gold & Silver',p_neon:'Neon',p_fireice:'Fire & Ice',p_ghost:'Ghost',p_outline:'Outline',p_kingdom:'Kingdom',p_animals:'Animals',
g_default:'Midnight',g_aurora:'Aurora',g_sunset:'Sunset',g_forest:'Forest',g_galaxy:'Galaxy',g_crimson:'Crimson'},
ar:{back:'ذا جوست',back_menu:'← رجوع',title:'شطرنج الجوست',subtitle:'العب، اجمع العملات، وخصّص لوحتك',
m_ai:'العب ضد الكمبيوتر',m_ai_d:'5 مستويات صعوبة',m_online:'غرفة أونلاين',m_online_d:'العب مع صديق على جهاز آخر بالرمز',
m_local:'لاعبان',m_local_d:'العبا على نفس الجهاز بالتناوب',m_shop:'المتجر',m_shop_d:'لوحات وبيادق وخلفيات',m_hist:'السجل',m_hist_d:'راجع مبارياتك السابقة',
wins:'فوز',draws:'تعادل',losses:'خسارة',points:'النقاط',coins:'العملات',rank:'الرتبة',
choose_level:'اختر الصعوبة',choose_color:'العب بلون',white:'⚪ أبيض',black:'⚫ أسود',random:'🎲 عشوائي',start:'ابدأ اللعب',
lv1:'مبتدئ',lv2:'سهل',lv3:'متوسط',lv4:'صعب',lv5:'خبير',
create_room:'إنشاء غرفة',create_d:'تحصل على رمز من 5 خانات. أرسله لصديقك.',create_btn:'أنشئ غرفة',
join_room:'الدخول إلى غرفة',join_btn:'ادخل',room_code:'رمز الغرفة',share_code:'بانتظار صديقك ليدخل بهذا الرمز...',copy:'نسخ الرمز',copied:'تم نسخ الرمز',
connecting:'جارِ الاتصال...',no_peer:'تعذر تحميل اللعب أونلاين. تأكد من الإنترنت.',room_missing:'الغرفة غير موجودة. تأكد من الرمز.',conn_fail:'تعذر الاتصال. حاول مرة أخرى.',
opp_left:'غادر خصمك اللعبة.',conn_lost:'انقطع الاتصال.',
you:'أنت',opp:'الخصم',computer:'الكمبيوتر',friend:'صديق',pwhite:'الأبيض',pblack:'الأسود',
your_turn:'دورك',turn_w:'دور الأبيض',turn_b:'دور الأسود',thinking:'الكمبيوتر يفكر...',opp_turn:'دور الخصم',
in_check:'كش!',
undo:'↩ تراجع',flip:'🔄 اقلب',hint:'💡 تلميح (15🪙)',resign:'🏳 استسلام',offer_draw:'🤝 تعادل',menu:'القائمة',rematch:'إعادة المباراة',review:'مراجعة النقلات',
r_mate:'كش مات',r_stale:'جمود (ستالميت)',r_rep:'تكرار الوضع 3 مرات',r_50:'قاعدة الخمسين نقلة',r_ins:'مواد غير كافية',r_resign:'استسلام',r_agree:'تعادل بالاتفاق',
you_win:'فزت!',you_lose:'خسرت',is_draw:'تعادل',white_wins:'فاز الأبيض',black_wins:'فاز الأسود',
earned:'ربحت',promote:'رقّ إلى',
confirm_resign:'هل تريد الاستسلام؟',yes:'نعم',no:'لا',cancel:'إلغاء',
draw_offered:'خصمك يعرض التعادل.',accept:'قبول',decline:'رفض',offer_sent:'تم إرسال عرض التعادل',offer_declined:'تم رفض التعادل',
rematch_wait:'بانتظار الخصم...',
tab_boards:'اللوحات',tab_pieces:'البيادق',tab_bgs:'الخلفيات',buy:'شراء',equip:'استخدم',equipped:'مستخدم',no_coins:'عملاتك لا تكفي',bought:'تم الشراء!',
h_empty:'لا توجد مباريات بعد. العب واحدة!',replay:'إعادة العرض',view:'عرض',md_ai:'ضد الكمبيوتر',md_local:'لاعبان',md_online:'أونلاين',
hint_none:'عملاتك لا تكفي للتلميح',hint_busy:'انتظر الكمبيوتر',
rk0:'بيدق',rk1:'حصان',rk2:'فيل',rk3:'قلعة',rk4:'وزير',rk5:'ملك',
b_ghost:'بنفسجي الجوست',b_wood:'خشب كلاسيك',b_emerald:'زمردي',b_ocean:'محيط',b_rose:'وردي',b_ice:'جليدي',b_neon:'ليل نيون',b_gold:'ذهب ملكي',
p_classic:'كلاسيك',p_gold:'ذهبي وفضي',p_neon:'نيون',p_fireice:'نار وجليد',p_ghost:'شبح',p_outline:'مفرّغ',p_kingdom:'المملكة',p_animals:'حيوانات',
g_default:'منتصف الليل',g_aurora:'شفق',g_sunset:'غروب',g_forest:'غابة',g_galaxy:'مجرة',g_crimson:'قرمزي'}
};
let lang = localStorage.getItem('ghostLang') === 'ar' ? 'ar' : 'en';
const tr = k => (T[lang][k] ?? T.en[k] ?? k);

/* ---------- shop catalog ---------- */
const BOARDS = {
  ghost:{price:0,lt:'#c9bcff',dk:'#6a55b8',bd:'#3d2f78'},
  wood:{price:200,lt:'#f0d9b5',dk:'#b58863',bd:'#6b4a2b'},
  emerald:{price:300,lt:'#eeeed2',dk:'#769656',bd:'#3f5a2c'},
  ocean:{price:300,lt:'#dee9f2',dk:'#5b84a8',bd:'#2d4a66'},
  rose:{price:350,lt:'#ffe3ec',dk:'#d6678b',bd:'#8c3252'},
  ice:{price:450,lt:'#eaf6ff',dk:'#7fb0d8',bd:'#3f7aa6'},
  neon:{price:500,lt:'#1b2160',dk:'#0b0e30',bd:'#00f3ff'},
  gold:{price:800,lt:'#f6e7b4',dk:'#b8892b',bd:'#7a5a12'}
};
const PIECES = {
  classic:{price:0,kind:'g',w:['#ffffff','#2a2350','none'],b:['#1a1530','#cfc6ff','none']},
  gold:{price:250,kind:'g',w:['#ffd86b','#6b4a00','0 0 6px #ffd86b88'],b:['#d5dbec','#222a45','0 0 6px #cfd6e688']},
  neon:{price:400,kind:'g',w:['#00f3ff','#006a73','0 0 10px #00f3ff'],b:['#ff3df2','#6a0063','0 0 10px #ff3df2']},
  fireice:{price:500,kind:'g',w:['#9be8ff','#0b4a66','0 0 10px #4cc9f0'],b:['#ff7a2b','#5a1500','0 0 10px #ff4d00']},
  ghost:{price:600,kind:'g',w:['rgba(255,255,255,.92)','#9aa6ff','0 0 12px #fff'],b:['#7b3fe4','#e0ccff','0 0 12px #b06bff']},
  outline:{price:300,kind:'o',w:['#ffffff','#ffffff','none'],b:['#6b8cff','#6b8cff','none']},
  kingdom:{price:700,kind:'e',map:['','🐣','🐴','⛪','🏰','👸','🤴']},
  animals:{price:700,kind:'e',map:['','🐭','🐴','🦉','🐘','🦄','🦁']}
};
const BGS = {
  default:{price:0,css:'linear-gradient(135deg,#070a14,#0f1220,#141a35,#0a0d1a)'},
  aurora:{price:150,css:'radial-gradient(circle at 20% 20%,#1fd6a455,transparent 45%),radial-gradient(circle at 80% 30%,#6b5cff66,transparent 50%),#070a18'},
  sunset:{price:200,css:'linear-gradient(180deg,#1a0b2e,#5a1f5e 55%,#c2455a 100%)'},
  forest:{price:200,css:'linear-gradient(160deg,#04140c,#0b3220 60%,#145a3a)'},
  galaxy:{price:300,css:'radial-gradient(circle at 30% 30%,#7b3fe455,transparent 40%),radial-gradient(circle at 70% 70%,#00b7ff44,transparent 45%),radial-gradient(#fff3 1px,transparent 1px) 0 0/38px 38px,#05030f'},
  crimson:{price:300,css:'linear-gradient(135deg,#12040a,#3a0a1a 55%,#6a1230)'}
};
const GLYPH_F = ['', '♟\uFE0E','♞\uFE0E','♝\uFE0E','♜\uFE0E','♛\uFE0E','♚\uFE0E'];
const GLYPH_O = ['', '♙\uFE0E','♘\uFE0E','♗\uFE0E','♖\uFE0E','♕\uFE0E','♔\uFE0E'];
const LETTER = ['', '', 'N','B','R','Q','K'];

/* ---------- save ---------- */
const SKEY = 'ghostChess_v1';
function defSave(){return {coins:100,points:1000,w:0,d:0,l:0,own:{boards:['ghost'],pieces:['classic'],bgs:['default']},eq:{boards:'ghost',pieces:'classic',bgs:'default'},hist:[]};}
let S; try{S = Object.assign(defSave(), JSON.parse(localStorage.getItem(SKEY)||'{}'));}catch(e){S=defSave();}
function save(){localStorage.setItem(SKEY,JSON.stringify(S));refreshHeader();}
function rankIdx(p){return p<800?0:p<1000?1:p<1200?2:p<1500?3:p<1800?4:5;}
function refreshHeader(){
  $('coinsTop').textContent='🪙 '+S.coins; $('ptsTop').textContent='⭐ '+S.points;
  $('statsBar').innerHTML=[['🏆',S.w,tr('wins')],['🤝',S.d,tr('draws')],['💔',S.l,tr('losses')],['⭐',S.points,tr('points')],['🪙',S.coins,tr('coins')],['👑',tr('rk'+rankIdx(S.points)),tr('rank')]]
    .map(x=>`<div class="stat"><b>${x[0]} ${x[1]}</b><span>${x[2]}</span></div>`).join('');
}

/* ---------- theme ---------- */
function applyTheme(){
  const r=document.documentElement.style,b=BOARDS[S.eq.boards],p=PIECES[S.eq.pieces];
  r.setProperty('--lt',b.lt);r.setProperty('--dk',b.dk);r.setProperty('--bdr',b.bd);
  if(p.kind!=='e'){
    r.setProperty('--wc',p.w[0]);r.setProperty('--ws',p.w[1]);r.setProperty('--wg',p.w[2]);
    r.setProperty('--bc',p.b[0]);r.setProperty('--bs',p.b[1]);r.setProperty('--bgl',p.b[2]);
  }
  $('bgfx').style.background=BGS[S.eq.bgs].css;
}
function pieceEl(v){
  const ty=Math.abs(v),w=v>0,p=PIECES[S.eq.pieces],s=document.createElement('span');
  s.className='pc '+(w?'w':'b');
  if(p.kind==='e'){s.classList.add('emo');s.textContent=p.map[ty];}
  else s.textContent=(p.kind==='o'?GLYPH_O:GLYPH_F)[ty];
  return s;
}
function pieceText(v){const p=PIECES[S.eq.pieces],ty=Math.abs(v);return p.kind==='e'?p.map[ty]:(p.kind==='o'?GLYPH_O:GLYPH_F)[ty];}

/* ---------- views & language ---------- */
let view='menu';
function show(v){
  view=v;document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
  if(v==='shop')renderShop();if(v==='hist')renderHist();if(v==='ai')renderAiSetup();if(v==='menu')refreshHeader();
  window.scrollTo(0,0);
}
function applyLang(){
  const h=$('htmlRoot');h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tr(e.dataset.i));
  $('langBtn').textContent=lang==='en'?'🌐 AR':'🌐 EN';
  localStorage.setItem('ghostLang',lang);
  refreshHeader();
  if(view==='shop')renderShop();if(view==='hist')renderHist();if(view==='ai')renderAiSetup();
  if(view==='game'&&G){renderGame();renderTools();}
  if(view==='replay')renderReplay();
}
$('langBtn').onclick=()=>{lang=lang==='en'?'ar':'en';applyLang();};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));

/* ---------- ui helpers ---------- */
function toast(msg){const t=$('toast');t.textContent=msg;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2200);}
function modal(html,buttons,onClose){
  const m=$('modal');m.innerHTML=html;
  if(buttons&&buttons.length){const row=document.createElement('div');row.className='row';
    buttons.forEach(b=>{const e=document.createElement('button');e.className='btn'+(b.cls?' '+b.cls:'');e.textContent=b.t;e.onclick=()=>{closeModal();b.f&&b.f();};row.appendChild(e);});m.appendChild(row);}
  $('ovl').classList.add('on');
}
function closeModal(){$('ovl').classList.remove('on');}
const sqName=i=>'abcdefgh'[i&7]+(8-(i>>3));

/* ---------- board rendering ---------- */
function drawBoard(el,pos,o){
  o=o||{};el.innerHTML='';
  const flip=!!o.flip;
  for(let rr=0;rr<8;rr++)for(let cc=0;cc<8;cc++){
    const r=flip?7-rr:rr,c=flip?7-cc:cc,i=r*8+c;
    const d=document.createElement('div');d.className='sq'+(((r+c)&1)?' d':'');
    if(o.last&&(o.last.f===i||o.last.t===i))d.classList.add('last');
    if(o.sel===i)d.classList.add('sel');
    if(o.chk===i)d.classList.add('chk');
    if(o.hint&&(o.hint.f===i||o.hint.t===i))d.classList.add('hint');
    if(o.targets&&o.targets.has(i)){d.classList.add('tg');if(pos.b[i])d.classList.add('cp');}
    if(cc===0){const s=document.createElement('span');s.className='co r';s.textContent=8-r;d.appendChild(s);}
    if(rr===7){const s=document.createElement('span');s.className='co f';s.textContent='abcdefgh'[c];d.appendChild(s);}
    if(pos.b[i])d.appendChild(pieceEl(pos.b[i]));
    if(o.click)d.onclick=()=>o.click(i);
    el.appendChild(d);
  }
}

/* ---------- SAN ---------- */
function sanOf(pos,m,legal){
  let s;
  if(m.fl===2)s='O-O';else if(m.fl===3)s='O-O-O';
  else{
    s='';
    if(m.p===1){if(m.c)s+='abcdefgh'[m.f&7];}
    else{
      s+=LETTER[m.p];
      const o=legal.filter(x=>x!==m&&x.p===m.p&&x.t===m.t);
      if(o.length){
        if(!o.some(x=>(x.f&7)===(m.f&7)))s+='abcdefgh'[m.f&7];
        else if(!o.some(x=>(x.f>>3)===(m.f>>3)))s+=8-(m.f>>3);
        else s+=sqName(m.f);
      }
    }
    if(m.c)s+='x';
    s+=sqName(m.t);
    if(m.pr)s+='='+LETTER[m.pr];
  }
  pos.make(m);
  const chk=pos.inCheck();
  if(chk)s+=pos.legal().length?'+':'#';
  pos.undo(m);
  return s;
}

/* ---------- AI worker ---------- */
let worker=null,reqId=0,pending={};
(function initWorker(){
  // The worker runs engine.js in the background so the page never freezes while the AI thinks.
  fetch('engine.js').then(r=>r.text()).then(code=>{
    const src=code+';self.onmessage=function(e){var d=e.data;var p=new Pos();p.import(d.state);var m=p.bestMove(d.level);self.postMessage({id:d.id,m:m?{f:m.f,t:m.t,pr:m.pr}:null});};';
    const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
    w.onmessage=e=>{const cb=pending[e.data.id];delete pending[e.data.id];cb&&cb(e.data.m);};
    w.onerror=()=>{worker=null;};
    worker=w;
  }).catch(()=>{worker=null;});
})();
function askEngine(pos,level,cb){
  const id=++reqId;pending[id]=cb;
  const state=pos.export();
  if(worker)worker.postMessage({id,state,level});
  else setTimeout(()=>{const p=new Pos();p.import(state);const m=p.bestMove(level);const c=pending[id];delete pending[id];c&&c(m?{f:m.f,t:m.t,pr:m.pr}:null);},60);
  return id;
}

/* ---------- game state ---------- */
let G=null;
const AI_RATING={1:500,2:800,3:1100,4:1500,5:1900};
function newGame(o){
  const pos=new Pos();
  G=Object.assign({pos,mode:'local',level:3,myColor:1,moves:[],keys:{},over:false,sel:null,targets:null,hintMv:null,thinking:false,flip:false,aiId:0,drawSent:false,rq:{me:false,opp:false}},o);
  G.flip=G.mode!=='local'&&G.myColor===-1;
  G.keys[pos.key()]=1;G.legal=pos.legal();G.last=null;
  closeModal();show('game');renderGame();renderTools();
  maybeAI();
}
function aiColor(){return -G.myColor;}
function maybeAI(){
  if(!G||G.over||G.mode!=='ai'||G.pos.turn!==aiColor())return;
  G.thinking=true;renderStatus();
  const my=G;const t0=Date.now();
  G.aiId=askEngine(G.pos,G.level,mv=>{
    if(G!==my||my.over)return;
    const wait=Math.max(0,350-(Date.now()-t0));
    setTimeout(()=>{
      if(G!==my||my.over)return;
      my.thinking=false;
      const m=mv&&my.legal.find(x=>x.f===mv.f&&x.t===mv.t&&x.pr===mv.pr);
      if(m)applyMove(m);
    },wait);
  });
}
function canMove(){
  if(!G||G.over||G.thinking||view!=='game')return false;
  if(G.mode==='local')return true;
  return G.pos.turn===G.myColor;
}
function onSquare(i){
  if(!canMove())return;
  const pos=G.pos,p=pos.b[i];
  if(G.sel!==null){
    const cand=G.legal.filter(m=>m.f===G.sel&&m.t===i);
    if(cand.length){
      if(cand[0].pr){askPromo(cand);return;}
      playLocalMove(cand[0]);return;
    }
  }
  if(p&&(p>0)===(pos.turn>0)){G.sel=i;G.targets=new Set(G.legal.filter(m=>m.f===i).map(m=>m.t));}
  else{G.sel=null;G.targets=null;}
  G.hintMv=null;renderBoardOnly();
}
function askPromo(cands){
  const col=G.pos.turn;
  modal(`<h3>${tr('promote')}</h3><div class="promo" id="promoRow"></div>`,[{t:tr('cancel'),cls:'sec sm',f:()=>{}}]);
  const row=$('promoRow');
  [5,4,3,2].forEach(q=>{
    const b=document.createElement('button');b.appendChild(pieceEl(col*q));b.firstChild.style.fontSize='2.2rem';
    b.onclick=()=>{closeModal();playLocalMove(cands.find(m=>m.pr===q));};row.appendChild(b);
  });
}
function playLocalMove(m){
  applyMove(m);
  if(G&&G.mode==='online'&&conn&&conn.open)conn.send({t:'move',f:m.f,to:m.t,pr:m.pr});
}
function applyMove(m){
  const pos=G.pos;
  const san=sanOf(pos,m,G.legal);
  pos.make(m);
  G.moves.push({m,san});
  const k=pos.key();G.keys[k]=(G.keys[k]||0)+1;
  G.last=m;G.sel=null;G.targets=null;G.hintMv=null;G.legal=pos.legal();
  const end=checkEnd();
  renderGame();
  if(end){finish(end.res,end.reason);return;}
  maybeAI();
}
function insufficient(b){
  const ps=[];for(let i=0;i<64;i++){const a=Math.abs(b[i]);if(a&&a!==6)ps.push([a,i]);}
  if(!ps.length)return true;
  if(ps.length===1&&(ps[0][0]===2||ps[0][0]===3))return true;
  if(ps.length===2&&ps.every(x=>x[0]===3)){const c=ps.map(x=>((x[1]>>3)+(x[1]&7))&1);if(c[0]===c[1])return true;}
  return false;
}
function checkEnd(){
  const pos=G.pos;
  if(!G.legal.length){
    if(pos.inCheck())return {res:pos.turn===1?'b':'w',reason:'r_mate'};
    return {res:'d',reason:'r_stale'};
  }
  if(insufficient(pos.b))return {res:'d',reason:'r_ins'};
  if(pos.half>=100)return {res:'d',reason:'r_50'};
  if(G.keys[pos.key()]>=3)return {res:'d',reason:'r_rep'};
  return null;
}
function undoMove(){
  if(!G||G.mode==='online'||G.thinking||!G.moves.length)return;
  const popOne=()=>{const mv=G.moves.pop();const k=G.pos.key();G.keys[k]--;G.pos.undo(mv.m);};
  if(G.over){return;}
  popOne();
  if(G.mode==='ai'&&G.moves.length&&G.pos.turn!==G.myColor)popOne();
  G.last=G.moves.length?G.moves[G.moves.length-1].m:null;
  G.legal=G.pos.legal();G.sel=null;G.targets=null;G.hintMv=null;
  renderGame();
  if(G.mode==='ai')maybeAI();
}
function doHint(){
  if(!G||G.over||G.thinking||G.mode==='online'||!canMove()){return;}
  if(G.hintBusy){return;}
  if(S.coins<15){toast(tr('hint_none'));return;}
  S.coins-=15;save();G.hintBusy=true;toast('💡 ...');
  const my=G;
  askEngine(G.pos,4,mv=>{
    my.hintBusy=false;
    if(G!==my||my.over||!mv)return;
    my.hintMv={f:mv.f,t:mv.t};my.sel=null;my.targets=null;renderBoardOnly();
  });
}
function resign(){
  if(!G||G.over)return;
  modal(`<h3>${tr('confirm_resign')}</h3>`,[{t:tr('yes'),cls:'red',f:()=>{
    const loser=G.mode==='local'?G.pos.turn:G.myColor;
    if(G.mode==='online'&&conn&&conn.open)conn.send({t:'resign'});
    finish(loser===1?'b':'w','r_resign');
  }},{t:tr('no'),cls:'sec'}]);
}
function offerDraw(){
  if(!G||G.over)return;
  if(G.mode==='local'){
    modal(`<h3>🤝</h3><p>${tr('draw_offered')}</p>`,[{t:tr('accept'),f:()=>finish('d','r_agree')},{t:tr('decline'),cls:'sec'}]);
  }else if(G.mode==='online'&&conn&&conn.open){conn.send({t:'draw'});toast(tr('offer_sent'));}
}

/* ---------- results & rewards ---------- */
function finish(res,reason,noReward){
  if(!G||G.over)return;
  G.over=true;G.thinking=false;G.sel=null;G.targets=null;G.endText=tr(reason);
  let out='draw';
  if(res!=='d'){const winner=res==='w'?1:-1;out=(G.mode==='local')?'draw':(winner===G.myColor?'win':'loss');}
  let coins=0,pts=0;
  if(G.mode!=='local'&&!noReward){
    if(G.mode==='ai'){
      coins=out==='win'?G.level*15:out==='draw'?G.level*5:2;
      const ro=AI_RATING[G.level],E1=1/(1+Math.pow(10,(ro-S.points)/400)),sc=out==='win'?1:out==='draw'?.5:0;
      pts=Math.round(32*(sc-E1));if(out==='win')pts=Math.max(1,pts);
    }else{
      coins=out==='win'?50:out==='draw'?15:5;
      pts=out==='win'?16:out==='draw'?0:-16;
    }
    if(S.points+pts<0)pts=-S.points;
    S.coins+=coins;S.points+=pts;
    if(out==='win')S.w++;else if(out==='draw')S.d++;else S.l++;
  }
  const entry={id:Date.now(),date:Date.now(),mode:G.mode,level:G.level,color:G.myColor,res:G.mode==='local'?(res==='d'?'draw':(res==='w'?'whiteWin':'blackWin')):out,reason,coins,pts,
    mv:G.moves.map(x=>[x.m.f,x.m.t,x.m.pr]),san:G.moves.map(x=>x.san)};
  if(G.moves.length>0){S.hist.unshift(entry);S.hist=S.hist.slice(0,60);}
  save();renderGame();renderTools();
  setTimeout(()=>showResult(res,reason,out,coins,pts),G.mode==='local'?200:500);
}
function showResult(res,reason,out,coins,pts){
  let icon,title;
  if(G.mode==='local'){icon=res==='d'?'🤝':'🏆';title=res==='d'?tr('is_draw'):(res==='w'?tr('white_wins'):tr('black_wins'));}
  else{icon=out==='win'?'🏆':out==='draw'?'🤝':'💔';title=out==='win'?tr('you_win'):out==='draw'?tr('is_draw'):tr('you_lose');}
  let html=`<div class="big">${icon}</div><h3>${title}</h3><p>${tr(reason)}</p>`;
  if(G.mode!=='local')html+=`<p>${tr('earned')}: 🪙 +${coins} &nbsp; ⭐ ${pts>=0?'+':''}${pts}</p>`;
  const btns=[];
  if(G.mode==='ai')btns.push({t:tr('rematch'),f:()=>newGame({mode:'ai',level:G.level,myColor:G.myColor})});
  if(G.mode==='local')btns.push({t:tr('rematch'),f:()=>newGame({mode:'local'})});
  if(G.mode==='online')btns.push({t:tr('rematch'),f:requestRematch});
  btns.push({t:tr('review'),cls:'sec',f:()=>{}});
  btns.push({t:tr('menu'),cls:'sec',f:()=>{closeOnline();show('menu');}});
  modal(html,btns);
}

/* ---------- game rendering ---------- */
function capturedHtml(color){
  // pieces of `color` captured (missing from board)
  const init=[0,8,2,2,2,1,1],cnt=[0,0,0,0,0,0,0];
  for(let i=0;i<64;i++){const v=G.pos.b[i];if(v&&(v>0)===(color>0))cnt[Math.abs(v)]++;}
  let s='';
  for(const ty of [5,4,3,2,1]){const n=Math.max(0,init[ty]-cnt[ty]);for(let k=0;k<n;k++)s+=pieceText(ty*color);}
  return s;
}
function renderBoardOnly(){
  const pos=G.pos;let chk=-1;
  if(pos.inCheck())chk=pos.k[pos.turn===1?0:1];
  drawBoard($('board'),pos,{flip:G.flip,sel:G.sel,targets:G.targets,last:G.last,chk,hint:G.hintMv,click:onSquare});
}
function names(){
  if(G.mode==='local')return {w:tr('pwhite'),b:tr('pblack')};
  const me=tr('you'),op=G.mode==='ai'?`${tr('computer')} (${tr('lv'+G.level)})`:tr('opp');
  return G.myColor===1?{w:me,b:op}:{w:op,b:me};
}
function renderGame(){
  renderBoardOnly();
  const n=names(),topC=G.flip?1:-1;
  $('plTop').textContent=(topC===1?'⚪ ':'⚫ ')+(topC===1?n.w:n.b);
  $('plBot').textContent=(topC===1?'⚫ ':'⚪ ')+(topC===1?n.b:n.w);
  // captured: pieces that `color` side lost are shown near the side that captured them
  $('capTop').textContent=capturedHtml(-topC);
  $('capBot').textContent=capturedHtml(topC);
  renderStatus();
  const ml=$('moveList');ml.innerHTML='';
  for(let i=0;i<G.moves.length;i+=2){
    const d=document.createElement('div');
    d.innerHTML=`<span>${i/2+1}.</span><span>${G.moves[i].san}</span><span>${G.moves[i+1]?G.moves[i+1].san:''}</span>`;
    ml.appendChild(d);
  }
  ml.scrollTop=ml.scrollHeight;
}
function renderStatus(){
  const st=$('status');st.classList.remove('warn');
  if(G.over){st.textContent='🏁 '+(G.endText||'');return;}
  let txt;
  if(G.thinking)txt='🤖 '+tr('thinking');
  else if(G.mode==='local')txt=G.pos.turn===1?tr('turn_w'):tr('turn_b');
  else txt=G.pos.turn===G.myColor?tr('your_turn'):(G.mode==='ai'?tr('thinking'):tr('opp_turn'));
  if(G.pos.inCheck()){txt=tr('in_check')+' — '+txt;st.classList.add('warn');}
  st.textContent=txt;
}
function renderTools(){
  const t=$('gTools');t.innerHTML='';
  const add=(label,fn,cls)=>{const b=document.createElement('button');b.className='btn sm'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;t.appendChild(b);};
  if(G.over){
    add(tr('menu'),()=>{closeOnline();show('menu');},'sec');
    if(G.mode==='online')add(tr('rematch'),requestRematch);
    else add(tr('rematch'),()=>newGame(G.mode==='ai'?{mode:'ai',level:G.level,myColor:G.myColor}:{mode:'local'}));
    return;
  }
  if(G.mode!=='online')add(tr('undo'),undoMove,'sec');
  if(G.mode==='local')add(tr('flip'),()=>{G.flip=!G.flip;renderGame();},'sec');
  if(G.mode!=='online')add(tr('hint'),doHint,'sec');
  if(G.mode!=='ai')add(tr('offer_draw'),offerDraw,'sec');
  add(tr('resign'),resign,'red');
}

/* ---------- AI setup ---------- */
let setup={level:2,color:'w'};
function renderAiSetup(){
  const lo=$('lvlOpts');lo.innerHTML='';
  for(let l=1;l<=5;l++){const b=document.createElement('button');b.className='opt lvl'+(setup.level===l?' on':'');
    b.innerHTML=`${tr('lv'+l)}<small>🪙 ${l*15}</small>`;b.onclick=()=>{setup.level=l;renderAiSetup();};lo.appendChild(b);}
  const co=$('colOpts');co.innerHTML='';
  [['w','white'],['b','black'],['r','random']].forEach(([k,n])=>{const b=document.createElement('button');b.className='opt'+(setup.color===k?' on':'');
    b.textContent=tr(n);b.onclick=()=>{setup.color=k;renderAiSetup();};co.appendChild(b);});
}
$('aiStart').onclick=()=>{
  let c=setup.color==='w'?1:setup.color==='b'?-1:(Math.random()<.5?1:-1);
  newGame({mode:'ai',level:setup.level,myColor:c});
};
$('btnLocal').onclick=()=>newGame({mode:'local'});

/* ---------- online (PeerJS) ---------- */
let peer=null,conn=null,isHost=false;
const CODE_CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function genCode(){let s='';for(let i=0;i<5;i++)s+=CODE_CH[Math.floor(Math.random()*CODE_CH.length)];return s;}
function closeOnline(){
  try{conn&&conn.close();}catch(e){}try{peer&&peer.destroy();}catch(e){}
  conn=null;peer=null;
  $('onMain').style.display='';$('onWait').style.display='none';$('onMsg').textContent='';$('onMsg').className='msg';
}
function onMsg(txt,err){const e=$('onMsg');e.textContent=txt;e.className='msg'+(err?' err':'');}
$('onBack').onclick=()=>{closeOnline();show('menu');};
document.querySelector('[data-go="online"]').addEventListener('click',()=>{closeOnline();});
$('btnCopy').onclick=()=>{const c=$('roomCode').textContent;if(navigator.clipboard)navigator.clipboard.writeText(c);toast(tr('copied'));};
$('btnCreate').onclick=()=>{
  if(typeof Peer==='undefined'){onMsg(tr('no_peer'),true);return;}
  closeOnline();isHost=true;onMsg(tr('connecting'));
  let tries=0;
  const open=()=>{
    const code=genCode();
    peer=new Peer('ghostchess-'+code);
    peer.on('open',()=>{$('roomCode').textContent=code;$('onMain').style.display='none';$('onWait').style.display='';onMsg('');});
    peer.on('connection',c=>{
      if(conn&&conn.open){c.close();return;}
      conn=c;wireConn();
      c.on('open',()=>{
        const hostColor=Math.random()<.5?1:-1;
        c.send({t:'start',color:-hostColor});
        newGame({mode:'online',myColor:hostColor});
      });
    });
    peer.on('error',err=>{
      if(err.type==='unavailable-id'&&tries++<5){try{peer.destroy();}catch(e){}open();return;}
      onMsg(tr('conn_fail'),true);
    });
  };
  open();
};
$('btnJoin').onclick=()=>{
  const code=$('joinCode').value.trim().toUpperCase();
  if(code.length!==5){onMsg(tr('room_missing'),true);return;}
  if(typeof Peer==='undefined'){onMsg(tr('no_peer'),true);return;}
  closeOnline();isHost=false;onMsg(tr('connecting'));
  peer=new Peer();
  const to=setTimeout(()=>{onMsg(tr('room_missing'),true);},15000);
  peer.on('open',()=>{
    conn=peer.connect('ghostchess-'+code,{reliable:true});
    wireConn();
    conn.on('open',()=>clearTimeout(to));
  });
  peer.on('error',err=>{clearTimeout(to);onMsg(err.type==='peer-unavailable'?tr('room_missing'):tr('conn_fail'),true);});
};
function wireConn(){
  conn.on('data',d=>{
    if(!d||!d.t)return;
    if(d.t==='start'){newGame({mode:'online',myColor:d.color});}
    else if(d.t==='move'&&G&&G.mode==='online'&&!G.over&&G.pos.turn!==G.myColor){
      const m=G.legal.find(x=>x.f===d.f&&x.t===d.to&&x.pr===(d.pr||0));
      if(m)applyMove(m);
    }
    else if(d.t==='resign'&&G&&!G.over){finish(G.myColor===1?'w':'b','r_resign');}
    else if(d.t==='draw'&&G&&!G.over){
      modal(`<h3>🤝</h3><p>${tr('draw_offered')}</p>`,[
        {t:tr('accept'),f:()=>{conn.send({t:'draw-ok'});finish('d','r_agree');}},
        {t:tr('decline'),cls:'sec',f:()=>conn.send({t:'draw-no'})}]);
    }
    else if(d.t==='draw-ok'&&G&&!G.over){finish('d','r_agree');}
    else if(d.t==='draw-no'){toast(tr('offer_declined'));}
    else if(d.t==='rematch'&&G){G.rq.opp=true;tryRematch();}
  });
  conn.on('close',()=>{
    if(G&&G.mode==='online'&&!G.over){
      G.over=true;G.thinking=false;G.endText=tr('opp_left');renderGame();renderTools();
      modal(`<h3>${tr('opp_left')}</h3>`,[{t:tr('menu'),f:()=>{closeOnline();show('menu');}}]);
    }else if(G&&G.mode==='online'){toast(tr('opp_left'));}
  });
}
function requestRematch(){
  if(!conn||!conn.open){toast(tr('opp_left'));return;}
  G.rq.me=true;conn.send({t:'rematch'});toast(tr('rematch_wait'));tryRematch();
}
function tryRematch(){
  if(G.rq.me&&G.rq.opp&&isHost){
    const mine=-G.myColor;conn.send({t:'start',color:-mine});closeModal();newGame({mode:'online',myColor:mine});
  }
}

/* ---------- shop ---------- */
let shopTab='boards';
function renderShop(){
  const tabs=$('shopTabs');tabs.innerHTML='';
  [['boards','tab_boards'],['pieces','tab_pieces'],['bgs','tab_bgs']].forEach(([k,n])=>{
    const b=document.createElement('button');b.className='opt'+(shopTab===k?' on':'');b.textContent=tr(n);b.onclick=()=>{shopTab=k;renderShop();};tabs.appendChild(b);});
  const cat=shopTab==='boards'?BOARDS:shopTab==='pieces'?PIECES:BGS,pre=shopTab==='boards'?'b_':shopTab==='pieces'?'p_':'g_';
  const g=$('shopGrid');g.innerHTML='';
  Object.keys(cat).forEach(id=>{
    const it=cat[id],owned=S.own[shopTab].includes(id),eq=S.eq[shopTab]===id;
    const d=document.createElement('div');d.className='item'+(eq?' eq':'');
    const pv=document.createElement('div');pv.className='prev';
    if(shopTab==='boards'){pv.classList.add('bd');pv.style.background=`conic-gradient(${it.lt} 25%,${it.dk} 0 50%,${it.lt} 0 75%,${it.dk} 0) 0 0/50% 50%`;pv.style.border=`3px solid ${it.bd}`;}
    else if(shopTab==='bgs'){pv.style.background=it.css;}
    else{
      pv.style.background=BOARDS[S.eq.boards].lt+'';pv.style.background=`linear-gradient(90deg,${BOARDS[S.eq.boards].lt} 50%,${BOARDS[S.eq.boards].dk} 50%)`;
      [6,5].forEach((ty,idx)=>{[1,-1].forEach(col=>{
        const m=document.createElement('div');m.className='mini';const s=document.createElement('span');s.className='pc '+(col>0?'w':'b');
        if(it.kind==='e'){s.classList.add('emo');s.textContent=it.map[ty];s.style.fontSize='1.5rem';s.style.width='36px';s.style.height='36px';}
        else{s.textContent=(it.kind==='o'?GLYPH_O:GLYPH_F)[ty];s.style.fontSize='2rem';
          const c=col>0?it.w:it.b;s.style.color=c[0];s.style.webkitTextStroke='1px '+c[1];s.style.textShadow=c[2];}
        m.appendChild(s);pv.appendChild(m);});});
    }
    d.appendChild(pv);
    const h=document.createElement('h5');h.textContent=tr(pre+id);d.appendChild(h);
    const b=document.createElement('button');b.className='btn sm'+(eq?' sec':'');
    if(eq){b.textContent='✓ '+tr('equipped');b.disabled=true;}
    else if(owned){b.textContent=tr('equip');b.onclick=()=>{S.eq[shopTab]=id;save();applyTheme();renderShop();};}
    else{b.textContent=`${tr('buy')} 🪙 ${it.price}`;b.onclick=()=>{
      if(S.coins<it.price){toast(tr('no_coins'));return;}
      S.coins-=it.price;S.own[shopTab].push(id);S.eq[shopTab]=id;save();applyTheme();renderShop();toast(tr('bought'));};}
    d.appendChild(b);g.appendChild(d);
  });
}

/* ---------- history & replay ---------- */
function renderHist(){
  const l=$('histList');l.innerHTML='';
  if(!S.hist.length){l.innerHTML=`<p class="msg">${tr('h_empty')}</p>`;return;}
  S.hist.forEach(h=>{
    const d=document.createElement('div');d.className='hrow';
    const rcls=h.res==='win'?'win':h.res==='loss'?'loss':'draw';
    const rtxt=h.res==='win'?tr('you_win'):h.res==='loss'?tr('you_lose'):h.res==='draw'?tr('is_draw'):h.res==='whiteWin'?tr('white_wins'):tr('black_wins');
    const mode=h.mode==='ai'?`${tr('md_ai')} · ${tr('lv'+h.level)}`:h.mode==='online'?tr('md_online'):tr('md_local');
    const dt=new Date(h.date).toLocaleString(lang==='ar'?'ar':'en',{dateStyle:'medium',timeStyle:'short'});
    d.innerHTML=`<span class="res ${rcls}">${rtxt}</span><span class="gi">${mode} · ${tr(h.reason)} · ${h.mv.length} ${lang==='ar'?'نقلة':'moves'}<br>${dt}${h.mode!=='local'?` · 🪙 +${h.coins} · ⭐ ${h.pts>=0?'+':''}${h.pts}`:''}</span>`;
    const b=document.createElement('button');b.className='btn sm';b.textContent=tr('view');b.onclick=()=>openReplay(h);d.appendChild(b);
    l.appendChild(d);
  });
}
let R=null;
function openReplay(h){R={h,i:h.mv.length,flip:h.mode!=='local'&&h.color===-1};show('replay');renderReplay();}
function renderReplay(){
  if(!R)return;
  const p=new Pos();let last=null;
  for(let k=0;k<R.i;k++){const [f,t,pr]=R.h.mv[k];const m=p.legal().find(x=>x.f===f&&x.t===t&&x.pr===(pr||0));p.make(m);last=m;}
  drawBoard($('rboard'),p,{flip:R.flip,last,chk:p.inCheck()?p.k[p.turn===1?0:1]:-1});
  const ml=$('rMoves');ml.innerHTML='';
  for(let i=0;i<R.h.san.length;i+=2){
    const d=document.createElement('div');
    const a=i+1===R.i?' class="cur"':'',b=i+2===R.i?' class="cur"':'';
    d.innerHTML=`<span>${i/2+1}.</span><span${a}>${R.h.san[i]}</span><span${b}>${R.h.san[i+1]||''}</span>`;
    d.onclick=()=>{R.i=Math.min(i+1,R.h.mv.length);renderReplay();};ml.appendChild(d);
  }
  $('rInfo').textContent=`${R.i} / ${R.h.mv.length}`;
}
$('r0').onclick=()=>{R.i=0;renderReplay();};$('r1').onclick=()=>{R.i=Math.max(0,R.i-1);renderReplay();};
$('r2').onclick=()=>{R.i=Math.min(R.h.mv.length,R.i+1);renderReplay();};$('r3').onclick=()=>{R.i=R.h.mv.length;renderReplay();};
$('rBack').onclick=()=>show('hist');
document.addEventListener('keydown',e=>{if(view!=='replay')return;if(e.key==='ArrowLeft')$('r1').click();if(e.key==='ArrowRight')$('r2').click();});

/* ---------- init ---------- */
applyTheme();applyLang();
