/* ---------- LAYOUT PRINCIPAL: LINHA DO TEMPO (tela 1) + MAPA COMO ABA (tela 3) ---------- */
// Abas: Vida (linha do tempo), Mapa, Estúdio e Pessoas (abrem os apps) e Mais (o painel antigo
// com todos os apps). A barra de tempo continua embaixo.
const TABS=[{id:'vida',n:'Vida',ic:'calendar'},{id:'mapa',n:'Mapa',ic:'plane'},{id:'studio',n:'Estúdio',ic:'mic',app:1},{id:'msg',n:'Pessoas',ic:'msg',app:1},{id:'mais',n:'Mais',ic:'plus'}];
function renderHome(){
 const tab=ui.tab||'vida';$('phone').classList.toggle('inapp',!!ui.app);{const dk=document.querySelector('.dock');if(dk)$('phone').style.setProperty('--dk',dk.offsetHeight+'px')}
 if(tab==='mais')renderHomeOld();
 else{$('sbDate').textContent=dTxt(S.D);$('sbMoney').textContent=money(S.money);$('sbMoney').className=S.money<0?'neg':'';
  $('home').innerHTML=tab==='mapa'?mapView():vidaView()}
 $('tabs').innerHTML=TABS.map(t=>{const bd=t.app?badgeFor(t.id):0;return `<button class="press${tab===t.id?' on':''}" data-x="tab:${t.id}" ${tab===t.id?'aria-current="page"':''}>${ic(t.ic)}<span>${t.n}</span>${bd?`<i class="badge">${bd>99?'99+':bd}</i>`:''}</button>`}).join('');
}
function tabAct(id){
 const t=TABS.find(x=>x.id===id);if(!t)return;
 if(t.app){if(!S.apps[id]){toast('Ainda bloqueado','Libera com mais fãs','lock');return}ui.app=id;ui.cid=null;$('body').scrollTop=0;return render()}
 ui.tab=id;ui.city=null;$('home').scrollTop=0;render();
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
/* --- Mapa do mundo (tela 3) --- */
const MAPXY={'Los Angeles':[48,205],'Toronto':[150,150],'Nova York':[178,182],'Miami':[140,240],'Cidade do México':[78,262],'Medellín':[122,302],'Bogotá':[150,318],'Manaus':[160,368],'Santarém':[188,362],'Belém':[222,356],'Fortaleza':[268,372],'Imperatriz':[236,392],'Marabá':[206,408],'Recife':[292,412],'Palmas':[214,444],'Salvador':[272,452],'Brasília':[226,474],'Belo Horizonte':[252,494],'Rio de Janeiro':[270,516],'São Paulo':[236,522],'Porto Alegre':[214,552],'Santiago do Chile':[150,536],'Buenos Aires':[186,556],'Lisboa':[238,132],'Madri':[262,142],'Londres':[268,82],'Paris':[298,104],'Seul':[340,176],'Tóquio':[368,192],'Sydney':[356,478]};
const MFLY={local:'carro',norte:'1h',br:'3h',latam:'6h',us:'9h',eu:'11h',asia:'26h'};
const MSHARE={local:.08,norte:.12,br:.45,latam:.12,eu:.1,us:.09,asia:.04};
function visited(city){return city==='Marabá'||!!S.flags['t_'+city]||S.deals.some(d=>d.st==='done'&&((d.g&&d.g.city===city)||(d.acc&&sameCity(d.acc.city,city))))}
function cityFans(city){const reg=CITIES[city];if(!reg)return 0;const n=Object.keys(MAPXY).filter(c=>CITIES[c]===reg).length||1;return Math.round(S.fans*MSHARE[reg]*(1+((S.boost||{})[reg]||0))/n)}
function mapView(){
 const cs=Object.keys(MAPXY),vis=cs.filter(visited),sel=ui.city&&MAPXY[ui.city]?ui.city:null,H=MAPXY['Marabá'];
 const blobs=[[120,205,92,82,-10],[205,452,82,128,-8],[282,112,52,46,0],[302,300,46,92,8],[350,190,42,64,0],[356,478,30,24,0]].map(b=>`<ellipse cx="${b[0]}" cy="${b[1]}" rx="${b[2]}" ry="${b[3]}" transform="rotate(${b[4]} ${b[0]} ${b[1]})"/>`).join('');
 const lines=vis.filter(c=>c!=='Marabá').map(c=>`<line x1="${H[0]}" y1="${H[1]}" x2="${MAPXY[c][0]}" y2="${MAPXY[c][1]}"/>`).join('');
 const dots=cs.filter(c=>c!=='Marabá').map(c=>{const [x,y]=MAPXY[c],v=vis.includes(c),on=c===sel;return `<g class="mc${v?' v':''}${on?' on':''}" data-x="city:${esc(c)}" role="button" aria-label="${esc(c)}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${on?`<circle cx="${x}" cy="${y}" r="11" class="halo"/>`:''}<circle cx="${x}" cy="${y}" r="${v?6.5:5}" class="dot"/>${v||on?`<text x="${x+10}" y="${y+4}">${esc(c)}</text>`:''}</g>`}).join('');
 const map=`<svg class="wmap" viewBox="0 0 390 580" role="img" aria-label="Mapa das cidades do Iago"><defs><pattern id="mdots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff10"/></pattern></defs><rect width="390" height="580" fill="url(#mdots)"/><g class="blob">${blobs}</g><g class="mline">${lines}</g>${dots}<g class="home"><circle cx="${H[0]}" cy="${H[1]}" r="13" class="halo"/><circle cx="${H[0]}" cy="${H[1]}" r="9"/></g><text class="homet" x="${H[0]}" y="${H[1]+30}" text-anchor="middle">Marabá</text></svg>`;
 return `<div class="mhead"><div><h1>O Mundo</h1><small>${dTxt(S.D)}</small></div><div class="mcount"><b>${fanTxt(S.fans)} fãs</b><small>${vis.length} de ${cs.length} cidades</small></div></div>${map}${sel?cityPanel(sel):'<p class="hint" style="text-align:center">Toque numa cidade para ver fãs, propostas e contatos.</p>'}`;
}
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
