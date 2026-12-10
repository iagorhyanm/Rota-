/* ---------- 6B: AUTONOMIA DO IAGO (tela 6) ---------- */
// Traços que mudam com o tempo e confiança no Anthony. De tempos em tempos o Iago faz um pedido
// ou age sozinho; o jogo aponta conflitos com agenda, contratos e caixa; o jogador responde em
// texto livre e isso mexe na confiança. Promessas feitas ao Iago são cobradas no prazo.
function ia(){if(!S.ia)S.ia={ego:cl(45+S.phase*8,0,100),imp:62,fam:80,art:65,trust:cl(Math.round(S.bond*0.82),20,95),last:S.D,wants:[],warned:0};return S.ia}
const iaTag=()=>{const x=ia();return `Ego ${Math.round(x.ego)} · ${x.imp>60?'Impulsivo':'Pé no chão'} · Confia em você: ${Math.round(x.trust)}`};
function iaTrust(d){const x=ia();x.trust=cl(x.trust+d,0,100)}
function iaAgenda(){return S.deals.filter(d=>d.st==='sched').map(d=>`${d.t} em ${dShort(d.D)}${d.acc?` (agenda travada ${dR(d.D-d.acc.arrive,d.D+d.acc.nights-1)})`:''}`).join('; ')||'nada marcado'}
function ctxMore(){const x=ia();
 return `\nIago hoje: ego ${Math.round(x.ego)}, impulsividade ${Math.round(x.imp)}, lealdade à família ${Math.round(x.fam)}, ambição artística ${Math.round(x.art)}, cansaço ${Math.round(100-S.energy)}, confiança no Anthony ${Math.round(x.trust)}/100.${S.crisis?` CRISE EM ANDAMENTO (nível ${S.crisis.lvl}): ${S.crisis.t}.`:''}`}
async function iagoMove(){
 if(S.iask||S.meet||S.over||ui.crOpen)return;const x=ia();x.last=S.D;
 const p=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nVocê é o IAGO, ${age()} anos. Agenda do Iago: ${iaAgenda()}. Gravadora: ${S.label?'tem contrato, com cláusula de aprovação de feats e lançamentos':'ainda sem gravadora'}. Caixa: ${money(S.money)}. Promessas que o Anthony já fez a ele: ${x.wants.map(w=>w.t).join('; ')||'nenhuma'}.\nGere UM movimento do Iago, coerente com os traços e o momento: um PEDIDO ao Anthony (show num lugar, lançar agora, gravar com alguém, vetar alguém, folga, viagem) e/ou algo que ele FEZ SOZINHO sem avisar (mais provável com impulsividade alta: gravou, postou, brigou, viajou, prometeu algo a alguém). Mensagens de WhatsApp curtas, jeito paraense ("mano", "égua", "kkkk").\nAponte CONFLITOS reais com a agenda, contratos ou caixa, se houver.\nResponda SOMENTE com JSON: {"msgs":["mensagem 1","mensagem 2"],"request":{"text":"resumo do pedido em 1 frase","city":"cidade, se houver","in_days":30},"solo":{"text":"o que ele fez sozinho, 1 frase","public":"repercussão pública curta ou vazio","effects":{"hype":0,"fans_pct":0,"money":0,"rep":0},"crisis":false},"conflicts":["conflito curto"],"traits":{"ego":0,"imp":0,"fam":0,"art":0}}\nrequest ou solo podem ser null (pelo menos um existe). effects: hype -10..15, fans_pct -3..5, rep -8..6, money em reais. crisis=true só se o que ele fez sozinho for grave o bastante para virar crise (contrato, imprensa, polêmica). traits: variação -5..5.`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 if(!o||!Array.isArray(o.msgs)||!o.msgs.length||(!o.request&&!o.solo))return;
 for(const k of ['ego','imp','fam','art'])x[k]=cl(x[k]+cl(+(o.traits&&o.traits[k])||0,-5,5),0,100);
 const solo=o.solo&&o.solo.text?{t:String(o.solo.text).slice(0,200),pub:String(o.solo.public||'').slice(0,160),crisis:!!o.solo.crisis}:null;
 if(solo){const e=o.solo.effects||{};S.hype=cl(S.hype+cl(+e.hype||0,-10,15));S.rep=cl(S.rep+cl(+e.rep||0,-8,6));
  const fp=cl(+e.fans_pct||0,-3,5);if(fp)S.fans=Math.max(0,Math.round(S.fans*(1+fp/100)));
  const mv=cl(Math.round(+e.money||0),-Math.max(20000,S.money*0.05),Math.max(20000,S.money*0.05));if(mv)S.money+=mv;
  note(`Iago agiu sozinho: ${solo.t}`,'msg',solo.pub||'Você ficou sabendo depois')}
 S.iask={msgs:o.msgs.slice(0,3).map(t=>String(t).slice(0,300)),req:o.request&&o.request.text?{t:String(o.request.text).slice(0,160),city:String(o.request.city||'').slice(0,40),days:cl(Math.round(+o.request.in_days||30),3,365)}:null,
  solo,conf:(Array.isArray(o.conflicts)?o.conflicts:[]).slice(0,3).map(t=>String(t).slice(0,180)),talk:[],D:S.D};
 const th=(S.th.iago=S.th.iago||[]);S.iask.msgs.forEach(t=>th.push({f:'t',t,D:S.D}));
 toast(solo?'O Iago fez uma coisa sozinho':'O Iago quer falar com você',S.iask.msgs[0].slice(0,70),'msg');
 save();renderIago();
}
function renderIago(){
 const el=$('iov'),q=S.iask;if(!q){el.classList.remove('on');el.innerHTML='';return}
 el.innerHTML=`<header><div class="mwho"><div class="mav iav">I</div><div><b>Iago</b><small>${iaTag()}</small></div></div></header>
 <div class="mlog" id="ilog">${q.req?'<p class="mlbl pink">Pedido</p>':''}${q.msgs.map(t=>`<div class="mb">${esc(t)}</div>`).join('')}
 ${q.conf.length?`<div class="mbox gold"><p class="mlbl gold">Conflito detectado</p>${q.conf.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}
 ${q.solo?`<div class="mbox pink"><p class="mlbl pink">Ele fez sozinho</p><p>${esc(q.solo.t)}${q.solo.pub?` <b>${esc(q.solo.pub)}</b>`:''}</p></div>`:''}
 ${q.talk.map(m=>`<div class="mb ${m.f==='m'?'me':''}">${esc(m.t)}</div>`).join('')}${q.busy?'<div class="typing" aria-label="Iago está digitando"><i></i><i></i><i></i></div>':''}
 ${q.res?`<p class="msys">${esc(q.res)}</p>`:''}</div>
 <footer><label for="itext">Responder ao Iago</label><textarea id="itext" rows="2" maxlength="400" placeholder="Atender, negociar, enrolar ou negar: do seu jeito" ${q.busy?'disabled':''}></textarea>
 <div class="mbtns"><button class="btn press" data-x="ia:say" ${q.busy?'disabled':''}>Enviar</button><button class="btn g press" data-x="ia:close" ${q.busy?'disabled':''}>Fechar</button></div></footer>`;
 el.classList.add('on');const lg=$('ilog');lg.scrollTop=lg.scrollHeight;
}
async function iaSay(text){
 const q=S.iask;if(!q||q.busy)return;const x=ia();q.talk.push({f:'m',t:text});q.busy=1;renderIago();
 const p=`${WORLD}\n\n${ctx()}\n\nVocê é o IAGO, ${age()} anos, no WhatsApp com o irmão e empresário Anthony.\nO que você pediu/fez: ${q.req?'PEDIDO: '+q.req.t+'. ':''}${q.solo?'FEZ SOZINHO: '+q.solo.t+'. ':''}Conflitos apontados: ${q.conf.join('; ')||'nenhum'}.\nConversa até agora:\n${[...q.msgs.map(t=>'Iago: '+t),...q.talk.map(m=>(m.f==='m'?'Anthony: ':'Iago: ')+m.t)].join('\n')}\n\nResponda como Iago (1 a 2 mensagens curtas, juntas num texto), reagindo de verdade: se o Anthony atendeu, negociou, enrolou ou negou. Com ego alto ele resiste mais; com confiança alta aceita melhor um "não" bem explicado.\nResponda SOMENTE com JSON: {"reply":"texto","decision":"atendido|negociado|enrolado|negado|conversando","trust":0,"mood":0,"promise":{"text":"o que o Anthony prometeu, se prometeu algo concreto","city":"","in_days":0},"defuses_crisis":false}\ntrust -15..10; mood -10..10. promise=null se não houve promessa concreta. defuses_crisis=true se a resposta do Anthony contorna o problema que ele criou.`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 q.busy=0;
 if(!o||typeof o.reply!=='string'){q.talk.push({f:'t',t:'(o sinal caiu... manda de novo?)'});renderIago();return}
 q.talk.push({f:'t',t:o.reply.slice(0,400)});(S.th.iago=S.th.iago||[]).push({f:'m',t:text,D:S.D},{f:'t',t:o.reply.slice(0,400),D:S.D});
 const tr=cl(+o.trust||0,-15,10);iaTrust(tr);S.mood=cl(S.mood+cl(+o.mood||0,-10,10));S.bond=cl(S.bond+tr/3);
 const pr=o.promise;if(pr&&pr.text){x.wants.push({t:String(pr.text).slice(0,140),city:String(pr.city||'').slice(0,40),made:S.D,until:S.D+cl(Math.round(+pr.in_days||30),3,365)+7});note(`Você prometeu ao Iago: ${String(pr.text).slice(0,90)}`,'msg','Ele vai cobrar')}
 if(o.defuses_crisis&&q.solo)q.solo.crisis=false;
 const lbl={atendido:'Você atendeu o Iago',negociado:'Vocês negociaram',enrolado:'Você enrolou o Iago',negado:'Você disse não',conversando:''}[o.decision]||'';
 q.res=lbl?`${lbl} · confiança ${tr>=0?'+':''}${tr}`:'';save();renderIago();
}
function iaClose(){
 const q=S.iask;if(!q)return;S.iask=null;renderIago();save();render();
 if(q.solo&&q.solo.crisis&&!S.crisis)setTimeout(()=>crisisNew(`O Iago fez sozinho: ${q.solo.t}. ${q.solo.pub}`),500);
 else if(!q.talk.length){iaTrust(-3);note('Você deixou o Iago no vácuo','msg','Confiança −3')}
}
function iaAct(a){if(a==='say'){const v=($('itext').value||'').trim();if(!v){$('itext').focus();return}return iaSay(v.slice(0,400))}if(a==='close')return iaClose()}
const sameCity=(a,b)=>!!a&&!!b&&String(a).trim().toLowerCase()===String(b).trim().toLowerCase();
// Todo dia: promessas vencidas e confiança no limite.
function iaDay(){
 if(!S.ia)return false;const x=S.ia;let stop=false;
 x.wants=x.wants.filter(w=>{if(w.until>S.D)return true;
  const ok=!w.city||S.deals.some(d=>d.made>=w.made&&d.st!=='cancel'&&(sameCity(d.g&&d.g.city,w.city)||sameCity(d.acc&&d.acc.city,w.city)))||(S.flags['t_'+w.city]&&S.trip&&sameCity(S.trip.city,w.city));
  if(ok){iaTrust(5);later('iago',pick(['tu cumpriu, mano. valeu mesmo','égua, tu fez o que prometeu. confio em ti']),0)}
  else{iaTrust(-12);moodlet('Promessa não cumprida',-6);later('iago',`e aquilo que tu prometeu? "${w.t}". nada, né`,0);note('Promessa ao Iago venceu',null,w.t)}
  return false});
 if(x.trust<10&&!S.over&&S.D-(x.warned||0)>14){x.warned=S.D;stop=true;
  sheet({who:'Iago',t:'O Iago quer outro empresário',x:'"Mano, eu te amo, mas não dá mais. Tem um escritório de São Paulo querendo me agenciar. Eu vou assinar."',ch:[
   {l:'Dar o controle criativo a ele',f:()=>{x.ego=cl(x.ego+15);iaTrust(30);S.money-=Math.round(S.money*0.05);note('Você cedeu o controle criativo ao Iago',null,'Ele fica, mas manda mais')}},
   {l:'Deixar ele ir',f:()=>endGame('O Iago trocou de empresário','A confiança entre os irmãos acabou. O Iago assinou com um escritório de São Paulo e você virou só irmão.')}]})}
 else if(x.trust<25&&S.D-(x.warned||0)>30){x.warned=S.D;later('iago','to pensando em arrumar outro empresário. tu não me escuta mais',0);note('O Iago está perdendo a confiança em você','msg','Confiança abaixo de 25')}
 return stop;
}
