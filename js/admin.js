/* ExpoCannabis Brasil 2027 · painel de vendas da expo */
(function(){
'use strict';
const X=window.X27,{L,T,esc,brl,brlK,nf,dfmt,CATS,STAND_SECS,OFFERS,SBY,ITEMS}=X;
const $=id=>document.getElementById(id);
const A={
  lgTitle:L('Panel de ventas','Painel de vendas','Sales dashboard'),lgSub:L('Acceso del equipo de la expo','Acesso da equipe da expo','Expo team access'),
  user:L('Usuario','Usuário','Username'),pass:L('Contraseña','Senha','Password'),enter:L('Entrar','Entrar','Sign in'),
  badLogin:L('Usuario o contraseña incorrectos.','Usuário ou senha incorretos.','Wrong username or password.'),back:L('Volver al sitio de ventas','Voltar ao site de vendas','Back to the sales site'),
  sbSub:L('Ventas 2027','Vendas 2027','2027 sales'),openSite:L('Ver sitio','Ver site','View site'),logout:L('Salir','Sair','Sign out'),
  live:L('Conectado en vivo','Conectado ao vivo','Live'),offline:L('Sin conexión','Sem conexão','Offline'),
  pages:{resumo:L('Resumen','Resumo','Overview'),vendas:L('Ventas','Vendas','Sales'),cobrancas:L('Cobranzas','Cobranças','Receivables'),clientes:L('Clientes','Clientes','Customers'),
    espacos:L('Espacios','Espaços','Spaces'),precos:L('Precios','Preços','Prices'),config:L('Configuración','Configurações','Settings'),mais:L('Más','Mais','More')},
  kSold:L('Vendido','Vendido','Sold'),kSoldS:L('contratos firmados','contratos fechados','signed contracts'),
  kPaid:L('Cobrado','Recebido','Collected'),kPaidS:L('del total vendido','do total vendido','of total sold'),
  kOpen:L('Por cobrar','A receber','Outstanding'),kOver:L('vencido','vencido','overdue'),
  kOcc:L('Ocupación','Ocupação','Occupancy'),kOccS:L('del área de stands vendida','da área de estandes vendida','of stand area sold'),
  kRes:L('Reservas abiertas','Reservas em aberto','Open reservations'),kResS:L('en negociación','em negociação','in negotiation'),
  chWeek:L('Ventas y cobros por semana','Vendas e recebimentos por semana','Sales and collections per week'),chWeekS:L('Últimas 12 semanas','Últimas 12 semanas','Last 12 weeks'),
  sales:L('Ventas','Vendas','Sales'),coll:L('Cobros','Recebimentos','Collections'),
  chSec:L('Ventas por sector','Vendas por setor','Sales by sector'),chOcc:L('Ocupación de stands por sector','Ocupação de estandes por setor','Stand occupancy by sector'),
  chMix:L('Ventas por tipo de espacio','Vendas por tipo de espaço','Sales by space type'),
  nextDue:L('Próximos vencimientos','Próximos vencimentos','Upcoming due dates'),lastSales:L('Últimas ventas','Últimas vendas','Latest sales'),
  seeAll:L('Ver todo','Ver tudo','See all'),
  stage:{espera:L('Lista de espera','Lista de espera','Waiting list'),reserva:L('Reserva','Reserva','Reservation'),contrato:L('Contrato','Contrato','Contract'),cancelado:L('Cancelada','Cancelada','Cancelled')},
  pay:{pago:L('Pagado','Pago','Paid'),sinal:L('Pago parcial','Pago parcial','Part paid'),pendente:L('Pendiente','Pendente','Pending'),vencido:L('Vencido','Vencido','Overdue'),na:L('—','—','—')},
  fAll:L('Todas','Todas','All'),search:L('Buscar cliente, espacio o contrato…','Buscar cliente, espaço ou contrato…','Search customer, space or contract…'),
  cNo:L('Nº','Nº','No.'),cDate:L('Fecha','Data','Date'),cClient:L('Cliente','Cliente','Customer'),cSpace:L('Espacio','Espaço','Space'),cTotal:L('Valor','Valor','Amount'),
  cPaid:L('Cobrado','Recebido','Collected'),cBal:L('Saldo','Saldo','Balance'),cPay:L('Pago','Pagamento','Payment'),cDue:L('Vence','Vencimento','Due'),cStage:L('Etapa','Etapa','Stage'),
  cMethod:L('Forma','Forma','Method'),cReceipt:L('Recibo','Recibo','Receipt'),cContact:L('Contacto','Contato','Contact'),cEmail:L('E-mail','E-mail','Email'),cPhone:L('Teléfono','Telefone','Phone'),
  cSpaces:L('Espacios','Espaços','Spaces'),cSector:L('Sector','Setor','Sector'),cArea:L('Área','Área','Area'),cPrice:L('Precio','Preço','Price'),cStatus:L('Estado','Status','Status'),
  excel:L('Descargar Excel','Baixar Excel','Download Excel'),more:L('Ver más','Ver mais','Show more'),none:L('No hay datos con este filtro.','Nenhum dado com este filtro.','No data for this filter.'),
  rows:L('registros','registros','records'),
  web:L('Nueva desde el sitio','Nova pelo site','New from website'),
  recMonth:L('Cobrado este mes','Recebido este mês','Collected this month'),due30:L('Vence en 30 días','Vence em 30 dias','Due in 30 days'),overdue:L('Vencido','Vencido','Overdue'),
  toReceive:L('Cuentas por cobrar','Contas a receber','Accounts receivable'),received:L('Cobros recibidos','Recebimentos','Payments received'),
  daysLate:L('días de atraso','dias de atraso','days late'),daysLeft:L('días','dias','days'),today:L('hoy','hoje','today'),
  method:{pix:'Pix',boleto:'Boleto',card:L('Tarjeta','Cartão','Card'),transfer:L('Transferencia','Transferência','Transfer')},
  tabs:{stand:L('Stands','Estandes','Stands'),work:L('Talleres','Oficinas','Workshops'),event:L('Eventos','Eventos','Events'),food:L('Gastronomía','Alimentação','Food')},
  allSec:L('Todos los sectores','Todos os setores','All sectors'),allSt:L('Todos los estados','Todos os status','All statuses'),
  st:{livre:L('Libre','Livre','Available'),reservado:L('Reservado','Reservado','Reserved'),vendido:L('Vendido','Vendido','Sold')},
  secPrices:L('Precio por m² de cada sector','Preço por m² de cada setor','Price per m² by sector'),
  secPricesS:L('El total de cada stand se calcula con su área por este valor.','O total de cada estande é calculado pela área vezes este valor.','Each stand total is its area times this value.'),
  offPrices:L('Talleres, eventos y gastronomía','Oficinas, eventos e alimentação','Workshops, events and food'),
  save:L('Guardar','Salvar','Save'),saved:L('Guardado','Salvo','Saved'),standsN:L('stands','estandes','stands'),
  dTitle:L('Venta','Venda','Sale'),dInfo:L('Datos','Dados','Details'),dPays:L('Pagos','Pagamentos','Payments'),noPays:L('Todavía no hay pagos.','Ainda não há pagamentos.','No payments yet.'),
  msg:L('Mensaje','Mensagem','Message'),created:L('Creada','Criada','Created'),
  addPay:L('Registrar pago','Registrar pagamento','Record payment'),amount:L('Monto','Valor','Amount'),
  confirm:L('Pasar a contrato','Converter em contrato','Convert to contract'),cancelDeal:L('Cancelar venta','Cancelar venda','Cancel sale'),
  reopen:L('Reactivar como reserva','Reativar como reserva','Reopen as reservation'),sure:L('¿Seguro? Esto libera el espacio en el mapa.','Tem certeza? Isso libera o espaço no mapa.','Are you sure? This frees the space on the map.'),
  yesCancel:L('Sí, cancelar','Sim, cancelar','Yes, cancel'),close:L('Cerrar','Fechar','Close'),
  takenErr:L('El espacio ya tiene otra venta activa.','O espaço já tem outra venda ativa.','The space already has another active sale.'),
  err:L('No se pudo guardar. Probá de nuevo.','Não foi possível salvar. Tente de novo.','Could not save. Please try again.'),
  resetT:L('Reiniciar la demo','Reiniciar a demo','Reset the demo'),
  resetTx:L('Vuelve las ventas, cobros, precios y el mapa al estado inicial de la demo. Se borran las ventas hechas desde el sitio.','Volta vendas, recebimentos, preços e o mapa ao estado inicial da demo. As vendas feitas pelo site são apagadas.','Puts sales, payments, prices and the map back to the demo start. Sales made on the site are deleted.'),
  resetBtn:L('Reiniciar','Reiniciar','Reset'),resetSure:L('Sí, borrar y reiniciar','Sim, apagar e reiniciar','Yes, delete and reset'),resetDone:L('Demo reiniciada','Demo reiniciada','Demo reset'),
  demoNote:L('Demo: empresas, montos y pagos son ficticios.','Demo: empresas, valores e pagamentos são fictícios.','Demo: companies, amounts and payments are fictitious.'),
  account:L('Cuenta','Conta','Account'),signedAs:L('Sesión iniciada como','Conectado como','Signed in as'),
  loading:L('Cargando…','Carregando…','Loading…'),sessionOut:L('La sesión venció. Entrá de nuevo.','A sessão expirou. Entre de novo.','Session expired. Please sign in again.'),
  kinds:{stand:L('Stands','Estandes','Stands'),work:L('Talleres','Oficinas','Workshops'),event:L('Eventos','Eventos','Events'),food:L('Gastronomía','Alimentação','Food')},
  clientsN:L('clientes','clientes','customers'),wk:L('Sem.','Sem.','Wk')
};
const ICON={
  resumo:'<path d="M4 13h6V4H4zM14 20h6V4h-6zM4 20h6v-4H4z"/>',vendas:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  cobrancas:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',clientes:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.2 2.6 3.5 5.5"/>',
  espacos:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
  precos:'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',config:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  mais:'<circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const PAGES=['resumo','vendas','cobrancas','clientes','espacos','precos','config'];
const TABBAR=['resumo','vendas','cobrancas','espacos','mais'];
const KCOL={stand:'#0A5638',work:'#8A3FF2',event:'#F01F9A',food:'#FDC300'};
const SCOL={livre:'#C6F032',reservado:'#FDC300',vendido:'#0A5638'};

let tok=localStorage.getItem('expoBr27Tok')||null;
let D={deals:[],payments:[],now:new Date().toISOString()},loaded=false;
const st={page:(location.hash.slice(1)||'resumo'),fStage:'all',fPay:'all',q:'',lim:40,cq:'',plim:40,espTab:'stand',espSec:'all',espSt:'all',espQ:'',espLim:60,resetArm:false};
if(!PAGES.includes(st.page)&&st.page!=='mais')st.page='resumo';

/* ---------- cálculos ---------- */
const DAY=864e5;
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
let DEALS=[],PAYS=[];
function derive(){
  const paid={},byDeal={};
  D.payments.forEach(p=>{p.amount=+p.amount;paid[p.deal_id]=(paid[p.deal_id]||0)+p.amount;(byDeal[p.deal_id]=byDeal[p.deal_id]||[]).push(p)});
  const t0=today();
  DEALS=D.deals.map(d=>{const total=+d.total,pd=paid[d.id]||0,bal=Math.max(0,total-pd);
    const due=d.due_date?new Date(d.due_date+'T12:00:00'):null;
    let pay='na';
    if(d.stage==='contrato'||d.stage==='reserva'){pay=pd>=total&&total>0?'pago':(due&&due<t0&&bal>0?'vencido':pd>0?'sinal':'pendente')}
    return {...d,total,paid:pd,bal,due,pay,no:'CT-27-'+String(d.id).padStart(4,'0'),pays:(byDeal[d.id]||[]).sort((a,b)=>new Date(a.paid_at)-new Date(b.paid_at)),
      label:X.title(d.item_id),where:X.where(d.item_id),kind:X.kindOf(d.item_id)||d.item_kind}});
  const dmap=Object.fromEntries(DEALS.map(d=>[d.id,d]));
  PAYS=D.payments.map(p=>({...p,deal:dmap[p.deal_id],rec:'REC-'+String(p.id).padStart(5,'0')}));
}
const active=d=>d.stage==='contrato'||d.stage==='reserva';

/* ---------- utilidades ---------- */
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)}
const payBadge=p=>`<span class="tag p-${p}">${esc(T(A.pay[p]))}</span>`;
const stageBadge=s=>`<span class="tag s-${s}">${esc(T(A.stage[s]))}</span>`;
const stBadge=s=>`<span class="tag i-${s}">${esc(T(A.st[s]))}</span>`;
const mth=m=>esc(T(A.method[m]||m||'—'));
function card(title,body,extra){return `<section class="panel${extra&&extra.cls?' '+extra.cls:''}">${title?`<header class="phead"><h2>${esc(title)}</h2>${extra&&extra.right||''}</header>`:''}${body}</section>`}
function table(cols,rows,opts){opts=opts||{};
  if(!rows.length)return `<p class="empty">${esc(T(A.none))}</p>`;
  return `<div class="tw"><table class="tbl${opts.click?' click':''}"><thead><tr>${cols.map(c=>`<th${c.r?' class="r"':''}>${esc(c.h)}</th>`).join('')}</tr></thead><tbody>`+
   rows.map(r=>`<tr${r._attr||''}>${cols.map((c,i)=>`<td data-l="${esc(c.h)}"${c.r?' class="r"':''}>${r[i]}</td>`).join('')}</tr>`).join('')+'</tbody></table></div>'}
async function xlsx(name,head,rows){
  const aoa=[head,...rows];
  try{
    if(!window.XLSX)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
    const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=head.map((h,i)=>({wch:Math.min(40,Math.max(String(h).length,...rows.slice(0,200).map(r=>String(r[i]??'').length))+2)}));
    const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,name.slice(0,30));XLSX.writeFile(wb,`expo-brasil-2027-${name}.xlsx`);
  }catch(e){
    const csv='﻿'+aoa.map(r=>r.map(v=>{v=v==null?'':String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(';')).join('\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=`expo-brasil-2027-${name}.csv`;a.click();
  }
}
const ymd=d=>d?new Date(d).toISOString().slice(0,10):'';

/* ---------- gráficos ---------- */
function weekChart(){
  const t0=today(),start=new Date(t0-((t0.getDay()+6)%7)*DAY),W=12,wk=[];
  for(let i=W-1;i>=0;i--){const a=new Date(+start-i*7*DAY);wk.push({a,b:new Date(+a+7*DAY),s:0,c:0})}
  DEALS.filter(d=>d.stage==='contrato').forEach(d=>{const t=new Date(d.created_at);const w=wk.find(w=>t>=w.a&&t<w.b);if(w)w.s+=d.total});
  PAYS.forEach(p=>{const t=new Date(p.paid_at);const w=wk.find(w=>t>=w.a&&t<w.b);if(w)w.c+=p.amount});
  const max=Math.max(1,...wk.map(w=>Math.max(w.s,w.c))),H=220,PADL=64,PADB=34,Wd=720,bw=(Wd-PADL-10)/W;
  const nice=v=>{const p=Math.pow(10,Math.floor(Math.log10(v)));return Math.ceil(v/p)*p};const top=nice(max);
  let g='';for(let k=0;k<=4;k++){const y=10+(H-PADB-10)*(1-k/4);g+=`<line x1="${PADL}" x2="${Wd}" y1="${y}" y2="${y}" class="gl"/><text x="${PADL-8}" y="${y}" class="ax" text-anchor="end" dominant-baseline="middle">${esc(brlK(top*k/4).replace('R$ ',''))}</text>`}
  wk.forEach((w,i)=>{const x=PADL+i*bw+bw*.14,b=bw*.34,hs=(H-PADB-10)*w.s/top,hc=(H-PADB-10)*w.c/top,base=H-PADB;
    g+=`<rect x="${x}" y="${base-hs}" width="${b}" height="${hs}" rx="3" class="bs"><title>${esc(T(A.sales))}: ${brl(w.s)}</title></rect><rect x="${x+b+2}" y="${base-hc}" width="${b}" height="${hc}" rx="3" class="bc"><title>${esc(T(A.coll))}: ${brl(w.c)}</title></rect>`;
    if(i%2===W%2||W<=8)g+=`<text x="${x+b}" y="${H-12}" class="ax" text-anchor="middle">${esc(dfmt(w.a,{day:'2-digit',month:'2-digit'}))}</text>`});
  return `<div class="legend"><span><i class="lg-s"></i>${esc(T(A.sales))}</span><span><i class="lg-c"></i>${esc(T(A.coll))}</span></div><svg viewBox="0 0 ${Wd} ${H}" class="chart" role="img" aria-label="${esc(T(A.chWeek))}">${g}</svg>`}
function hbars(rows){const max=Math.max(1,...rows.map(r=>r.v));
  return `<ul class="hb">${rows.map(r=>`<li><div class="hbl"><span><i style="background:${r.c}"></i>${esc(r.n)}</span><b>${esc(r.t||brl(r.v))}</b></div><div class="hbt"><span style="width:${r.v/max*100}%;background:${r.c}"></span></div></li>`).join('')}</ul>`}
function occBars(){
  return `<div class="legend"><span><i style="background:${SCOL.vendido}"></i>${esc(T(A.st.vendido))}</span><span><i style="background:${SCOL.reservado}"></i>${esc(T(A.st.reservado))}</span><span><i style="background:${SCOL.livre}"></i>${esc(T(A.st.livre))}</span></div>`+
  `<ul class="ob">${STAND_SECS.map(k=>{const a=X.E.stands.filter(s=>s.sec===k),n=a.length,c={livre:0,reservado:0,vendido:0};a.forEach(s=>c[X.stOf(s.id)]++);
    return `<li><div class="hbl"><span>${esc(T(CATS[k].n))}</span><b>${Math.round(c.vendido/n*100)}%</b></div><div class="obt">${['vendido','reservado','livre'].map(s=>`<span style="width:${c[s]/n*100}%;background:${SCOL[s]}" title="${esc(T(A.st[s]))}: ${c[s]}"></span>`).join('')}</div></li>`}).join('')}</ul>`}
function donut(parts){const tot=parts.reduce((a,p)=>a+p.v,0)||1;let acc=0;const R=52,C=2*Math.PI*R;
  const arcs=parts.map(p=>{const len=p.v/tot*C,o=`<circle r="${R}" cx="70" cy="70" fill="none" stroke="${p.c}" stroke-width="22" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-acc}" transform="rotate(-90 70 70)"><title>${esc(p.n)}: ${brl(p.v)}</title></circle>`;acc+=len;return o}).join('');
  return `<div class="donut"><svg viewBox="0 0 140 140" role="img">${arcs}<text x="70" y="66" text-anchor="middle" class="dn1">${esc(brlK(tot))}</text><text x="70" y="84" text-anchor="middle" class="dn2">${esc(T(A.kSold))}</text></svg><ul>${parts.map(p=>`<li><i style="background:${p.c}"></i><span>${esc(p.n)}</span><b>${Math.round(p.v/tot*100)}%</b></li>`).join('')}</ul></div>`}

/* ---------- páginas ---------- */
function pResumo(){
  const con=DEALS.filter(d=>d.stage==='contrato'),res=DEALS.filter(d=>d.stage==='reserva');
  const sold=con.reduce((a,d)=>a+d.total,0),paid=PAYS.filter(p=>p.deal&&active(p.deal)).reduce((a,p)=>a+p.amount,0),open=con.reduce((a,d)=>a+d.bal,0),over=DEALS.filter(d=>d.pay==='vencido').reduce((a,d)=>a+d.bal,0);
  const m2all=X.E.stands.reduce((a,s)=>a+((ITEMS[s.id]||{}).m2||0),0),m2sold=X.E.stands.filter(s=>X.stOf(s.id)==='vendido').reduce((a,s)=>a+((ITEMS[s.id]||{}).m2||0),0);
  const kpi=(l,v,s,cls)=>`<div class="kpi${cls?' '+cls:''}"><span>${esc(l)}</span><b>${v}</b><small>${s}</small></div>`;
  let h=`<div class="kpis">`+
    kpi(T(A.kSold),brl(sold),`${con.length} ${esc(T(A.kSoldS))}`)+
    kpi(T(A.kPaid),brl(paid),`${Math.round(paid/(sold||1)*100)}% ${esc(T(A.kPaidS))}`)+
    kpi(T(A.kOpen),brl(open),`<em class="red">${brl(over)} ${esc(T(A.kOver))}</em>`)+
    kpi(T(A.kOcc),Math.round(m2sold/(m2all||1)*100)+'%',`${nf(m2sold)} / ${nf(m2all)} m² · ${esc(T(A.kOccS))}`)+
    kpi(T(A.kRes),String(res.length),`${brl(res.reduce((a,d)=>a+d.total,0))} ${esc(T(A.kResS))}`)+`</div>`;
  h+=`<div class="grid2">`+card(T(A.chWeek),weekChart(),{cls:'span2',right:`<span class="muted">${esc(T(A.chWeekS))}</span>`});
  const bySec=STAND_SECS.map(k=>({n:T(CATS[k].n),c:CATS[k].c,v:con.filter(d=>SBY[d.item_id]&&SBY[d.item_id].sec===k).reduce((a,d)=>a+d.total,0)})).sort((a,b)=>b.v-a.v);
  h+=card(T(A.chSec),hbars(bySec))+card(T(A.chOcc),occBars());
  const mix=['stand','work','event','food'].map(k=>({n:T(A.kinds[k]),c:KCOL[k],v:con.filter(d=>d.kind===k).reduce((a,d)=>a+d.total,0)}));
  h+=card(T(A.chMix),donut(mix));
  const t0=today();
  const due=DEALS.filter(d=>active(d)&&d.bal>0&&d.due).sort((a,b)=>a.due-b.due).slice(0,6);
  h+=card(T(A.nextDue),`<ul class="mini">${due.map(d=>{const dd=Math.round((d.due-t0)/DAY);return `<li data-deal="${d.id}"><div><b>${esc(d.company)}</b><span>${esc(d.label)}</span></div><div class="r"><b>${brl(d.bal)}</b><span class="${dd<0?'red':''}">${dd<0?`${-dd} ${esc(T(A.daysLate))}`:dd===0?esc(T(A.today)):esc(dfmt(d.due))}</span></div></li>`}).join('')}</ul>`,{right:`<button class="lnk" data-page="cobrancas">${esc(T(A.seeAll))}</button>`});
  const last=DEALS.filter(d=>d.stage!=='cancelado').slice(0,6);
  h+=card(T(A.lastSales),`<ul class="mini">${last.map(d=>`<li data-deal="${d.id}"><div><b>${esc(d.company)}${d.source==='web'?` <span class="tag t-web">${esc(T(A.web))}</span>`:''}</b><span>${esc(d.label)} · ${esc(dfmt(d.created_at))}</span></div><div class="r"><b>${brl(d.total)}</b>${stageBadge(d.stage)}</div></li>`).join('')}</ul>`,{right:`<button class="lnk" data-page="vendas">${esc(T(A.seeAll))}</button>`});
  h+=`</div><p class="foot muted">${esc(T(A.demoNote))}</p>`;
  return h}

function filteredDeals(){const q=st.q.trim().toLowerCase();
  return DEALS.filter(d=>(st.fStage==='all'||d.stage===st.fStage)&&(st.fPay==='all'||d.pay===st.fPay)&&
    (!q||[d.company,d.contact,d.label,d.no,d.email].join(' ').toLowerCase().includes(q)))}
function pVendas(){
  const list=filteredDeals(),show=list.slice(0,st.lim);
  const cnt=s=>DEALS.filter(d=>s==='all'||d.stage===s).length;
  let h=`<div class="toolbar"><div class="seg">${['all','reserva','contrato','espera','cancelado'].map(s=>`<button type="button" class="${st.fStage===s?'on':''}" data-fstage="${s}">${esc(s==='all'?T(A.fAll):T(A.stage[s]))} <span>${cnt(s)}</span></button>`).join('')}</div>`+
    `<div class="tools"><select class="inp sel-sm" id="fPay"><option value="all">${esc(T(A.cPay))}: ${esc(T(A.fAll))}</option>${['pago','sinal','pendente','vencido'].map(p=>`<option value="${p}"${st.fPay===p?' selected':''}>${esc(T(A.pay[p]))}</option>`).join('')}</select>`+
    `<input type="search" class="inp" id="dq" placeholder="${esc(T(A.search))}" value="${esc(st.q)}"><button type="button" class="btn btn-ghost" data-xls="vendas">${esc(T(A.excel))}</button></div></div>`;
  const cols=[{h:T(A.cNo)},{h:T(A.cDate)},{h:T(A.cClient)},{h:T(A.cSpace)},{h:T(A.cTotal),r:1},{h:T(A.cPaid),r:1},{h:T(A.cBal),r:1},{h:T(A.cPay)},{h:T(A.cDue)},{h:T(A.cStage)}];
  const rows=show.map(d=>Object.assign([`<span class="mono">${d.no}</span>`,esc(dfmt(d.created_at)),`<b>${esc(d.company)}</b>${d.source==='web'?` <span class="tag t-web">${esc(T(A.web))}</span>`:''}`,esc(d.label),brl(d.total),brl(d.paid),`<b>${brl(d.bal)}</b>`,payBadge(d.pay),esc(dfmt(d.due_date)),stageBadge(d.stage)],{_attr:` data-deal="${d.id}" tabindex="0"`}));
  h+=card('',`<p class="count muted">${list.length} ${esc(T(A.rows))} · ${brl(list.reduce((a,d)=>a+d.total,0))}</p>`+table(cols,rows,{click:1})+(list.length>st.lim?`<button class="btn btn-ghost more" data-more="lim">${esc(T(A.more))}</button>`:''));
  return h}

function pCobrancas(){
  const t0=today(),mon=new Date(t0.getFullYear(),t0.getMonth(),1);
  const recM=PAYS.filter(p=>new Date(p.paid_at)>=mon).reduce((a,p)=>a+p.amount,0);
  const openD=DEALS.filter(d=>active(d)&&d.bal>0);
  const d30=openD.filter(d=>d.due&&d.due>=t0&&d.due<=new Date(+t0+30*DAY)).reduce((a,d)=>a+d.bal,0),ov=openD.filter(d=>d.pay==='vencido').reduce((a,d)=>a+d.bal,0);
  let h=`<div class="kpis k3"><div class="kpi"><span>${esc(T(A.recMonth))}</span><b>${brl(recM)}</b></div><div class="kpi"><span>${esc(T(A.due30))}</span><b>${brl(d30)}</b></div><div class="kpi warn"><span>${esc(T(A.overdue))}</span><b>${brl(ov)}</b></div></div>`;
  const ar=openD.sort((a,b)=>(a.due||0)-(b.due||0));
  const c1=[{h:T(A.cDue)},{h:T(A.cClient)},{h:T(A.cNo)},{h:T(A.cTotal),r:1},{h:T(A.cPaid),r:1},{h:T(A.cBal),r:1},{h:T(A.cPay)}];
  h+=card(T(A.toReceive),table(c1,ar.slice(0,st.lim).map(d=>{const dd=d.due?Math.round((d.due-t0)/DAY):null;return Object.assign([`<span class="${dd<0?'red':''}">${esc(dfmt(d.due_date))}${dd<0?` · ${-dd} ${esc(T(A.daysLate))}`:''}</span>`,`<b>${esc(d.company)}</b>`,`<span class="mono">${d.no}</span>`,brl(d.total),brl(d.paid),`<b>${brl(d.bal)}</b>`,payBadge(d.pay)],{_attr:` data-deal="${d.id}" tabindex="0"`})}),{click:1})+
    (ar.length>st.lim?`<button class="btn btn-ghost more" data-more="lim">${esc(T(A.more))}</button>`:''),{right:`<button type="button" class="btn btn-ghost btn-sm" data-xls="areceber">${esc(T(A.excel))}</button>`});
  const c2=[{h:T(A.cReceipt)},{h:T(A.cDate)},{h:T(A.cClient)},{h:T(A.cNo)},{h:T(A.cMethod)},{h:T(A.amount),r:1}];
  h+=card(T(A.received),table(c2,PAYS.slice(0,st.plim).map(p=>Object.assign([`<span class="mono">${p.rec}</span>`,esc(dfmt(p.paid_at)),`<b>${esc(p.deal?p.deal.company:'')}</b>`,`<span class="mono">${p.deal?p.deal.no:''}</span>`,mth(p.method),`<b>${brl(p.amount)}</b>`],{_attr:p.deal?` data-deal="${p.deal.id}" tabindex="0"`:''})),{click:1})+
    (PAYS.length>st.plim?`<button class="btn btn-ghost more" data-more="plim">${esc(T(A.more))}</button>`:''),{right:`<button type="button" class="btn btn-ghost btn-sm" data-xls="recebimentos">${esc(T(A.excel))}</button>`});
  return h}

function clients(){const m={};DEALS.filter(active).forEach(d=>{const k=d.company||'—';const c=m[k]=m[k]||{n:k,contact:d.contact,email:d.email,phone:d.phone,n2:0,total:0,paid:0,bal:0,over:0};
  c.n2++;c.total+=d.total;c.paid+=d.paid;c.bal+=d.bal;if(d.pay==='vencido')c.over+=d.bal});return Object.values(m).sort((a,b)=>b.total-a.total)}
function pClientes(){const q=st.cq.trim().toLowerCase(),all=clients(),list=all.filter(c=>!q||[c.n,c.contact,c.email].join(' ').toLowerCase().includes(q));
  const cols=[{h:T(A.cClient)},{h:T(A.cContact)},{h:T(A.cEmail)},{h:T(A.cPhone)},{h:T(A.cSpaces),r:1},{h:T(A.cTotal),r:1},{h:T(A.cPaid),r:1},{h:T(A.cBal),r:1}];
  return `<div class="toolbar"><p class="muted">${all.length} ${esc(T(A.clientsN))}</p><div class="tools"><input type="search" class="inp" id="cq" placeholder="${esc(T(A.search))}" value="${esc(st.cq)}"><button type="button" class="btn btn-ghost" data-xls="clientes">${esc(T(A.excel))}</button></div></div>`+
    card('',table(cols,list.map(c=>[`<b>${esc(c.n)}</b>`,esc(c.contact||''),esc(c.email||''),esc(c.phone||''),String(c.n2),brl(c.total),brl(c.paid),`<b class="${c.over?'red':''}">${brl(c.bal)}</b>`])))}

function espItems(){
  const k=st.espTab,q=st.espQ.trim().toLowerCase();
  const ids=k==='stand'?X.E.stands.filter(s=>st.espSec==='all'||s.sec===st.espSec).map(s=>s.id):OFFERS.filter(o=>o.kind===k).map(o=>o.id);
  return ids.filter(id=>(st.espSt==='all'||X.stOf(id)===st.espSt)&&(!q||(X.title(id)+' '+X.where(id)).toLowerCase().includes(q)))}
function pEspacos(){
  const ids=espItems(),k=st.espTab;
  let h=`<div class="toolbar"><div class="seg">${['stand','work','event','food'].map(t=>`<button type="button" class="${k===t?'on':''}" data-esp="${t}">${esc(T(A.tabs[t]))}</button>`).join('')}</div>`+
    `<div class="tools">${k==='stand'?`<select class="inp sel-sm" id="espSec"><option value="all">${esc(T(A.allSec))}</option>${STAND_SECS.map(s=>`<option value="${s}"${st.espSec===s?' selected':''}>${esc(T(CATS[s].n))}</option>`).join('')}</select>`:''}`+
    `<select class="inp sel-sm" id="espSt"><option value="all">${esc(T(A.allSt))}</option>${['livre','reservado','vendido'].map(s=>`<option value="${s}"${st.espSt===s?' selected':''}>${esc(T(A.st[s]))}</option>`).join('')}</select>`+
    `<input type="search" class="inp" id="espQ" placeholder="${esc(T(A.search))}" value="${esc(st.espQ)}"><button type="button" class="btn btn-ghost" data-xls="espacos">${esc(T(A.excel))}</button></div></div>`;
  const sel=id=>`<select class="inp sel-sm stsel i-${X.stOf(id)}" data-setst="${id}">${['livre','reservado','vendido'].map(s=>`<option value="${s}"${X.stOf(id)===s?' selected':''}>${esc(T(A.st[s]))}</option>`).join('')}</select>`;
  const show=ids.slice(0,st.espLim);
  const cols=k==='stand'?[{h:T(A.cSpace)},{h:T(A.cSector)},{h:T(A.cArea),r:1},{h:T(A.cTotal),r:1},{h:T(A.cStatus)}]:[{h:T(A.cSpace)},{h:T(A.cSector)},{h:T(A.cPrice),r:1},{h:T(A.cStatus)}];
  const rows=show.map(id=>{const i=X.info(id)||{};return k==='stand'?[`<b>${esc(X.title(id))}</b>`,esc(T(CATS[SBY[id].sec].n)),`${nf(i.m2)} m²`,brl(i.total),sel(id)]:[`<b>${esc(X.title(id))}</b>`,esc(X.where(id)),brl(i.total),sel(id)]});
  const c={livre:0,reservado:0,vendido:0};ids.forEach(id=>c[X.stOf(id)]++);
  h+=card('',`<p class="count muted">${ids.length} · ${['livre','reservado','vendido'].map(s=>`${esc(T(A.st[s]))} ${c[s]}`).join(' · ')}</p>`+table(cols,rows)+(ids.length>st.espLim?`<button class="btn btn-ghost more" data-more="espLim">${esc(T(A.more))}</button>`:''));
  return h}

function pPrecos(){
  const sec=STAND_SECS.map(k=>{const n=X.E.stands.filter(s=>s.sec===k).length;return `<li><div><i style="background:${CATS[k].c}"></i><span><b>${esc(T(CATS[k].n))}</b><small>${n} ${esc(T(A.standsN))}</small></span></div><form class="pform" data-price="sec-${k}"><span class="pre">R$</span><input class="inp" inputmode="numeric" value="${X.secPrice(k)}" aria-label="${esc(T(CATS[k].n))}"><span class="suf">/ m²</span><button class="btn btn-primary btn-sm">${esc(T(A.save))}</button></form></li>`}).join('');
  const grp=k=>OFFERS.filter(o=>o.kind===k).map(o=>`<li><div><span><b>${esc(X.title(o.id))}</b><small>${esc(X.where(o.id))}</small></span></div><form class="pform" data-price="${o.id}"><span class="pre">R$</span><input class="inp" inputmode="numeric" value="${(ITEMS[o.id]||{}).price||0}" aria-label="${esc(X.title(o.id))}"><button class="btn btn-primary btn-sm">${esc(T(A.save))}</button></form></li>`).join('');
  return card(T(A.secPrices),`<p class="muted pad">${esc(T(A.secPricesS))}</p><ul class="plist">${sec}</ul>`)+
    `<div class="grid2">${['work','event','food'].map(k=>card(T(A.tabs[k]),`<ul class="plist">${grp(k)}</ul>`)).join('')}</div>`}

function pConfig(){
  return `<div class="grid2">`+card(T(A.account),`<p class="pad">${esc(T(A.signedAs))} <b>expo</b></p><div class="pad"><button type="button" class="btn btn-ghost" id="logout2">${esc(T(A.logout))}</button></div>`)+
   card(T(A.resetT),`<p class="pad">${esc(T(A.resetTx))}</p><div class="pad">${st.resetArm?`<button type="button" class="btn btn-danger" data-reset="2">${esc(T(A.resetSure))}</button> <button type="button" class="btn btn-ghost" data-reset="0">${esc(T(A.close))}</button>`:`<button type="button" class="btn btn-ghost" data-reset="1">${esc(T(A.resetBtn))}</button>`}</div>`)+`</div><p class="foot muted">${esc(T(A.demoNote))}</p>`}

function pMais(){return `<ul class="morelist">${['clientes','precos','config'].map(p=>`<li><button type="button" data-page="${p}">${ic(p)}<span>${esc(T(A.pages[p]))}</span><b>›</b></button></li>`).join('')}</ul>`}

/* ---------- ficha da venda ---------- */
let openDeal=null;
function dealDialog(id){
  const d=DEALS.find(x=>x.id===+id);if(!d)return;openDeal=d.id;
  const pays=d.pays.length?`<ul class="mini">${d.pays.map(p=>`<li><div><b>${esc(dfmt(p.paid_at))}</b><span>${mth(p.method)} · REC-${String(p.id).padStart(5,'0')}</span></div><div class="r"><b>${brl(p.amount)}</b></div></li>`).join('')}</ul>`:`<p class="muted">${esc(T(A.noPays))}</p>`;
  const canPay=active(d)&&d.bal>0;
  $('dialog').innerHTML=`<button type="button" class="x" data-close aria-label="${esc(T(A.close))}">×</button>`+
   `<p class="muted mono">${d.no}</p><h2>${esc(d.company)}</h2><p class="muted">${esc(d.label)} · ${esc(d.where)}</p>`+
   `<div class="tags">${stageBadge(d.stage)} ${d.pay!=='na'?payBadge(d.pay):''}</div>`+
   `<div class="dsum"><div><span>${esc(T(A.cTotal))}</span><b>${brl(d.total)}</b></div><div><span>${esc(T(A.cPaid))}</span><b>${brl(d.paid)}</b></div><div><span>${esc(T(A.cBal))}</span><b class="${d.pay==='vencido'?'red':''}">${brl(d.bal)}</b></div></div>`+
   `<h3>${esc(T(A.dInfo))}</h3><dl class="dl"><dt>${esc(T(A.cContact))}</dt><dd>${esc(d.contact||'—')}</dd><dt>${esc(T(A.cEmail))}</dt><dd>${esc(d.email||'—')}</dd><dt>${esc(T(A.cPhone))}</dt><dd>${esc(d.phone||'—')}</dd>`+
   `<dt>${esc(T(A.created))}</dt><dd>${esc(dfmt(d.created_at))}</dd><dt>${esc(T(A.cDue))}</dt><dd>${esc(dfmt(d.due_date)||'—')}</dd>${d.message?`<dt>${esc(T(A.msg))}</dt><dd>${esc(d.message)}</dd>`:''}</dl>`+
   `<h3>${esc(T(A.dPays))}</h3>${pays}`+
   (canPay?`<form class="payform" id="payForm"><h3>${esc(T(A.addPay))}</h3><div class="row"><label>${esc(T(A.amount))}<input class="inp" name="amt" inputmode="decimal" value="${Math.round(d.bal)}"></label><label>${esc(T(A.cMethod))}<select class="inp" name="m">${['pix','boleto','transfer','card'].map(m=>`<option value="${m}">${mth(m)}</option>`).join('')}</select></label></div><button class="btn btn-primary">${esc(T(A.addPay))}</button></form>`:'')+
   `<div class="dacts">${d.stage==='reserva'?`<button type="button" class="btn btn-ghost" data-stage="contrato">${esc(T(A.confirm))}</button>`:''}`+
   (d.stage==='espera'||d.stage==='cancelado'?`<button type="button" class="btn btn-ghost" data-stage="reserva">${esc(T(A.reopen))}</button>`:'')+
   (d.stage!=='cancelado'?`<button type="button" class="btn btn-danger-ghost" data-stage="cancelado">${esc(T(A.cancelDeal))}</button>`:'')+`</div><p class="err" id="dErr" hidden></p>`;
  $('modal').hidden=false;document.body.classList.add('lock');
  const f=$('payForm');if(f)f.onsubmit=async e=>{e.preventDefault();const amt=parseFloat(String(f.elements.amt.value).replace(/\./g,'').replace(',','.'));if(!(amt>0))return;
    await act(()=>X.rpc('expo_br27_add_payment',{tok,p_deal:d.id,p_amount:amt,p_method:f.elements.m.value}))}}
let cancelArm=false;
async function act(fn){const er=$('dErr');if(er)er.hidden=true;
  try{await fn();await load();X.pull().catch(()=>{});toast(T(A.saved));if(openDeal)dealDialog(openDeal)}
  catch(e){console.warn(e);if(String(e.message||e).includes('unauthorized'))return expired();if(er){er.textContent=T(String(e.message||'').includes('taken')?A.takenErr:A.err);er.hidden=false}}}
function closeModal(){$('modal').hidden=true;document.body.classList.remove('lock');openDeal=null;cancelArm=false}

/* ---------- moldura ---------- */
function renderFrame(){
  $('sbSub').textContent=T(A.sbSub);$('openSite').textContent=T(A.openSite);$('logout').textContent=T(A.logout);
  $('sideNav').innerHTML=PAGES.map(p=>`<button type="button" class="${st.page===p?'on':''}" data-page="${p}">${ic(p)}<span>${esc(T(A.pages[p]))}</span></button>`).join('');
  const inMais=['clientes','precos','config','mais'].includes(st.page);
  $('tabBar').innerHTML=TABBAR.map(p=>`<button type="button" class="${st.page===p||(p==='mais'&&inMais)?'on':''}" data-page="${p}">${ic(p)}<span>${esc(T(A.pages[p]))}</span></button>`).join('');
  $('lang').innerHTML=X.LANGS.map(([k,n])=>`<option value="${k}"${k===X.lang?' selected':''}>${n}</option>`).join('');
  $('liveDot').className='livedot'+(X.live?' on':'');$('liveTx').textContent=T(X.live?A.live:A.offline);
  $('pageTitle').textContent=T(A.pages[st.page]);
}
function render(){if($('app').hidden)return;renderFrame();
  if(!loaded){$('content').innerHTML=`<p class="muted pad">${esc(T(A.loading))}</p>`;return}
  const f={resumo:pResumo,vendas:pVendas,cobrancas:pCobrancas,clientes:pClientes,espacos:pEspacos,precos:pPrecos,config:pConfig,mais:pMais}[st.page];
  const ae=document.activeElement,aid=ae&&ae.id,pos=ae&&ae.selectionStart;
  $('content').innerHTML=f();
  if(aid&&$(aid)&&$(aid).tagName==='INPUT'){$(aid).focus();try{$(aid).setSelectionRange(pos,pos)}catch(e){}}
}
function go(p){st.page=p;st.lim=40;st.plim=40;st.espLim=60;st.resetArm=false;history.replaceState(null,'','#'+p);render();$('content').scrollTop=0;window.scrollTo(0,0)}

/* ---------- sessão ---------- */
function showLogin(msg){$('app').hidden=true;$('login').hidden=false;
  $('lgTitle').textContent=T(A.lgTitle);$('lgSub').textContent=T(A.lgSub);$('lgUser').textContent=T(A.user);$('lgPass').textContent=T(A.pass);$('lgBtn').textContent=T(A.enter);$('lgBack').textContent=T(A.back);
  $('lgLang').innerHTML=X.LANGS.map(([k,n])=>`<option value="${k}"${k===X.lang?' selected':''}>${n}</option>`).join('');
  if(msg){$('lgErr').textContent=msg;$('lgErr').hidden=false}}
function expired(){tok=null;localStorage.removeItem('expoBr27Tok');closeModal();showLogin(T(A.sessionOut))}
async function load(){if(!tok)return;
  const r=await X.rpc('expo_br27_admin_data',{tok});D=r;derive();loaded=true}
async function enter(){$('login').hidden=true;$('app').hidden=false;render();
  try{await load();render()}catch(e){if(String(e.message||e).includes('unauthorized'))return expired();console.warn(e);render()}}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;$('lgErr').hidden=true;$('lgBtn').disabled=true;
  try{const t=await X.rpc('expo_br27_login',{u:f.elements.u.value,p:f.elements.p.value});if(!t){$('lgErr').textContent=T(A.badLogin);$('lgErr').hidden=false;return}
    tok=t;localStorage.setItem('expoBr27Tok',t);f.elements.p.value='';enter()}
  catch(ex){$('lgErr').textContent=T(A.err);$('lgErr').hidden=false}finally{$('lgBtn').disabled=false}});
$('lgLang').addEventListener('change',e=>{X.setLang(e.target.value);showLogin()});
async function logout(){try{if(tok)await X.rpc('expo_br27_logout',{tok})}catch(e){}tok=null;localStorage.removeItem('expoBr27Tok');showLogin()}

/* ---------- eventos ---------- */
document.addEventListener('click',async e=>{
  const b=e.target.closest('button,[data-deal]');
  if(!b){if(e.target.id==='modal')closeModal();return}
  const d=b.dataset;
  if(d.page)return go(d.page);
  if(d.close!==undefined)return closeModal();
  if(b.id==='logout'||b.id==='logout2')return logout();
  if(d.fstage){st.fStage=d.fstage;st.lim=40;return render()}
  if(d.more){st[d.more]+=d.more==='espLim'?120:60;return render()}
  if(d.esp){st.espTab=d.esp;st.espLim=60;return render()}
  if(d.xls)return exportX(d.xls);
  if(d.reset){if(d.reset==='1'){st.resetArm=true;return render()}if(d.reset==='0'){st.resetArm=false;return render()}
    try{await X.rpc('expo_br27_reset',{tok});st.resetArm=false;await load();X.pull().catch(()=>{});render();toast(T(A.resetDone))}catch(ex){if(String(ex.message||ex).includes('unauthorized'))return expired();toast(T(A.err))}return}
  if(d.stage&&openDeal){if(d.stage==='cancelado'&&!cancelArm){cancelArm=true;b.textContent=T(A.yesCancel);const er=$('dErr');er.textContent=T(A.sure);er.hidden=false;return}
    const id=openDeal;cancelArm=false;return act(()=>X.rpc('expo_br27_set_stage',{tok,p_deal:id,p_stage:d.stage}))}
  if(d.deal)return dealDialog(d.deal);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeModal();if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.deal)dealDialog(e.target.dataset.deal)});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='dq'){st.q=t.value;st.lim=40;render()}else if(t.id==='cq'){st.cq=t.value;render()}else if(t.id==='espQ'){st.espQ=t.value;st.espLim=60;render()}});
document.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='lang')return X.setLang(t.value);
  if(t.id==='fPay'){st.fPay=t.value;st.lim=40;return render()}
  if(t.id==='espSec'){st.espSec=t.value;return render()}
  if(t.id==='espSt'){st.espSt=t.value;return render()}
  if(t.dataset.setst){const id=t.dataset.setst;try{await X.rpc('expo_br27_set_item',{tok,p_item:id,p_status:t.value,p_price:null});ITEMS[id].status=t.value;toast(T(A.saved));render()}catch(ex){if(String(ex.message||ex).includes('unauthorized'))return expired();toast(T(A.err));render()}}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.dataset||!f.dataset.price)return;e.preventDefault();
  const id=f.dataset.price,v=parseFloat(String(f.querySelector('input').value).replace(/\./g,'').replace(',','.'));if(!(v>=0))return;
  try{await X.rpc('expo_br27_set_item',{tok,p_item:id,p_status:null,p_price:v});if(ITEMS[id])ITEMS[id].price=v;toast(T(A.saved));X.pull().catch(()=>{})}catch(ex){if(String(ex.message||ex).includes('unauthorized'))return expired();toast(T(A.err))}});

function exportX(k){
  if(k==='vendas'){const l=filteredDeals();return xlsx('vendas',[T(A.cNo),T(A.cDate),T(A.cClient),T(A.cContact),T(A.cEmail),T(A.cPhone),T(A.cSpace),T(A.cTotal),T(A.cPaid),T(A.cBal),T(A.cPay),T(A.cDue),T(A.cStage)],
    l.map(d=>[d.no,ymd(d.created_at),d.company,d.contact,d.email,d.phone,d.label,d.total,d.paid,d.bal,T(A.pay[d.pay]),d.due_date||'',T(A.stage[d.stage])]))}
  if(k==='areceber'){const l=DEALS.filter(d=>active(d)&&d.bal>0).sort((a,b)=>(a.due||0)-(b.due||0));return xlsx('a-receber',[T(A.cDue),T(A.cClient),T(A.cNo),T(A.cSpace),T(A.cTotal),T(A.cPaid),T(A.cBal),T(A.cPay)],l.map(d=>[d.due_date||'',d.company,d.no,d.label,d.total,d.paid,d.bal,T(A.pay[d.pay])]))}
  if(k==='recebimentos')return xlsx('recebimentos',[T(A.cReceipt),T(A.cDate),T(A.cClient),T(A.cNo),T(A.cMethod),T(A.amount)],PAYS.map(p=>[p.rec,ymd(p.paid_at),p.deal?p.deal.company:'',p.deal?p.deal.no:'',T(A.method[p.method]||p.method),p.amount]));
  if(k==='clientes')return xlsx('clientes',[T(A.cClient),T(A.cContact),T(A.cEmail),T(A.cPhone),T(A.cSpaces),T(A.cTotal),T(A.cPaid),T(A.cBal)],clients().map(c=>[c.n,c.contact,c.email,c.phone,c.n2,c.total,c.paid,c.bal]));
  if(k==='espacos')return xlsx('espacos',[T(A.cSpace),T(A.cSector),T(A.cArea),T(A.cTotal),T(A.cStatus)],espItems().map(id=>{const i=X.info(id)||{};return [X.title(id),SBY[id]?T(CATS[SBY[id].sec].n):X.where(id),i.m2||'',i.total,T(A.st[X.stOf(id)])]}));
}

/* ---------- início ---------- */
let reloadT=0;
X.onChange(()=>{if(!tok){if(!$('login').hidden)showLogin();return}clearTimeout(reloadT);reloadT=setTimeout(()=>load().then(render).catch(e=>{if(String(e.message||e).includes('unauthorized'))expired()}),400);render()});
X.connect();
setInterval(()=>{if(tok&&loaded&&document.visibilityState==='visible'&&$('modal').hidden)load().then(render).catch(()=>{})},25000);
if(tok)enter();else showLogin();
})();
