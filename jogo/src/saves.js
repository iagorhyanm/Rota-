/* ---------- VÁRIOS SAVES (3 espaços) + MEMÓRIA DE LONGO PRAZO POR CAPÍTULO ---------- */
// Cada espaço tem seu save local (localStorage) e, com conta, seu save na nuvem (/api/save?slot=N).
// Trocar de espaço salva o atual e recarrega a página já no outro.
function slotPeek(n){try{const x=JSON.parse(localStorage.getItem(slotKey(n))||'null');return x&&x.v===3?{D:x.D,fans:x.fans,money:x.money,at:x.savedAt||0}:null}catch(e){return null}}
function slotsCard(){
 if(ACC&&!ui.slotCloud&&!ui.slotLoading){ui.slotLoading=1;accApi('/api/save?list=1').then(r=>{ui.slotCloud=r.slots||{};ui.slotLoading=0;if(ui.app==='settings')render()}).catch(()=>{ui.slotLoading=0})}
 const rows=[1,2,3].map(n=>{const l=n===SLOT?{D:S.D,fans:S.fans,money:S.money}:slotPeek(n),c=ui.slotCloud&&ui.slotCloud[n],x=l||c,cur=n===SLOT;
  const sub=x?`${dTxt(x.D)} · ${num(x.fans)} fãs · ${money(x.money)}${!l&&c?' · só na nuvem':''}`:'Vazio';
  const act=cur?'<em class="okc" style="font-style:normal;font-size:13px">Jogando</em>':x?`<button class="btn press" data-x="slot:go:${n}" style="min-width:84px">Jogar</button>`:`<button class="btn g press" data-x="slot:new:${n}" style="min-width:84px">Usar</button>`;
  return `<div class="row"><div class="tx"><b>Espaço ${n}</b><small>${esc(sub)}</small></div>${act}</div>`}).join('');
 return `<div class="sec" style="font-size:14px;margin:4px 0 8px">Saves</div><div class="list" style="margin-bottom:10px">${rows}</div>`}
function slotAct(a,n){n=+n;if(!(n>=1&&n<=3)||n===SLOT)return;
 if(a==='go'){save();localStorage.setItem('dqam-slot',String(n));location.reload();return}
 if(a==='new'){sheet({who:`Espaço ${n}`,t:'Como começar este save?',x:'Você pode começar uma carreira nova do primeiro dia em Marabá ou copiar o save que está jogando agora (o original continua no espaço '+SLOT+').',
  ch:[{l:'Carreira nova',f:()=>{const x=fresh();x.savedAt=Date.now();localStorage.setItem(slotKey(n),JSON.stringify(x));save();localStorage.setItem('dqam-slot',String(n));location.reload()}},
      {l:'Copiar o save atual',f:()=>{save();const x=JSON.parse(JSON.stringify(S));x.savedAt=Date.now();localStorage.setItem(slotKey(n),JSON.stringify(x));localStorage.setItem('dqam-slot',String(n));location.reload()}},
      {l:'Cancelar',f:()=>{}}]})}}
/* memória: a cada 60 dias de jogo vira um capítulo resumido, e os resumos vão para a IA */
const MEMO_EVERY=60;
function memoDay(){
 if(S.memoAt===undefined){S.memoAt=S.D;S.memo=S.memo||[];return}
 if(S.D-S.memoAt<MEMO_EVERY||ui.memoBusy)return;
 const D0=S.memoAt,D1=S.D;S.memoAt=S.D;
 const ev=S.notes.filter(n=>n.D>=D0&&n.D<D1).reverse().map(n=>`${dShort(n.D)}: ${n.t}${n.d?' ('+n.d+')':''}`).slice(-40);
 const cr=(S.credits||[]).filter(c=>c.D>=D0&&c.D<D1).map(c=>c.t||c.n).filter(Boolean).slice(-10);
 const mem=Object.entries(S.mem||{}).flatMap(([k,v])=>v.filter(x=>x).slice(-3).map(x=>k+': '+x)).slice(-12);
 const local=()=>{const top=[...cr,...ev.map(x=>x.split(': ').slice(1).join(': '))].slice(0,6);return top.length?top.join('; ')+'.':'Meses tranquilos, sem grandes acontecimentos.'};
 const push=t=>{S.memo=S.memo||[];S.memo.push({D0,D1,t:String(t).slice(0,600),fans:S.fans,money:S.money});if(S.memo.length>60)S.memo.splice(0,S.memo.length-60)};
 if(!AI||(!ev.length&&!cr.length)){push(local());return}
 ui.memoBusy=1;
 AI.json(`${WORLD}\n\nResuma este capítulo da carreira (de ${dShort(D0)} a ${dShort(D1)}) em 2 a 4 frases, em português do Brasil, como um narrador que lembra dos fatos que importam para o futuro: promessas, brigas, conquistas, dívidas, quem ajudou e quem atrapalhou. Use nomes. Fatos:\n${ev.join('\n')}${cr.length?'\nMarcos: '+cr.join('; '):''}${mem.length?'\nMemórias dos personagens: '+mem.join(' | '):''}\nFãs agora: ${num(S.fans)}. Caixa: ${money(S.money)}.\nResponda SOMENTE com JSON: {"summary":"texto"}`,{modelTier:'quick',cache:false})
  .then(o=>push(o&&typeof o.summary==='string'&&o.summary.trim()?o.summary:local())).catch(()=>push(local())).finally(()=>{ui.memoBusy=0;save()});
}
function memoCtx(){const m=(S.memo||[]).slice(-6);return m.length?`\nMemória da carreira (capítulos anteriores, do mais antigo ao mais recente): ${m.map(x=>`[${dShort(x.D0)} a ${dShort(x.D1)}] ${x.t}`).join(' ')}`:''}
