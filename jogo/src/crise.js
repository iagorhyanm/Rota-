/* ---------- 6B: CRISES (tela 7) ---------- */
// Crise tem nível 1–5, prazo, barra que cresce sozinha e frentes com humor. O jogador escreve um
// plano; a IA avalia contra o estado real e devolve dois desfechos (bom e ruim). A rolagem,
// ponderada pela qualidade do plano, escolhe qual acontece.
const FRONTS={gravadora:'Gravadora',fas:'Fãs',imprensa:'Imprensa',patrocinadores:'Patrocinadores',familia:'Família',iago:'Iago'};
async function crisisNew(seed){
 if(S.crisis||S.over)return;S.crLast=S.D;
 const p=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nCrie UMA CRISE para a carreira do Iago${seed?', a partir disto: '+seed:', coerente com o momento (vazamento, briga com gravadora, polêmica na imprensa, patrocinador, família, rival)'}.\nResponda SOMENTE com JSON: {"title":"manchete curta da crise","level":3,"deadline_days":4,"fronts":{"gravadora":{"mood":"humor curto","score":-2}},"incoming":[{"who":"nome","text":"o que a pessoa diz agora, 1 frase"}]}\nlevel 1 a 5 (gravidade). deadline_days 2 a 10. fronts: 3 ou 4 entre gravadora, fas, imprensa, patrocinadores, familia, iago; score -2 (contra) a 2 (a favor). incoming: 2 ou 3 pessoas pressionando (use contatos que Anthony tem quando fizer sentido).`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 if(!o||!o.title||!o.fronts)return;
 S.crisis={t:String(o.title).slice(0,120),lvl:cl(Math.round(+o.level||2),1,5),until:S.D+cl(Math.round(+o.deadline_days||4),2,10),bar:25,tick:S.D,made:S.D,
  fronts:Object.keys(o.fronts).filter(k=>FRONTS[k]).slice(0,4).map(k=>({k,mood:String(o.fronts[k].mood||'').slice(0,40),s:cl(Math.round(+o.fronts[k].score||0),-2,2)})),
  inc:(Array.isArray(o.incoming)?o.incoming:[]).slice(0,3).map(x=>({who:String(x.who||'').slice(0,30),t:String(x.text||'').slice(0,200)})),hist:[]};
 note(`Crise: ${S.crisis.t}`,null,`Nível ${S.crisis.lvl} · prazo ${S.crisis.until-S.D} dias`);toast('Crise!',S.crisis.t,'zap','cr:open');
 save();render();renderCrisis(true);
}
function renderCrisis(open){
 const el=$('cov'),c=S.crisis;if(open&&!S.iask&&!S.meet)ui.crOpen=1;if(!c||!ui.crOpen){el.classList.remove('on');el.innerHTML='';return}
 const left=c.until-S.D;
 el.innerHTML=`<header><div class="mtop"><span class="mlive">Crise · nível ${c.lvl} de 5</span><span>Prazo: ${left<=0?'hoje':left+(left===1?' dia':' dias')}</span></div>
 <h2 class="crt">${esc(c.t)}</h2><p class="crs">Cresce a cada 2 dias se ninguém agir</p><div class="crbar"><i style="transform:scaleX(${c.bar/100})"></i></div></header>
 <div class="mlog" id="clog"><div class="crf">${c.fronts.map(f=>`<div><small>${FRONTS[f.k]}</small><b class="${f.s<0?'neg':f.s>0?'pos':''}">${esc(f.mood)}</b></div>`).join('')}</div>
 ${c.inc.length?`<p class="mlbl">Chegando agora</p>${c.inc.map(x=>`<div class="crin"><span class="mav sm">${ini(x.who)}</span><p><b>${esc(x.who)}</b><br>${esc(x.t)}</p></div>`).join('')}`:''}
 ${c.hist.map(h=>h.f==='m'?`<div class="mb me">${esc(h.t)}</div>`:`<div class="mbox ${h.good?'ok':'pink'}"><p class="mlbl ${h.good?'okc':'pink'}">${h.good?'Deu certo':'Deu errado'}</p><p>${esc(h.t)}</p></div>`).join('')}
 ${c.busy?'<div class="typing" aria-label="avaliando"><i></i><i></i><i></i></div>':''}</div>
 <footer><label for="ctext">Seu plano (escreva o que vai fazer)</label><textarea id="ctext" rows="3" maxlength="600" placeholder="Quem você liga, o que oferece, o que o Iago faz…" ${c.busy?'disabled':''}>${c.busy?'':esc(ui.crDraft||'')}</textarea>
 <div class="mbtns wrap"><button class="btn press" data-x="cr:plan" ${c.busy?'disabled':''}>Executar plano</button><button class="btn g press" data-x="cr:call" ${c.busy?'disabled':''}>Ligar pra alguém</button><button class="btn g press" data-x="cr:close" aria-label="Fechar">Fechar</button></div></footer>`;
 el.classList.add('on');const lg=$('clog');lg.scrollTop=lg.scrollHeight;
}
function crApplyFx(e){e=e||{};const cap=Math.max(50000,S.money*0.12);
 const mv=cl(Math.round(+e.money||0),-cap,cap);if(mv){S.money+=mv;S.L.outros=(S.L.outros||0)+mv}
 S.rep=cl(S.rep+cl(+e.rep||0,-15,10));S.hype=cl(S.hype+cl(+e.hype||0,-20,25));S.mood=cl(S.mood+cl(+e.mood||0,-15,10));
 const fp=cl(+e.fans_pct||0,-8,8);if(fp)S.fans=Math.max(0,Math.round(S.fans*(1+fp/100)));iaTrust(cl(+e.iago_trust||0,-15,10))}
async function crPlan(text){
 const c=S.crisis;if(!c||c.busy)return;ui.crDraft=text;c.hist.push({f:'m',t:text});c.busy=1;renderCrisis();
 const p=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nCRISE (nível ${c.lvl} de 5): ${c.t}\nFrentes: ${c.fronts.map(f=>FRONTS[f.k]+': '+f.mood+' ('+f.s+')').join('; ')}.\nPessoas pressionando: ${c.inc.map(x=>x.who+': '+x.t).join(' | ')}.\nPlanos anteriores: ${c.hist.filter(h=>h.f!=='m').map(h=>h.t).join(' | ')||'nenhum'}.\nPLANO DO ANTHONY: ${text}\n\nAvalie o plano contra o estado real (dinheiro, contatos, reputação, contratos, personalidade das partes). Não existe resposta certa: dê um desfecho BOM e um RUIM plausíveis para este plano.\nResponda SOMENTE com JSON: {"quality":50,"good":{"text":"o que acontece se der certo, 1 a 2 frases","outcome":"resolve|continua|marketing","fronts":{"gravadora":{"mood":"","score":0}},"effects":{"money":0,"rep":0,"hype":0,"fans_pct":0,"mood":0,"iago_trust":0},"messages":[{"who":"","text":""}]},"bad":{"text":"","outcome":"piora|continua|nova_crise","fronts":{},"effects":{},"messages":[]}}\nquality 0-100 (qualidade e realismo do plano). outcome: resolve (crise acabou), marketing (virou a favor, crise acabou), continua (crise segue mais fraca), piora (sobe de nível), nova_crise (esta acaba mas abre outra). effects em reais e pontos.`;
 let o=null;try{o=await AI.json(p,{modelTier:'quick',cache:false})}catch(e){o=null}
 // Sem IA (ou falhou duas vezes): o motor decide com o conteúdo local, para a crise nunca travar.
 if(!o||!o.good||!o.bad)o=crLocal(text);
 c.busy=0;ui.crDraft='';
 const q=cl(+o.quality||40,0,100)/100,good=Math.random()<0.15+0.7*q,r=good?o.good:o.bad;
 c.hist.push({f:'r',good,t:String(r.text||'').slice(0,300)});crApplyFx(r.effects);
 for(const k in (r.fronts||{})){const f=c.fronts.find(x=>x.k===k);if(f&&r.fronts[k]){if(r.fronts[k].mood)f.mood=String(r.fronts[k].mood).slice(0,40);f.s=cl(Math.round(+r.fronts[k].score||f.s),-2,2)}}
 (Array.isArray(r.messages)?r.messages:[]).slice(0,3).forEach((m,i)=>{const ct=allCT().find(x=>S.known[x.id]&&sameCity(x.n.split(' ')[0],String(m.who||'').split(' ')[0]));if(ct)later(ct.id,String(m.text||'').slice(0,200),i?1:0)});
 c.tick=S.D;const oc=r.outcome;
 if(oc==='resolve'||oc==='marketing'){if(oc==='marketing')S.hype=cl(S.hype+10);credit('marco',`Crise contornada: ${c.t}`,oc==='marketing'?'Virou marketing':'');c.done=good?'Crise resolvida':'Crise encerrada'}
 else if(oc==='piora'){c.lvl=Math.min(5,c.lvl+1);c.bar=cl(c.bar+20,0,95);c.until=Math.max(c.until,S.D+2)}
 else if(oc==='nova_crise'){c.done='Esta crise acabou, mas abriu outra';c.next=r.text}
 else{c.bar=cl(c.bar-25,0,100)}
 save();renderCrisis();
 if(c.done){toast(c.done,c.t,'spark');setTimeout(()=>{const nx=c.next;S.crisis=null;ui.crOpen=0;renderCrisis();save();render();if(nx)setTimeout(()=>crisisNew(nx),800)},2600)}
}
function crLocal(text){const t=text.toLowerCase(),q=cl(30+Math.min(30,text.length/12)+(/(nota|pronunciamento|entrevista|advogad|acordo|reuni|desculpa|transpar)/.test(t)?15:0)+(/(mentir|negar|processar todo|ameaç)/.test(t)?-20:0),5,90);
 return {quality:q,good:{text:'O plano funcionou: a história perdeu força e as partes aceitaram a sua versão.',outcome:q>55?'resolve':'continua',effects:{rep:3,hype:2,mood:4,iago_trust:3}},
  bad:{text:'O plano saiu pela culatra: a imprensa achou contradições e a pressão aumentou.',outcome:'piora',effects:{rep:-4,hype:-2,mood:-5,iago_trust:-3}}}}
function crAct(a){
 if(a==='open'){renderCrisis(true);return}
 if(a==='close'){ui.crOpen=0;renderCrisis();return}
 if(a==='call'){ui.crOpen=0;renderCrisis();ui.app='msg';ui.cid=null;render();return}
 if(a==='plan'){const v=($('ctext').value||'').trim();if(!v){$('ctext').focus();return}return crPlan(v.slice(0,600))}
}
// Todo dia: a barra cresce a cada 2 dias sem ação; estourou ou venceu o prazo, a crise explode.
function crDay(){
 const c=S.crisis;if(!c||c.busy||c.done)return false;
 if(S.D-c.tick>=2){c.tick=S.D;c.bar=cl(c.bar+5+4*c.lvl,0,100)}
 if(c.bar<100&&S.D<c.until)return false;
 const L=c.lvl,loss=Math.round(Math.min(S.money*0.02*L,400000*L));S.money-=loss;S.rep=cl(S.rep-4*L);S.hype=cl(S.hype-3*L);S.fans=Math.max(0,Math.round(S.fans*(1-0.01*L)));moodlet('A crise explodiu',-4-2*L);iaTrust(-2*L);
 const msg=`Ninguém segurou "${c.t}". Prejuízo de ${money(loss)}, reputação e hype em queda.`;
 if(L<5){c.lvl++;c.bar=45;c.until=S.D+4;c.tick=S.D}else{S.crisis=null;credit('marco',`Crise que explodiu: ${c.t}`,'')}
 note('A crise explodiu',null,msg);
 sheet({who:'Crise',t:L<5?`A crise subiu para o nível ${L+1}`:'A crise passou por cima de vocês',x:msg,ch:[{l:L<5?'Abrir a crise':'Seguir em frente',f:()=>{if(S.crisis)setTimeout(()=>renderCrisis(true),300)}}]});
 return true;
}
function crCard(){const c=S.crisis;if(!c)return '';const left=c.until-S.D;
 return `<button class="crcard press" data-x="cr:open"><small>Crise · nível ${c.lvl} de 5 · prazo ${left<=0?'hoje':left+'d'}</small><b>${esc(c.t)}</b><span class="crbar"><i style="transform:scaleX(${c.bar/100})"></i></span></button>`}
