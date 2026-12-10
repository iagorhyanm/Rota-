/* ---------- Gravadora: aprovações e certificados ---------- */
// Com contrato na Nova Records, singles, feats e repertório de álbum passam pela aprovação do selo
// (Carol, A&R). Ela responde em alguns dias: aprova, aprova com condição ou recusa. Aprovado gera
// um certificado com código, que o Anthony envia ao parceiro do feat, à distribuidora, à imprensa...
// Feat só grava depois que o parceiro recebe o certificado. Lançar sem aprovação quebra o contrato.
function labS(){if(!S.lab)S.lab={req:[],seen:0};return S.lab}
const LABK={song:'Single',feat:'Feat',album:'Repertório'};
function labFind(k,ref){return labS().req.filter(r=>r.k===k&&r.ref===ref&&r.st!=='old').pop()}
function labTrackOk(t){if(!S.label||!t||t.out)return true;const i=S.tracks.indexOf(t);if(t.ap==='ok')return true;if(t.deal&&S.deals.some(d=>d.id===t.deal&&d.ap==='ok')){t.ap='ok';return true}const r=labFind('song',i);return !!(r&&r.st==='ok')}
function labDealOk(d){if(!S.label||!d)return true;const r=labFind('feat',d.id);return !!(r&&r.st==='ok')||d.ap==='ok'}
function labFee(){return Math.round(cl(S.fans*0.02,3000,400000)/500)*500}
function labCode(r){return 'NR-'+(2025+Math.floor(S.D/365))+'-'+String(r.id).padStart(4,'0')}
function labTitle(r){if(r.k==='song')return (S.tracks[r.ref]||{}).t||r.tt;if(r.k==='feat'){const d=S.deals.find(x=>x.id===r.ref);return d?d.t:r.tt}return r.tt}
function labPartner(r){if(r.k!=='feat')return null;const d=S.deals.find(x=>x.id===r.ref);return d?ctById(d.cid):null}
// O que ainda precisa ir para a gravadora
function labTodo(){if(!S.label)return[];const L=[];
 S.deals.filter(d=>d.k==='feat'&&d.st==='open'&&!labDealOk(d)).forEach(d=>{const r=labFind('feat',d.id);if(!r)L.push({k:'feat',ref:d.id,t:d.t,r})});
 S.tracks.forEach((t,i)=>{if(t.out||labTrackOk(t))return;const r=labFind('song',i);if(!r)L.push({k:'song',ref:i,t:t.t,r})});
 return L}
function labBadge(){const L=labS();return labTodo().filter(x=>!x.r).length+L.req.filter(r=>r.ans>(L.seen||0)).length}
function labSend(k,ref,quiet){
 if(!S.label)return;const L=labS();const old=labFind(k,ref);if(old&&(old.st==='pend'||old.st==='ok'))return old;if(old)old.st='old';
 let tt='',n=0;
 if(k==='song'){const t=S.tracks[ref];if(!t||t.out)return;tt=t.t}
 else if(k==='feat'){const d=S.deals.find(x=>x.id===ref);if(!d)return;tt=d.t}
 else if(k==='album'){const lo=S.tracks.filter(t=>!t.alb&&!t.out&&!labTrackOk(t));n=lo.length;if(!n)return;tt='Repertório do próximo disco ('+n+' faixas)'}
 const r={id:S.uid++,k,ref,tt,D:S.D,due:S.D+2+Math.floor(Math.random()*3),st:'pend',hist:[]};
 if(k==='album')r.tr=S.tracks.map((t,i)=>[t,i]).filter(([t])=>!t.alb&&!t.out&&!labTrackOk(t)).map(([,i])=>i);
 L.req.push(r);if(L.req.length>80)L.req.splice(0,L.req.length-80);
 S.known.carol=1;S.rel.carol=Math.max(S.rel.carol||0,30);
 r.hist.push({f:'m',t:`Enviado para aprovação: ${tt}`,D:S.D});
 if(!quiet){toast('Enviado para a Nova Records',`Carol responde em até ${r.due-S.D} dias`,'disc','open:label');save();render()}
 return r;
}
const LAB_OK={song:['Ouvi com o time. Aprovado, pode lançar. Certificado anexo.','Passou no comitê sem ressalva. Tá liberado, segue o certificado.','Aprovado. O pessoal de playlist já gostou. Certificado no app.'],
 feat:['Feat aprovado pelo jurídico. Manda o certificado para o parceiro antes de gravar.','Liberado. O selo do parceiro também precisa ver o certificado, envia pra ele.','Aprovado. Só não gravem antes do parceiro receber o certificado, tá?'],
 album:['Repertório aprovado. Pode montar o disco quando quiser.','O comitê aprovou o repertório inteiro. Certificado anexo.']};
const LAB_NO={song:t=>[`Não aprovei "${t.t}". A nota interna ficou em ${t.Q}, abaixo do padrão do selo para single.`,`O comitê segurou "${t.t}". Achamos que não é o single certo agora.`],
 feat:c=>[`Não deu. O jurídico vetou o feat com ${c?c.n:'esse artista'}: o comitê acha que não soma para o momento do Iago.`,`O feat com ${c?c.n:'esse artista'} não passou. Disseram que não tem números que justifiquem a faixa.`],
 album:()=>['O repertório não passou inteiro. Volta com faixas mais fortes.']};
function labDecide(r){
 const carol=S.rel.carol||30,hy=S.hype||0;let sc;
 if(r.k==='song'){const t=S.tracks[r.ref];if(!t||t.out){r.st='old';return}sc=t.Q+carol/8+hy/12-25+rnd(-12,12)}
 else if(r.k==='feat'){const c=labPartner(r);if(!c){r.st='old';return}sc=45+({star:35,cat:35,tv:15,pro:5,gen:-5}[c.k]||0)+carol/4+hy/10-(S.fans>1e6&&c.k!=='star'&&c.k!=='cat'?12:0)+rnd(-15,15)}
 else{const tr=(r.tr||[]).map(i=>S.tracks[i]).filter(Boolean);const q=tr.length?tr.reduce((a,t)=>a+t.Q,0)/tr.length:50;sc=q+carol/8+hy/12-20+rnd(-10,10)}
 const c=labPartner(r);let msg;
 if(sc>=55){labApprove(r);msg=pick(LAB_OK[r.k])}
 else if(sc>=38){r.st='adj';const f=labFee();
  r.cond=pick(r.k==='feat'?[{t:`Pagar a liberação do selo de ${c?c.n:'parceiro'}`,cost:f},{t:'Segurar 10 dias para o jurídico fechar o contrato de cessão',wait:10},{t:'Dividir a verba de divulgação com o parceiro',cost:Math.round(f*0.6/500)*500}]
   :r.k==='song'?[{t:'Refazer a mix com o engenheiro do selo (qualidade +4)',cost:f,q:4},{t:'Segurar 10 dias para encaixar no calendário do selo',wait:10},{t:'Lançar junto com um clipe',cost:Math.round(f*1.5/500)*500}]
   :[{t:'Masterizar o disco no estúdio do selo (qualidade +3)',cost:f*2,q:3},{t:'Segurar 14 dias para o plano de marketing',wait:14}]);
  msg=`Quase lá. Aprovo se ${r.cond.t.charAt(0).toLowerCase()+r.cond.t.slice(1)}${r.cond.cost?' ('+money(r.cond.cost)+')':''}.`}
 else{r.st='no';msg=pick(r.k==='song'?LAB_NO.song(S.tracks[r.ref]):r.k==='feat'?LAB_NO.feat(c):LAB_NO.album())}
 r.msg=msg;r.ans=S.D;r.hist.push({f:'c',t:msg,D:S.D});
 inbound('carol',msg);
 note(`Nova Records: ${{ok:'aprovado',adj:'aprovado com condição',no:'recusado'}[r.st]} · ${labTitle(r)}`,'label',r.st==='ok'?'Certificado '+r.cert.code:r.st==='adj'?r.cond.t:'Você pode contestar');
 toast(`Gravadora: ${{ok:'aprovado!',adj:'aprovado com condição',no:'recusado'}[r.st]}`,labTitle(r),'disc','open:label');
}
function labApprove(r,cond){
 r.st='ok';r.cert={code:labCode(r),D:S.D,cond:cond||''};r.sent=r.sent||[];
 if(r.k==='song'){const t=S.tracks[r.ref];if(t)t.ap='ok'}
 if(r.k==='feat'){const d=S.deals.find(x=>x.id===r.ref);if(d)d.ap='ok'}
 if(r.k==='album')(r.tr||[]).forEach(i=>{const t=S.tracks[i];if(t&&!t.out)t.ap='ok'});
}
function labDay(){if(!S.label||!S.lab)return;
 S.lab.req.forEach(r=>{if(r.st==='pend'&&S.D>=r.due){if(r.waitOk){labApprove(r,r.cond&&r.cond.t);r.ans=S.D;const m=`Prazo cumprido: "${labTitle(r)}" está aprovado. Certificado ${r.cert.code} no app.`;r.hist.push({f:'c',t:m,D:S.D});inbound('carol',m);toast('Gravadora: aprovado!',labTitle(r),'disc','open:label')}else labDecide(r)}})}
// Botões do app
function labAct(a,b){const L=labS(),r=L.req.find(x=>x.id===+b);
 if(a==='send')return labSend(b.split('.')[0],+b.split('.')[1]);
 if(a==='all'){labTodo().forEach(x=>labSend(x.k,x.ref,1));toast('Tudo enviado para a Nova Records','A Carol responde em poucos dias','disc');save();return render()}
 if(a==='alb'){$('sheet').classList.remove('on');labSend('album',0);return}
 if(a==='push'&&r){if(r.pushed){toast('Você já cobrou','A Carol pediu um pouco de paciência','disc');return}r.pushed=1;r.due=Math.max(S.D+1,r.due-1);S.rel.carol=cl((S.rel.carol||0)-1);inbound('carol','Tô vendo, Anthony. Amanhã te respondo.');toast('Cobrou a Carol','Resposta mais rápida','disc');save();return render()}
 if(a==='cond'&&r&&r.st==='adj'){const c=r.cond;if(c.cost&&S.money<c.cost){toast('Dinheiro insuficiente',`Precisa de ${money(c.cost)}`,'wallet');return}
  if(c.cost)earn('outros',-c.cost);
  if(c.q){const ts=r.k==='song'?[S.tracks[r.ref]]:(r.tr||[]).map(i=>S.tracks[i]);ts.forEach(t=>{if(t&&!t.out)t.Q=cl(t.Q+c.q,1,100)})}
  if(c.wait){r.st='pend';r.due=S.D+c.wait;r.waitOk=1;r.hist.push({f:'m',t:'Aceitou: '+c.t,D:S.D});toast('Condição aceita',`Aprovação em ${c.wait} dias`,'disc');save();return render()}
  labApprove(r,c.t);r.hist.push({f:'m',t:'Aceitou: '+c.t,D:S.D});S.rel.carol=cl((S.rel.carol||0)+2);
  toast('Aprovado!',`Certificado ${r.cert.code}`,'disc');save();return render()}
 if(a==='appeal'&&r)return labAppealSheet(r);
 if(a==='appgo'&&r)return labAppeal(r);
 if(a==='cert'&&r)return labCertSheet(r);
 if(a==='to'&&r)return labSendCert(r,String(arguments[2]||''));
}
// Contestar: o Anthony escreve o argumento e a IA (no papel da Carol e do comitê) decide.
function labAppealSheet(r){
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Nova Records · contestação</div><h2>${esc(labTitle(r))}</h2><p>Resposta da Carol: <i>${esc(r.msg||'')}</i></p><p>Escreva seus argumentos para o comitê. Números, estratégia, o parceiro, o momento do Iago. Você só pode contestar uma vez.</p><textarea class="field" id="labarg" rows="5" maxlength="600" placeholder="Ex.: o Kaique é a cara de Marabá, a faixa conversa com o público do Norte, e eu banco o clipe..."></textarea><div class="ch"><button class="btn press" data-x="lab:appgo:${r.id}">Enviar ao comitê</button><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
async function labAppeal(r){
 const el=$('labarg'),arg=(el&&el.value||'').trim();if(arg.length<15){toast('Escreva um argumento','Pelo menos uma frase','disc');el&&el.focus();return}
 if(r.appeal)return;r.appeal=1;r.hist.push({f:'m',t:arg,D:S.D});$('sheet').classList.remove('on');toast('Contestação enviada','O comitê está lendo…','disc');
 const c=labPartner(r),t=r.k==='song'?S.tracks[r.ref]:null;
 const p=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nVocê é CAROL TEIXEIRA, A&R da Nova Records, falando pelo comitê da gravadora. O selo ${r.st==='adj'?'aprovou com a condição: '+r.cond.t:'recusou'} este pedido: ${LABK[r.k]} "${labTitle(r)}"${t?' (qualidade interna '+t.Q+'/100)':''}${c?' com '+c.n+' ('+c.r+')':''}.\nMotivo dado: ${r.msg}\nARGUMENTO DO ANTHONY: ${arg}\n\nAvalie o argumento com realismo (números do Iago, estratégia, reputação do parceiro). Argumento fraco ou vago não convence.\nResponda SOMENTE com JSON: {"approved":true,"reply":"resposta curta da Carol no WhatsApp, 1 a 2 frases"}`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 if(!o||typeof o.approved!=='boolean'){const ch=Math.min(0.75,0.2+arg.length/900+(S.rel.carol||30)/400+(/número|stream|fã|público|clipe|banco|pago|estratégia|mercado/i.test(arg)?0.12:0));o={approved:Math.random()<ch,reply:''}}
 const ok=o.approved,msg=String(o.reply||'').slice(0,300)||(ok?'Você me convenceu, e o comitê também. Aprovado, certificado no app.':'Li tudo, levei de novo ao comitê. A decisão continua a mesma.');
 if(ok){labApprove(r,'Aprovado após contestação');S.rel.carol=cl((S.rel.carol||0)+3)}else S.rel.carol=cl((S.rel.carol||0)-2);
 r.msg=msg;r.ans=S.D;r.hist.push({f:'c',t:msg,D:S.D});inbound('carol',msg);
 toast(ok?'Contestação aceita!':'Contestação negada',labTitle(r),'disc','open:label');save();render();
}
// Certificado
function labDests(r){const D=[],c=labPartner(r);
 if(c)D.push(['p:'+c.id,c.n,'Parceiro do feat · libera a gravação']);
 if(r.k!=='feat')D.push(['dist','Distribuidora digital','Pitch para playlists · estreia mais forte']);
 D.push(['iago','Iago','Ele adora ver o selo aprovando']);
 if(S.known.kaique&&(!c||c.id!=='kaique'))D.push(['p:kaique','DJ Kaique','Produtor · fica sabendo da faixa']);
 if(S.team.advogado)D.push(['adv','Advogado','Arquiva no contrato · protege em disputa']);
 D.push(['press','Imprensa (Portal Pop)','Anúncio oficial · hype']);
 return D}
function labCertSheet(r){const c=labPartner(r),t=r.k==='song'?S.tracks[r.ref]:null,sent=r.sent||[];
 const who=r.k==='feat'&&c?'Iago & '+c.n:'Iago';
 $('sbox').innerHTML=`<div class="grab"></div><div class="cert"><div class="ch1"><span>${ic('disc')}</span><b>NOVA RECORDS</b><small>Certificado de aprovação</small></div>
 <dl><dt>Obra</dt><dd>${esc(labTitle(r))}</dd><dt>Tipo</dt><dd>${r.k==='feat'?'Participação especial (feat)':r.k==='album'?'Repertório de disco':'Single'}</dd><dt>Intérpretes</dt><dd>${esc(who)}</dd>${t?`<dt>Qualidade</dt><dd>${t.Q}/100</dd>`:''}${r.k==='album'?`<dt>Faixas</dt><dd>${(r.tr||[]).map(i=>esc((S.tracks[i]||{}).t||'')).join(' · ')}</dd>`:''}<dt>Emitido</dt><dd>${dShort(r.cert.D)}</dd>${r.cert.cond?`<dt>Condição</dt><dd>${esc(r.cert.cond)}</dd>`:''}<dt>Código</dt><dd class="code">${r.cert.code}</dd></dl>
 <div class="sig"><i>Carol Teixeira</i><small>A&R · Nova Records</small></div></div>
 <div class="sec" style="font-size:13px;margin:12px 0 6px">Enviar certificado para</div><div class="list">${labDests(r).map(([k,n,d])=>{const on=sent.includes(k);return `<div class="row"><div class="tx"><b>${esc(n)}</b><small>${on?'Enviado ✓':esc(d)}</small></div><button class="btn${on?' g':''} press" data-x="lab:to:${r.id}:${k}" ${on?'disabled':''}>${on?'Enviado':'Enviar'}</button></div>`}).join('')}</div>
 <div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
function labSendCert(r,k){r.sent=r.sent||[];if(r.sent.includes(k))return;r.sent.push(k);const tt=labTitle(r);
 if(k.startsWith('p:')){const id=k.slice(2),c=ctById(id);if(c){S.known[id]=1;S.rel[id]=cl((S.rel[id]||0)+4);inbound(id,pick(r.k==='feat'&&labPartner(r)&&labPartner(r).id===id?['Recebi o certificado! Agora é oficial, bora pro estúdio','Certificado na mão. Meu pessoal liberou, bora gravar','Aprovação recebida 🙌 marca o estúdio']:['Vi o certificado, parabéns pela faixa!','Aprovado no selo, hein. Bora!']));if(r.k==='feat'&&labPartner(r)&&labPartner(r).id===id)r.ready=1}}
 if(k==='dist'){if(r.k==='song'){const t=S.tracks[r.ref];if(t&&!t.out)t.teased=1}else (r.tr||[]).forEach(i=>{const t=S.tracks[i];if(t&&!t.out)t.teased=1})}
 if(k==='iago'){S.mood=cl(S.mood+3);S.bond=cl(S.bond+1);inbound('iago',pick(['mano, a gravadora aprovou?? égua, tô feliz demais','certificado oficial kkkk vou printar e mandar pra mãe','APROVADO. bora lançar logo']))}
 if(k==='adv'){r.safe=1}
 if(k==='press'){S.hype=cl(S.hype+5);S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Vem aí: Nova Records confirma "${tt}" do Iago`,l:Math.round(S.fans*0.04)+30})}
 toast('Certificado enviado',(labDests(r).find(x=>x[0]===k)||[0,''])[1],'send');save();labCertSheet(r);renderHome();
}
// Trava no lançamento e na gravação. Retorna true quando o jogo deve parar e mostrar a folha.
function labGate(kind,x){if(!S.label)return false;
 if(kind==='song'){const t=S.tracks[x];if(!t||t.out||labTrackOk(t))return false;return labGateSheet('song',x,t.t)}
 if(kind==='feat'){const d=S.deals.find(y=>y.id===x);if(!d)return false;
  if(!labDealOk(d))return labGateSheet('feat',x,d.t);
  const r=labFind('feat',x);if(r&&!r.ready&&!d.ap2){const c=ctById(d.cid);sheet({who:'Nova Records',t:'Falta o certificado',x:`O selo aprovou, mas ${c?c.n:'o parceiro'} só entra no estúdio depois de receber o certificado de aprovação.`,ch:[{l:'Abrir o certificado',f:()=>setTimeout(()=>labCertSheet(r),30)},{l:'Depois',f:()=>{}}]});return true}
  return false}
 if(kind==='album'){const lo=S.tracks.filter(t=>!t.alb&&!t.out&&!labTrackOk(t));if(!lo.length)return false;const r=labS().req.find(q=>q.k==='album'&&q.st==='pend');
  sheet({who:'Nova Records',t:'Repertório sem aprovação',x:`${lo.length} faixa${lo.length>1?'s':''} ainda não ${lo.length>1?'foram aprovadas':'foi aprovada'} pelo selo: ${lo.slice(0,5).map(t=>'"'+esc(t.t)+'"').join(', ')}${lo.length>5?'…':''}.${r?' O repertório já está com a Carol.':''}`,ch:[...(r?[]:[{l:'Enviar o repertório para aprovação',f:()=>setTimeout(()=>labSend('album',0),30)}]),{l:'Lançar sem aprovação',f:()=>{labBreach(lo.map(t=>t.t).join(', '));lo.forEach(t=>t.ap='ok');setTimeout(()=>albumSheet(x),30)}},{l:'Cancelar',f:()=>{}}]});return true}
 return false}
function labGateSheet(k,ref,tt){const r=labFind(k,ref);
 const st=!r?'Ainda não foi enviado para a gravadora.':r.st==='pend'?`Está com a Carol, resposta em ${Math.max(1,r.due-S.D)} dia${r.due-S.D>1?'s':''}.`:r.st==='adj'?`Aprovado com condição: ${r.cond.t}.`:'A gravadora recusou.';
 const ch=[];
 if(!r||r.st==='no')ch.push({l:'Enviar para aprovação',f:()=>setTimeout(()=>labSend(k,ref),30)});
 if(r&&r.st==='pend'&&!r.pushed)ch.push({l:'Cobrar a Carol',f:()=>labAct('push',String(r.id))});
 if(r&&(r.st==='adj'||r.st==='no'))ch.push({l:'Ver no app Gravadora',f:()=>{ui.app='label';render()}});
 if(k==='song')ch.push({l:'Lançar sem aprovação',f:()=>{const t=S.tracks[ref];labBreach(tt);if(t){t.ap='ok';setTimeout(()=>releaseIdx(ref),30)}}});
 else ch.push({l:'Gravar sem aprovação',f:()=>{const d=S.deals.find(y=>y.id===ref);labBreach(tt);if(d){d.ap='ok';d.ap2=1;setTimeout(()=>recordFeat(ref),30)}}});
 ch.push({l:'Cancelar',f:()=>{}});
 sheet({who:'Nova Records',t:k==='feat'?'Feat precisa de aprovação':'Single precisa de aprovação',x:`Pelo contrato, a Nova Records aprova ${k==='feat'?'feats':'lançamentos'} antes. "${esc(tt)}": ${st} Fazer sem aprovação é quebra de contrato: multa, a Carol fica furiosa e pode virar crise.`,ch});
 return true}
function labBreach(tt){const fine=Math.round(cl(S.fans*0.5,20000,8e6)/1000)*1000;earn('outros',-fine);S.rel.carol=cl((S.rel.carol||0)-20);S.rep=cl(S.rep-4);
 moodlet('Quebra de contrato com a gravadora',-6);note('Quebra de contrato com a Nova Records','label',`Multa de ${money(fine)} · "${tt}"`);
 S.known.carol=1;inbound('carol',pick([`Anthony, você passou por cima do contrato com "${tt}". A multa já foi descontada. Não faz isso de novo.`,`Sério? "${tt}" sem aprovação? O jurídico já aplicou a multa. Tô decepcionada.`]));
 if(!S.crisis&&Math.random()<0.35)setTimeout(()=>crisisNew(`A Nova Records se revoltou porque o Anthony fez "${tt}" sem aprovação do selo, quebrando o contrato`),400)}
// Tela do app
function labView(){const L=labS(),todo=labTodo(),R=L.req.filter(r=>r.st!=='old').slice().reverse();L.seen=S.D;
 const pend=R.filter(r=>r.st==='pend'),ans=R.filter(r=>r.st==='adj'||r.st==='no'),ok=R.filter(r=>r.st==='ok');
 const row=(r,act,sub)=>`<div class="row"><div class="av" style="background:${r.st==='ok'?'var(--ok)':r.st==='no'?'var(--pink)':r.st==='adj'?'var(--gold)':'var(--s3)'};color:#111">${ic(r.k==='feat'?'mic':'disc')}</div><div class="tx"><b>${esc(labTitle(r))}</b><small>${LABK[r.k]} · ${sub}</small></div>${act}</div>`;
 const loose=S.tracks.filter(t=>!t.alb&&!t.out&&!labTrackOk(t)).length,albP=pend.some(r=>r.k==='album');
 return `<div class="card lab"><div style="display:flex;align-items:center;gap:12px"><div class="av" style="background:#38b6ff">C</div><div class="tx" style="flex:1"><b>Nova Records</b><small style="color:var(--mut);display:block">Contrato ativo · streams ×2 · Iago com 35% dos royalties · Carol Teixeira, A&R · confiança ${Math.round(S.rel.carol||0)}</small></div><button class="btn g press" data-x="openchat:carol">Chat</button></div>
 <p class="hint" style="margin:10px 0 0">Pelo contrato, a gravadora aprova singles, feats e o repertório dos discos. Aprovado gera um certificado: envie ao parceiro do feat (ele só grava com o certificado), à distribuidora e a quem mais precisar.</p></div>
 <div class="qs"><div class="q"><small>Para enviar</small><b>${todo.length}</b></div><div class="q"><small>Em análise</small><b>${pend.length}</b></div><div class="q"><small>Certificados</small><b>${ok.length}</b></div></div>
 <div class="sec">Para enviar</div>${todo.length?`<div class="list">${todo.map(x=>`<div class="row"><div class="av" style="background:var(--s3)">${ic(x.k==='feat'?'mic':'disc')}</div><div class="tx"><b>${esc(x.t)}</b><small>${LABK[x.k]}${x.k==='song'?' · qualidade '+((S.tracks[x.ref]||{}).Q??'?'):''}${x.r&&x.r.st==='no'?' · recusado antes':''}</small></div><button class="btn press" data-x="lab:send:${x.k}.${x.ref}">Enviar</button></div>`).join('')}</div>${todo.length>1?`<button class="btn g press" style="width:100%;margin-top:8px" data-x="lab:all">Enviar tudo de uma vez</button>`:''}`:'<p class="hint">Nada esperando aprovação. Grave músicas ou combine feats nas conversas.</p>'}
 ${loose>=3&&!albP?`<div class="card" style="display:flex;align-items:center;gap:12px;margin-top:8px"><div class="tx" style="flex:1"><b>Aprovar repertório de disco</b><small style="color:var(--mut);display:block">${loose} faixas soltas sem aprovação, num pedido só</small></div><button class="btn g press" data-x="lab:alb:0">Enviar</button></div>`:''}
 ${pend.length?`<div class="sec">Em análise</div><div class="list">${pend.map(r=>row(r,r.pushed?'':`<button class="btn g press" data-x="lab:push:${r.id}">Cobrar</button>`,r.waitOk?`aprovação garantida em ${Math.max(1,r.due-S.D)} dia${r.due-S.D>1?'s':''}`:`enviado ${dShort(r.D)} · resposta em até ${Math.max(1,r.due-S.D)} dia${r.due-S.D>1?'s':''}`)).join('')}</div>`:''}
 ${ans.length?`<div class="sec">Respostas da gravadora</div><div class="list">${ans.map(r=>`<div class="lres ${r.st}"><div class="lh"><b>${esc(labTitle(r))}</b><span>${r.st==='adj'?'Aprovado com condição':'Recusado'}${r.appeal?' · contestado':''}</span></div><p>“${esc(r.msg||'')}”</p><div class="bt2">${r.st==='adj'?`<button class="btn press" data-x="lab:cond:${r.id}" ${r.cond.cost&&S.money<r.cond.cost?'disabled':''}>Aceitar${r.cond.cost?' · '+money(r.cond.cost):''}</button>`:''}${r.appeal?'':`<button class="btn g press" data-x="lab:appeal:${r.id}">Contestar</button>`}${r.st==='no'?`<button class="btn g press" data-x="lab:send:${r.k}.${r.ref}">Reenviar</button>`:''}</div></div>`).join('')}</div>`:''}
 ${ok.length?`<div class="sec">Certificados de aprovação</div><div class="list">${ok.slice(0,30).map(r=>{const c=labPartner(r),need=r.k==='feat'&&c&&!r.ready&&(S.deals.find(d=>d.id===r.ref)||{}).st==='open';return row(r,`<button class="btn${need?'':' g'} press" data-x="lab:cert:${r.id}">${need?'Enviar':'Ver'}</button>`,`${r.cert.code} · ${need?'<b class="neg">falta enviar para '+esc(c.n)+'</b>':(r.sent||[]).length?'enviado para '+(r.sent||[]).length:'ainda não enviado'}`)}).join('')}</div>`:''}`}
function labTag(t,i){if(!S.label||t.out)return '';if(labTrackOk(t))return ' · <span class="pos">aprovada</span>';const r=labFind('song',i);return r&&r.st==='pend'?' · aguardando gravadora':r&&r.st==='adj'?' · gravadora pediu ajuste':r&&r.st==='no'?' · <span class="neg">recusada</span>':' · falta aprovar'}
function labTagD(d){if(!S.label)return '';if(labDealOk(d)){const r=labFind('feat',d.id);return r&&!r.ready&&!d.ap2?' · aprovado, envie o certificado':' · aprovado'}const r=labFind('feat',d.id);return r&&r.st==='pend'?' · aguardando gravadora':' · falta aprovação da gravadora'}
