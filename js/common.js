/* ExpoCannabis Brasil 2027 · vendas · código comum (site e painel) */
(function(){
'use strict';
const SB_URL='https://itnxcvnmmoqgeijerjqj.supabase.co';
const SB_KEY='sb_publishable_jJ7O9A5iqqLoeyWF1SYZZQ_LQpd4vLK';
const L=(es,pt,en)=>({es,pt,en});
const LANGS=[['pt','Português'],['es','Español'],['en','English']];
let lang=localStorage.getItem('expoBr27Lang')||(/^es/i.test(navigator.language)?'es':/^en/i.test(navigator.language)?'en':'pt');
if(!LANGS.some(l=>l[0]===lang))lang='pt';
const T=v=>v==null?'':typeof v==='string'?v:(v[lang]??v.pt);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOC={pt:'pt-BR',es:'es-AR',en:'en-US'};
const nf=(n,d=0)=>Number(n||0).toLocaleString(LOC[lang],{minimumFractionDigits:d,maximumFractionDigits:d});
const brl=n=>'R$ '+nf(Math.round(n||0));
const brlK=n=>{n=Math.round(n||0);if(Math.abs(n)>=1e6)return 'R$ '+nf(n/1e6,1)+' mi';if(Math.abs(n)>=1e4)return 'R$ '+nf(n/1e3,0)+' mil';return brl(n)};
const dfmt=(d,o)=>{if(!d)return '';const x=typeof d==='string'&&d.length===10?new Date(d+'T12:00:00'):new Date(d);return x.toLocaleDateString(LOC[lang],o||{day:'2-digit',month:'2-digit',year:'numeric'})};

/* ---------- catálogo ---------- */
const E=window.EXPO;
const CATS=E.cats;
const STAND_SECS=['plurA','plurB','plurC','med','cult','out'];
const PLACES=Object.fromEntries(E.places.map(p=>[p.id,p]));
const OFFERS=[];
[1,2,3].forEach(d=>{
  [['14','14:00','15:30'],['16','16:00','17:30'],['18','18:00','19:30']].forEach(([h,a,b])=>OFFERS.push({id:`w${d}${h}`,kind:'work',place:'work',day:d,start:a,end:b,name:L('Horario de taller','Horário de oficina','Workshop slot')}));
  OFFERS.push({id:'l'+d,kind:'work',place:'lit',day:d,start:'17:00',end:'18:00',name:L('Lanzamiento de libro','Lançamento de livro','Book launch')});
});
[1,2,3].forEach(d=>{
  OFFERS.push({id:'e-palco'+d,kind:'event',place:'stage',day:d,start:'20:00',end:'21:00',name:L('Activación de marca en el Escenario','Ativação de marca no Palco','Brand activation on the Stage')});
  OFFERS.push({id:'e-forum'+d,kind:'event',place:'conf',day:d,start:'11:00',end:'12:00',name:L('Panel patrocinado en el Foro','Painel patrocinado no Fórum','Sponsored panel at the Forum')});
});
[['e-arena','arena',L('Naming de la Arena','Naming da Arena','Arena naming rights')],['e-insta','insta',L('Área instagrameable con tu marca','Área instagramável com sua marca','Branded photo area')],
 ['e-garden','garden',L('Patrocinio del Cannabis Garden','Patrocínio do Cannabis Garden','Cannabis Garden sponsorship')],['e-quiet','quiet',L('Patrocinio de la Quiet Room','Patrocínio da Quiet Room','Quiet Room sponsorship')],
 ['e-vipbar','vip',L('Bar del Área VIP','Bar da Área VIP','VIP Area bar')],['e-exhib','exhib',L('Patrocinio de la Cannabis Exhibition','Patrocínio da Cannabis Exhibition','Cannabis Exhibition sponsorship')]]
 .forEach(([id,pl,n])=>OFFERS.push({id,kind:'event',place:pl,day:0,name:n}));
E.places.filter(p=>p.kind==='food'||p.kind==='bar').forEach(p=>OFFERS.push({id:p.id,kind:'food',place:p.id,day:0,name:p.name}));
const OBY=Object.fromEntries(OFFERS.map(o=>[o.id,o]));
const SBY=Object.fromEntries(E.stands.map(s=>[s.id,s]));

/* ---------- estado dos itens (servidor) ---------- */
const ITEMS={};
function loadSeed(){
  const K={s:'stand',w:'work',e:'event',f:'food'},S={l:'livre',r:'reservado',v:'vendido'};
  (window.EXPO_SEED||'').split(';').forEach(r=>{if(!r)return;const [id,k,st,p,m2,sec]=r.split(',');
    ITEMS[id]={id,kind:id.startsWith('sec-')?'sector':K[k],status:S[st],price:p===''?null:+p,m2:m2===''?null:+m2,sector:sec||null}});
}
loadSeed();
try{const c=JSON.parse(localStorage.getItem('expoBr27Items')||'null');if(c&&c.t>Date.now()-864e5)c.rows.forEach(r=>ITEMS[r.id]=r)}catch(e){}
const secPrice=sec=>(ITEMS['sec-'+sec]||{}).price||0;
const stOf=id=>(ITEMS[id]||{}).status||'livre';
function info(id){const it=ITEMS[id];if(!it)return null;
  if(it.kind==='stand'){const ppm=it.price??secPrice(it.sector);return {kind:'stand',status:it.status,m2:it.m2,ppm,total:Math.round((it.m2||0)*ppm),sector:it.sector}}
  return {kind:it.kind,status:it.status,total:it.price||0,price:it.price||0}}
const UI={
  stand:L('Stand','Estande','Stand'),work:L('Taller','Oficina','Workshop'),event:L('Evento','Evento','Event'),food:L('Gastronomía','Alimentação','Food'),
  livre:L('Libre','Livre','Available'),reservado:L('Reservado','Reservado','Reserved'),vendido:L('Vendido','Vendido','Sold'),
  day:L('Día','Dia','Day'),days3:L('Los 3 días','Os 3 dias','All 3 days')
};
const dayLbl=d=>d?`${T(UI.day)} ${d}`:T(UI.days3);
function title(id){
  const s=SBY[id];if(s)return `${T(UI.stand)} ${s.no}`;
  const o=OBY[id];if(o)return T(o.name);
  return id}
function where(id){
  const s=SBY[id];if(s)return T(CATS[s.sec].n)+(CATS[s.sec].hall?' · '+T(CATS[s.sec].hall):'');
  const o=OBY[id];if(!o)return '';
  const pl=PLACES[o.place];const bits=[];if(o.kind!=='food'&&pl)bits.push(T(pl.name));bits.push(dayLbl(o.day));if(o.start)bits.push(o.start+'–'+o.end);return bits.join(' · ')}
function kindOf(id){return SBY[id]?'stand':(OBY[id]||{}).kind||((ITEMS[id]||{}).kind)}
function labelPt(id){const s=SBY[id];if(s)return `Estande ${s.no} · ${CATS[s.sec].n.pt}`;const o=OBY[id];if(o)return `${o.name.pt} · ${o.day?'Dia '+o.day:'3 dias'}${o.start?' '+o.start:''}`;return id}

/* ---------- servidor ---------- */
let DB=null,live=false;const subs=new Set();
function onChange(f){subs.add(f)}
function emit(){subs.forEach(f=>{try{f()}catch(e){console.error(e)}})}
async function pull(){if(!DB)return;
  const r=await DB.from('expo_br27_items').select('id,kind,status,price,m2,sector');
  if(r.error)throw r.error;
  r.data.forEach(x=>ITEMS[x.id]={...x,price:x.price==null?null:+x.price,m2:x.m2==null?null:+x.m2});
  try{localStorage.setItem('expoBr27Items',JSON.stringify({t:Date.now(),rows:r.data}))}catch(e){}
  emit()}
let soonT=0;function soon(){clearTimeout(soonT);soonT=setTimeout(()=>pull().catch(()=>{}),350)}
function connect(){
  if(!window.supabase){console.warn('supabase-js not loaded');return}
  DB=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
  pull().catch(e=>console.warn(e));
  try{DB.channel('expo_br27_live_v2').on('postgres_changes',{event:'*',schema:'public',table:'expo_br27_items'},soon).subscribe(s=>{live=s==='SUBSCRIBED';emit()})}catch(e){}
  setInterval(()=>{if(document.visibilityState==='visible')pull().catch(()=>{})},30000);
}
async function rpc(fn,args){if(!DB)throw new Error('offline');const r=await DB.rpc(fn,args);if(r.error)throw r.error;return r.data}

function setLang(l){lang=l;localStorage.setItem('expoBr27Lang',l);document.documentElement.lang=l==='pt'?'pt-BR':l;emit()}

window.X27={L,T,esc,nf,brl,brlK,dfmt,LANGS,get lang(){return lang},setLang,CATS,STAND_SECS,PLACES,OFFERS,OBY,SBY,ITEMS,E,
  secPrice,stOf,info,title,where,kindOf,labelPt,dayLbl,UI,connect,pull,rpc,onChange,emit,get live(){return live},get DB(){return DB}};
document.documentElement.lang=lang==='pt'?'pt-BR':lang;
})();
