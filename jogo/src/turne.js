/* ---------- 6C: APP TURNÊ (telas 8 a 11) ---------- */
// O preço é calculado pelo motor (fornecedor, quantidade, pacote, urgência, relação, fama, barganha);
// a IA só conversa no papel do comercial e diz o que entrou no orçamento e quanto ele cede.
const TCAT={palco:'Palco',luz:'Luz e LED',som:'Som',transporte:'Transporte',figurino:'Figurino',equipe:'Equipe'};
const TCOL={palco:'var(--pink)',luz:'#8b8cf7',som:'#5ad1ff',transporte:'var(--gold)',figurino:'#c084fc',equipe:'var(--ok)'};
const TITEM={elev:{n:'Elevador hidráulico',cat:'palco',p:1.7e6},portas:{n:'2 portas cenográficas',cat:'palco',p:6.4e5},cenario:{n:'Cenário completo',cat:'palco',p:2.4e6},chuva:{n:'Chuva cenográfica',cat:'palco',p:1.8e6},montagem:{n:'Montagem',cat:'palco',p:4e4,per:1},
 ledagua:{n:'Piso de LED água',cat:'luz',p:2.2e6},painel:{n:'Painel de LED',cat:'luz',p:1.5e6},luz:{n:'Rider de luz',cat:'luz',p:9e5},som:{n:'Sistema de som line array',cat:'som',p:1.6e6},inear:{n:'Monitores in-ear',cat:'som',p:2.5e5},
 onibus:{n:'Ônibus da turnê',cat:'transporte',p:3e4,per:1},aviao:{n:'Fretamento aéreo',cat:'transporte',p:1.2e5,per:1},figurino:{n:'Figurino principal',cat:'figurino',p:4.5e5}};
const TVEND=[
 {id:'lifta',n:'Lifta Stage Systems',city:'Holanda',cat:'palco',spec:'só elevadores e plataformas',of:['elev'],m:1.12,lead:120,rel:.92,lang:'inglês',who:'Pieter de Vries',p:'técnico e direto, quase não negocia',tags:['Melhor peça unitária','prazo longo','fala inglês'],hag:2},
 {id:'cena',n:'Cena Norte Produções',city:'Belém',cat:'palco',spec:'cenografia completa',of:['elev','portas','cenario','montagem'],m:.94,pkg:.12,lead:90,rel:.8,lang:'português',who:'Dalva Pinheiro',p:'gosta de pechincha, odeia pressa',tags:['Faz pacote: desconto acima de 3 itens','conhece o Kaique'],hag:8},
 {id:'arcadia',n:'Arcadia Scenic',city:'Los Angeles',cat:'palco',spec:'premium',of:['elev','portas','cenario','chuva','montagem'],m:1.45,lead:45,rel:.97,lang:'inglês',who:'Megan Price',p:'elegante, rápida, aceita mudança de última hora, cobra por isso',tags:['Caro, rápido','faz chuva cenográfica','fama impecável'],hag:3},
 {id:'hidra',n:'Hidra Rent',city:'São Paulo',cat:'palco',spec:'aluguel barato',of:['elev','portas','montagem'],m:.55,lead:60,rel:.6,lang:'português',who:'Juninho Hidra',p:'vendedor animado, promete demais',tags:['Metade do preço','dois atrasos em turnês passadas'],hag:5},
 {id:'pulso',n:'Pulso Áudio',city:'São Paulo',cat:'som',spec:'som de arena',of:['som','inear'],m:1,lead:50,rel:.86,lang:'português',who:'Rogério Pulso',p:'técnico de som veterano, sincero',tags:['Bom custo','equipe brasileira'],hag:4},
 {id:'north',n:'Northwave Audio',city:'Londres',cat:'som',spec:'som de estádio',of:['som','inear'],m:1.3,lead:70,rel:.96,lang:'inglês',who:'Oliver Grant',p:'formal, britânico, não gosta de improviso',tags:['Padrão estádio','fala inglês'],hag:2},
 {id:'lumen',n:'Lumen Norte',city:'Belém',cat:'luz',spec:'luz e painéis',of:['painel','luz'],m:.9,lead:40,rel:.74,lang:'português',who:'Kelly Lumen',p:'criativa e enrolada com prazo',tags:['Barata','criativa'],hag:6},
 {id:'prisma',n:'Prisma LED',city:'Seul',cat:'luz',spec:'LED de ponta',of:['painel','ledagua','luz'],m:1.2,lead:100,rel:.91,lang:'inglês',who:'Min-jun Park',p:'perfeccionista, educado, prazo longo',tags:['Único com piso de LED água','prazo longo'],hag:3},
 {id:'rotat',n:'Rota Tocantins Turismo',city:'Marabá',cat:'transporte',spec:'ônibus de turnê',of:['onibus'],m:.9,lead:20,rel:.82,lang:'português',who:'Seu Raimundo',p:'paraense, conhece a família, faz preço camarada',tags:['De Marabá','preço camarada'],hag:6},
 {id:'jet',n:'JetCharter Brasil',city:'São Paulo',cat:'transporte',spec:'fretamento aéreo',of:['aviao'],m:1,lead:15,rel:.93,lang:'português',who:'Camila Torres',p:'objetiva e pontual',tags:['Pontual','rápido'],hag:3},
 {id:'etoile',n:'Atelier Étoile',city:'Marabá',cat:'figurino',spec:'a grife da Carla',of:['figurino'],m:.85,lead:45,rel:.9,lang:'português',who:'Carla',p:'cunhada do Anthony, estilista, quer crédito',tags:['Da família','quer crédito'],hag:4},
 {id:'verre',n:'Maison Verre',city:'Paris',cat:'figurino',spec:'alta-costura',of:['figurino'],m:1.6,lead:80,rel:.95,lang:'inglês',who:'Élise Moreau',p:'fria, exigente, só aceita peças exclusivas',tags:['Alta-costura','caro'],hag:1}];
const TROLES=[{k:'dir',n:'Diretor(a) de turnê',s:1.8e5},{k:'palco',n:'Diretor(a) de palco',s:1.1e5},{k:'coreo',n:'Coreógrafo(a)',s:8e4},{k:'tec',n:'Técnico(a) de som',s:6e4}];
const TCAND={dir:[['Renata Vidal','Já fez 6 turnês mundiais','exigente e organizada',''],['Paulo Brito','Fez a turnê de um sertanejo grande','pé no chão, mais barato','Perdeu um prazo em 2 cidades'],['Sasha Klein','Turnês na Europa','fala 4 línguas, cara','']],
 palco:[['Tom Kessler','Palco de 3 turnês de estádio','criativo e explosivo','Brigou na última turnê'],['Bia Ramos','Montou o festival de Belém','rápida, nova no mercado',''],['Hugo Leal','20 anos de palco','tradicional','']],
 coreo:[['Maya Santos','Coreografou clipes virais','energia alta',''],['Léo Dantas','Bailarino de grandes turnês','calmo',''],['Nina Park','Coreógrafa de K-pop','perfeccionista','Exige ensaio diário']],
 tec:[['Rogério Pulso Jr.','Filho do Rogério da Pulso','sincero',''],['Ana Ferraz','Mixou ao vivo em arenas','detalhista',''],['Dani Costa','Técnica de festivais','rápida','Atrasa a passagem de som']]};
const TREG=['br','latam','us','eu','asia'];
const fameM=()=>1+0.18*Math.log10(Math.max(1,S.fans/1e5));
const T$=v=>money(Math.round(v));
function tourBudgetSug(n){return Math.round(Math.max(2e6,Math.min(S.money*0.7,n*1.6e6*fameM())))}
/* criação */
function tourNew(){
 ui.tn=ui.tn||{name:'I3 World Tour',n:16,regs:['br','latam','eu'],big:1,in:120,bud:0};const t=ui.tn;t.bud=t.bud||tourBudgetSug(t.n);
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Nova turnê</div><h2>Montar uma turnê</h2><p>O Iago vai chegar com ideias de show. Você cuida de datas, equipe, fornecedores e orçamento.</p>
 <input class="field" id="tnname" maxlength="40" value="${esc(t.name)}" aria-label="Nome da turnê">
 <div class="sec" style="font-size:13px;margin:6px 0">Datas</div><div class="chips">${[8,16,28].map(n=>`<button class="press${t.n===n?' on':''}" data-x="tn:n:${n}">${n} datas</button>`).join('')}</div>
 <div class="sec" style="font-size:13px;margin:10px 0 6px">Regiões</div><div class="chips">${TREG.map(r=>`<button class="press${t.regs.includes(r)?' on':''}" data-x="tn:reg:${r}">${REG[r].n}</button>`).join('')}</div>
 <div class="sec" style="font-size:13px;margin:10px 0 6px">Casas</div><div class="chips"><button class="press${!t.big?' on':''}" data-x="tn:big:0">Arenas</button><button class="press${t.big?' on':''}" data-x="tn:big:1">Arenas e 3 estádios</button></div>
 <div class="sec" style="font-size:13px;margin:10px 0 6px">Estreia</div><div class="chips">${[60,90,120,180].map(d=>`<button class="press${t.in===d?' on':''}" data-x="tn:in:${d}">em ${d} dias</button>`).join('')}</div>
 <p class="hint" style="margin-top:10px">Orçamento sugerido: <b>${T$(t.bud)}</b> (caixa hoje: ${money(S.money)})</p>
 <div class="ch"><button class="btn press" data-x="tn:go" ${!t.regs.length?'disabled':''}>Criar a turnê</button><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
function tnAct(a,b){const t=ui.tn;if(!t)return;const nm=$('tnname');if(nm)t.name=nm.value.trim().slice(0,40)||'Turnê do Iago';
 if(a==='n'){t.n=+b;t.bud=tourBudgetSug(t.n)}else if(a==='reg'){t.regs=t.regs.includes(b)?t.regs.filter(x=>x!==b):[...t.regs,b]}else if(a==='big')t.big=b==='1';else if(a==='in')t.in=+b;
 else if(a==='go')return tourCreate();
 tourNew()}
function tourDates(t){const cs=t.regs.flatMap(r=>Object.keys(MAPXY).filter(c=>CITIES[c]===r&&c!=='Marabá'));const out=[];
 for(let i=0;i<t.n;i++){const c=cs[i%cs.length],big=t.big&&[Math.floor(t.n/3),Math.floor(t.n*2/3),t.n-1].includes(i);
  out.push({city:c,reg:CITIES[c],type:big?'estadio':'arena',cap:big?55000:18000,price:Math.round((big?260:190)*REG[CITIES[c]].m),D:S.D+t.in+i*3})}
 return out}
async function tourCreate(){
 const t=ui.tn;ui.tn=null;$('sheet').classList.remove('on');
 if(S.tour&&S.tour.st==='done')(S.tours=S.tours||[]).push({name:S.tour.name,n:S.tour.dates.length,end:S.D});
 S.tour={name:t.name,st:'plan',start:S.D+t.in,budget:t.bud,dates:tourDates(t),concept:{q:'',items:[]},crew:TROLES.map(r=>({k:r.k,st:'aberta'})),quotes:[],orders:[],chats:{},vst:{},paidSal:{},made:S.D};
 S.apps.tour=S.D;credit('marco',`Turnê anunciada: ${t.name}`,`${t.n} datas`);note(`Turnê criada: ${t.name}`,'tour',`Estreia em ${t.in} dias`);
 ui.app='tour';ui.ttab='visao';render();
 let o=null;if(AI){try{o=await AI.json(`${WORLD}\n\n${ctx()}\n\nO Iago vai sair na turnê "${t.name}" (${t.n} datas). Ele chega com o CONCEITO do show: uma frase dele (jeito paraense, sonhador) e de 2 a 4 ideias concretas de palco.\nCada ideia deve usar UM destes itens técnicos: ${Object.keys(TITEM).filter(k=>!TITEM[k].per).map(k=>k+'='+TITEM[k].n).join(', ')}.\nResponda SOMENTE com JSON: {"quote":"frase do Iago","ideas":[{"item":"chave","idea":"ideia curta do Iago"}]}`,{modelTier:'quick',cache:false})}catch(e){o=null}}
 const ideas=(o&&Array.isArray(o.ideas)?o.ideas:[]).filter(x=>TITEM[x.item]&&!TITEM[x.item].per).slice(0,4);
 S.tour.concept=ideas.length?{q:String(o.quote||'').slice(0,220),items:ideas.map(x=>({k:x.item,idea:String(x.idea||'').slice(0,80)}))}
  :{q:'Quero começar dentro de um quarto que sobe do chão, e no final o palco vira o Rio Tocantins.',items:[{k:'elev',idea:'o quarto que sobe do chão'},{k:'ledagua',idea:'o palco vira o Rio Tocantins'},{k:'chuva',idea:'chuva no final'}]};
 later('iago',`mano, já tenho o conceito da ${t.name}: "${S.tour.concept.q}"`,0);save();render();
}
/* cálculo */
function tQuote(v,lines,conc,urgentDays){const T=S.tour,rel=(T.vst[v.id]&&T.vst[v.id].rel)||0;
 const urgent=T.start-S.D<v.lead+15;let items=lines.filter(l=>v.of.includes(l.k)).map(l=>{const it=TITEM[l.k],qty=it.per?T.dates.length:cl(Math.round(+l.qty||1),1,6);
  const unit=it.p*v.m*fameM()*(urgent?1.15:1)*(1-rel*0.0005);return {k:l.k,n:it.n,qty,price:Math.round(unit*qty/1000)*1000}});
 const sub=items.reduce((a,x)=>a+x.price,0),pk=v.pkg&&items.length>=3?v.pkg:0,cc=cl(+conc||0,0,v.hag)/100;
 const disc=Math.round(sub*(pk+cc)/1000)*1000;
 return {id:S.uid++,v:v.id,items,sub,pk,cc,disc,total:sub-disc,valid:S.D+7,lead:v.lead,urgent,D:S.D}}
function tCommitted(){const T=S.tour,by={};for(const k in TCAT)by[k]=0;
 T.orders.forEach(o=>o.items.forEach(i=>{by[TITEM[i.k].cat]+=i.price*(o.total/Math.max(1,o.sub))}));
 const months=Math.max(1,Math.ceil((T.dates[T.dates.length-1].D-S.D)/30));T.crew.filter(c=>c.st==='contratado').forEach(c=>{by.equipe+=c.sal*months});
 return by}
function conceptSt(k){const T=S.tour,ord=T.orders.some(o=>o.items.some(i=>i.k===k));if(ord)return ['ok','fechado'];
 const qs=T.quotes.filter(q=>q.valid>=S.D&&q.items.some(i=>i.k===k));if(!qs.length)return ['gold','sem preço'];
 const left=T.budget-Object.values(tCommitted()).reduce((a,b)=>a+b,0),best=Math.min(...qs.map(q=>q.items.find(i=>i.k===k).price));
 return best>left?['pink','estoura orçamento']:['ok','cotado']}
/* telas */
function tourView(){const T=S.tour;if(!T)return '<p class="hint">Nenhuma turnê ainda.</p>';
 if(ui.tsub&&ui.tsub.startsWith('chat:'))return tChat(ui.tsub.slice(5));
 if(ui.tsub&&ui.tsub.startsWith('q:'))return tQChat(ui.tsub.slice(2));
 if(ui.tsub&&ui.tsub.startsWith('crew:')){const [,k,i]=ui.tsub.split(':');return tCrewChat(k,+i)}
 const tab=ui.ttab||'visao',body=tab==='eq'?tTeam():tab==='datas'?tDates():tab==='forn'?tVendors():tab==='orc'?tBudget():tOverview();
 return `<nav class="ttabs">${[['visao','Visão','home'],['datas','Datas','calendar'],['forn','Fornecedores','users'],['eq','Equipe','msg'],['orc','Orçamento','wallet']].map(x=>`<button class="press${tab===x[0]?' on':''}" data-x="tt:${x[0]}">${ic(x[2])}<span>${x[1]}</span></button>`).join('')}</nav>${body}`}
function tOverview(){const T=S.tour,by=tCommitted(),com=Object.values(by).reduce((a,b)=>a+b,0),regs=new Set(T.dates.map(d=>d.reg)),est=T.dates.filter(d=>d.type==='estadio').length,left=T.start-S.D;
 return `<div class="thead"><div class="mtop"><span>Turnê · ${T.st==='plan'?'em planejamento':T.st==='run'?'na estrada':'encerrada'}</span><span>${left>0?'Estreia em '+left+' dias':T.st==='done'?'Concluída':'Em andamento'}</span></div><h1 class="tname">${esc(T.name)}</h1><p class="msub">${T.dates.length} datas · ${regs.size} ${regs.size>1?'regiões':'região'} · ${est?'arenas e '+est+' estádios':'arenas'}</p>
 <div class="tbud"><span>Orçamento comprometido</span><b>${T$(com)} de ${T$(T.budget)}</b></div><div class="tbar">${Object.keys(TCAT).map(k=>by[k]?`<i style="width:${Math.min(100,by[k]/T.budget*100)}%;background:${TCOL[k]}"></i>`:'').join('')}</div>
 <div class="tleg">${Object.keys(TCAT).filter(k=>by[k]).map(k=>`<span><i style="background:${TCOL[k]}"></i>${TCAT[k]}</span>`).join('')||'<span>Nada fechado ainda</span>'}</div>${com>T.budget?`<p class="pink" style="font-size:13px;margin:6px 0 0">Estourou em ${T$(com-T.budget)}</p>`:''}</div>
 <h3 class="tsec">Conceito do Iago</h3><div class="tconc">${T.concept.q?`<p>"${esc(T.concept.q)}"</p>`:'<p class="hint">O Iago está pensando no conceito…</p>'}${T.concept.items.map(i=>{const s=conceptSt(i.k);return `<span class="tchip ${s[0]}" title="${esc(i.idea)}">${esc(TITEM[i.k].n)} · ${s[1]}</span>`}).join('')}</div>
 <h3 class="tsec">Equipe da turnê</h3><div class="tcrew">${T.crew.map(c=>{const r=TROLES.find(x=>x.k===c.k);return c.st==='contratado'?`<button class="trow press" data-x="tq:${c.k}"><span class="mav sm">${ini(c.n)}</span><p><b>${esc(c.n)}</b> · ${r.n.toLowerCase()}<br><small>${esc(c.cv)} · ${T$(c.sal)}/mês</small></p><em class="okc">Conversar</em></button>`
  :`<button class="trow press" data-x="tcrew:${c.k}"><span class="mav sm dash"></span><p><b>${r.n}</b><br><small>Vaga aberta · 3 indicações</small></p><em>Abrir</em></button>`}).join('')}</div>`}
function tDates(){const T=S.tour;return `<h3 class="tsec" style="margin-top:6px">Datas</h3><div class="tdates">${T.dates.map((d,i)=>`<div class="trow"><span class="tdn">${i+1}</span><p><b>${esc(d.city)}</b> · ${d.type==='estadio'?'estádio':'arena'} · ${num(d.cap)} lugares<br><small>${dShort(d.D)} · ingresso R$ ${d.price}${d.res?' · '+esc(d.res):''}</small></p>${d.done?'<em class="okc">Feito</em>':d.D-S.D<=7&&d.D>=S.D?'<em class="pink">Em breve</em>':''}</div>`).join('')}</div>`}
function vStatus(v){const T=S.tour;if(T.orders.some(o=>o.v===v.id))return ['ok','Fechado'];if(T.quotes.some(q=>q.v===v.id))return ['gold','Orçou'];if((T.chats[v.id]||[]).length)return ['blue','Negociando'];return ['mut','Sem contato']}
function tVendors(){const cat=ui.tcat||'palco';
 return `<h3 class="tsec" style="margin-top:6px">Fornecedores</h3><div class="chips">${Object.keys(TCAT).filter(k=>k!=='equipe').map(k=>`<button class="press${cat===k?' on':''}" data-x="tcat:${k}">${TCAT[k]}</button>`).join('')}</div>
 ${TVEND.filter(v=>v.cat===cat).map(v=>{const s=vStatus(v),q=S.tour.quotes.filter(x=>x.v===v.id).pop();return `<button class="tvend press" data-x="tchat:${v.id}"><div class="tvh"><b>${esc(v.n)}</b><em class="${s[0]}">${s[1]}</em></div><small>${esc(v.city)} · ${esc(v.spec)}</small><p>${v.tags.map(esc).join(' · ')}</p>${v.rel<.7?'<span class="tchip pink">Risco: atrasa</span>':''}${q?`<span class="tchip gold">Orçamento: ${T$(q.total)}</span>`:''}</button>`}).join('')}`}
function tChat(vid){const v=TVEND.find(x=>x.id===vid),T=S.tour,th=T.chats[vid]||[],busy=ui.tbusy===vid;
 return `<div class="tch"><span class="mav">${ini(v.n)}</span><div><b>${esc(v.n)} · ${esc(v.who)}</b><small>Comercial · ${esc(v.p)}</small></div></div>
 <div class="thread">${th.map(m=>m.q?tQuoteCard(m.q):`<div class="bub ${m.f==='m'?'me':'them'}">${esc(m.t)}</div>`).join('')||`<p class="hint">Diga o que precisa. ${esc(v.who.split(' ')[0])} faz: ${v.of.map(k=>TITEM[k].n).join(', ')}.</p>`}${busy?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>
 <div class="tcomp"><textarea id="tmsg" rows="2" maxlength="400" placeholder="Sua mensagem" aria-label="Mensagem" ${busy?'disabled':''}></textarea><div class="mbtns"><button class="btn press" data-x="tsend:${vid}" ${busy?'disabled':''}>Enviar</button><button class="btn g press" data-x="tback">Voltar</button></div></div>`}
function tQuoteCard(q){const v=TVEND.find(x=>x.id===q.v),saved=S.tour.quotes.some(x=>x.id===q.id);
 return `<div class="tq"><p class="mlbl">Orçamento #${v.id.slice(0,2).toUpperCase()}-${String(q.id).slice(-3)}</p>${q.items.map(i=>`<div class="mrow"><span>${esc(i.n)}${i.qty>1?' ×'+i.qty:''}</span><b>${T$(i.price)}</b></div>`).join('')}
 ${q.disc?`<div class="mrow"><span>Desconto${q.pk?' pacote '+Math.round(q.pk*100)+'%':''}${q.cc?' + barganha '+Math.round(q.cc*100)+'%':''}</span><b class="okc">−${T$(q.disc)}</b></div>`:''}<div class="mrow tot"><span>Total</span><b>${T$(q.total)}</b></div>
 <small>Válido até ${dShort(q.valid)} · entrega em ${q.lead} dias${q.urgent?' · preço de urgência':''}</small>${saved?'<p class="okc" style="margin:6px 0 0;font-size:13px">Orçamento salvo</p>':`<button class="btn g press" data-x="tsave:${q.id}" style="margin-top:8px;width:100%">Salvar orçamento</button>`}</div>`}
async function tSend(vid){
 const v=TVEND.find(x=>x.id===vid),T=S.tour,msg=($('tmsg').value||'').trim();if(!msg)return;
 const th=(T.chats[vid]=T.chats[vid]||[]);th.push({f:'m',t:msg.slice(0,400)});ui.tbusy=vid;render();
 const vs=(T.vst[vid]=T.vst[vid]||{rel:0,pat:70});
 const p=`${WORLD}\n\nVocê é ${v.who}, comercial da ${v.n} (${v.city}). Personalidade: ${v.p}. Idioma: ${v.lang==='inglês'?'responda em inglês':'português do Brasil'}.\nVocê vende SÓ: ${v.of.map(k=>k+'='+TITEM[k].n).join(', ')}.${v.pkg?` Dá ${Math.round(v.pkg*100)}% de desconto em pacote com 3 itens ou mais.`:''} Prazo de entrega: ${v.lead} dias. Pode ceder no máximo ${v.hag}% na barganha.\nCliente: Anthony, empresário do Iago, turnê "${T.name}" com ${T.dates.length} datas, estreia em ${T.start-S.D} dias. Relação com vocês: ${vs.rel}.${tPlanKnown()?' Plano de produção da equipe (use para quantidades): '+tPlanKnown()+'.':''}\nConversa:\n${th.filter(m=>!m.q).slice(-10).map(m=>(m.f==='m'?'Anthony: ':v.who+': ')+m.t).join('\n')}\n\nResponda no papel (1 a 3 frases). Se o Anthony pedir algo que você não faz, diga e indique outro tipo de fornecedor. Se houver itens para orçar, liste-os em quote_items (só itens que você vende). concession_pct = quanto você cede pela barganha dele (0 a ${v.hag}); pressa ou grosseria reduzem, boa negociação aumenta.\nResponda SOMENTE com JSON: {"reply":"texto","quote_items":[{"k":"chave","qty":1}],"concession_pct":0,"rel":0}\nrel: -10..10 (como a relação mudou).`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 ui.tbusy=null;
 if(!o||typeof o.reply!=='string'){th.push({f:'t',t:'(sem sinal, manda de novo)'});render();return}
 th.push({f:'t',t:o.reply.slice(0,500)});vs.rel=cl(vs.rel+cl(+o.rel||0,-10,10),-50,50);
 const lines=(Array.isArray(o.quote_items)?o.quote_items:[]).filter(x=>v.of.includes(x.k));
 if(lines.length)th.push({q:tQuote(v,lines,o.concession_pct)});
 save();render();$('body').scrollTop=1e6;
}
function tSave(qid){const T=S.tour;for(const th of Object.values(T.chats))for(const m of th)if(m.q&&m.q.id===qid&&!T.quotes.some(x=>x.id===qid)){T.quotes.push(m.q);toast('Orçamento salvo',T$(m.q.total),'wallet')}save();render()}
/* comparar e fechar (tela 11) */
function tScen(cat){const T=S.tour,qs=T.quotes.filter(q=>q.valid>=S.D&&TVEND.find(v=>v.id===q.v).cat===cat);if(!qs.length)return [];
 const sc=qs.map(q=>{const v=TVEND.find(x=>x.id===q.v);return {n:`${q.items.length>=3&&q.pk?'Pacote':'Orçamento'} ${v.n}`,parts:[{q,items:q.items.map(i=>i.k)}],total:q.total,keys:q.items.map(i=>i.k),risk:1-v.rel,lead:q.lead,txt:`${q.items.map(i=>i.n).join(', ')}${q.pk?' · −'+Math.round(q.pk*100)+'% no pacote':''} · entrega em ${q.lead} dias`}});
 if(qs.length>1){const keys=[...new Set(qs.flatMap(q=>q.items.map(i=>i.k)))],pick2={};
  keys.forEach(k=>{let best=null;qs.forEach(q=>{const it=q.items.find(i=>i.k===k);if(!it)return;const unit=it.price*(q.pk&&q.items.every(i=>keys.includes(i.k))&&q.items.length>=3?1:1);if(!best||unit<best.p)best={q,p:unit}});pick2[k]=best});
  const by={};keys.forEach(k=>{const b=pick2[k];(by[b.q.id]=by[b.q.id]||{q:b.q,items:[]}).items.push(k)});const parts=Object.values(by);
  if(parts.length>1){const total=parts.reduce((a,p)=>a+p.items.reduce((s,k)=>s+p.q.items.find(i=>i.k===k).price,0)*(p.items.length===p.q.items.length?(1-p.q.pk-p.q.cc):(1-p.q.cc)),0);
   sc.push({n:'Misturar: '+parts.map(p=>TVEND.find(v=>v.id===p.q.v).n.split(' ')[0]).join(' + '),parts,total:Math.round(total),keys,risk:Math.max(...parts.map(p=>1-TVEND.find(v=>v.id===p.q.v).rel)),lead:Math.max(...parts.map(p=>p.q.lead)),txt:'Cada item do mais barato · pode perder o desconto de pacote'})}}
 return sc.sort((a,b)=>a.total-b.total)}
function tBudget(){const T=S.tour,by=tCommitted(),com=Object.values(by).reduce((a,b)=>a+b,0),left=T.budget-com;
 const cat=ui.tcat2||'palco',sc=tScen(cat),want=T.concept.items.filter(i=>TITEM[i.k].cat===cat).map(i=>i.k);
 return `<h3 class="tsec" style="margin-top:6px">Orçamento</h3><div class="tbud"><span>Sobra no orçamento</span><b class="${left<0?'pink':''}">${T$(left)}</b></div>
 <div class="tcats">${Object.keys(TCAT).map(k=>`<div><small>${TCAT[k]}</small><b>${T$(by[k])}</b></div>`).join('')}</div>
 <h3 class="tsec">Comparar e fechar</h3><div class="chips">${Object.keys(TCAT).filter(k=>k!=='equipe').map(k=>`<button class="press${cat===k?' on':''}" data-x="tcat2:${k}">${TCAT[k]}</button>`).join('')}</div>
 ${sc.length?sc.map((s,i)=>{const over=s.total-left,late=S.D+s.lead>T.start,miss=want.filter(k=>!s.keys.includes(k));
  return `<div class="tsc${i===0?' best':''}"><div class="tvh"><b>${esc(s.n)}</b><b class="gold">${T$(s.total)}</b></div><small>${esc(s.txt)}</small>
  <p class="${over>0?'pink':'okc'}">${over>0?'Estoura em '+T$(over):'Cabe no orçamento'} · ${late?'<span class="pink">entrega depois da estreia</span>':s.risk>.3?`<span class="pink">${Math.round(s.risk*100)}% de chance de atraso</span>`:'risco baixo'}</p>
  ${miss.length?`<p class="hint" style="margin:4px 0 0">Sem ${miss.map(k=>TITEM[k].n.toLowerCase()).join(', ')}: o Iago vai reclamar.</p>`:''}<button class="btn press" data-x="tclose:${cat}:${i}" style="width:100%;margin-top:8px" ${T.orders.some(o=>s.parts.some(p=>p.q.id===o.qid))?'disabled':''}>Fechar ${s.parts.length>1?'combinação':'pacote'}</button></div>`}).join('')
 :`<p class="hint">Nenhum orçamento salvo em ${TCAT[cat]}. Peça cotações em Fornecedores.</p>`}`}
function tClose(cat,i){const T=S.tour,s=tScen(cat)[+i];if(!s)return;const first=Math.round(s.total/3);
 if(S.money<first){toast('Caixa insuficiente',`A entrada é ${T$(first)}`,'wallet');return}
 s.parts.forEach(p=>{const items=p.q.items.filter(x=>p.items.includes(x.k)),sub=items.reduce((a,x)=>a+x.price,0),full=p.items.length===p.q.items.length,tot=Math.round(sub*(1-(full?p.q.pk:0)-p.q.cc));
  T.orders.push({qid:p.q.id,v:p.q.v,items,sub,total:tot,paid:Math.round(tot/3),due:tot-Math.round(tot/3),deliver:S.D+p.q.lead,D:S.D});S.money-=Math.round(tot/3);S.L.outros=(S.L.outros||0)-Math.round(tot/3);
  const v=TVEND.find(x=>x.id===p.q.v);if(v.id==='etoile'){S.rel.carla=cl((S.rel.carla||0)+10)}remember('iago',`Anthony fechou ${items.map(x=>x.n).join(', ')} com ${v.n} para a turnê`)});
 const want=T.concept.items.filter(x=>TITEM[x.k].cat===cat).map(x=>x.k),miss=want.filter(k=>!s.keys.includes(k));
 if(miss.length){iaTrust(-4);moodlet('Cortaram uma ideia dele',-5);later('iago',`e a ${TITEM[miss[0]].n.toLowerCase()}?? era a melhor parte do show, mano`,0)}else{iaTrust(2)}
 toast('Fechado',`${s.n} · entrada de ${T$(first)}`,'star');note(`Turnê: fechou ${s.n}`,'tour',`${T$(s.total)} em 3 parcelas`);save();render()}
/* contratação da equipe */
function tCrew(k){const r=TROLES.find(x=>x.k===k),c=TCAND[k];
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Equipe da turnê</div><h2>${r.n}</h2><p>Três indicações. Abra a conversa e negocie o salário por mês.</p><div class="list">${c.map((x,i)=>{const sal=Math.round(r.s*[1,.7,1.25][i]*fameM()/1000)*1000;return `<button class="row press" data-x="tcc:${k}:${i}"><div class="tx"><b>${esc(x[0])}</b><small>${esc(x[1])} · ${esc(x[2])}${x[3]?' · <span class="pink">'+esc(x[3])+'</span>':''} · ${T$(sal)}/mês</small></div></button>`}).join('')}</div><div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on')}
function tHire(k,i){const T=S.tour,r=TROLES.find(x=>x.k===k),x=TCAND[k][+i],of=(T.coffer||{})[k+':'+i],sal=of&&of.st!=='walked'?of.sal:tAsk(k,+i),c=T.crew.find(y=>y.k===k);if(c.st==='contratado')return;ui.tsub=null;
 Object.assign(c,{st:'contratado',n:x[0],cv:x[1],pers:x[2],hist:x[3],sal,from:S.D});T.paidSal[k]=S.D;S.money-=sal;S.L.outros=(S.L.outros||0)-sal;
 $('sheet').classList.remove('on');toast('Contratado(a)',`${x[0]} · ${r.n} · ${T$(sal)}/mês`,'users');remember('iago',`Anthony contratou ${x[0]} como ${r.n.toLowerCase()} da turnê`);note(`Turnê: ${x[0]} contratado(a)`,'tour',r.n);save();render()}
/* equipe negociada no chat */
function tAsk(k,i){const r=TROLES.find(x=>x.k===k);return Math.round(r.s*[1,.7,1.25][i]*fameM()/1000)*1000}
function tFloor(k,i){const p=TCAND[k][i][2];return Math.round(tAsk(k,i)*(/barat|nova/.test(p)?.72:/cara|exigente|perfeccion|explosiv/.test(p)?.9:.8)/1000)*1000}
function tCrewOpen(k,i){const T=S.tour;T.cchats=T.cchats||{};T.coffer=T.coffer||{};const id=k+':'+i,x=TCAND[k][i];
 if(!T.cchats[id]){T.cchats[id]=[{f:'t',t:`Oi, Anthony. Vi a ${T.name}. Pra ${TROLES.find(r=>r.k===k).n.toLowerCase()} eu fecho por ${T$(tAsk(k,i))} por mês, até a última data.`}];T.coffer[id]={sal:tAsk(k,i),st:'open'}}save()}
function tCrewChat(k,i){const T=S.tour,id=k+':'+i,x=TCAND[k][i],r=TROLES.find(y=>y.k===k),th=(T.cchats||{})[id]||[],of=(T.coffer||{})[id]||{sal:tAsk(k,i),st:'open'},busy=ui.tbusy===id,done=T.crew.find(c=>c.k===k).st==='contratado';
 return `<div class="tch"><span class="mav">${ini(x[0])}</span><div><b>${esc(x[0])} · ${esc(r.n)}</b><small>${esc(x[1])} · ${esc(x[2])}${x[3]?' · <span class="pink">'+esc(x[3])+'</span>':''}</small></div></div>
 <div class="thread">${th.map(m=>`<div class="bub ${m.f==='m'?'me':'them'}">${esc(m.t)}</div>`).join('')}${busy?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>
 <div class="tq"><p class="mlbl">Na mesa</p><div class="mrow"><span>Salário por mês</span><b>${T$(of.sal)}</b></div><div class="mrow"><span>Situação</span><b class="${of.st==='agreed'?'okc':of.st==='walked'?'pink':''}">${of.st==='agreed'?'Combinado':of.st==='walked'?'Desistiu':'Negociando'}</b></div>
 ${done?'<p class="okc" style="margin:6px 0 0;font-size:13px">Vaga preenchida</p>':of.st!=='walked'?`<button class="btn press" data-x="thire:${k}:${i}" style="width:100%;margin-top:8px">Contratar por ${T$(of.sal)}/mês</button>`:''}</div>
 ${of.st==='walked'||done?'<div class="mbtns"><button class="btn g press" data-x="tback">Voltar</button></div>':`<div class="tcomp"><textarea id="tmsg" rows="2" maxlength="400" placeholder="Proponha um valor, fale da turnê…" aria-label="Mensagem" ${busy?'disabled':''}></textarea><div class="mbtns"><button class="btn press" data-x="tcsend:${k}:${i}" ${busy?'disabled':''}>Enviar</button><button class="btn g press" data-x="tback">Voltar</button></div></div>`}`}
function tNum(t){const m=String(t).toLowerCase().replace(/\./g,'').replace(',','.').match(/(\d+(?:\.\d+)?)\s*(mil|k|mi)?/);if(!m)return 0;let v=+m[1];if(m[2]==='mil'||m[2]==='k')v*=1e3;else if(m[2]==='mi')v*=1e6;else if(v<1000)v*=1e3;return v}
async function tCrewSend(k,i){const T=S.tour,id=k+':'+i,x=TCAND[k][i],r=TROLES.find(y=>y.k===k),msg=($('tmsg').value||'').trim();if(!msg)return;
 const th=T.cchats[id],of=T.coffer[id],ask=tAsk(k,i),fl=tFloor(k,i);th.push({f:'m',t:msg.slice(0,400)});ui.tbusy=id;render();$('body').scrollTop=1e6;
 let o=null;if(AI){try{o=await AI.json(`${WORLD}\n\nVocê é ${x[0]}, ${r.n.toLowerCase()} sendo contratado(a) pra turnê "${T.name}" do Iago (${T.dates.length} datas). Currículo: ${x[1]}. Personalidade: ${x[2]}.${x[3]?' Histórico: '+x[3]+'.':''}\nVocê pediu ${T$(ask)}/mês. O mínimo que aceitaria (segredo, nunca diga) é ${T$(fl)}/mês. Na mesa agora: ${T$(of.sal)}/mês.\nConversa:\n${th.slice(-10).map(m=>(m.f==='m'?'Anthony: ':x[0]+': ')+m.t).join('\n')}\n\nResponda no papel, 1 a 3 frases, português do Brasil. Se o Anthony propôs um valor >= ao seu mínimo, pode aceitar ou pedir um pouco mais. Abaixo do mínimo, contraproponha. Se ele for grosseiro ou insistir muito abaixo, pode desistir.\nResponda SOMENTE com JSON: {"reply":"texto","salary_on_table":numero_em_reais,"agreed":true_ou_false,"walked_away":false}`,{modelTier:'quick',cache:false})}catch(e){o=null}}
 ui.tbusy=null;
 if(!o||typeof o.reply!=='string'){const n=tNum(msg);if(n&&n>=fl){of.sal=Math.round(n/1000)*1000;of.st='agreed';th.push({f:'t',t:`Fechado, ${T$(of.sal)} por mês. Me manda o contrato.`})}else if(n){of.sal=Math.round(Math.max(fl,(n+of.sal)/2)/1000)*1000;th.push({f:'t',t:`Assim não dá. Consigo fazer ${T$(of.sal)}.`})}else th.push({f:'t',t:`Pra fechar eu preciso de ${T$(of.sal)} por mês.`})}
 else{th.push({f:'t',t:o.reply.slice(0,500)});const sv=+o.salary_on_table;if(sv>0)of.sal=Math.round(cl(sv,ask*.6,ask*1.3)/1000)*1000;if(o.walked_away){of.st='walked';remember('iago',`${x[0]} desistiu de trabalhar na turnê depois da negociação`)}else if(o.agreed)of.st='agreed';}
 save();render();$('body').scrollTop=1e6}
/* propostas de turnê vindas de promotores */
const TPROMO=[{n:'Miguel Costa',co:'Live Arena Group',reg:'eu'},{n:'Valentina Ríos',co:'Sur Producciones',reg:'latam'},{n:'Jordan Hale',co:'Northline Live',reg:'us'},{n:'Cláudio Menezes',co:'Brasil Show Entretenimento',reg:'br'},{n:'Kenji Mori',co:'Pacific Stage',reg:'asia'}];
function tPropTick(){
 const p=S.tprop;if(p){if(p.dl<S.D){S.tprop=null;note(`Proposta de turnê da ${p.co} expirou`,null,'Ninguém respondeu');}return false}
 if(S.phase<2||(S.tour&&S.tour.st!=='done')||S.D-(S.flags.tpLast||0)<75||Math.random()>0.04)return false;
 const pr=pick(TPROMO.filter(x=>x.reg!=='asia'||S.phase>=3)),dn=pick([8,12,16]),guar=Math.round(dn*7e5*fameM()*(REG[pr.reg].m||1)/1e4)*1e4;
 S.flags.tpLast=S.D;S.tprop={...pr,dn,guar,dl:S.D+14};
 note(`Proposta de turnê: ${pr.co}`,null,`${dn} datas · garantia de ${T$(guar)}`);toast('Proposta de turnê',`${pr.n} · ${pr.co}`,'star','tprop:open');return true}
function tPropAct(a){const p=S.tprop;if(!p)return;
 if(a==='open'){$('sbox').innerHTML=`<div class="grab"></div><div class="who">${esc(p.n)} · ${esc(p.co)}</div><h2>Turnê de ${p.dn} datas: ${esc(REG[p.reg].n)}</h2><p>A ${esc(p.co)} banca a venda dos ingressos e garante <b>${T$(p.guar)}</b>: 30% agora e o resto na última data. Vocês ficam com 30% da bilheteria e pagam a produção (palco, equipe, fornecedores).</p><p class="hint">Responder até ${dShort(p.dl)}.</p>
  <div class="ch"><button class="btn press" data-x="tprop:yes">Aceitar e montar</button><button class="btn g press" data-x="tprop:no">Recusar</button></div>`;sheetCb=null;$('sheet').classList.add('on');return}
 if(a==='no'){S.tprop=null;$('sheet').classList.remove('on');note(`Recusou a turnê da ${p.co}`);save();render();return}
 if(a==='yes'){S.tprop=null;const adv=Math.round(p.guar*0.3);earn('shows',adv);
  ui.tn={name:`Iago ${REG[p.reg].n} Tour`.slice(0,40),n:p.dn,regs:[p.reg],big:p.dn>=12?1:0,in:90,bud:tourBudgetSug(p.dn)};
  tourCreate().then(()=>{});S.tour.promo={n:p.n,co:p.co,guar:p.guar,rest:p.guar-adv};toast('Turnê aceita',`Adiantamento de ${T$(adv)}`,'star');save()}}
/* execução: parcelas, salários, entregas e as datas acontecendo */
function tourDay(){const T=S.tour;if(!T||T.st==='done')return tPropTick();let stop=false;
 if(S.D===T.start)T.orders.forEach(o=>{if(o.due>0){S.money-=o.due;S.L.outros=(S.L.outros||0)-o.due;o.paid+=o.due;o.due=0}});
 T.crew.forEach(c=>{if(c.st==='contratado'&&S.D-(T.paidSal[c.k]||c.from)>=30){T.paidSal[c.k]=S.D;S.money-=c.sal;S.L.outros=(S.L.outros||0)-c.sal}});
 const d=T.dates.find(x=>!x.done&&x.D<=S.D);if(!d)return false;
 T.st='run';d.done=1;const late=T.orders.filter(o=>o.deliver>S.D),noDir=!T.crew.some(c=>c.k==='dir'&&c.st==='contratado');
 const stage=T.orders.length?1:0.85;let q=(late.length?0.88:1)*(noDir?0.9:1)*stage*(S.energy<25?0.9:1);
 T.orders.forEach(o=>{const v=TVEND.find(x=>x.id===o.v);if(Math.random()<(1-v.rel)*0.1){q*=0.95;S.money-=Math.round(o.total*0.02);note(`Turnê: problema com ${v.n} em ${d.city}`,'tour','Conserto pago e show prejudicado')}});
 const dem=S.fans*(MSHARE[d.reg]||.1)*0.03*(1+S.hype/150),pub=Math.round(Math.min(d.cap,dem*rnd(0.85,1.15)*q)),rev=Math.round(pub*d.price*0.7*(T.promo?0.3:1)),cost=Math.round(T.budget*0.01);
 earn('shows',rev-cost);addF(pub*0.25*q);S.energy=cl(S.energy-12);S.hype=cl(S.hype+(q>0.95?2:-1));
 d.res=`${num(pub)} pessoas · ${T$(rev)} de bilheteria${late.length?' · faltou '+late.flatMap(o=>o.items.map(i=>i.n.toLowerCase())).slice(0,2).join(', '):''}`;
 note(`${T.name}: ${d.city}`,'tour',d.res);
 if(late.length&&!T.lateCrisis){T.lateCrisis=1;stop=true;setTimeout(()=>crisisNew(`Na estreia da ${T.name} em ${d.city}, ${late.map(o=>TVEND.find(v=>v.id===o.v).n).join(' e ')} não entregou a tempo: ${late.flatMap(o=>o.items.map(i=>i.n)).join(', ')} faltou no palco.`),900)}
 if(T.dates.every(x=>x.done)){T.st='done';if(T.promo&&T.promo.rest){earn('shows',T.promo.rest);note(`${T.promo.co} pagou o resto da garantia`,'tour',T$(T.promo.rest));T.promo.rest=0}const tot=T.dates.reduce((a,x)=>a+(+(x.res||'').split(' ')[0].replace(/\D/g,'')||0),0);credit('marco',`${T.name} encerrada`,`${T.dates.length} datas · ${num(tot)} pessoas`);toast(`${T.name} encerrada`,`${num(tot)} pessoas em ${T.dates.length} datas`,'trophy','open:tour');stop=true}
 return stop}
function tourAct(k,a,b){
 if(k==='tt'){ui.ttab=a;ui.tsub=null;$('body').scrollTop=0}else if(k==='tcat')ui.tcat=a;else if(k==='tcat2')ui.tcat2=a;
 else if(k==='tchat'){ui.tsub='chat:'+a}else if(k==='tback')ui.tsub=null;else if(k==='tsend')return tSend(a);else if(k==='tsave')return tSave(+a);
 else if(k==='tcc'){$('sheet').classList.remove('on');ui.tsub='crew:'+a+':'+b;tCrewOpen(a,+b)}else if(k==='tcsend')return tCrewSend(a,+b);else if(k==='tprop')return tPropAct(a);
 else if(k==='tq'){ui.tsub='q:'+a}else if(k==='tqs')return tQSend(a);else if(k==='tqa')return tQSend(a,TQASK[a][+b]);
 else if(k==='tclose')return tClose(a,b);else if(k==='tcrew')return tCrew(a);else if(k==='thire')return tHire(a,b);else if(k==='tnew'){ui.tn=null;return tourNew()}else if(k==='tn')return tnAct(a,b);
 render();if(k==='tchat'||k==='tcc'||k==='tq')$('body').scrollTop=1e6}
function tourCard(){if(S.tprop){const p=S.tprop;return `<button class="vcard press" data-x="tprop:open"><p class="vk pink">Proposta de turnê · responder até ${dShort(p.dl)}</p><b>${esc(p.n)}, ${esc(p.co)}</b><small>${p.dn} datas · ${esc(REG[p.reg].n)} · garantia de ${T$(p.guar)}</small></button>`}if((S.tour&&S.tour.st!=='done')||S.phase<2)return '';return `<button class="vcard press" data-x="tnew"><p class="vk gold">Ideia</p><b>Montar uma turnê</b><small>Datas, conceito do Iago, equipe, fornecedores e orçamento</small></button>`}
/* conversa com a equipe contratada: números de produção (bailarinos, telão, estrutura, pessoas, transporte) */
const TQK={coreo:['danc'],palco:['led','carr','tpal'],tec:['tsom'],dir:['pess','transp']};
const TQL={danc:'Bailarinos',led:'Telão de LED',carr:'Carretas de estrutura',tpal:'Técnicos de palco e montagem',tsom:'Técnicos de som',pess:'Pessoas na estrada',transp:'Transporte'};
const TQASK={coreo:['Quantos bailarinos você precisa?','Quanto tempo de ensaio?','O que a coreografia pede do palco?'],palco:['Quanto de telão precisa?','Que estrutura usa pro conceito do Iago?','Quantas carretas e quantos técnicos?'],tec:['Quantos técnicos de som viajam?','O que precisa de equipamento?','Estádio muda alguma coisa no som?'],dir:['Quantas pessoas viajam no total?','Fretar ônibus ou avião?','Qual o maior risco da logística?']};
function tSpec(){const T=S.tour,ks=T.concept.items.map(i=>i.k),big=T.dates.some(d=>d.type==='estadio'),regs=[...new Set(T.dates.map(d=>d.reg))];
 const danc=6+(big?4:0)+(ks.includes('elev')||ks.includes('chuva')?2:0)+(S.fans>2e7?2:0),band=5+(big?2:0);
 const led=Math.round(((ks.includes('painel')?220:90)+(ks.includes('ledagua')?140:0))*(big?1.5:1));
 const carr=4+ks.length*2+(big?4:0),tpal=16+ks.length*4+(big?10:0),tsom=6+(big?4:0)+(ks.includes('inear')?1:0);
 const pess=danc+band+tpal+tsom+14,far=regs.some(r=>r!=='br'&&r!=='latam')||regs.length>2;
 const bus=Math.ceil(pess/40),seats=Math.ceil(pess/10)*10+10;
 const transp=far?`avião fretado de ${seats} lugares entre continentes + ${bus} ônibus em cada região; estrutura em ${carr} carretas e frete marítimo/aéreo`:`${bus} ônibus de 40 lugares + ${carr} carretas; avião só para o Iago e a banda nas distâncias longas`;
 return {danc,band,led,carr,tpal,tsom,pess,transp,big,far,bus,seats,regs}}
function tSpecTxt(k,s){return k==='danc'?s.danc+' bailarinos':k==='led'?s.led+' m²':k==='carr'?s.carr+' carretas':k==='tpal'?s.tpal+' pessoas':k==='tsom'?s.tsom+' técnicos':k==='pess'?s.pess+' pessoas ('+s.band+' músicos)':s.transp}
function tPlanKnown(){const T=S.tour,s=tSpec(),K=T.pknown||{};return Object.keys(TQL).filter(k=>K[k]).map(k=>TQL[k]+': '+tSpecTxt(k,s)).join('; ')}
function tTeam(){const T=S.tour,s=tSpec(),K=T.pknown||{};
 const who=k=>{const c=T.crew.find(x=>x.k===Object.keys(TQK).find(r=>TQK[r].includes(k)));return c};
 return `<h3 class="tsec" style="margin-top:6px">Plano de produção</h3><div class="tq">${Object.keys(TQL).map(k=>{const c=who(k),r=TROLES.find(x=>x.k===c.k);return `<div class="mrow"><span>${TQL[k]}</span>${K[k]?`<b>${esc(tSpecTxt(k,s))}</b>`:`<small class="mut">pergunte ${c.st==='contratado'?'a '+esc(c.n.split(' ')[0]):'ao/à '+r.n.toLowerCase()}</small>`}</div>`}).join('')}
 <small>Com os números na mão, os fornecedores orçam a quantidade certa de ônibus, voos e estrutura.</small></div>
 <h3 class="tsec">Conversar com a equipe</h3><div class="tcrew">${T.crew.map(c=>{const r=TROLES.find(x=>x.k===c.k),th=(T.qchat||{})[c.k]||[];return c.st==='contratado'?`<button class="trow press" data-x="tq:${c.k}"><span class="mav sm">${ini(c.n)}</span><p><b>${esc(c.n)}</b> · ${r.n.toLowerCase()}<br><small>${th.length?esc(th[th.length-1].t.slice(0,60)):'Pergunte ' +TQK[c.k].map(k=>TQL[k].toLowerCase()).join(', ')}</small></p><em>Chat</em></button>`
  :`<button class="trow press" data-x="tcrew:${c.k}"><span class="mav sm dash"></span><p><b>${r.n}</b><br><small>Contrate para conversar sobre ${TQK[c.k].map(k=>TQL[k].toLowerCase()).join(', ')}</small></p><em>Contratar</em></button>`}).join('')}</div>`}
function tQChat(k){const T=S.tour,c=T.crew.find(x=>x.k===k),r=TROLES.find(x=>x.k===k),th=(T.qchat||{})[k]||[],busy=ui.tbusy==='q'+k;
 return `<div class="tch"><span class="mav">${ini(c.n)}</span><div><b>${esc(c.n)} · ${esc(r.n)}</b><small>${esc(c.pers||'')} · equipe da ${esc(T.name)}</small></div></div>
 <div class="thread">${th.map(m=>`<div class="bub ${m.f==='m'?'me':'them'}">${esc(m.t)}</div>`).join('')||`<p class="hint">Pergunte o que ${esc(c.n.split(' ')[0])} precisa para fazer o conceito do Iago virar show.</p>`}${busy?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>
 <div class="chips" style="margin:8px 0">${TQASK[k].map((q,i)=>`<button class="press" data-x="tqa:${k}:${i}" ${busy?'disabled':''}>${esc(q)}</button>`).join('')}</div>
 <div class="tcomp"><textarea id="tmsg" rows="2" maxlength="400" placeholder="Sua mensagem" aria-label="Mensagem" ${busy?'disabled':''}></textarea><div class="mbtns"><button class="btn press" data-x="tqs:${k}" ${busy?'disabled':''}>Enviar</button><button class="btn g press" data-x="tback">Voltar</button></div></div>`}
async function tQSend(k,txt){const T=S.tour,c=T.crew.find(x=>x.k===k),r=TROLES.find(x=>x.k===k);if(!c||c.st!=='contratado')return;
 const msg=(txt||($('tmsg')||{}).value||'').trim();if(!msg||ui.tbusy)return;T.qchat=T.qchat||{};const th=(T.qchat[k]=T.qchat[k]||[]);th.push({f:'m',t:msg.slice(0,400)});
 ui.tbusy='q'+k;render();$('body').scrollTop=1e6;const s=tSpec();
 const facts={coreo:`${s.danc} bailarinos (${s.big?'tem estádio, precisa de corpo de baile maior':'arenas'}), 5 semanas de ensaio antes da estreia`,palco:`${s.led} m² de LED, ${s.carr} carretas de estrutura, ${s.tpal} técnicos de palco e montagem, estrutura de ${s.big?'estádio (palco 60 m de boca, torres de 24 m)':'arena (palco 40 m de boca, grid suspenso)'}`,tec:`${s.tsom} técnicos de som, sistema line array${s.big?' com torres de delay no estádio':''}, ${s.band+1} mixes de in-ear`,dir:`${s.pess} pessoas na estrada (${s.danc} bailarinos, ${s.band} músicos, ${s.tpal} palco, ${s.tsom} som, 14 de produção/segurança/figurino/staff), transporte: ${s.transp}`}[k];
 const p=`${WORLD}\n\nVocê é ${c.n}, ${r.n.toLowerCase()} da turnê "${T.name}" do Iago (${T.dates.length} datas em ${s.regs.map(x=>REG[x].n).join(', ')}, estreia em ${T.start-S.D} dias). Personalidade: ${c.pers||'profissional'}.\nConceito do Iago: "${T.concept.q}" Ideias: ${T.concept.items.map(i=>TITEM[i.k].n+' ('+i.idea+')').join('; ')||'ainda sem ideias'}.\nSEUS NÚMEROS (use exatamente estes, são a necessidade real): ${facts}.\n${tPlanKnown()?'O Anthony já sabe: '+tPlanKnown()+'.':''}\nConversa:\n${th.slice(-10).map(m=>(m.f==='m'?'Anthony: ':c.n+': ')+m.t).join('\n')}\n\nResponda no papel, como colega de equipe no chat, 1 a 4 frases, português do Brasil, com os números concretos quando ele perguntar. Se ele perguntar algo fora da sua área, diga quem da equipe sabe.\nResponda SOMENTE com JSON: {"reply":"texto"}`;
 let o=null;if(AI){try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}}
 ui.tbusy=null;th.push({f:'t',t:o&&typeof o.reply==='string'?o.reply.slice(0,600):`Pelo conceito do Iago: ${facts}.`});if(th.length>40)th.splice(0,th.length-40);
 T.pknown=T.pknown||{};let nw=0;TQK[k].forEach(x=>{if(!T.pknown[x]){T.pknown[x]=1;nw++}});if(nw)toast('Plano de produção atualizado',TQK[k].map(x=>TQL[x]).join(', '),'users');
 save();render();$('body').scrollTop=1e6}
