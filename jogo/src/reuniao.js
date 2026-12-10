/* ---------- 6B: REUNIÃO EM TEXTO LIVRE + ACORDO VIRA COMPROMISSO ---------- */
// Reunião é uma cena: o personagem fala pela IA, o jogador digita. A cada fala, a IA também
// devolve "a mesa" (o que está acordado até agora). Ao encerrar, o que estiver fechado vira
// compromisso: agenda travada, prazo de viagem, pendências. No dia, o motor cobra.
const FXR={BRL:1,EUR:6.2,USD:5.6,GBP:7.2};
const CUR={BRL:'R$',EUR:'€',USD:'US$',GBP:'£'};
const MTYPES={show:'Show',feat:'Feat',interview:'Entrevista',tv:'TV',photo:'Ensaio de fotos',meeting:'Reunião'};
function curFmt(v,c){c=FXR[c]?c:'BRL';v=Math.round(+v||0);const s=CUR[c];
 if(Math.abs(v)>=1e6)return `${s}${(v/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})} mi`;
 if(Math.abs(v)>=1e3)return `${s}${(v/1e3).toLocaleString('pt-BR',{maximumFractionDigits:1})} mil`;return `${s}${v}`}
const dR=(a,b)=>{if(a===b)return dShort(a);const x=dateOf(a),y=dateOf(b);return x.y===y.y?(x.m===y.m?`${x.d} a ${y.d} ${MON[y.m]}, ano ${y.y}`:`${x.d} ${MON[x.m]} a ${y.d} ${MON[y.m]}, ano ${y.y}`):`${dShort(a)} a ${dShort(b)}`};
const ini=n=>String(n||'?').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase();
function memOf(cid){return (S.mem&&S.mem[cid])||[]}
function remember(cid,t){S.mem=S.mem||{};const m=(S.mem[cid]=S.mem[cid]||[]);m.push(`${dShort(S.D)}: ${t}`);if(m.length>10)m.splice(0,m.length-10)}
function lockedRanges(){return S.deals.filter(d=>d.acc&&d.st==='sched').map(d=>({a:d.D-(d.acc.arrive||0),b:d.D+(d.acc.nights||1)-1,t:d.t}))}
function lockClash(a,b){return lockedRanges().find(r=>a<=r.b&&b>=r.a)}
const needTravel=city=>{const c=String(city||'').trim().toLowerCase();return !!c&&!['marabá','maraba','parauapebas','itupiranga','canaã dos carajás'].includes(c)};
const inCity=(city,D)=>S.trip&&S.trip.until>=D&&String(S.trip.city||'').toLowerCase()===String(city||'').trim().toLowerCase();

function meetStart(cid){
 const c=ctById(cid);if(!c||S.iask)return;ui.crOpen=0;renderCrisis();if(!AI){toast('Reunião precisa da IA','Sem conexão agora','spark');return}
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Marcar reunião</div><h2>Reunião com ${esc(c.n)}</h2><p>${esc(c.r)}. Diga a pauta (opcional) e se o Iago vai estar na sala.</p><input class="field" id="mtopic" maxlength="140" placeholder="Pauta: ex. proposta de show, feat, contrato" aria-label="Pauta"><div class="ch"><button class="btn press" data-x="meet:go:1">Começar com o Iago na sala</button><button class="btn g press" data-x="meet:go:0">Começar sem o Iago</button><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;ui.meetCid=cid;$('sheet').classList.add('on');
}
function meetGo(withIago){
 const c=ctById(ui.meetCid);if(!c)return;const topic=($('mtopic')&&$('mtopic').value||'').trim().slice(0,140);
 $('sheet').classList.remove('on');
 S.meet={cid:c.id,topic,iago:!!withIago&&c.id!=='iago',msgs:[],pat:cl(55+(S.rel[c.id]||40)/3,30,95),table:null,D:S.D,over:false};
 if(topic)S.meet.msgs.push({f:'s',t:`Pauta: ${topic}`});
 meetTurn(null);
}
function meetPrompt(m,c){
 const hist=m.msgs.filter(x=>x.f!=='s').slice(-16).map(x=>`${x.f==='m'?'Anthony':x.f==='w'?'Iago (cochichando para Anthony)':c.n}: ${x.t}`).join('\n')||'(a reunião está começando)';
 const locks=lockedRanges().map(r=>`${r.t}: dia ${r.a} a ${r.b}`).join('; ')||'nenhum';
 return `${WORLD}${dynCtx()}\n\n${ctx()}\n\nREUNIÃO AO VIVO. Você interpreta ${c.n} (${c.r}). Personalidade: ${c.p}\nConfiança em Anthony: ${Math.round(S.rel[c.id]||0)}/100. Paciência agora: ${Math.round(m.pat)}/100.\nMemória do que ${c.n} já viveu com Anthony e o Iago: ${memOf(c.id).join(' | ')||'nada marcante ainda'}.\n${m.topic?'Pauta: '+m.topic+'\n':''}${m.iago?'O Iago está na sala (17 a 18 anos, impulsivo, fala "mano", "égua"). Ele pode cochichar para Anthony.\n':'O Iago não está na sala.\n'}Hoje é o dia ${S.D} do jogo. Agenda já travada por outros acordos: ${locks}.\nMesa até agora: ${m.table?JSON.stringify(m.table):'nada'}.\n\nConversa:\n${hist}\n\n${m.msgs.some(x=>x.f==='m')?`Responda à última fala de Anthony como ${c.n}, no seu idioma natural (estrangeiro fala inglês ou espanhol), 1 a 3 frases. Negocie de verdade: pode ceder, endurecer, blefar, fazer contraproposta ou sair da sala se a paciência acabar. Lembre do que já viveu com Anthony.`:`Abra a reunião como ${c.n}: faça uma proposta concreta e coerente com quem você é e com o momento do Iago (datas, valores, condições).`}\nDepois, extraia a MESA: o que está acordado ou em discussão AGORA entre as partes.\nResponda SOMENTE com JSON: {"reply":"fala","whisper":"${m.iago?'cochicho curto do Iago, só quando ele tiver algo a dizer, senão vazio':''}","trust":0,"patience":0,"leaves":false,"table":{"type":"show|feat|interview|tv|photo|meeting|none","title":"nome curto do compromisso","in_days":0,"nights":1,"fee":0,"fee_dir":"recebe|paga","currency":"BRL|EUR|USD|GBP","city":"cidade onde acontece","arrive_days_before":0,"conditions":["até 3 condições acordadas, no máximo 6 palavras cada"],"open":["até 2 pontos em aberto, no máximo 6 palavras cada"],"agreed":false}}\ntrust e patience: variação de -15 a +10 nesta fala. leaves=true só se ${c.n} encerrar a reunião irritado. table.in_days = daqui a quantos dias é o compromisso (1 a 400); nights = número de dias/noites; fee = valor total na moeda; fee_dir "recebe" quando Anthony/Iago recebem, "paga" quando Anthony paga; agreed=true só se AMBOS já aceitaram os pontos principais (data e valor). Se nada concreto foi proposto, type "none".`;
}
async function meetTurn(text){
 const m=S.meet;if(!m||m.over)return;const c=ctById(m.cid);
 if(text)m.msgs.push({f:'m',t:text});m.busy=1;renderMeet();
 let o=null;try{o=await AI.json(meetPrompt(m,c),{modelTier:'quick',cache:false})}catch(e){o=null}
 m.busy=0;
 if(!o||typeof o.reply!=='string'){m.msgs.push({f:'s',t:'A ligação caiu por um instante. Fale de novo.'});renderMeet();return}
 m.msgs.push({f:'t',t:o.reply.slice(0,600)});
 if(m.iago&&o.whisper&&String(o.whisper).trim())m.msgs.push({f:'w',t:String(o.whisper).slice(0,200)});
 S.rel[c.id]=cl((S.rel[c.id]||0)+cl(+o.trust||0,-15,10));m.pat=cl(m.pat+cl(+o.patience||0,-20,10),0,100);
 const t=o.table;if(t&&MTYPES[t.type]){m.table={type:t.type,title:String(t.title||MTYPES[t.type]).slice(0,60),in:cl(Math.round(+t.in_days||7),1,400),nights:cl(Math.round(+t.nights||1),1,30),fee:Math.max(0,Math.round(+t.fee||0)),dir:t.fee_dir==='paga'?'paga':'recebe',cur:FXR[t.currency]?t.currency:'BRL',city:String(t.city||'').slice(0,40),arrive:cl(Math.round(+t.arrive_days_before||0),0,10),cond:(Array.isArray(t.conditions)?t.conditions:[]).slice(0,3).map(x=>String(x).slice(0,70)),open:(Array.isArray(t.open)?t.open:[]).slice(0,2).map(x=>String(x).slice(0,70)),agreed:!!t.agreed}}
 if(o.leaves||m.pat<=0){m.msgs.push({f:'s',t:`${c.n} levantou e saiu da sala.`});m.left=1}
 save();renderMeet();
}
function tableTxt(t){if(!t)return '';const D=S.D+t.in;
 return [`<b>${esc(dR(D,D+t.nights-1))}</b>`,t.fee?`<b>${curFmt(t.fee,t.cur)}</b>${t.dir==='paga'?' (você paga)':''}`:'',t.city?esc(t.city):'',t.arrive?`chegada ${t.arrive} dia${t.arrive>1?'s':''} antes`:'',...t.cond.map(esc),...t.open.map(x=>esc(x)+' (em aberto)')].filter(Boolean).join(' · ')}
function renderMeet(){
 const el=$('meet'),m=S.meet;if(!m){el.classList.remove('on');el.innerHTML='';return}
 const c=ctById(m.cid);if(m.over)return renderDeal();
 const pat=m.pat>65?'Paciência ok':m.pat>35?'Paciência caindo':'Paciência no limite';
 el.innerHTML=`<header><div class="mtop"><span class="mlive">Reunião ao vivo</span><span>${esc(m.table&&m.table.city||(S.trip&&S.trip.until>S.D?S.trip.city:'Escritório'))}</span></div>
 <div class="mwho"><div class="mav">${ini(c.n)}</div><div><b>${esc(c.n)}</b><small>${esc(c.r)}</small></div></div>
 <div class="mchips"><span>Confiança ${Math.round(S.rel[c.id]||0)}</span><span class="${m.pat>65?'':'warn'}">${pat}</span>${m.iago?'<span>Também na sala: Iago</span>':''}</div></header>
 <div class="mlog" id="mlog">${m.msgs.map(x=>x.f==='s'?`<p class="msys">${esc(x.t)}</p>`:x.f==='w'?`<p class="mwh">${ic('zap')}<span>Iago cochicha: "${esc(x.t)}"</span></p>`:`<div class="mb ${x.f==='m'?'me':''}">${esc(x.t)}</div>`).join('')}
 ${m.busy?'<div class="typing" aria-label="digitando"><i></i><i></i><i></i></div>':''}
 ${m.table?`<div class="mtable">Na mesa até agora: ${tableTxt(m.table)}${m.table.agreed?' · <b class="okt">fechado</b>':''}</div>`:''}</div>
 <footer>${m.left?'':`<label for="mtext">Sua resposta, do seu jeito</label><textarea id="mtext" rows="3" maxlength="500" placeholder="Escreva o que você diria na mesa…" ${m.busy?'disabled':''}></textarea>`}
 <div class="mbtns">${m.left?'':`<button class="btn press" data-x="meet:say" ${m.busy?'disabled':''}>Responder</button>`}<button class="btn g press" data-x="meet:end" ${m.busy?'disabled':''}>Encerrar</button></div></footer>`;
 el.classList.add('on');const lg=$('mlog');lg.scrollTop=lg.scrollHeight;
}
function meetEnd(){
 const m=S.meet;if(!m||m.busy)return;const c=ctById(m.cid),t=m.table;
 const said=m.msgs.filter(x=>x.f==='m').pop();
 if(t&&t.agreed){
  const D=S.D+t.in,brl=Math.round(t.fee*FXR[t.cur]);
  const fee=t.dir==='recebe'?cl(brl,0,Math.max(50000,S.fans*3)):cl(brl,0,Math.max(0,S.money));
  const clash=lockClash(D-t.arrive,D+t.nights-1);
  const k=t.type;let d;
  if(k==='feat'){d=newDeal('feat',c.id,{t:t.title,fee});if(d)d.acc={cur:t.cur,feeOrig:t.fee,dir:'paga',city:t.city,cond:t.cond,open:t.open,quote:said?said.t:'',arrive:0,nights:1}}
  else{d={id:S.uid++,k,cid:c.id,t:t.title,fee:k==='show'&&t.dir==='recebe'?fee:0,D,st:'sched',made:S.D,exp:D+30,
   acc:{fee,dir:t.dir,cur:t.cur,feeOrig:t.fee,city:t.city,arrive:t.arrive,nights:t.nights,cond:t.cond,open:t.open,quote:said?said.t:'',clash:clash?clash.t:''}};
   S.deals.push(d);note(`Acordo fechado: ${d.t}`,'deals','Marcado para '+dShort(D))}
  if(d){m.deal=d.id;remember(c.id,`fechou com Anthony "${t.title}" (${tableTxt(t).replace(/<[^>]+>/g,'')})`);
   if(m.iago){S.bond=cl(S.bond+2)}credit('marco',`Acordo: ${t.title}`,c.n);
   (t.open||[]).forEach((p,i)=>later(c.id,`Sobre o que ficou em aberto (${p}): te mando uma proposta em breve.`,2+i*2))}
  m.over=1;save();renderMeet();return}
 S.rel[c.id]=cl((S.rel[c.id]||0)-(m.left?6:2));remember(c.id,m.left?'saiu irritado de uma reunião com Anthony, sem acordo':'reunião com Anthony terminou sem acordo');
 note(`Reunião com ${c.n} sem acordo`,'msg',m.left?'Saiu irritado da sala':'Fica para outra vez');
 S.meet=null;save();renderMeet();render();toast('Reunião encerrada','Sem acordo desta vez','users');
}
function renderDeal(){
 const m=S.meet,el=$('meet'),c=ctById(m.cid),d=S.deals.find(x=>x.id===m.deal),t=m.table;
 if(!d){S.meet=null;el.classList.remove('on');return}
 const a=d.acc,D=d.D,ds=D?dR(D,D+a.nights-1):'A gravar no Estúdio';
 const lines=[];
 if(D)lines.push(['calendar','gold',`Agenda travada: ${dR(D-a.arrive,D+a.nights-1)}.`,a.clash?`Conflito com "${a.clash}". Resolva antes da data.`:'Qualquer outro pedido nessas datas vira conflito.']);
 if(D&&needTravel(a.city))lines.push(['plane','blue',`Viagem precisa sair até ${dShort(D-a.arrive-1)}.`,`Abra Viagens e vá para ${a.city}. Se o Iago não estiver lá, ${c.n.split(' ')[0]} cobra multa e a confiança cai.`]);
 a.open.forEach(p=>lines.push(['users','pink',`Pendência: ${p}.`,`${c.n.split(' ')[0]} vai voltar a falar disso.`]));
 if(d.k==='feat')lines.push(['mic','ok','Gravação no Estúdio.','O feat já aparece no Estúdio para gravar.']);
 else lines.push(['star','ok',d.k==='show'?'No dia, o show acontece.':'No dia, o compromisso acontece.','Público, cachê e repercussão saem do que estiver valendo na data, não de agora.']);
 el.innerHTML=`<div class="mdeal"><p class="mok">Acordo fechado na reunião</p><h1>${esc(d.t)}</h1><p class="msub">Com ${esc(c.n)}${m.iago?' · Iago presente':''} · ${dShort(S.D)}</p>
 <div class="mcard"><div class="mrow"><span>Data${a.nights>1?'s':''}</span><b>${esc(ds)}</b></div>${a.feeOrig?`<div class="mrow"><span>${a.dir==='paga'?'Você paga':'Cachê'}</span><b class="gold">${curFmt(a.feeOrig,a.cur)}</b></div>`:''}${a.city?`<div class="mrow"><span>Local</span><b>${esc(a.city)}</b></div>`:''}${a.arrive&&D?`<div class="mrow"><span>Chegada</span><b>${dShort(D-a.arrive)}</b></div>`:''}${a.cond.map(x=>`<div class="mrow"><span>Condição</span><b>${esc(x)}</b></div>`).join('')}
 ${a.quote?`<p class="mq">"${esc(a.quote)}" Sua frase entrou no contrato.</p>`:''}</div>
 <h3>O que isso amarra no jogo</h3><div class="mties">${lines.map(l=>`<div><span class="${l[1]}">${ic(l[0])}</span><p><b>${esc(l[2])}</b> ${esc(l[3])}</p></div>`).join('')}</div></div>
 <footer><div class="mbtns"><button class="btn ok press" data-x="meet:see">Ver compromisso</button>${m.iago?'':'<button class="btn g press" data-x="meet:tell">Contar pro Iago</button>'}<button class="btn g press" data-x="meet:close">Fechar</button></div></footer>`;
 el.classList.add('on');
}
function meetAct(a,b){
 if(a==='open')return meetStart(b);
 if(a==='go')return meetGo(b==='1');
 if(a==='say'){const v=($('mtext').value||'').trim();if(!v){$('mtext').focus();return}return meetTurn(v.slice(0,500))}
 if(a==='end')return meetEnd();
 const m=S.meet;
 if(a==='tell'&&m){const d=S.deals.find(x=>x.id===m.deal);if(d){const th=(S.th.iago=S.th.iago||[]);th.push({f:'m',t:`Fechei "${d.t}"${d.D?' para '+dShort(d.D):''}${d.acc.city?' em '+d.acc.city:''}.`,D:S.D});later('iago',pick(['égua, sério?? bora!!','mano, tu é brabo. já tô ensaiando','ok, mas me avisa antes da próxima, tá?']),0);S.bond=cl(S.bond+1);toast('Mensagem enviada','O Iago já sabe','msg')}}
 if(a==='see'||a==='tell'||a==='close'){S.meet=null;renderMeet();if(a==='see'){ui.app='deals';ui.cid=null}save();render()}
}
// No dia: o motor cobra o acordo. Viagem não feita = multa, confiança e memória ruim.
function accDue(d){
 const a=d.acc,c=ctById(d.cid)||{n:'Contato',id:d.cid};
 if(needTravel(a.city)&&!inCity(a.city,d.D)){
  d.st='cancel';const fine=Math.round(Math.max(a.fee*0.3,Math.min(S.money*0.02,200000)));S.money-=fine;S.L.outros=(S.L.outros||0)-fine;
  S.rel[c.id]=cl((S.rel[c.id]||0)-25);S.rep=cl(S.rep-6);S.hype=cl(S.hype-5);moodlet('Promessa quebrada',-8,-1,2);
  remember(c.id,`Anthony não levou o Iago a ${a.city} para "${d.t}". Promessa quebrada, multa cobrada`);
  later(c.id,`Vocês não apareceram em ${a.city}. A multa de ${money(fine)} já foi cobrada. Não esqueço disso.`,0);
  note(`Promessa quebrada: ${d.t}`,'deals',`Multa de ${money(fine)} · confiança de ${c.n} despencou`);
  sheet(Object.assign(B(c.n,'Vocês não apareceram',`Era o dia de "${d.t}" em ${a.city} e o Iago não estava lá. ${c.n} cobrou multa de ${money(fine)} e vai lembrar disso.`,[['Pedir desculpas e seguir',()=>{S.rel[c.id]=cl((S.rel[c.id]||0)+3);return 'A relação ficou abalada'}]]),{art:'celular'}));
  return true}
 if(d.k!=='show'&&a.fee){if(a.dir==='recebe'){earn('outros',a.fee);toast(d.t,`${money(a.fee)} recebidos`,'wallet')}else{S.money-=a.fee;S.L.outros=(S.L.outros||0)-a.fee}}
 remember(c.id,`"${d.t}" aconteceu como combinado`);S.rel[c.id]=cl((S.rel[c.id]||0)+4);
 return resolveDeal(d);
}
