/* ExpoCannabis Brasil 2027 · site público de vendas */
(function(){
'use strict';
const X=window.X27,{L,T,esc,brl,nf,CATS,STAND_SECS,OFFERS,SBY,ITEMS}=X;
const $=id=>document.getElementById(id);
const S={
  lang:L('Idioma','Idioma','Language'),
  nav:[['#mapa',L('Mapa','Mapa','Map')],['#precos',L('Precios','Preços','Prices')],['#programa',L('Talleres y eventos','Oficinas e eventos','Workshops & events')],['#como',L('Cómo comprar','Como comprar','How to buy')]],
  ctaTop:L('Elegir mi espacio','Escolher meu espaço','Pick my space'),
  eyebrow:L('5ª edición · São Paulo Expo · 2027','5ª edição · São Paulo Expo · 2027','5th edition · São Paulo Expo · 2027'),
  h1:L('Asegurá tu espacio en la feria de cannabis más grande de Brasil','Garanta seu espaço na maior feira de cannabis do Brasil','Secure your space at Brazil’s largest cannabis fair'),
  lead:L('Mirá en el mapa qué stands están libres, cuánto cuesta cada metro cuadrado y reservá en minutos. También hay talleres, eventos y puestos de comida.','Veja no mapa quais estandes estão livres, quanto custa cada metro quadrado e reserve em minutos. Também há oficinas, eventos e pontos de alimentação.','See which stands are free on the map, what each square metre costs, and book in minutes. Workshops, events and food stalls are also available.'),
  goMap:L('Ver mapa de ventas','Ver mapa de vendas','See sales map'),goPrices:L('Tabla de precios','Tabela de preços','Price list'),
  stFree:L('stands libres','estandes livres','stands available'),stFrom:L('por m², precio desde','por m², preço a partir de','per m², prices from'),stOff:L('talleres y eventos libres','oficinas e eventos livres','workshops & events available'),
  of:L('de','de','of'),
  mapTitle:L('Mapa de ventas','Mapa de vendas','Sales map'),
  mapSub:L('Tocá un stand para ver el tamaño, el precio y reservarlo. Se actualiza en vivo.','Toque em um estande para ver o tamanho, o preço e reservar. Atualiza ao vivo.','Tap a stand to see its size and price, and to book it. Updates live.'),
  fit:L('Ver todo','Ver tudo','Fit'),
  mapHint:L('En la PC usá la rueda del mouse para acercar. En el celular, pellizcá con dos dedos.','No computador, use a roda do mouse para aproximar. No celular, faça pinça com dois dedos.','On a computer, use the mouse wheel to zoom. On a phone, pinch with two fingers.'),
  filters:L('Filtrar','Filtrar','Filter'),all:L('Todos los sectores','Todos os setores','All sectors'),onlyFree:L('Mostrar solo los libres','Mostrar só os livres','Show available only'),
  pick:L('Elegí un stand en el mapa','Escolha um estande no mapa','Pick a stand on the map'),
  pickSub:L('Los verdes están libres. Al tocarlo vas a ver el tamaño, el precio por m² y el total.','Os verdes estão livres. Ao tocar, você vê o tamanho, o preço por m² e o total.','Green ones are available. Tap one to see its size, price per m² and total.'),
  area:L('Área','Área','Area'),ppm:L('Precio por m²','Preço por m²','Price per m²'),total:L('Total','Total','Total'),price:L('Precio','Preço','Price'),
  reserve:L('Reservar','Reservar','Reserve'),pay:L('Pagar online','Pagar online','Pay online'),wait:L('Anotarme en lista de espera','Entrar na lista de espera','Join the waiting list'),
  soldTx:L('Este espacio ya está vendido.','Este espaço já foi vendido.','This space is already sold.'),resvTx:L('Otra empresa lo reservó. Podés anotarte por si se libera.','Outra empresa reservou. Você pode entrar na lista caso ele libere.','Another company reserved it. You can join the list in case it frees up.'),
  listFree:L('Stands libres','Estandes livres','Available stands'),listAll:L('Todos los stands','Todos os estandes','All stands'),
  search:L('Buscar por número…','Buscar por número…','Search by number…'),
  cNo:L('Stand','Estande','Stand'),cSec:L('Sector','Setor','Sector'),cArea:L('Área','Área','Area'),cTot:L('Total','Total','Total'),cSt:L('Estado','Status','Status'),
  see:L('Ver','Ver','View'),more:L('Ver más','Ver mais','Show more'),none:L('No hay stands con este filtro.','Nenhum estande com este filtro.','No stands match this filter.'),
  secTitle:L('Sectores y precios','Setores e preços','Sectors and prices'),secSub:L('Precio por metro cuadrado y disponibilidad de cada sector.','Preço por metro quadrado e disponibilidade de cada setor.','Price per square metre and availability in each sector.'),
  freeOf:L('libres de','livres de','available of'),sold:L('vendido','vendido','sold'),seeMap:L('Ver en el mapa','Ver no mapa','See on map'),
  offTitle:L('Talleres, eventos y gastronomía','Oficinas, eventos e alimentação','Workshops, events and food'),
  offSub:L('Horarios y espacios de la programación 2027 que se pueden comprar.','Horários e espaços da programação 2027 que podem ser comprados.','Programme slots and spaces for 2027 that can be bought.'),
  tabs:[['work',L('Talleres','Oficinas','Workshops')],['event',L('Eventos y patrocinios','Eventos e patrocínios','Events & sponsorships')],['food',L('Gastronomía','Alimentação','Food')]],
  howTitle:L('Cómo comprar','Como comprar','How to buy'),
  steps:[[L('Elegí','Escolha','Choose'),L('Buscá tu stand en el mapa o elegí un taller, evento o puesto de comida.','Encontre seu estande no mapa ou escolha uma oficina, evento ou ponto de alimentação.','Find your stand on the map or pick a workshop, event or food stall.')],
         [L('Reservá o pagá','Reserve ou pague','Reserve or pay'),L('Dejá tus datos para reservarlo o pagalo online en el momento.','Deixe seus dados para reservar ou pague online na hora.','Leave your details to reserve it, or pay online right away.')],
         [L('Confirmación','Confirmação','Confirmation'),L('La expo te contacta, te manda el contrato y queda todo registrado.','A expo entra em contato, envia o contrato e tudo fica registrado.','The expo contacts you, sends the contract and everything is recorded.')]],
  footDemo:L('Versión de demostración: los precios y las empresas son ficticios y no se cobra nada.','Versão de demonstração: os preços e as empresas são fictícios e nada é cobrado.','Demo version: prices and companies are fictitious and nothing is charged.'),
  footPanel:L('Panel de la expo','Painel da expo','Expo panel'),
  resTitle:L('Reservar','Reservar','Reserve'),payTitle:L('Pagar online','Pagar online','Pay online'),waitTitle:L('Lista de espera','Lista de espera','Waiting list'),
  name:L('Nombre','Nome','Name'),company:L('Empresa','Empresa','Company'),email:L('E-mail','E-mail','Email'),phone:L('Teléfono o WhatsApp','Telefone ou WhatsApp','Phone or WhatsApp'),msg:L('Mensaje (opcional)','Mensagem (opcional)','Message (optional)'),
  resNote:L('La expo recibe tus datos y te contacta para cerrar la venta. No se cobra nada ahora.','A expo recebe seus dados e entra em contato para fechar a venda. Nada é cobrado agora.','The expo gets your details and contacts you to close the sale. Nothing is charged now.'),
  payNote:L('Demo: el pago es simulado. No se cobra nada ni se piden datos de tarjeta.','Demo: o pagamento é simulado. Nada é cobrado e não pedimos dados de cartão.','Demo: the payment is simulated. Nothing is charged and no card details are asked.'),
  method:L('Forma de pago','Forma de pagamento','Payment method'),mPix:L('Pix','Pix','Pix'),mBoleto:L('Boleto','Boleto','Boleto'),mCard:L('Tarjeta','Cartão','Card'),
  send:L('Enviar reserva','Enviar reserva','Send reservation'),sendWait:L('Anotarme','Entrar na lista','Join the list'),payBtn:L('Confirmar pago simulado','Confirmar pagamento simulado','Confirm simulated payment'),
  cancel:L('Cancelar','Cancelar','Cancel'),close:L('Cerrar','Fechar','Close'),
  needRes:L('Completá tu nombre y un e-mail o teléfono.','Preencha seu nome e um e-mail ou telefone.','Enter your name and an email or phone.'),needPay:L('Completá tu nombre y tu e-mail.','Preencha seu nome e seu e-mail.','Enter your name and email.'),
  okRes:L('¡Reserva enviada!','Reserva enviada!','Reservation sent!'),okResTx:L('El espacio quedó reservado a tu nombre. La expo te va a contactar para cerrar la venta.','O espaço ficou reservado no seu nome. A expo vai entrar em contato para fechar a venda.','The space is now reserved for you. The expo will contact you to close the sale.'),
  okWait:L('Estás en la lista de espera','Você está na lista de espera','You are on the waiting list'),okWaitTx:L('Si el espacio se libera, la expo te avisa.','Se o espaço liberar, a expo avisa você.','If the space frees up, the expo will let you know.'),
  okPay:L('Pago simulado confirmado','Pagamento simulado confirmado','Simulated payment confirmed'),okPayTx:L('En la versión real acá se cobraría. El espacio quedó vendido a tu nombre.','Na versão real, aqui seria cobrado. O espaço ficou vendido no seu nome.','In the real version this is where you would be charged. The space is now sold to you.'),
  taken:L('Alguien lo tomó recién. Ahora está','Alguém acabou de pegar. Agora está','Someone just took it. It is now'),
  netErr:L('No hay conexión con el servidor. Probá de nuevo.','Sem conexão com o servidor. Tente de novo.','No connection to the server. Please try again.'),
  demo:L('Demo','Demo','Demo')
};
const st={sec:'all',free:false,sel:null,tab:'work',limit:40,q:''};
const COL={livre:'#C6F032',reservado:'#FDC300',vendido:'#5E7268'};
const badge=s=>`<span class="badge b-${s}">${esc(T(X.UI[s]))}</span>`;

/* ---------- textos fixos ---------- */
function renderStatic(){
  document.querySelectorAll('[data-t]').forEach(el=>{const v=S[el.dataset.t];if(v)el.textContent=T(v)});
  document.querySelectorAll('[data-tp]').forEach(el=>{el.placeholder=T(S[el.dataset.tp])});
  $('nav').innerHTML=S.nav.map(([h,t])=>`<a href="${h}">${esc(T(t))}</a>`).join('');
  $('lang').innerHTML=X.LANGS.map(([k,n])=>`<option value="${k}"${k===X.lang?' selected':''}>${n}</option>`).join('');
  $('legend').innerHTML=['livre','reservado','vendido'].map(s=>`<span><i style="background:${COL[s]}"></i>${esc(T(X.UI[s]))}</span>`).join('');
  $('steps').innerHTML=S.steps.map(([h,p],i)=>`<li><span class="num">${i+1}</span><div><h3>${esc(T(h))}</h3><p>${esc(T(p))}</p></div></li>`).join('');
}

/* ---------- números do topo ---------- */
function renderStats(){
  const stands=X.E.stands,free=stands.filter(s=>X.stOf(s.id)==='livre').length;
  const min=Math.min(...STAND_SECS.map(X.secPrice).filter(Boolean));
  const offFree=OFFERS.filter(o=>o.kind!=='food'&&X.stOf(o.id)==='livre').length,offAll=OFFERS.filter(o=>o.kind!=='food').length;
  $('stats').innerHTML=`<li><b>${free}</b><span>${esc(T(S.stFree))} ${esc(T(S.of))} ${stands.length}</span></li>`+
    `<li><b>${brl(min)}</b><span>${esc(T(S.stFrom))}</span></li>`+
    `<li><b>${offFree}</b><span>${esc(T(S.stOff))} ${esc(T(S.of))} ${offAll}</span></li>`;
}

/* ---------- mapa ---------- */
const VB0=(()=>{const [x0,y0,x1,y1]=X.E.vb;return {x:x0-6,y:y0-6,w:x1-x0+12,h:y1-y0+12}})();
let vb={...VB0};
function setVB(){$('map').setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);$('map').classList.toggle('zoomed',vb.w<VB0.w*.6)}
function standVisible(s){return (st.sec==='all'||s.sec===st.sec)&&(!st.free||X.stOf(s.id)==='livre')}
function drawMap(){
  let h=`<rect x="${VB0.x-400}" y="${VB0.y-400}" width="${VB0.w+800}" height="${VB0.h+800}" fill="#00341F"/>`+window.PLAN_SVG;
  X.E.stands.forEach(s=>{
    const stt=X.stOf(s.id),[gx0,gy0,gx1,gy1]=s.g,cx=(gx0+gx1)/2,cy=(gy0+gy1)/2,w=gx1-gx0,hh=gy1-gy0;
    const rot=Math.abs(Math.abs(s.tr)-90)<5,along=rot?hh:w,across=rot?w:hh;
    const fs=Math.max(1.5,Math.min(s.fs||4,along*.86/(s.no.length*.6),across*.7));
    h+=`<g class="st s-${stt}${standVisible(s)?'':' dim'}${st.sel===s.id?' sel':''}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(X.title(s.id)+' · '+T(X.UI[stt]))}">`+
       `<polygon points="${s.P.map(p=>p.join(',')).join(' ')}" fill="${COL[stt]}"/>`+
       `<text x="${cx}" y="${cy}" font-size="${fs.toFixed(2)}"${rot?` transform="rotate(${s.tr} ${cx} ${cy})"`:''}>${esc(s.no)}</text></g>`});
  $('map').innerHTML=h;setVB();
}
function zoomAt(f,px,py){
  const nw=Math.min(VB0.w*1.2,Math.max(40,vb.w*f)),k=nw/vb.w;
  vb={x:px-(px-vb.x)*k,y:py-(py-vb.y)*k,w:nw,h:vb.h*k};clampVB();setVB()}
function clampVB(){const mx=VB0.w*.15,my=VB0.h*.15;
  vb.x=Math.min(Math.max(vb.x,VB0.x-mx),VB0.x+VB0.w+mx-vb.w);vb.y=Math.min(Math.max(vb.y,VB0.y-my),VB0.y+VB0.h+my-vb.h)}
function svgPt(e){const m=$('map'),r=m.getBoundingClientRect(),sc=Math.max(vb.w/r.width,vb.h/r.height),ox=(r.width*sc-vb.w)/2,oy=(r.height*sc-vb.h)/2;
  return {x:vb.x-ox+(e.clientX-r.left)*sc,y:vb.y-oy+(e.clientY-r.top)*sc,sc}}
function focusStand(id){const s=SBY[id];if(!s)return;const [x0,y0,x1,y1]=s.g,cx=(x0+x1)/2,cy=(y0+y1)/2;
  const w=Math.min(vb.w,VB0.w*.45),h=w*VB0.h/VB0.w;vb={x:cx-w/2,y:cy-h/2,w,h};clampVB();setVB()}
function mapEvents(){
  const m=$('map'),pts=new Map();let start=null,moved=false,pinch=null;
  m.addEventListener('wheel',e=>{e.preventDefault();const p=svgPt(e);zoomAt(e.deltaY>0?1.18:1/1.18,p.x,p.y)},{passive:false});
  m.addEventListener('pointerdown',e=>{m.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
    if(pts.size===1)start={x:e.clientX,y:e.clientY,vb:{...vb},sc:svgPt(e).sc,target:e.target};
    if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),vb:{...vb},c:svgPt({clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2})}}});
  m.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);vb={...pinch.vb};zoomAt(pinch.d/d,pinch.c.x,pinch.c.y);moved=true;return}
    if(start&&pts.size===1){const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;
      if(moved){vb={...start.vb,x:start.vb.x-dx*start.sc,y:start.vb.y-dy*start.sc};clampVB();setVB()}}});
  const up=e=>{const tgt=start&&start.target;pts.delete(e.pointerId);if(pts.size<2)pinch=null;
    if(pts.size===0){if(!moved&&tgt){const g=tgt.closest&&tgt.closest('.st');if(g)select(g.dataset.id,false)}start=null}};
  m.addEventListener('pointerup',up);m.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);start=null;pinch=null});
  m.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('.st');if(g){e.preventDefault();select(g.dataset.id,false)}}});
  $('zin').onclick=()=>zoomAt(1/1.4,vb.x+vb.w/2,vb.y+vb.h/2);$('zout').onclick=()=>zoomAt(1.4,vb.x+vb.w/2,vb.y+vb.h/2);$('zfit').onclick=()=>{vb={...VB0};setVB()};
}
function select(id,zoom){st.sel=id;drawMap();if(zoom)focusStand(id);renderDetail();
  if(innerWidth<900)$('detail').scrollIntoView({behavior:'smooth',block:'nearest'})}

/* ---------- filtros, ficha e lista ---------- */
function renderChips(){
  $('secChips').innerHTML=[['all',null],...STAND_SECS.map(k=>[k,CATS[k]])].map(([k,c])=>`<button type="button" class="chip${st.sec===k?' on':''}" data-sec="${k}">${c?`<i style="background:${c.c}"></i>`:''}${esc(c?T(c.n):T(S.all))}</button>`).join('');
  $('onlyFree').checked=st.free}
function actions(id,stt){
  if(stt==='livre')return `<div class="acts"><button type="button" class="btn btn-green btn-lg" data-res="${id}">${esc(T(S.reserve))}</button><button type="button" class="btn btn-lime btn-lg" data-pay="${id}">${esc(T(S.pay))}</button></div>`;
  if(stt==='reservado')return `<p class="muted">${esc(T(S.resvTx))}</p><div class="acts"><button type="button" class="btn btn-soft" data-wait="${id}">${esc(T(S.wait))}</button></div>`;
  return `<p class="muted">${esc(T(S.soldTx))}</p>`}
function renderDetail(){
  const id=st.sel,i=id&&X.info(id);
  if(!i){$('detail').innerHTML=`<h3 class="ctitle">${esc(T(S.pick))}</h3><p class="muted">${esc(T(S.pickSub))}</p>`;return}
  const s=SBY[id];
  $('detail').innerHTML=`<div class="dhead"><div><h3 class="dtitle">${esc(X.title(id))}</h3><p class="muted">${esc(X.where(id))}</p></div>${badge(i.status)}</div>`+
    `<dl class="facts"><div><dt>${esc(T(S.area))}</dt><dd>${nf(i.m2)} m²</dd></div><div><dt>${esc(T(S.ppm))}</dt><dd>${brl(i.ppm)}</dd></div><div class="tot"><dt>${esc(T(S.total))}</dt><dd>${brl(i.total)}</dd></div></dl>`+
    actions(id,i.status)}
function standRows(){
  const q=st.q.trim().toLowerCase();
  return X.E.stands.filter(s=>standVisible(s)&&(!q||s.no.toLowerCase().includes(q))).sort((a,b)=>{
    const o={livre:0,reservado:1,vendido:2};return (o[X.stOf(a.id)]-o[X.stOf(b.id)])||a.no.localeCompare(b.no,undefined,{numeric:true})})}
function renderList(){
  $('listTitle').textContent=(st.free?T(S.listFree):T(S.listAll))+(st.sec!=='all'?' · '+T(CATS[st.sec].n):'');
  const rows=standRows(),show=rows.slice(0,st.limit);
  $('standTable').innerHTML=rows.length?`<thead><tr><th>${esc(T(S.cNo))}</th><th>${esc(T(S.cSec))}</th><th class="r">${esc(T(S.cArea))}</th><th class="r">${esc(T(S.cTot))}</th><th>${esc(T(S.cSt))}</th><th></th></tr></thead><tbody>`+
    show.map(s=>{const i=X.info(s.id);return `<tr${st.sel===s.id?' class="on"':''}><td data-l="${esc(T(S.cNo))}"><b>${esc(s.no)}</b></td><td data-l="${esc(T(S.cSec))}"><i class="dot" style="background:${CATS[s.sec].c}"></i>${esc(T(CATS[s.sec].n))}</td><td class="r" data-l="${esc(T(S.cArea))}">${nf(i.m2)} m²</td><td class="r" data-l="${esc(T(S.cTot))}"><b>${brl(i.total)}</b></td><td data-l="${esc(T(S.cSt))}">${badge(i.status)}</td><td class="r"><button type="button" class="btn btn-soft btn-sm" data-go="${s.id}">${esc(T(S.see))}</button></td></tr>`}).join('')+'</tbody>'
    :`<tbody><tr><td class="empty">${esc(T(S.none))}</td></tr></tbody>`;
  $('more').hidden=rows.length<=st.limit}

/* ---------- setores ---------- */
function renderSectors(){
  $('secGrid').innerHTML=STAND_SECS.map(k=>{const c=CATS[k],a=X.E.stands.filter(s=>s.sec===k),f=a.filter(s=>X.stOf(s.id)==='livre').length,v=a.filter(s=>X.stOf(s.id)==='vendido').length,r=a.length-f-v;
    return `<article class="seccard" style="--c:${c.c}"><header><i></i><div><h3>${esc(T(c.n))}</h3>${c.hall?`<p class="muted">${esc(T(c.hall))}</p>`:''}</div></header>`+
      `<p class="ppm"><b>${brl(X.secPrice(k))}</b> <span>/ m²</span></p>`+
      `<div class="bar" aria-hidden="true"><span style="width:${v/a.length*100}%;background:${COL.vendido}"></span><span style="width:${r/a.length*100}%;background:${COL.reservado}"></span></div>`+
      `<p class="muted"><b class="ink">${f}</b> ${esc(T(S.freeOf))} ${a.length}</p>`+
      `<button type="button" class="btn btn-soft" data-secmap="${k}">${esc(T(S.seeMap))}</button></article>`}).join('')}

/* ---------- oficinas, eventos, alimentação ---------- */
function renderOffers(){
  $('offTabs').innerHTML=S.tabs.map(([k,t])=>{const n=OFFERS.filter(o=>o.kind===k&&X.stOf(o.id)==='livre').length;return `<button type="button" role="tab" class="tab${st.tab===k?' on':''}" aria-selected="${st.tab===k}" data-tab="${k}">${esc(T(t))} <span class="cnt">${n}</span></button>`}).join('');
  const list=OFFERS.filter(o=>o.kind===st.tab).sort((a,b)=>(a.day||9)-(b.day||9)||String(a.start||'').localeCompare(String(b.start||'')));
  $('offGrid').innerHTML=list.map(o=>{const i=X.info(o.id)||{status:'livre',total:0};
    return `<article class="offcard"><div class="dhead"><div><h3>${esc(X.title(o.id))}</h3><p class="muted">${esc(X.where(o.id))}</p></div>${badge(i.status)}</div>`+
      `<p class="price">${brl(i.total)}</p>${actions(o.id,i.status)}</article>`}).join('')}

/* ---------- compra ---------- */
let busy=false;
function openForm(mode,id){
  const i=X.info(id);if(!i)return;
  const tt={res:S.resTitle,pay:S.payTitle,wait:S.waitTitle}[mode];
  $('dialog').innerHTML=`<button type="button" class="x" data-close aria-label="${esc(T(S.close))}">×</button><h2 id="mTitle">${esc(T(tt))}</h2>`+
   `<div class="sum"><div><b>${esc(X.title(id))}</b><p class="muted">${esc(X.where(id))}</p></div><b class="big">${brl(i.total)}</b></div>`+
   `<form id="frm" novalidate><label>${esc(T(S.name))}<input class="inp" name="name" autocomplete="name" required></label>`+
   `<label>${esc(T(S.company))}<input class="inp" name="company" autocomplete="organization"></label>`+
   `<label>${esc(T(S.email))}<input class="inp" name="email" type="email" autocomplete="email"></label>`+
   (mode==='pay'?`<fieldset class="meth"><legend>${esc(T(S.method))}</legend>${[['pix',S.mPix],['boleto',S.mBoleto],['card',S.mCard]].map(([v,t],k)=>`<label><input type="radio" name="method" value="${v}"${k?'':' checked'}><span>${esc(T(t))}</span></label>`).join('')}</fieldset>`
     :`<label>${esc(T(S.phone))}<input class="inp" name="phone" type="tel" autocomplete="tel"></label><label>${esc(T(S.msg))}<textarea class="inp" name="msg" rows="3"></textarea></label>`)+
   `<p class="note${mode==='pay'?' warn':''}">${esc(T(mode==='pay'?S.payNote:S.resNote))}</p><p class="err" id="ferr" hidden></p>`+
   `<div class="acts"><button type="button" class="btn btn-soft btn-lg" data-close>${esc(T(S.cancel))}</button><button type="submit" class="btn ${mode==='pay'?'btn-lime':'btn-green'} btn-lg">${esc(T(mode==='pay'?S.payBtn:mode==='wait'?S.sendWait:S.send))}</button></div></form>`;
  $('modal').hidden=false;document.body.classList.add('lock');
  const f=$('frm');f.elements.name.focus();
  f.onsubmit=async e=>{e.preventDefault();if(busy)return;
    const v=k=>(f.elements[k]?f.elements[k].value:'').trim(),err=$('ferr');err.hidden=true;
    if(!v('name')||(mode==='pay'?!v('email'):!v('email')&&!v('phone'))){err.textContent=T(mode==='pay'?S.needPay:S.needRes);err.hidden=false;return}
    busy=true;f.querySelector('[type=submit]').disabled=true;
    try{
      let r;
      if(mode==='pay')r=await X.rpc('expo_br27_demo_pay',{p_item:id,p_label:X.labelPt(id),p_name:v('name'),p_company:v('company'),p_email:v('email'),p_lang:X.lang,p_method:(f.querySelector('[name=method]:checked')||{}).value||'card'});
      else r=await X.rpc('expo_br27_reserve',{p_item:id,p_label:X.labelPt(id),p_name:v('name'),p_company:v('company'),p_email:v('email'),p_phone:v('phone'),p_msg:v('msg'),p_lang:X.lang});
      if(r&&r.status&&ITEMS[id])ITEMS[id].status=r.status;
      if(r&&r.ok===false){err.textContent=`${T(S.taken)} ${T(X.UI[r.status]||r.status)}.`;err.hidden=false;renderAll();return}
      const [h,p]=mode==='pay'?[S.okPay,S.okPayTx]:mode==='wait'?[S.okWait,S.okWaitTx]:[S.okRes,S.okResTx];
      $('dialog').innerHTML=`<div class="done"><span class="ok">✓</span><h2 id="mTitle">${esc(T(h))}</h2><p>${esc(T(p))}</p><p class="sum1"><b>${esc(X.title(id))}</b> · ${brl(i.total)}</p><button type="button" class="btn btn-green btn-lg" data-close>${esc(T(S.close))}</button></div>`;
      renderAll();X.pull().catch(()=>{});
    }catch(ex){console.warn(ex);err.textContent=T(S.netErr);err.hidden=false}
    finally{busy=false;const b=f.querySelector('[type=submit]');if(b)b.disabled=false}};
}
function closeModal(){$('modal').hidden=true;document.body.classList.remove('lock')}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b){if(e.target.id==='modal')closeModal();return}
  const d=b.dataset;
  if(d.sec){st.sec=d.sec;st.limit=40;renderChips();drawMap();renderList();return}
  if(d.res)return openForm('res',d.res);if(d.pay)return openForm('pay',d.pay);if(d.wait)return openForm('wait',d.wait);
  if(d.close!==undefined)return closeModal();
  if(d.go){select(d.go,true);$('mapa').scrollIntoView({behavior:'smooth'});return}
  if(d.secmap){st.sec=d.secmap;st.limit=40;renderChips();vb={...VB0};drawMap();renderList();$('mapa').scrollIntoView({behavior:'smooth'});return}
  if(d.tab){st.tab=d.tab;renderOffers();return}
  if(b.id==='more'){st.limit+=60;renderList()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeModal()});
$('onlyFree').addEventListener('change',e=>{st.free=e.target.checked;st.limit=40;drawMap();renderList()});
$('q').addEventListener('input',e=>{st.q=e.target.value;st.limit=40;renderList()});
$('lang').addEventListener('change',e=>X.setLang(e.target.value));

function renderAll(){renderStats();renderChips();drawMap();renderDetail();renderList();renderSectors();renderOffers()}
X.onChange(()=>{renderStatic();renderAll()});
renderStatic();renderAll();mapEvents();X.connect();
})();
