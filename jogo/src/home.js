/* ---------- LAYOUT PRINCIPAL: LINHA DO TEMPO (tela 1) + MAPA COMO ABA (tela 3) ---------- */
// Abas: Vida (linha do tempo), Mapa, Estúdio e Pessoas (abrem os apps) e Mais (o painel antigo
// com todos os apps). A barra de tempo continua embaixo.
const TABS=[{id:'vida',n:'Vida',ic:'calendar'},{id:'mapa',n:'Mapa',ic:'plane'},{id:'studio',n:'Estúdio',ic:'mic',app:1},{id:'msg',n:'Pessoas',ic:'msg',app:1},{id:'mais',n:'Painel',ic:'chart'}];
function renderHome(){
 const tab=ui.tab||'vida',cur=ui.app?(TABS.find(t=>t.app&&t.id===ui.app)||{}).id:tab;
 {$('sbDate').textContent=dTxt(S.D);$('sbMoney').textContent=money(S.money);$('sbMoney').className=S.money<0?'neg':'';
  $('home').innerHTML=tab==='mapa'?mapView():tab==='mais'?painelView():vidaView();if(tab==='mapa')geoMount()}
 $('tabs').innerHTML=TABS.map(t=>{const bd=t.app?badgeFor(t.id):0;return `<button class="press${cur===t.id?' on':''}" data-x="tab:${t.id}" ${cur===t.id?'aria-current="page"':''}>${ic(t.ic)}<span>${t.n}</span>${bd?`<i class="badge">${bd>99?'99+':bd}</i>`:''}</button>`}).join('');
 dockFit();
}
// O conteúdo sempre termina acima da barra de baixo (abas + tempo), em qualquer tela.
function dockFit(){const dk=document.querySelector('.dock');if(dk)$('phone').style.setProperty('--dk',dk.offsetHeight+'px')}
addEventListener('resize',dockFit);
// Digitando: a barra de baixo some para o campo de texto ficar visível acima do teclado.
document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))$('phone').classList.add('typing')});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches('input,textarea'))$('phone').classList.remove('typing')},60));
// Arrastar da borda esquerda para a direita volta, como no iPhone.
{let sx=null,sy=0;document.addEventListener('touchstart',e=>{const t=e.touches[0];sx=ui.app&&t.clientX<28?t.clientX:null;sy=t.clientY},{passive:true});
 document.addEventListener('touchend',e=>{if(sx===null)return;const t=e.changedTouches[0];if(t.clientX-sx>80&&Math.abs(t.clientY-sy)<60){const b=document.querySelector('[data-x="back"]');if(b)b.click()}sx=null},{passive:true})}
function tabAct(id){
 const t=TABS.find(x=>x.id===id);if(!t)return;
 if(t.app){if(!S.apps[id]){toast('Ainda bloqueado','Libera com mais fãs','lock');return}ui.app=id;ui.cid=null;ui.tsub=null;$('body').scrollTop=0;return render()}
 ui.app=null;ui.cid=null;ui.tsub=null;ui.tab=id;ui.city=null;$('home').scrollTop=0;render();
}
const fanTxt=n=>n>=1e6?(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':n>=1e3?(n/1e3).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mil':String(Math.round(n));
function vidaView(){
 const nx=PH[S.phase+1],ph=PH[S.phase],x=dateOf(S.D);
 const bars=`<div class="vbars"><i style="--v:${S.mood/100};--c:var(--ok)" title="Humor ${Math.round(S.mood)}"></i><i style="--v:${S.energy/100};--c:var(--gold)" title="Energia ${Math.round(S.energy)}"></i><i style="--v:${nx?cl((S.fans-ph.min)/(nx.min-ph.min),0,1):1};--c:var(--pink)" title="Próxima fase"></i></div>`;
 const items=[];
 const cr=crCard();if(cr)items.push(cr);
 const tc=tourCard();if(tc)items.push(tc);
 if(S.tour&&S.tour.st!=='done'){const T=S.tour,nx=T.dates.find(x=>!x.done);items.push(`<button class="vline press" data-x="open:tour"><span class="vi gold">${ic('star')}</span><p><b>${esc(T.name)}</b><small>${T.st==='plan'?'Estreia em '+(T.start-S.D)+' dias':'Próxima data: '+(nx?esc(nx.city)+', '+dShort(nx.D):'—')}</small></p></button>`)}
 // compromissos próximos
 S.deals.filter(d=>d.st==='sched').sort((a,b)=>a.D-b.D).slice(0,3).forEach(d=>{const n=d.D-S.D;
  items.push(`<button class="vcard press" data-x="open:deals"><p class="vk ${n<=3?'pink':'gold'}">${n<=0?'Hoje':n===1?'Amanhã':'Em '+n+' dias'} · ${esc(DK[d.k]?DK[d.k].n:'Compromisso')}</p><b>${esc(d.t)}</b><small>${dShort(d.D)}${d.acc&&d.acc.city?' · '+esc(d.acc.city):d.g?' · '+esc(d.g.city):''}${d.acc&&needTravel(d.acc.city)&&!inCity(d.acc.city,d.D)?' · <em class="pink">precisa viajar</em>':''}</small></button>`)});
 // feats a gravar ou lançar
 const fo=S.deals.filter(d=>d.st==='open'||d.st==='rec').length;if(fo)items.push(`<button class="vline press" data-x="open:studio"><span class="vi pink">${ic('mic')}</span><p><b>${fo} feat${fo>1?'s':''} esperando no Estúdio</b><small>Gravar ou lançar</small></p></button>`);
 // mensagens não lidas
 allCT().filter(c=>S.known[c.id]&&(S.unread[c.id]||0)>0).slice(0,4).forEach(c=>{const th=S.th[c.id]||[],m=th[th.length-1];if(!m)return;
  items.push(`<button class="vmsg press" data-x="openchat:${c.id}"><span class="mav sm" style="background:${c.c}">${ini(c.n)}</span><div><small>${esc(c.n)}</small><p>${esc(m.t)}</p></div></button>`)});
 // efeitos ativos
 actFx().slice(0,3).forEach(f=>items.push(`<div class="vfx"><span>${ic('trend')}</span><p><b>${esc(f.t)}</b><small>por mais ${f.until-S.D} dia${f.until-S.D>1?'s':''}</small></p></div>`));
 // convites e e-mails
 const inv=S.inv.filter(i=>!i.dl||i.dl>=S.D).length;if(inv&&S.apps.invites)items.push(`<button class="vline press" data-x="open:invites"><span class="vi gold">${ic('mail')}</span><p><b>${inv} convite${inv>1?'s':''} esperando resposta</b><small>Convites</small></p></button>`);
 const nl=S.leads.filter(l=>l.st==='novo');if(nl.length&&S.apps.mail)items.push(`<button class="vline press" data-x="open:mail"><span class="vi blue">${ic('mail')}</span><p><b>${nl.length} contato${nl.length>1?'s':''} esperando e-mail</b><small>${esc([...new Set(nl.map(l=>l.city))].slice(0,4).join(', '))}${nl.length>4?'…':''}</small></p></button>`);
 // o que aconteceu
 const ev=S.notes.slice(0,8);
 return `<div class="vhead"><span class="mav iav">I</span><div class="vwho"><b>Iago, ${age()} · ${moodLabel(S.mood)}</b><small>${dTxt(S.D).replace(/ · Ano/,' · Ano')} · Fase ${S.phase+1}</small></div><div class="vnum"><b>${fanTxt(S.fans)}</b><small>${money(S.money)}</small></div></div>${bars}
 <p class="vday">${esc(dTxt(S.D).split(' · ')[0])}</p>
 ${items.join('')||'<p class="hint">Dia tranquilo. Monte a agenda e viva mais uns dias.</p>'}
 ${ev.length?`<p class="vday" style="margin-top:18px">O que aconteceu</p><div class="vlog">${ev.map(n=>`<button class="press" data-x="${n.app&&S.apps[n.app]?'open:'+n.app:'open:notif'}"><small>${dShort(n.D).replace(/, ano \d+/,'')}</small><span><b>${esc(n.t)}</b>${n.d?' · '+esc(n.d):''}</span></button>`).join('')}</div>`:''}`;
}
/* --- Painel de empresário (tela 2) --- */
function painelView(){
 const wk=S.wk||{f0:S.fans,m0:S.money},df=S.fans-wk.f0,dm=S.money-wk.m0,sg=v=>v>=0?'+':'−';
 const ch=chartList(false),pos=ch.findIndex(x=>x.me),top=pos>=0?ch[pos]:null;
 const ph=PH[S.phase],hyT=S.hype>=85?'No auge':S.hype>=65?'Em alta':S.hype>=40?'Morno':'Esfriando';
 const pend=[];
 if(S.crisis){const c=S.crisis,l=c.until-S.D;pend.push(['pink',esc(c.t),(l<=0?'Prazo hoje':'Prazo em '+l+' dia'+(l>1?'s':''))+' · nível '+c.lvl,'cr:open'])}
 if(S.iask)pend.push(['pink','O Iago quer falar com você',esc((S.iask.msgs[0]||'').slice(0,60)),'open:iago']);
 S.deals.filter(d=>d.st==='sched'&&d.D-S.D<=7).sort((a,b)=>a.D-b.D).slice(0,3).forEach(d=>{const n=d.D-S.D,c=d.acc&&d.acc.city||d.g&&d.g.city,tv=c&&needTravel(c)&&!inCity(c,d.D);
  pend.push([tv?'pink':'gold',esc(d.t),(n<=0?'Hoje':n===1?'Amanhã':'Em '+n+' dias')+(c?' · '+esc(c):'')+(tv?' · precisa viajar':''),'open:deals'])});
 S.inv.filter(i=>!i.dl||i.dl>=S.D).slice(0,2).forEach(i=>pend.push(['gold','Convite: '+esc((INV[i.k]||{}).t||'evento'),i.dl?'responder até '+dShort(i.dl):'Convites','open:invites']));
 const nl=S.leads.filter(l=>l.st==='novo');if(nl.length&&S.apps.mail)pend.push(['blue',nl.length+' contato'+(nl.length>1?'s':'')+' esperando e-mail',esc([...new Set(nl.map(l=>l.city))].slice(0,4).join(', '))+(nl.length>4?'…':''),'open:mail']);
 allCT().filter(c=>S.known[c.id]&&(S.unread[c.id]||0)>0).slice(0,3).forEach(c=>{const th=S.th[c.id]||[],m=th[th.length-1];pend.push(['ok',esc(c.n)+(c.id==='iago'?' mandou mensagem':''),m?esc(m.t.slice(0,60)):'Mensagem nova','openchat:'+c.id])});
 if(S.label&&S.lab){const la=S.lab.req.filter(r=>(r.st==='adj'||r.st==='no')&&r.ans>(S.lab.seen||0)).length,lt=labTodo().length;if(la)pend.push(['gold','Gravadora respondeu',la+' pedido'+(la>1?'s':'')+' com condição ou recusa','open:label']);else if(lt)pend.push(['blue',lt+' item'+(lt>1?'s':'')+' sem aprovação da gravadora','Envie para a Nova Records','open:label'])}
 if(S.tprop)pend.push(['gold','Proposta: turnê de '+S.tprop.dn+' datas · '+esc(REG[S.tprop.reg].n),esc(S.tprop.n)+' · responder até '+dShort(S.tprop.dl),'tprop:open']);
 if(S.tour&&S.tour.st==='plan'){const T=S.tour,miss=((T.concept||{}).items||[]).filter(x=>conceptSt(x.k)[1]==='sem preço').length;if(miss)pend.push(['gold',esc(T.name)+': '+miss+' ideia'+(miss>1?'s':'')+' sem preço','Estreia em '+(T.start-S.D)+' dias','open:tour'])}
 const pill=(t,v,c)=>`<span class="ppill ${c}">${t} ${v}</span>`;
 return `<div class="pnl"><div class="pnlh"><small>Escritório · Anthony</small><small>${esc(dTxt(S.D))}</small></div>
 <div class="pnli"><div class="pnlav" aria-hidden="true">I</div><div><h1>Iago</h1><p>${age()} anos · Fase ${S.phase+1} · ${esc(ph.n)}</p><div class="ppills">${pill('Humor',Math.round(S.mood),S.mood>=50?'ok':'pink')}${pill('Energia',Math.round(S.energy),'gold')}${pill('Vocal',Math.round(S.vocal||0),'pink')}</div></div></div></div>
 <div class="pgrid">
  <div class="pbox"><small>Fãs</small><b>${fanTxt(S.fans)}</b><em class="${df>=0?'ok':'neg'}">${sg(df)}${fanTxt(Math.abs(df))} na semana</em></div>
  <div class="pbox"><small>Caixa</small><b class="gold">${money(S.money)}</b><em>${sg(dm)}${money(Math.abs(dm))} na semana</em></div>
  <div class="pbox"><small>Hype</small><b class="pink">${Math.round(S.hype)}</b><em>${hyT}</em></div>
  <div class="pbox"><small>${top?'Nº '+(pos+1)+' nas paradas':'Paradas'}</small><b class="sm">${top?esc(top.t):'Nada lançado ainda'}</b><em>${top?fanTxt(top.s)+' streams/sem':'Grave no Estúdio'}</em></div>
 </div>
 <div class="psec"><h2>Pendências</h2><span>${pend.length?pend.length+' aberta'+(pend.length>1?'s':''):'nenhuma'}</span></div>
 ${pend.map(p=>`<button class="prow press" data-x="${p[3]}"><i class="${p[0]}"></i><p><b>${p[1]}</b><small>${p[2]}</small></p>${ic('fwd')}</button>`).join('')||'<p class="hint">Tudo em dia. Monte a agenda ou viva mais uns dias.</p>'}
 <div class="pbtns"><button class="btn press" data-x="open:agenda">Agenda da semana</button><button class="btn g press" data-x="open:iago">Ficha do Iago</button></div>
 <div class="goals"><b>Objetivos</b>${activeGoals().map(g=>{const pr=cl(g.p(S),0,1);return `<div class="goal"><div><span>${g.t}</span><small>${g.d}</small></div><div class="meter"><i style="transform:scaleX(${pr})"></i></div></div>`}).join('')||'<small>Todos concluídos. Lenda.</small>'}</div>
 <div class="psec"><h2>Todos os apps</h2></div>
 <div class="grid">${APPS.filter(a=>S.apps[a.id]).map(a=>{const bd=badgeFor(a.id),nw=a.f>0&&S.D-S.apps[a.id]<10;
  return `<button class="app press${nw?' fresh':''}" data-x="open:${a.id}"><div class="ic" style="background:${a.c}">${ic(a.ic)}</div><span>${a.n}</span>${bd?`<i class="badge">${bd>99?'99+':bd}</i>`:nw?'<i class="badge new">novo</i>':''}</button>`}).join('')}</div>`;
}
/* --- Mapa do mundo (tela 3) --- */
const MAPXY={'Los Angeles':[48,205],'Toronto':[150,150],'Nova York':[178,182],'Miami':[140,240],'Cidade do México':[78,262],'Medellín':[122,302],'Bogotá':[150,318],'Manaus':[160,368],'Santarém':[188,362],'Belém':[222,356],'Fortaleza':[268,372],'Imperatriz':[236,392],'Marabá':[206,408],'Recife':[292,412],'Palmas':[214,444],'Salvador':[272,452],'Brasília':[226,474],'Belo Horizonte':[252,494],'Rio de Janeiro':[270,516],'São Paulo':[236,522],'Porto Alegre':[214,552],'Santiago do Chile':[150,536],'Buenos Aires':[186,556],'Lisboa':[238,132],'Madri':[262,142],'Londres':[268,82],'Paris':[298,104],'Seul':[340,176],'Tóquio':[368,192],'Sydney':[356,478]};
const MFLY={local:'carro',norte:'1h',br:'3h',latam:'6h',us:'9h',eu:'11h',asia:'26h'};
const MSHARE={local:.08,norte:.12,br:.45,latam:.12,eu:.1,us:.09,asia:.04};
function visited(city){return city==='Marabá'||!!S.flags['t_'+city]||S.deals.some(d=>d.st==='done'&&((d.g&&d.g.city===city)||(d.acc&&sameCity(d.acc.city,city))))}
function cityFans(city){const reg=CITIES[city];if(!reg)return 0;const n=Object.keys(MAPXY).filter(c=>CITIES[c]===reg).length||1;return Math.round(S.fans*MSHARE[reg]*(1+((S.boost||{})[reg]||0))/n)}
function mapView(){
 const cs=Object.keys(window.L?GEO:MAPXY).filter(c=>CITIES[c]),vis=cs.filter(visited),sel=ui.city&&MAPXY[ui.city]?ui.city:null,H=MAPXY['Marabá'];
 const blobs=[[120,205,92,82,-10],[205,452,82,128,-8],[282,112,52,46,0],[302,300,46,92,8],[350,190,42,64,0],[356,478,30,24,0]].map(b=>`<ellipse cx="${b[0]}" cy="${b[1]}" rx="${b[2]}" ry="${b[3]}" transform="rotate(${b[4]} ${b[0]} ${b[1]})"/>`).join('');
 const lines=vis.filter(c=>c!=='Marabá'&&MAPXY[c]).map(c=>`<line x1="${H[0]}" y1="${H[1]}" x2="${MAPXY[c][0]}" y2="${MAPXY[c][1]}"/>`).join('');
 const dots=cs.filter(c=>c!=='Marabá'&&MAPXY[c]).map(c=>{const [x,y]=MAPXY[c],v=vis.includes(c),on=c===sel;return `<g class="mc${v?' v':''}${on?' on':''}" data-x="city:${esc(c)}" role="button" aria-label="${esc(c)}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${on?`<circle cx="${x}" cy="${y}" r="11" class="halo"/>`:''}<circle cx="${x}" cy="${y}" r="${v?6.5:5}" class="dot"/>${v||on?`<text x="${x+10}" y="${y+4}">${esc(c)}</text>`:''}</g>`}).join('');
 const map=window.L?'<div id="gslot" class="gslot"></div>':`<svg class="wmap" viewBox="0 0 390 580" role="img" aria-label="Mapa das cidades do Iago"><defs><pattern id="mdots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff10"/></pattern></defs><rect width="390" height="580" fill="url(#mdots)"/><g class="blob">${blobs}</g><g class="mline">${lines}</g>${dots}<g class="home"><circle cx="${H[0]}" cy="${H[1]}" r="13" class="halo"/><circle cx="${H[0]}" cy="${H[1]}" r="9"/></g><text class="homet" x="${H[0]}" y="${H[1]+30}" text-anchor="middle">Marabá</text></svg>`;
 return `<div class="mhead"><div><h1>O Mundo</h1><small>${dTxt(S.D)}</small></div><div class="mcount"><b>${fanTxt(S.fans)} fãs</b><small>${vis.length} de ${cs.length} cidades</small></div></div>${map}${sel?cityPanel(sel):'<p class="hint" style="text-align:center">Toque numa cidade para ver fãs, propostas e contatos.</p>'}`;
}
/* mapa geográfico real (Leaflet + mapa escuro do OpenStreetMap/CARTO); sem rede cai no SVG */
const GEO={'Marabá':[-5.37,-49.12],'Parauapebas':[-6.07,-49.9],'Itupiranga':[-5.13,-49.33],'Canaã dos Carajás':[-6.5,-49.88],'Belém':[-1.46,-48.49],'Santarém':[-2.44,-54.71],'Imperatriz':[-5.52,-47.48],'Manaus':[-3.12,-60.02],'Palmas':[-10.18,-48.33],'São Paulo':[-23.55,-46.63],'Rio de Janeiro':[-22.91,-43.17],'Belo Horizonte':[-19.92,-43.94],'Salvador':[-12.97,-38.5],'Fortaleza':[-3.73,-38.52],'Recife':[-8.05,-34.88],'Brasília':[-15.79,-47.88],'Porto Alegre':[-30.03,-51.23],'Medellín':[6.24,-75.58],'Bogotá':[4.71,-74.07],'Cidade do México':[19.43,-99.13],'Buenos Aires':[-34.6,-58.38],'Santiago do Chile':[-33.45,-70.67],'Lisboa':[38.72,-9.14],'Madri':[40.42,-3.7],'Londres':[51.51,-.13],'Paris':[48.86,2.35],'Miami':[25.76,-80.19],'Nova York':[40.71,-74.01],'Los Angeles':[34.05,-118.24],'Toronto':[43.65,-79.38],'Tóquio':[35.68,139.69],'Seul':[37.57,126.98],'Sydney':[-33.87,151.21]};
let GM=null;
function gArc(a,b){const pts=[],dx=b[1]-a[1],dy=b[0]-a[0],d=Math.hypot(dx,dy),k=.18;const mx=(a[0]+b[0])/2-dx*k,my=(a[1]+b[1])/2+dy*k;for(let i=0;i<=24;i++){const t=i/24,u=1-t;pts.push([u*u*a[0]+2*u*t*mx+t*t*b[0],u*u*a[1]+2*u*t*my+t*t*b[1]])}return d<.5?[a,b]:pts}
function geoMount(){
 const slot=$('gslot');if(!slot||!window.L)return;
 if(!GM){const el=document.createElement('div');el.className='gmap';slot.appendChild(el);
  const map=L.map(el,{zoomControl:false,worldCopyJump:true,minZoom:2,maxZoom:12,zoomSnap:.5,attributionControl:true});
  map.attributionControl.setPrefix(false);
  const E='https://server.arcgisonline.com/ArcGIS/rest/services/',ea='Esri, HERE, Garmin, © OpenStreetMap';
  const dark=L.layerGroup([L.tileLayer(E+'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,attribution:ea}),L.tileLayer(E+'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,opacity:.7})]);
  const sat=L.layerGroup([L.tileLayer(E+'World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:17,attribution:'Esri, Maxar, Earthstar Geographics'}),L.tileLayer(E+'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',{maxZoom:17,opacity:.8})]);
  (S.flags.mapSat?sat:dark).addTo(map);
  L.control.layers({'Mapa':dark,'Satélite':sat},null,{position:'topleft'}).addTo(map);
  map.on('baselayerchange',e=>{S.flags.mapSat=e.name==='Satélite'});
  L.control.zoom({position:'topright'}).addTo(map);
  GM={el,map,layer:L.layerGroup().addTo(map),sel:undefined,fit:false}}
 if(GM.el.parentNode!==slot)slot.appendChild(GM.el);GM.map.invalidateSize({pan:false});
 const {map,layer}=GM,cs=Object.keys(GEO).filter(c=>CITIES[c]),vis=cs.filter(visited),sel=ui.city&&GEO[ui.city]?ui.city:null,H=GEO['Marabá'];
 layer.clearLayers();
 vis.forEach(c=>{const f=cityFans(c);if(f>0)L.circle(GEO[c],{radius:Math.min(900e3,Math.max(40e3,Math.sqrt(f)*350)),stroke:false,fillColor:'#ff3d7f',fillOpacity:.13,interactive:false}).addTo(layer)});
 vis.filter(c=>c!=='Marabá').forEach(c=>L.polyline(gArc(H,GEO[c]),{color:'#ff3d7f',weight:1.6,dashArray:'4 6',opacity:.85,interactive:false}).addTo(layer));
 cs.forEach(c=>{const v=vis.includes(c),on=c===sel,home=c==='Marabá',lit=v||on||home;
  const m=L.circleMarker(GEO[c],{radius:home||on?8:v?6:5,color:home?'#ffc93c':lit?'#ff3d7f':'#8a83a3',weight:on?3:1.5,dashArray:lit?null:'3 2',fillColor:home?'#ffc93c':'#ff3d7f',fillOpacity:lit?.95:0,bubblingMouseEvents:false}).addTo(layer);
  if(lit)m.bindTooltip(c,{permanent:true,interactive:true,direction:'right',offset:[8,0],className:'gtip'+(on?' on':'')+(home?' home':'')});
  else m.bindTooltip(c,{direction:'top',className:'gtip'});
  L.circleMarker(GEO[c],{radius:18,stroke:false,fillOpacity:0,bubblingMouseEvents:false}).addTo(layer).on('click',()=>{ui.city=c;render()});
  m.on('click',()=>{ui.city=c;render()});
 });
 if(!GM.fit){GM.fit=true;const pts=[H,...vis.map(c=>GEO[c])];if(sel)pts.push(GEO[sel]);
  if(pts.length<3)map.setView([-12,-52],4);else map.fitBounds(L.latLngBounds(pts),{padding:[30,30],maxZoom:6})}
 if(sel&&sel!==GM.sel){map.flyTo(GEO[sel],Math.max(map.getZoom(),5),{duration:prefersReduced()?0:.8})}
 GM.sel=sel;
}
function prefersReduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function cityPanel(c){
 const reg=CITIES[c],miss=needDocs(reg),deals=S.deals.filter(d=>d.st==='sched'&&((d.g&&d.g.city===c)||(d.acc&&sameCity(d.acc.city,c)))),leads=S.leads.filter(l=>l.city===c&&l.st!=='recusado');
 const shows=S.deals.filter(d=>d.st==='done'&&((d.g&&d.g.city===c)||(d.acc&&sameCity(d.acc.city,c)))).length;
 const open=deals.length||leads.some(l=>l.st==='novo');
 return `<div class="cpanel"><div class="cph"><div><h2>${esc(c)}</h2><small>${REG[reg].n} · ~${fanTxt(cityFans(c))} fãs aqui · ${miss.length?'falta '+esc(miss.join(', ')):'documentos ok'}</small></div>${open?'<span class="ctag">Proposta aberta</span>':''}</div>
 <div class="cstats"><div><small>Shows</small><b>${shows}</b></div><div><small>Contatos</small><b>${leads.length}</b></div><div><small>${reg==='local'?'Ir de':'Voo'}</small><b>${MFLY[reg]}</b></div></div>
 ${deals.map(d=>`<p class="cl"><i class="gold"></i>${esc(d.t)} · ${dShort(d.D)}</p>`).join('')}${leads.slice(0,3).map(l=>`<p class="cl"><i class="blue"></i>${esc(l.n)}, ${esc(l.co)}${l.st==='novo'?', ainda sem e-mail':l.st==='fechado'?', fechado':''}</p>`).join('')}
 <div class="mbtns"><button class="btn press" data-x="cityact:show">Marcar show</button><button class="btn g press" data-x="cityact:trip">Viajar</button></div></div>`;
}
function cityAct(a){const c=ui.city;if(!c)return;
 if(a==='show'){ui.book={step:0};return bookAct('city',c)}
 if(a==='trip'){if(!S.apps.travel){toast('Viagens ainda bloqueado','Libera com mais fãs','lock');return}ui.trip={city:c,reg:CITIES[c],days:7,tr:'eco'};return tripSheet()}
}
