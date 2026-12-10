{
/* =========================================================
   DO QUARTO AO MUNDO — v0.3
   Você é Victor, irmão e empresário do Iago (Marabá, PA)
   ========================================================= */

/* ---------- DADOS ---------- */
const PH=[
 {n:'O Quarto',min:0,cap:40,price:15,venue:'Barzinho na Marabá Pioneira'},
 {n:'Marabá',min:1000,cap:600,price:30,venue:'Casa de show na Nova Marabá'},
 {n:'O País',min:50000,cap:8000,price:80,venue:'Turnê nacional'},
 {n:'O Mundo',min:1e6,cap:40000,price:250,venue:'Festival internacional'},
 {n:'A Lenda',min:1e7,cap:70000,price:400,venue:'Estádio'}];
const STORY=[null,
 {t:'Marabá descobriu o Iago',w:'Capítulo 2',x:'Mil pessoas seguem o Iago. Na fila da padaria da Folha 28 pedem foto. Ele te olha sem acreditar: "Mano... isso tá acontecendo mesmo?"'},
 {t:'O Brasil inteiro canta',w:'Capítulo 3',x:'50 mil fãs. O Iago sai de Marabá para cantar no país inteiro, as gravadoras começaram a ligar e, pela primeira vez, chegam propostas de fora do Brasil. O mundo começou a ouvir.'},
 {t:'Hello, world',w:'Capítulo 4',x:'Um milhão de fãs. Primeiro voo internacional. O Iago cochila no seu ombro, igual quando eram crianças.'},
 {t:'A superestrela',w:'Capítulo 5',x:'Dez milhões. Estádios, recordes, o mundo inteiro falando dele. E ainda é o seu irmão caçula.'}];
const TITLES=['Neon no Peito','Madrugada Azul do Pará','Fica Mais Um Pouco','Rádio Velho','Cidade Acordada','Holofote','Sem Mapa','Primeira Vez na Orla','Meia-Noite em Você','Cartas no Varal','Corre Comigo','Vinil da Folha 28','Céu de Neon','Hoje Não, Marabá','Telhado de Zinco','Sinal Fechado','Hora Dourada do Tocantins','Northbound Heart','Ribbon Lights','Tide of You','Static Love','Glass Rooftops','Summer in Marabá','Neon Ribeirinho','Tyrant','Sixty Carriages','Senhor Aranha','Ghosted','Meninos e Meninas','II Most Wanted','Aurora','Por Você','Sonho Bom','Mande Um Sinal'];
const ALBUM_IDEAS=['Escândalo Íntimo','Renaissance','I3','Memórias Póstumas'];
const ACTS={
 vocal:{n:'Ensaiar vocal',e:12,d:'Vocal sobe',v:'ensaiar'},
 comp:{n:'Compor',e:12,d:'Composição sobe; pode sair música',v:'compor'},
 palco:{n:'Ensaiar palco',e:12,d:'Palco sobe',v:'ensaiar o palco'},
 post:{n:'Postar nas redes',e:5,d:'Hype e fãs',v:'postar nada'},
 show:{n:'Fazer show',e:20,d:'Cachê e fãs',v:'fazer show'},
 rec:{n:'Gravar (caseiro)',e:15,c:300,d:'R$ 300 · vira faixa',v:'gravar'},
 recp:{n:'Gravar c/ produtor',e:15,c:1500,d:'R$ 1.500 · faixa melhor',v:'gravar'},
 rel:{n:'Lançar single',e:5,d:'Streams todo dia',v:'lançar o single'},
 bico:{n:'Anthony faz um bico',e:0,d:'+R$ 300 no caixa'},
 rest:{n:'Descansar',e:-35,d:'Humor +3'},
 bro:{n:'Rolê de irmãos',e:-15,c:100,d:'R$ 100 · relação +8, humor +6'},
 ingles:{n:'Aula de inglês',e:8,c:80,d:'R$ 80 · inglês sobe',v:'estudar inglês'}};
const SLOTS=[1,3,5]; // ter, qui, sáb
const TEAM={
 canto:{n:'Professora de canto',w:250,f:0,d:'Vocal +1/semana'},
 teacher:{n:'Teacher Mel — inglês',w:300,f:0,d:'Inglês +1,5/semana'},
 fono:{n:'Fonoaudióloga Clara',w:450,f:1500,d:'Vocal +0,5 e energia +2/semana'},
 bia:{n:'Bia — redes sociais',w:350,f:1000,d:'Hype +4/semana'},
 prod:{n:'DJ Kaique — produtor fixo',w:2000,f:1000,d:'Toda gravação sai com produtor'},
 coach:{n:'Coach de bem-estar',w:900,f:20000,d:'Humor tende a ficar mais alto'},
 press:{n:'Assessor de imprensa',w:1200,f:50000,d:'Reputação +1/semana'},
 seg:{n:'Equipe de segurança',w:8000,f:1e6,d:'Menos fofoca e paparazzi'}};
const APPS=[
 {id:'agenda',n:'Agenda',ic:'calendar',c:'linear-gradient(140deg,#ff3d7f,#ff6a4d)',f:0},
 {id:'iago',n:'Iago',ic:'user',c:'linear-gradient(140deg,#ff9a3d,#ff6a2b)',f:0},
 {id:'msg',n:'Mensagens',ic:'msg',c:'linear-gradient(140deg,#2bd46b,#14a552)',f:0},
 {id:'notif',n:'Alertas',ic:'bell',c:'linear-gradient(140deg,#6e9bff,#3f6ef0)',f:0},
 {id:'deals',n:'Compromissos',ic:'clip',c:'linear-gradient(140deg,#ff7ac8,#d43fa0)',f:0},
 {id:'studio',n:'Estúdio',ic:'mic',c:'linear-gradient(140deg,#20c9b5,#0e8f86)',f:0},
 {id:'bank',n:'Banco',ic:'wallet',c:'linear-gradient(140deg,#38b6ff,#0a7fd0)',f:0},
 {id:'career',n:'Carreira',ic:'film',c:'linear-gradient(140deg,#c58bff,#8a5cf0)',f:0},
 {id:'trophy',n:'Conquistas',ic:'trophy',c:'linear-gradient(140deg,#ffd45c,#f0a81c)',f:0},
 {id:'mail',n:'E-mail',ic:'mail2',c:'linear-gradient(140deg,#5ad1ff,#2a8fd6)',f:200},
 {id:'travel',n:'Viagens',ic:'plane',c:'linear-gradient(140deg,#7ee0c3,#1fa37f)',f:300},
 {id:'assets',n:'Patrimônio',ic:'home',c:'linear-gradient(140deg,#e2b97a,#a8783a)',f:10000},
 {id:'settings',n:'Ajustes',ic:'clip',c:'linear-gradient(140deg,#8a94a8,#4b5466)',f:0},
 {id:'feed',n:'Trending',ic:'trend',c:'linear-gradient(140deg,#ff5a7a,#d9254d)',f:300},
 {id:'invites',n:'Convites',ic:'mail',c:'linear-gradient(140deg,#ffb84d,#f08a1c)',f:500},
 {id:'places',n:'Lugares',ic:'place',c:'linear-gradient(140deg,#ff6b5b,#d63a2e)',f:1000},
 {id:'team',n:'Equipe',ic:'users',c:'linear-gradient(140deg,#7c8cff,#4f5be0)',f:1000},
 {id:'charts',n:'Paradas',ic:'chart',c:'linear-gradient(140deg,#34d399,#0e9f6e)',f:5000},
 {id:'label',n:'Gravadora',ic:'disc',c:'linear-gradient(140deg,#8a94a8,#4b5466)',f:50000}];
/* contatos: f = fãs para liberar; k = tipo; p = personalidade para a IA */
const CT=[
 {id:'iago',n:'Iago',r:'Seu irmão caçula',f:0,c:'#ff3d7f',k:'bro',p:'O próprio Iago, irmão caçula de Anthony e Victor. Cantor talentoso, sensível, engraçado, escreve em minúsculas, gírias do Norte ("mano", "égua", "bora"). Ama a família e tem medo de decepcionar.'},
 {id:'mae',n:'Nelinha',r:'Sua mãe',f:0,c:'#ff9a3d',k:'fam',p:'Nelinha, mãe de Victor, Anthony e Iago. Carinhosa, religiosa, preocupada com comida e estudo, manda áudio e muitos "filho".'},
 {id:'pai',n:'Renato',r:'Seu pai',f:0,c:'#6e9bff',k:'fam',p:'Renato, pai de Victor, Anthony e Iago. Trabalhador, desconfiado da carreira musical no começo, poucas palavras, orgulho escondido.'},
 {id:'helena',n:'Helena',r:'Sua esposa',f:0,c:'#c58bff',k:'fam',p:'Helena, esposa de Anthony, enfermeira em Marabá. Carinhosa, bem-humorada e sincera; apoia o sonho do Iago, mas cobra que Anthony não esqueça do casamento nem de descansar.'},
 {id:'victor',n:'Victor',r:'Seu irmão mais velho',f:0,c:'#38b6ff',k:'fam',p:'Victor, irmão mais velho de Anthony e Iago, marido da Carla e pai de Theo e Luísa. Responsável, protetor, dá conselhos práticos e às vezes duvida que a carreira dê certo.'},
 {id:'carla',n:'Carla',r:'Sua cunhada, esposa do Victor',f:0,c:'#ffd45c',k:'fam',p:'Carla, cunhada de Anthony, esposa do Victor e mãe de Theo e Luísa. Prática, estilosa, apaixonada por moda, futura sócia do Iago na grife Étoile.'},
 {id:'mel',n:'Teacher Mel',r:'Professora de inglês da Folha 31',f:0,c:'#6e9bff',k:'pro',p:'Teacher Mel, professora de inglês em Marabá, animada, mistura inglês e português nas mensagens, acredita muito no Iago.'},
 {id:'bene',n:'Mestre Bené',r:'Violonista veterano da Marabá Pioneira',f:50,c:'#c8a26e',k:'local',p:'Mestre Bené, violonista de 70 anos da Marabá Pioneira, tocou com grandes nomes do brega, fala devagar e cheio de sabedoria, chama o Iago de "menino".'},
 {id:'raimunda',n:'Dona Raimunda',r:'Vizinha da Folha 28',f:100,c:'#ff9ad0',k:'local',p:'Dona Raimunda, vizinha fofoqueira e carinhosa da Folha 28, sabe tudo da rua, manda áudio e corrente.'},
 {id:'ze',n:'Seu Zé',r:'Dono da pastelaria da Folha 28',f:150,c:'#ffb84d',k:'local',p:'Seu Zé, dono da pastelaria da Folha 28, bonachão, torce pelo Iago desde o começo.'},
 {id:'padre',n:'Padre Júlio',r:'Paróquia da Folha 28',f:300,c:'#8a94a8',k:'local',p:'Padre Júlio, pároco jovem e moderno da Folha 28, gosta de música, apoia o Iago e lembra da fé e da humildade.'},
 {id:'clara',n:'Clara',r:'Fonoaudióloga',f:1500,c:'#20c9b5',k:'pro',p:'Clara, fonoaudióloga especializada em cantores, técnica e cuidadosa com a voz do Iago.'},
 {id:'bia',n:'Bia',r:'Fotógrafa da Folha 31',f:300,c:'#20c9b5',k:'pro',p:'Bia, fotógrafa da Folha 31, melhor amiga do Iago, criativa e animada.'},
 {id:'thay',n:'Thaynara Rios',r:'Influenciadora de Marabá',f:400,c:'#ff9ad0',k:'local',p:'Thaynara Rios, influenciadora famosa em Marabá, adora fofoca e trends.'},
 {id:'beto',n:'Beto Show',r:'Locutor da Rádio Itacaiúnas FM',f:800,c:'#ffb84d',k:'local',p:'Beto Show, locutor animado da rádio de Marabá, fala como locutor.'},
 {id:'kaique',n:'DJ Kaique',r:'Produtor da Cidade Nova',f:1000,c:'#7c8cff',k:'pro',p:'DJ Kaique, produtor musical da Cidade Nova, ambicioso, fala de beats e BPM.'},
 {id:'pantera',n:'MC Pantera',r:'Funkeiro do São Félix',f:1500,c:'#ff5a7a',k:'star',fee:1500,boost:5,p:'MC Pantera, funkeiro marrento do São Félix, mas de bom coração.'},
 {id:'vidal',n:'Marcos Vidal',r:'Empresário famoso',f:3000,c:'#8a94a8',k:'pro',p:'Marcos Vidal, empresário poderoso e manipulador que quer tirar o Iago do Victor.'},
 {id:'lucas',n:'Lucas Mendes',r:'Jornalista do Portal Pop',f:5000,c:'#ffb84d',k:'pro',p:'Lucas Mendes, jornalista do Portal Pop, simpático mas sempre atrás de um furo.'},
 {id:'lari',n:'Lari',r:'Rainha do pop brasileiro',f:10000,c:'#ff6bd6',k:'star',fee:20000,boost:12,p:'Lari, a maior popstar do Brasil, carioca, confiante, debochada e generosa. Descobriu o Iago pelo vídeo viral e virou uma espécie de madrinha artística.'},
 {id:'duda',n:'Duda Brisa',r:'Cantora de funk-pop',f:20000,c:'#ff5a7a',k:'star',fee:8000,boost:8,p:'Duda Brisa, cantora de funk-pop, competitiva.'},
 {id:'carol',n:'Carol Teixeira',r:'A&R da Nova Records',f:50000,c:'#38b6ff',k:'pro',p:'Carol Teixeira, A&R da gravadora Nova Records, objetiva e focada em números.'},
 {id:'rafa',n:'Rafa Lins',r:'Cantor pop',f:80000,c:'#2bd46b',k:'star',fee:25000,boost:10,p:'Rafa Lins, cantor pop galã, simpático mas vaidoso.'},
 {id:'thiago',n:'Thiago Vox',r:'Apresentador da TV Planeta',f:100000,c:'#ffd45c',k:'tv',p:'Thiago Vox, apresentador de auditório da TV Planeta, exagerado e carismático.'},
 {id:'luli',n:'Luli',r:'Cantora pop gaúcha',f:150000,c:'#ffa3b1',k:'star',fee:40000,boost:11,p:'Luli, cantora pop gaúcha, ousada, divertida, fala "bah" e "tchê".'},
 {id:'ana',n:'Ana Lua',r:'Popstar rival',f:250000,c:'#ff6b5b',k:'star',fee:80000,boost:14,p:'Ana Lua, popstar brasileira arrogante que vê o Iago como ameaça.'},
 {id:'santiago',n:'Santiago',r:'Astro do reggaeton colombiano',f:50000,c:'#ffb84d',k:'star',fee:120000,boost:15,p:'Santiago, astro do reggaeton de Medellín, charmoso, mistura espanhol e português ("parcero", "mano").'},
 {id:'chuy',n:'Chuy Alcázar',r:'Fenômeno dos corridos mexicanos',f:80000,c:'#34d399',k:'star',fee:150000,boost:15,p:'Chuy Alcázar, fenômeno mexicano dos corridos tumbados, tranquilo, fala espanhol simples ("compa", "qué onda").'},
 {id:'raiz',n:'Raiz Serena',r:'Banda brasileira de reggae',f:1e6,c:'#2bd46b',k:'star',fee:60000,boost:12,p:'Raiz Serena, banda de reggae brasileira, espiritual e tranquila.'},
 {id:'cat',n:'Cat Monroe',r:'Popstar americana',f:1e6,c:'#ff3d7f',k:'cat',fee:300000,boost:18,p:'Cat Monroe, popstar americana, doce, divertida, voz aguda e enorme, escreve em inglês misturado com português aprendido. Possível par romântico do Iago.'},
 {id:'jay',n:'Jay Reyes',r:'Produtor americano',f:2e6,c:'#34d399',k:'star',fee:450000,boost:20,p:'Jay Reyes, superprodutor americano, fala em inglês, direto e perfeccionista.'},
 {id:'mia',n:'Mia Park',r:'Estrela do K-pop',f:5e6,c:'#7c8cff',k:'star',fee:600000,boost:16,p:'Mia Park, estrela do K-pop, educada e disciplinada, escreve em inglês.'}];
const allCT=()=>CT.concat(S.dyn||[]);
const ctById=id=>allCT().find(c=>c.id===id);
const PLACES=[
 {id:'orla',n:'Orla Sebastião Miranda',d:'Pôr do sol no Tocantins, Marabá Pioneira',f:0,c:20,m:5,b:2},
 {id:'pastel',n:'Pastelaria do Seu Zé',d:'Pastel e caldo de cana na Folha 28',f:0,c:40,m:5},
 {id:'praia',n:'Praia do Tucunaré',d:'Só no verão do rio (julho a setembro)',f:0,c:80,m:12,b:3,season:1},
 {id:'pizza',n:'Pizzaria Forno a Lenha',d:'A preferida da família, na Cidade Nova',f:500,c:120,m:8,b:3,meet:['thay']},
 {id:'bistro',n:'Bistrô Jardim',d:'Na Nova Marabá; jornalistas e produtores jantam lá',f:5000,c:400,m:12,meet:['lucas','kaique','beto','pantera']},
 {id:'sushi',n:'Sushi Kaze, Belém',d:'Mesa disputada por artistas da cena',f:30000,c:1200,m:15,meet:['duda','rafa','carol','lari']},
 {id:'terraco',n:'Terraço Aurora, São Paulo',d:'O rooftop dos famosos',f:200000,c:5000,m:20,meet:['ana','thiago','luli','lari']},
 {id:'miami',n:'Casa Latina, Miami',d:'Onde o reggaeton se encontra',f:50000,c:12000,m:20,meet:['santiago','chuy']},
 {id:'ny',n:'Maison Céleste, Nova York',d:'Reserva com meses de espera',f:1e6,c:25000,m:25,meet:['cat','jay','raiz']},
 {id:'ilha',n:'Resort Ilha Privada',d:'Uma semana longe de tudo',f:5e6,c:150000,m:40,b:10,meet:['mia','cat'],full:1}];
const ACH=[
 {id:'song',n:'Primeira composição',d:'Iago terminou a primeira música',c:s=>s.ti>0},
 {id:'rel',n:'Tá no ar',d:'Primeiro single lançado',c:s=>s.tracks.some(t=>t.out)},
 {id:'viral',n:'O vídeo',d:'O vídeo do Iago viralizou',c:s=>s.flags.viral},
 {id:'k1',n:'Mil vozes',d:'1 mil fãs',c:s=>s.fans>=1000},
 {id:'tv',n:'Na TV Planeta',d:'Primeira vez na TV',c:s=>s.flags.tvp},
 {id:'album',n:'Primeiro álbum',d:'Lançou um álbum completo',c:s=>s.albums.length>0},
 {id:'chart',n:'Nas paradas',d:'Uma música no Top 10',c:s=>s.flags.chart},
 {id:'no1',n:'Número 1',d:'Topo das paradas',c:s=>s.flags.no1},
 {id:'feat',n:'Parceria de peso',d:'Primeiro feat com um famoso',c:s=>s.tracks.some(t=>t.feat)},
 {id:'prize',n:'Troféu na estante',d:'Venceu um prêmio',c:s=>s.flags.prize},
 {id:'actor',n:'Luz, câmera, Iago',d:'Primeiro papel como ator',c:s=>s.credits.some(c=>c.k==='role')},
 {id:'k50',n:'O país conhece',d:'50 mil fãs',c:s=>s.fans>=50000},
 {id:'m1',n:'Milhões de vozes',d:'1 milhão de fãs',c:s=>s.fans>=1e6},
 {id:'grammy',n:'Gramofone dourado',d:'Venceu um Grammy',c:s=>s.grammys>0},
 {id:'oscar',n:'A estatueta',d:'Venceu um Oscar',c:s=>s.flags.oscar},
 {id:'copa',n:'Todo Mundo no Rio',d:'Show histórico em Copacabana',c:s=>s.flags.copa},
 {id:'etoile',n:'Étoile',d:'Abriu a grife com a Carla',c:s=>s.flags.etoile},
 {id:'love',n:'Amor de palco',d:'Iago e Cat começaram a namorar',c:s=>s.cat.st>=4&&s.cat.st<7},
 {id:'wed',n:'Sim, aceito',d:'Iago e Cat se casaram',c:s=>s.cat.st===6},
 {id:'cash',n:'Primeiro milhão',d:'R$ 1 milhão em caixa',c:s=>s.money>=1e6},
 {id:'lenda',n:'Lenda',d:'10 milhões de fãs',c:s=>s.fans>=1e7},
 {id:'perfect',n:'Show perfeito',d:'5 estrelas num show ao vivo',c:s=>s.flags.perfect},
 {id:'bond',n:'Irmãos de verdade',d:'Relação em 100',c:s=>s.bond>=99.5}];
const CHART=[['Febre de Verão','Lia Moraes'],['Me Liga Amanhã','Os Dois Lados'],['Pele de Néon','Bruno Kalil'],['Sintonia Fina','Duda Brisa'],['Volta pro Meu Céu','Rafa Lins'],['Ácido','Nina Rosa'],['Domingo de Farol','Banda Farol'],['Ouro de Lua','Ana Lua'],['Lua de Papel','Lari'],['Rua 9','MC Kito']];
const GCHART=[['Velvet Orbit','Cat Monroe'],['No Speed Limit Love','Jay Reyes & Kodi'],['Butterfly Code','Mia Park'],['Medellín de Noche','Santiago'],['Neon Thunder','Zara Quinn'],['Corrido del Alma','Chuy Alcázar'],['Areia Dourada','Lari'],['Fever Garden','Nova Kidz'],['Origami Skies','Sky Ortiz'],['Eco Distante','Lumen']];
const CAT_ST=['Não se conhecem','Conhecidos','Amigos','Ficando','Namorando','Noivos','Casados','Ex'];

/* ---------- ESTADO ---------- */
const KEY='dqam-save-v3';
const fresh=()=>({v:3,D:1,money:800,fans:12,hype:5,energy:80,mood:70,bond:70,vocal:20,comp:10,stage:10,rep:5,
 songs:[],tracks:[],albums:[],credits:[],grammys:0,team:{},studio:false,label:false,plan:['vocal','post','show'],log:[],flags:{},zero:0,phase:0,over:false,last:null,ti:0,
 mls:[],notes:[],feed:[],inv:[],th:{},unread:{},rel:{iago:80,mae:85,pai:45,helena:80,victor:65,carla:70},known:{iago:1,mae:1,pai:1,helena:1,victor:1,carla:1},apps:{},cd:{},ach:{},L:{},dined:0,uid:1,
 dyn:[],fx:[],q:[],mq:[],nb:0,seen:{},deals:[],reports:[],en:15,leads:[],mail:[],leadq:[],docs:{},own:{},trip:null,boost:{},cat:{st:0,since:0,pub:0},wk:{f0:12,m0:800,msgs:[]},etoile:0,ended:''});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if((!S||S.v!==3)&&window.BUNDLED_SAVE&&window.BUNDLED_SAVE.v===3){const base=fresh(),x=window.BUNDLED_SAVE;for(const k in base)if(x[k]===undefined)x[k]=base[k];S=migrate(x)}
let isNew=!S||S.v!==3;if(isNew)S=fresh();
function migrate(x){if(!x.known.helena){x.known.helena=1;x.known.victor=1;x.rel.helena=80;x.rel.victor=65}if(!x.flags.anth){x.flags.anth=1;for(const k in x.th){if(k==='victor')continue;x.th[k].forEach(m=>{if(m.f==='t')m.t=m.t.replace(/\bVictor\b/g,'Anthony')})}}x.dyn=x.dyn||[];x.fx=x.fx||[];x.q=x.q||[];x.mq=x.mq||[];x.nb=x.nb||0;x.seen=x.seen||{};x.deals=x.deals||[];x.reports=x.reports||[];x.leads=x.leads||[];x.mail=x.mail||[];x.leadq=x.leadq||[];x.docs=x.docs||{};x.own=x.own||{};x.boost=x.boost||{};if(x.en==null)x.en=15;if(!x.flags.rw){x.flags.rw=1;const M={"Golden Hour": "Hora Dourada do Tocantins", "Midnight Drive": "Northbound Heart", "Paper Hearts": "Ribbon Lights", "Gravity": "Tide of You", "Satellite": "Static Love", "Afterglow": "Glass Rooftops", "Run Back": "Summer in Marabá", "Fireworks": "Neon Ribeirinho", "Primeira Vez": "Primeira Vez na Orla", "Vinil": "Vinil da Folha 28", "Telhado": "Telhado de Zinco", "Hoje Não": "Hoje Não, Marabá", "Madrugada Azul": "Madrugada Azul do Pará"};const fix=t=>{if(typeof t!=='string')return t;for(const k in M)t=t.split(k).join(M[k]);return t};(x.songs||[]).forEach(o=>o.t=fix(o.t));(x.tracks||[]).forEach(o=>o.t=fix(o.t));(x.credits||[]).forEach(o=>o.t=fix(o.t));(x.feed||[]).forEach(o=>o.t=fix(o.t));for(const k in x.th)x.th[k].forEach(m=>m.t=fix(m.t))}return x}
S=migrate(S);
let cloud=null,uidKey=null,saveT=null,cloudAt=0;
const save=()=>{S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(cloud){clearTimeout(saveT);saveT=setTimeout(()=>{cloud.set({json:JSON.stringify(S),at:S.savedAt}).catch(()=>{})},1500)}};
const ui={app:null,cid:null,newMsg:0,busy:false,typing:null,inbox:[]};
let AI=null;

/* ---------- UTIL ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('pt-BR',{notation:'compact',maximumFractionDigits:1});
const money=v=>(v<0?'−':'')+'R$ '+(Math.abs(v)<10000?Math.round(Math.abs(v)).toLocaleString('pt-BR'):nf.format(Math.abs(v)));
const num=v=>Math.abs(v)<10000?Math.round(v).toLocaleString('pt-BR'):nf.format(v);
const ic=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
const phaseOf=f=>PH.reduce((p,x,i)=>f>=x.min?i:p,0);
const MON=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],MD=[31,28,31,30,31,30,31,31,30,31,30,31],WD=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
function dateOf(D){let d=(D-1)%365,m=0;while(d>=MD[m]){d-=MD[m];m++}return{d:d+1,m,y:Math.floor((D-1)/365)+1,wd:(D-1)%7}}
const dTxt=D=>{const x=dateOf(D);return `${WD[x.wd]}, ${x.d} ${MON[x.m]} · Ano ${x.y}`};
const dShort=D=>{const x=dateOf(D);return `${x.d} ${MON[x.m]}, ano ${x.y}`};
const age=()=>15+Math.floor((S.D-1)/365);
const woy=()=>Math.floor(((S.D-1)%365)/7)+1;
const sat=()=>1/Math.sqrt(1+S.fans/8000)*(S.fans>1e8?(1e8/S.fans)**2:1);
const mm=()=>0.6+S.mood/150;
const addF=n=>{const f=Math.max(0,Math.round(n*sat()*fxMult('fans')));S.fans+=f;return f};
const earn=(k,v)=>{S.money+=v;S.L[k]=(S.L[k]||0)+v};
const gain=a=>(3.5*(1-a/115)+Math.random())*mm();
const newTitle=()=>{const t=TITLES[S.ti%TITLES.length];S.ti++;return S.ti>TITLES.length?t+' (Parte '+(Math.floor((S.ti-1)/TITLES.length)+1)+')':t};
const log=t=>{S.log.unshift({D:S.D,t});if(S.log.length>90)S.log.length=90};
const note=(t,app,d)=>{S.notes.unshift({D:S.D,t,d:d||'',app,r:0});if(S.notes.length>90)S.notes.length=90};
const credit=(k,t,d)=>S.credits.push({D:S.D,k,t,d:d||'',age:age()});
const moodLabel=m=>m>=80?'Radiante':m>=60?'Animado':m>=40?'De boa':m>=25?'Pra baixo':'Desanimado';
const moodIc=m=>m>=60?'smile':m>=35?'meh':'frown';
const moodCol=m=>m>=60?'var(--ok)':m>=35?'var(--gold)':'var(--bad)';
function moodlet(t,now,v=0,w=0){S.mood=cl(S.mood+now);S.mls.unshift({t,now,v,w,D:S.D});if(S.mls.length>14)S.mls.length=14}
function inbound(cid,t){const th=S.th[cid]||[];if(th.slice(-3).some(m=>m.t===t))return;th.push({f:'t',t,D:S.D});if(th.length>60)th.splice(0,th.length-60);S.th[cid]=th;S.unread[cid]=(S.unread[cid]||0)+1;ui.inbox.push({cid,t})}
const can=id=>{const a=ACTS[id];if(a.c&&S.money<a.c)return false;
 if(id==='rec'||id==='recp')return S.songs.length>0;if(id==='rel')return S.tracks.some(t=>!t.out);return true};
const best=()=>Math.max(0,...S.tracks.filter(t=>t.out).map(t=>t.Q));

/* ---------- AÇÕES ---------- */
function quality(comp,prod){return cl(Math.round(0.4*comp+0.35*S.vocal+0.25*(prod+(S.studio?12:0)+(S.own&&S.own.estudio?18:0))+(S.mood-50)/5+rnd(-8,8)),1,100)}
function release(t,msgs,mult=1){
 if(t.g&&S.trend&&t.g===S.trend.g)mult*=1.35;if(S.own&&S.own.selo)mult*=1.2;if(t.lang==='es'){S.boost=S.boost||{};S.boost.latam=Math.min(0.25,(S.boost.latam||0)+0.02)}if(t.lang==='en'){S.boost=S.boost||{};S.boost.us=Math.min(0.25,(S.boost.us||0)+0.02);S.boost.eu=Math.min(0.25,(S.boost.eu||0)+0.02)}
 t.out=true;t.D=S.D;t.s=Math.round((0.8*S.fans+200)*(0.4+t.Q/60)*(1+S.hype/60)*(S.label?2:1)*mult);t.tot=t.tot||0;S.hype=cl(S.hype+8);
 if(t.Q>60)S.rep=cl(S.rep+2);
 msgs&&msgs.push(`Lançado: ${t.t}`);if(t.teased)t.s=Math.round(t.s*1.2);if(S.lastRelPost!==S.D){S.lastRelPost=S.D;postIago(`"${t.t}" já está em todas as plataformas. Corre ouvir!`,'estudio',{song:t.t,tags:['#'+t.t.replace(/[^A-Za-zÀ-ú0-9]/g,'')]});for(let i=0;i<2;i++)mkPost('fan',{song:t.t})}
 if(t.Q<50&&S.fans>800){moodlet(`Crítica detonou "${t.t}"`,-8,-2,2);S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`"${t.t}" é o lançamento mais esquecível do mês.`,l:Math.round(S.fans*0.05)+20});inbound('iago','viu o que falaram da música? tô mal, mano')}
 else if(t.Q>=75)moodlet(`Elogios para "${t.t}"`,6,1,2);
 if(t.fid&&!t.fo){t.fo=1;featOut(t)}
}
function doAct(id,msgs){
 const a=ACTS[id],ph=PH[S.phase];
 if(a.c){S.money-=a.c;S.L.outros=(S.L.outros||0)-a.c}
 S.energy-=a.e;
 if(id==='vocal')S.vocal=cl(S.vocal+gain(S.vocal));
 if(id==='comp'){S.comp=cl(S.comp+gain(S.comp));if(!fxFlag('block')&&Math.random()<(0.15+S.comp/400)*mm()){const t=newTitle();S.songs.push({t,c:S.comp,g:pick(GEN)});msgs.push(`Música nova: ${t}`);inbound('iago',`terminei uma música! chama "${t}". égua, ficou boa demais`)}}
 if(id==='palco')S.stage=cl(S.stage+gain(S.stage));
 if(id==='post'){S.hype=cl(S.hype+6+rnd(0,4));addF((S.fans*0.03+4+rnd(0,4))*(1+S.hype/50));S.posted=1}
 if(id==='show'){const pub=Math.round(Math.min(ph.cap,8+S.fans*0.15*(0.5+S.stage/100)*(1+S.hype/100)*(0.8+S.mood/250)));earn('shows',pub*ph.price*0.3);const f=addF((pub*0.25*(0.5+S.stage/100)+1)*mm());S.rep=cl(S.rep+0.3);S.stage=cl(S.stage+0.5);msgs.push(`${ph.venue}: ${num(pub)} pessoas, +${num(f)} fãs`)}
 if(id==='rec'||id==='recp'){const s=S.songs.shift();const prod=(id==='recp'||S.team.prod)?55:20;const Q=quality(s.c,prod);S.tracks.push({t:s.t,Q,out:false,s:0,tot:0,g:s.g,lyr:s.lyr,au:s.au,lang:s.lang,lid:s.id});msgs.push(`Gravada: ${s.t} (qualidade ${Q})`)}
 if(id==='rel')release(S.tracks.find(t=>!t.out),msgs);
 if(id==='bico')earn('bico',300);
 if(id==='bro'){S.bond=cl(S.bond+8);S.mood=cl(S.mood+6)}
 if(id==='ingles'){enGain(3+Math.random()*1.5);if(Math.random()<0.15)inbound('iago',pick(['the book is on the table kkkk tô brincando, aprendi coisa difícil hoje','a teacher mel disse que minha pronúncia melhorou!','mano, entendi uma música inteira em inglês sem legenda']))}
 if(id==='rest')S.mood=cl(S.mood+3);
}

/* ---------- O DIA ---------- */
function day(auto,live){
 const wd=(S.D-1)%7;let stop=false;
 if(wd===0){S.wk={f0:S.fans,m0:S.money,msgs:[]};S.L={};S.dined=0;S.posted=0}
 S.fx=S.fx.filter(x=>{if(x.until<=S.D){note(`Acabou: ${x.t}`);return false}return true});
 S.mq=S.mq.filter(m=>{if(m.D<=S.D){if(S.known[m.cid])inbound(m.cid,m.t);return false}return true});
 const si=SLOTS.indexOf(wd);
 if(si>-1){let id=S.plan[si];
  if(id&&ACTS[id].e>0&&S.energy-ACTS[id].e<8){S.wk.msgs.push('Iago estava exausto e descansou');id='rest'}
  const blk=id?blocked(id):'';
  if(blk)S.wk.msgs.push(`${ACTS[id].n} cancelado: ${blk}`);
  else if(id&&can(id)){
   if(S.mood<25&&!['rest','bro','bico'].includes(id)&&Math.random()<0.4)S.wk.msgs.push(`Iago não quis ${ACTS[id].v}`);
   else if(id==='show'&&live){S.liveShow=1;stop=true}
   else doAct(id,S.wk.msgs);
   if(S.energy<0){S.energy=0;S.bond=cl(S.bond-5);S.wk.msgs.push('Iago ficou exausto')}}}
 // streams diários
 const sm=fxMult('streams');
 S.tracks.forEach(t=>{if(!t.out||t.s<=0)return;const d=t.s/7*sm;t.tot+=d;earn('streams',d*0.0035*(S.label&&!(S.own&&S.own.selo)?0.35:1));addF(d*0.004*t.Q/60)});
 if(S.etoile)earn('etoile',S.etoile/7);
 S.energy=cl(S.energy+2);
 // acontecimentos do dia
 if(Math.random()<0.13)genIncoming();
 genFeed();
 if(Math.random()<0.06)genInvite();
 if(Math.random()<0.05)micro();
 storyBeats();
 docTick();
 S.leadq=S.leadq.filter(q=>{if(q.D<=S.D){leadReply(q);return false}return true});
 if(S.fans>=200&&Math.random()<0.03)referral();
 if(S.trip&&S.trip.until>S.D&&['us','eu'].includes(S.trip.reg))enGain(0.5);
 if(S.trip&&S.trip.until===S.D){note(`Voltaram de ${S.trip.city}`,'travel');S.trip=null}
 if(!stop&&dealTick())stop=true;
 if(!stop){const qi=S.q.findIndex(x=>x.D<=S.D);if(qi>-1){const it=S.q.splice(qi,1)[0];if(showChain(it))stop=true}}
 if(!stop&&S.D>10&&S.D>=S.nb&&Math.random()<0.12){const ev=pickBig();if(ev){sheet(ev);S.nb=S.D+5;stop=true}}
 if(!stop&&Math.random()<0.02){const ev=pickEvent();if(ev){sheet(ev);stop=true}}
 if(!stop&&catTick())stop=true;
 if(wd===6&&weekEnd())stop=true;
 S.D++;
 if(ending())stop=true;
 return stop;
}
function weekEnd(){
 let stop=false;
 for(const k in S.team){if(!S.team[k])continue;S.money-=TEAM[k].w;S.L.equipe=(S.L.equipe||0)-TEAM[k].w;
  if(k==='bia')S.hype=cl(S.hype+4);if(k==='teacher')enGain(1.5);if(k==='fono'){S.vocal=cl(S.vocal+0.5);S.energy=cl(S.energy+2)}if(k==='canto')S.vocal=cl(S.vocal+1);if(k==='press')S.rep=cl(S.rep+1);
  if(k==='motorista')S.energy=cl(S.energy+3);if(k==='stylist'){S.hype=cl(S.hype+2);S.mood=cl(S.mood+1)}if(k==='coreografo')S.stage=cl(S.stage+1);if(k==='nutri'){S.energy=cl(S.energy+2);S.mood=cl(S.mood+1)}if(k==='contador')earn('outros',Math.min(50000,Math.max(0,S.money*0.01)));if(k==='socialintl'){S.boost=S.boost||{};['latam','eu','us','asia'].forEach(x=>S.boost[x]=Math.min(0.25,(S.boost[x]||0)+0.003))}}
 if(!S.trend||S.D>S.trend.until){S.trend={g:pick(GEN),until:S.D+45+Math.floor(Math.random()*45)};note(`Em alta nas plataformas: ${S.trend.g}`,'studio','Músicas desse gênero rendem 35% mais')}
 S.money-=100;S.L.vida=-100;propWeek();
 S.tracks.forEach(t=>{if(t.out&&t.s>0){t.s=Math.round(t.s*Math.min(0.93,0.78+t.Q/600));if(t.s<20)t.s=0}});
 S.hype=cl(S.hype*0.92);
 if(Math.random()<0.01+S.hype/2500+(S.posted?0.02:0))viral();
 const base=S.team.coach?65:55;S.mood=cl(S.mood+(base-S.mood)*0.07);
 S.mood=cl(S.mood+fxSum('moodw'));S.hype=cl(S.hype+fxSum('hypew'));S.rep=cl(S.rep+fxSum('repw'));{const mw=fxSum('moneyw');if(mw)earn('outros',mw)}
 S.mls.forEach(m=>{if(m.w>0){S.mood=cl(S.mood+m.v);m.w--}});
 S.mls=S.mls.filter(m=>m.w>0||S.D-m.D<21);
 if(S.energy<=12)S.mood=cl(S.mood-4);if(S.bond<30)S.mood=cl(S.mood-2);
 S.energy=cl(S.energy+3);
 S.zero=(S.energy<=5||S.mood<=5)?S.zero+1:0;
 S.last={fans:S.fans-S.wk.f0,money:S.money-S.wk.m0};
 S.inv=S.inv.filter(v=>{if(v.dl<=S.D){note(`Convite expirou: ${INV[v.k].t}`,'invites');return false}return true});
 chartCheck();
 log(`<b>Semana até ${dShort(S.D)}</b> — ${S.wk.msgs.length?esc(S.wk.msgs.join(' · ')):'semana tranquila'}. Saldo ${money(S.money-S.wk.m0)}, fãs +${num(S.fans-S.wk.f0)}`);
 unlocks();achCheck();
 const np=phaseOf(S.fans);
 if(np>S.phase){S.phase=np;const st=STORY[np];sheet({who:st.w,t:st.t,x:st.x,ch:[{l:'Bora!',f:()=>{}}]});stop=true}
 return stop;
}
function viral(){
 S.hype=cl(S.hype+35);S.fans+=Math.max(200,Math.round(S.fans*0.4*sat()));const t=S.tracks.filter(t=>t.out).pop();if(t)t.s*=3;
 moodlet('Viralizou nas redes',12);mkPost('meme',{vid:1});mkPost('press',{t:'Vídeo do Iago viraliza e cantor ganha milhares de seguidores em um dia'});S.wk.msgs.push('Viralizou!');
 if(!S.flags.viral){S.flags.viral=1;credit('marco','O vídeo viral','Um vídeo despretensioso do Iago cantando estoura no Brasil');
  note('O vídeo do Iago viralizou no Brasil inteiro','feed','Ele tem '+age()+' anos');
  S.known.lari=1;S.rel.lari=45;inbound('lari','Oi! Aqui é a Lari. Vi o vídeo do teu irmão cantando e fiquei arrepiada. Esse menino tem algo. Me chama!');note('A Lari mandou mensagem!','msg','Rainha do pop brasileiro');
  S.inv.push({id:S.uid++,k:'tvp',dl:S.D+21});note('Convite: TV Planeta','invites')}
 else note('Um vídeo do Iago viralizou de novo','feed','Hype +35');
}
/* pequenos acontecimentos sem escolha */
const MICRO=[
 s=>s.fans>200&&['Uma fã reconheceu o Iago no Pátio Marabá e pediu foto','fan',3],
 s=>['O ventilador do quarto quebrou no meio do ensaio','meh',-2],
 s=>['Theo e Luísa fizeram um show imitando o tio Iago na sala','fam',5],
 s=>s.fans>2000&&['Tocaram música do Iago numa festa na Folha 32','fan',4],
 s=>['Choveu forte em Marabá e a energia caiu a noite toda','meh',-2],
 s=>s.fans>50000&&['Um meme com o Iago rodou o Twitter inteiro','fan',4],
 s=>s.fans>1e6&&['Paparazzi seguiram o Iago até a academia','meh',-4],
 s=>['A Nelinha mandou um áudio de 4 minutos rezando pelo Iago','fam',4],
 s=>s.fans>5000&&['Um fã tatuou o nome do Iago no braço','fan',3],
 s=>s.fans>100000&&['Uma marca mandou uma caixa de presentes','fan',3],
 s=>s.phase<=1&&['Faltou água na Folha 28 e o Iago ensaiou sem banho','meh',-1],
 s=>s.phase<=1&&['O Iago ganhou um açaí de graça na Velha Marabá por ser "o menino que canta"','fan',3],
 s=>s.phase<=1&&['Um motorista de mototáxi pediu pro Iago cantar no caminho','fan',2],
 s=>['O Iago achou o primeiro caderno de letras dele, de quando tinha 10 anos','fam',4],
 s=>['O violão desafinou de vez e precisou trocar as tarraxas','meh',-2],
 s=>s.phase<=1&&['Um pôr do sol bonito na Orla inspirou o Iago','fan',3],
 s=>['A Helena levou bolo de macaxeira pro ensaio','fam',3],
 s=>s.fans>800&&['Um professor da escola elogiou o Iago na frente da turma','fan',3],
 s=>s.phase<=1&&['O calor de 37 graus derrubou a energia de todo mundo','meh',-2],
 s=>s.fans>300&&['Uma criança na rua cantou a música do Iago errado e ele achou lindo','fan',3],
 s=>['O Victor mandou um meme do Iago no grupo da família','fam',2]];
function micro(){const ok=MICRO.map(f=>f(S)).filter(Boolean);if(!ok.length)return;const m=pl('micro'+ok.length,ok);S.mood=cl(S.mood+m[2]);note(m[0],null,m[2]>0?'Humor do Iago subiu':'Humor do Iago caiu')}
/* marcos da história (dossiê) */
function storyBeats(){
 const a=age();
 if(a>=18&&!S.flags.adult){S.flags.adult=1;credit('marco','Iago faz 18 anos','Agora é maior de idade');inbound('iago','18 ANOS, MANO. tô velho kkkk');moodlet('Aniversário de 18 anos',10)}
 if(S.fans>=1e6&&!S.flags.carlaE&&S.money>500000){S.flags.carlaE=1;inbound('carla','Anthony, tive uma ideia: e se a gente abrisse uma grife com o Iago? Já tenho até o nome: Étoile.')}
 if(S.fans>=1e7&&a>=30&&S.albums.length>=4&&!S.flags.hiato&&Math.random()<0.0012){S.flags.hiato=1;hiatoEvent()}
}

/* ---------- GERADORES ---------- */
const HANDLES=['@iagonautas','@maraba.pop','@folha28news','@fanbase.iago','@gabi.cidadenova','@caio_ouve','@saofelix.vibes','@lari.pop'];
const LINES={
 iagoSad:['mano, tô meio pra baixo hoje...','às vezes acho que não sou bom o bastante','tô cansado de ler comentário ruim','queria só um dia normal, sabe?','passei o dia deitado olhando pro teto','tu acha que eu tô decepcionando a mãe?','não consegui terminar a letra. nada sai','fiquei com vergonha do último vídeo, apaguei'],
 iagoOk:['ensaiei aquela parte do refrão, ficou bem melhor','bora gravar algo novo essa semana?','tu viu quantos fãs a gente tem?','obrigado por acreditar em mim, sério','égua, sonhei que tava cantando num estádio','comprei uma corda nova pro violão, tá soando outro','tem um açaí novo na Folha 31, bora?','a menina da padaria cantou minha música pra mim kkkk','tive uma ideia de clipe na Orla, depois te mostro','o Theo pediu pra eu ensinar ele a cantar','choveu tanto que tô compondo música triste kkk','mano, a Dona Raimunda me deu bom dia hoje. evolução'],
 iagoHi:['MANO. QUE SEMANA!!!','tô me sentindo invencível kkkk','vamos dominar o mundo, fechou?','acordei cantando e não parei mais','tô com 5 ideias de música ao mesmo tempo','hoje eu topo qualquer show, pode marcar'],
 mae:['Filho, vocês estão comendo direito?','Passei na feira da Folha 28 e falaram do Iago!','Domingo tem almoço, não esquece','Tô orgulhosa de vocês dois','Rezei o terço por vocês hoje','Fiz maniçoba, passa aqui pegar','A vizinha pediu autógrafo do Iago pra neta','Não deixa teu irmão dormir tarde','Liguei a rádio e tocou o Iago! Gritei sozinha','Leva um casaco, que vai chover'],
 pai0:['Esse negócio de música dá dinheiro mesmo?','Seu irmão tinha que terminar os estudos','Tô de olho, hein. Não deixa ele largar a escola','Ouvi ele ensaiando. Até que tá melhorando'],
 pai1:['Ouvi a música do Iago no rádio do caminhão','Os caras do trabalho perguntaram do Iago. Falei que é meu filho','Coloquei a música dele de toque no celular. Não conta pra ele','O moleque canta bem mesmo, né?','Me manda o link daquele show novo'],
 carla:['Os meninos perguntaram quando os tios vêm','Vi um figurino PERFEITO pro Iago','A Luísa desenhou o tio Iago num palco','Passa aqui no sábado, vai ter bolo'],
 helena:['Amor, você vem jantar hoje ou vai ficar no estúdio de novo?','Plantão puxado hoje. Me manda uma foto de vocês ensaiando','Tô orgulhosa de você, sabia?','Lembra de comer alguma coisa, Anthony','As enfermeiras do plantão viraram fãs do Iago','Bora ver o pôr do sol na Orla no domingo?','Você tá dormindo pouco. Eu reparei'],
 victor:['Como tá o moleque? Ainda acha que isso vai dar certo?','O Theo cantou a música do Iago na escola','Domingo tem churrasco aqui em casa','Precisando de ajuda com contrato, me chama','Vi o vídeo novo. Tá ficando profissional, hein'],
 star:['Vi teu último show, o Iago canta muito','Bora marcar alguma coisa qualquer dia','Seu irmão tem futuro, hein','Me manda a próxima música antes de todo mundo?','Qual o segredo desse menino?','Tô numa turnê louca, mas vi o Iago bombando']};
function genIncoming(){
 const r=Math.random();
 if(r<0.35){const k=S.mood<35?'iagoSad':S.mood>78?'iagoHi':'iagoOk';inbound('iago',pl(k,LINES[k]))}
 else if(r<0.5)inbound('mae',pl('mae',LINES.mae));
 else if(r<0.6){const k=S.phase>=1?'pai1':'pai0';inbound('pai',pl(k,LINES[k]))}
 else if(r<0.66)inbound('helena',pl('helena',LINES.helena));
 else if(r<0.72){const k=Math.random()<0.5?'victor':'carla';inbound(k,pl(k,LINES[k]))}
 else if(r<0.8&&(S.dyn||[]).length){const c=pick(S.dyn);inbound(c.id,pick(['Oi, Anthony! Novidades do Iago?','Lembrei de vocês hoje','Bora se falar essa semana?']))}
 else{const st=CT.filter(c=>(c.k==='star'||c.k==='cat')&&S.known[c.id]&&(S.rel[c.id]||0)>=30);if(st.length){const c=pick(st);inbound(c.id,pl('star',LINES.star));S.rel[c.id]=cl((S.rel[c.id]||0)+3)}}
}
/* convites */
const role=(credT,eff)=>s=>{credit('role',credT);addF(s.fans*eff.f);s.rep=cl(s.rep+eff.r);earn('outros',eff.m);moodlet('Novo papel: '+credT,8);return `${credT}. Fãs +${Math.round(eff.f*100)}%, reputação +${eff.r}`};
const INV={
 aniver:{t:'Festa de 15 anos na Cidade Nova',from:'Família Souza',d:'Cantar 3 músicas na festa. Pagam R$ 400.',f:0,mx:5000,e:10,acc:s=>{earn('outros',400);addF(20);return 'O Iago emocionou a aniversariante. +R$ 400'}},
 niver:{t:'Aniversário de Marabá',from:'Prefeitura',d:'Abrir o show de 5 de abril na Orla para milhares de pessoas.',f:1500,mx:60000,e:15,season:[13,14],acc:s=>{addF(s.fans*0.15+300);s.rep=cl(s.rep+4);moodlet('Cantou no aniversário de Marabá',12);return 'A Orla inteira cantou junto. Marabá abraçou o Iago'}},
 tucu:{t:'Show na Praia do Tucunaré',from:'Barraca do Raimundo',d:'Palco na areia no auge do verão.',f:300,mx:60000,e:12,season:[27,39],acc:s=>{earn('shows',600);addF(s.fans*0.06+40);moodlet('Show na praia',6);return 'Show lotado na areia. +R$ 600'}},
 tvp:{t:'Programa na TV Planeta',from:'TV Planeta',d:'Depois do vídeo viral, querem o Iago cantando ao vivo no domingo.',f:999e9,e:10,acc:s=>{s.flags.tvp=1;addF(s.fans*0.3+2000);s.hype=cl(s.hype+25);credit('marco','Estreia na TV Planeta','Primeira vez na TV nacional');moodlet('Cantou na TV pela primeira vez',15);return 'O Brasil conheceu o Iago. Fãs explodiram'}},
 larishow:{t:'Abrir o show da Lari',from:'Lari',d:'A Lari chamou o Iago para abrir o show dela no Rio.',f:10000,e:15,need:s=>s.known.lari&&(s.rel.lari||0)>=50,acc:s=>{addF(s.fans*0.12+3000);s.rep=cl(s.rep+5);s.rel.lari=cl(s.rel.lari+10);moodlet('Abriu o show da Lari',14);return 'Plateia de 20 mil cantando junto'}},
 pod:{t:'Podcast Papo Pop',from:'Papo Pop',d:'Entrevista de uma hora sobre a carreira.',f:2000,e:8,acc:s=>{s.hype=cl(s.hype+10);s.rep=cl(s.rep+2);moodlet('Entrevista divertida no podcast',4);return 'Episódio rendeu cortes nas redes'}},
 benef:{t:'Show beneficente',from:'ONG Música no Bairro',d:'Show gratuito para crianças da periferia de Marabá.',f:5000,e:15,acc:s=>{s.rep=cl(s.rep+5);moodlet('Show beneficente emocionante',10,1,2);addF(s.fans*0.02);return 'Reputação +5 e o Iago saiu radiante'}},
 premio:{t:'Prêmio Revelação Pop',from:'Academia Pop',d:'O Iago foi indicado. Comparecer à cerimônia ao vivo?',f:10000,mx:1e6,e:10,once:'y',acc:s=>prize('Prêmio Revelação Pop',0.15)},
 fest:{t:'Festival Verão Pop',from:'Produtora Sol',d:'Abrir o palco principal. Cachê alto, agenda puxada.',f:20000,e:25,acc:s=>{earn('shows',PH[s.phase].price*PH[s.phase].cap*0.15);addF(s.fans*0.12);s.rep=cl(s.rep+6);return 'Show histórico no festival'}},
 comerc:{t:'Comercial de refrigerante',from:'Fizz Cola',d:'Um comercial de TV. O roteiro é... vergonhoso.',f:30000,e:10,acc:s=>{earn('outros',s.fans*0.4+5000);s.rep=cl(s.rep-3);moodlet('Iago odiou gravar o comercial',-6);return 'Dinheiro no caixa, mas o Iago ficou constrangido'}},
 tv:{t:'Programa do Thiago Vox',from:'TV Planeta',d:'Cantar ao vivo no domingo à tarde.',f:100000,e:15,acc:s=>{addF(s.fans*0.08);s.hype=cl(s.hype+20);s.rel.thiago=cl((s.rel.thiago||0)+15);s.known.thiago=1;return 'O Brasil inteiro viu o Iago'}},
 festa:{t:'Festa da Ana Lua',from:'Ana Lua',d:'Aniversário da popstar numa mansão. Só gente famosa.',f:250000,e:10,acc:s=>{if(Math.random()<0.4){moodlet('Iago foi esnobado na festa da Ana Lua',-14,-2,3);inbound('iago','a Ana Lua passou por mim e nem olhou. que vergonha, mano');return 'A Ana Lua mal cumprimentou o Iago'}s.known.ana=1;s.rel.ana=cl((s.rel.ana||0)+20);moodlet('Noite incrível com famosos',10);return 'O Iago saiu da festa amigo da Ana Lua'}},
 euph:{t:'Teste de elenco: Euphoria',from:'Produção da série',d:'Papel numa série internacional. Meses de gravação.',f:200000,age:18,e:30,once:1,acc:role('Euphoria — elenco da série',{f:0.1,r:6,m:250000})},
 beleza:{t:'Convite: Beleza Fatal',from:'Produção da novela',d:'Papel em uma novela de grande audiência.',f:200000,age:19,e:25,once:1,acc:role('Beleza Fatal — elenco',{f:0.08,r:5,m:180000})},
 wicked:{t:'Fiyero em Wicked',from:'Estúdio de cinema',d:'O papel de Fiyero no filme musical. É a chance de uma vida.',f:1e6,age:20,rep:45,e:40,once:1,acc:s=>{s.flags.wicked=s.D;return role('Wicked — Fiyero',{f:0.15,r:10,m:2e6})(s)}},
 wicked2:{t:'Wicked: For Good',from:'Estúdio de cinema',d:'A segunda parte do musical. Fiyero volta.',f:1e6,e:35,once:1,need:s=>s.flags.wicked&&s.D-s.flags.wicked>200,acc:role('Wicked: For Good — Fiyero',{f:0.1,r:8,m:3e6})},
 oscar:{t:'Indicação ao Oscar',from:'Academia de Cinema',d:'O Iago foi indicado pelo papel de Fiyero. Ir à cerimônia?',f:1e6,e:10,once:1,need:s=>s.flags.wicked&&s.D-s.flags.wicked>120,acc:s=>prize('Oscar',0.1,'oscar')},
 olimpo:{t:'Série Olimpo',from:'Plataforma de streaming',d:'Protagonista de uma série. Primeira temporada.',f:1e6,age:21,e:30,once:1,acc:role('Olimpo — 1ª temporada',{f:0.08,r:5,m:1.5e6})},
 grammy:{t:'Indicação ao Grammy',from:'Recording Academy',d:'O Iago concorre ao Grammy este ano. Ir a Los Angeles?',f:1e6,e:12,once:'y',acc:s=>prize('Grammy',0.05,'grammy')},
 tour:{t:'Turnê mundial',from:'Live Global',d:'40 datas em 4 continentes. Energia lá embaixo, recorde de público.',f:3e6,e:45,need:s=>s.albums.length>=2,acc:s=>{const nm=(s.albums[s.albums.length-1]||{}).n||'Iago';earn('shows',PH[s.phase].price*PH[s.phase].cap*2);addF(s.fans*0.12);s.rep=cl(s.rep+6);credit('tour',`${nm} World Tour`,'Turnê mundial esgotada');moodlet('Turnê mundial',10,-1,3);return `${nm} World Tour esgotada no mundo inteiro`}},
 copa:{t:'Todo Mundo no Rio',from:'Prefeitura do Rio',d:'Show gratuito em Copacabana. Esperam mais de 3 milhões de pessoas.',f:1e7,rep:60,e:30,once:1,acc:s=>{s.flags.copa=1;addF(s.fans*0.2);s.rep=cl(s.rep+15);credit('marco','Todo Mundo no Rio','Mais de 3 milhões de pessoas em Copacabana');moodlet('O maior show da vida',35,2,4);return 'Mais de 3 milhões de pessoas em Copacabana. O menino de Marabá fez história'}},
 medellin:{t:'Festival Noches de Medellín',from:'Produtora colombiana',d:'Primeiro show fora do Brasil, num festival latino em Medellín.',f:50000,e:25,once:1,acc:s=>{s.flags.intl=1;addF(s.fans*0.1+5000);s.rep=cl(s.rep+5);earn('shows',30000);credit('marco','Primeiro show internacional','Festival Noches de Medellín, Colômbia');moodlet('Primeiro show fora do Brasil',15);react([['iago','MANO. cantei em outro país. OUTRO PAÍS.'],['mae','Meu filho na Colômbia! Leva casaco?']]);return 'O Iago cantou fora do Brasil pela primeira vez'}},
 cdmx:{t:'Show na Cidade do México',from:'Produtora mexicana',d:'Abrir um show lotado na Cidade do México.',f:80000,e:25,once:'y',acc:s=>{s.flags.intl=1;addF(s.fans*0.08+4000);earn('shows',45000);s.known.chuy=1;s.rel.chuy=cl((s.rel.chuy||0)+10);moodlet('Plateia mexicana cantou junto',10);return 'Os mexicanos adotaram o Iago'}},
 lisboa:{t:'Festival de verão em Lisboa',from:'Produtora portuguesa',d:'Show para o público português e brasileiros na Europa.',f:120000,e:25,once:'y',acc:s=>{s.flags.intl=1;addF(s.fans*0.06+3000);earn('shows',60000);s.rep=cl(s.rep+3);credit('marco','Primeiro show na Europa','Festival de verão em Lisboa');return 'Lisboa cantou em português com o Iago'}},
 miamirec:{t:'Sessões de gravação em Miami',from:'Estúdio em Miami',d:'Duas semanas gravando com produtores latinos. Custa R$ 40 mil.',f:50000,e:20,once:'y',acc:s=>{s.money-=40000;s.flags.intl=1;addStatus({id:'miami',t:'Som internacional (Miami)',days:30,streams:1.3});s.comp=cl(s.comp+6);s.vocal=cl(s.vocal+3);const t=newTitle();s.songs.push({t:t+' (Miami Sessions)',c:Math.min(100,s.comp+12)});return `Voltaram com a música ${t} (Miami Sessions) pronta para gravar`}},
 premiolat:{t:'Prêmio Ritmo Latino',from:'Academia Latina',d:'O Iago foi indicado como revelação latina. Ir à cerimônia em Miami?',f:70000,e:10,once:'y',acc:s=>{s.flags.intl=1;return prize('Prêmio Ritmo Latino',0.08)}},
 london:{t:'Série London Crown',from:'Produção britânica',d:'Papel em uma série de época aristocrática em Londres.',f:5e6,e:30,once:1,acc:role('London Crown — elenco',{f:0.06,r:6,m:4e6})},
 bridg:{t:'Participação em Bridgerton',from:'Produção da série',d:'Participação especial na série de época.',f:5e6,e:20,once:1,acc:role('Bridgerton — participação especial',{f:0.05,r:5,m:2e6})},
 malfoy:{t:'Adrian Malfoy',from:'Produção da série de Harry Potter',d:'O papel de Adrian Malfoy na nova série de Harry Potter.',f:8e6,e:35,once:1,acc:role('Harry Potter (série) — Adrian Malfoy',{f:0.12,r:8,m:8e6})}};
function prize(name,bonus,flag){
 const p=cl(S.rep/130+best()/260+bonus,0.05,0.9);
 if(Math.random()<p){S.flags.prize=1;if(flag==='grammy')S.grammys++;if(flag==='oscar')S.flags.oscar=1;S.rep=cl(S.rep+10);moodlet(`Venceu o ${name}`,25,2,3);addF(S.fans*0.06);credit('award',`${name}${flag==='grammy'?' #'+S.grammys:''}`,'Vitória');S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Iago vence o ${name}!`,l:Math.round(S.fans*0.08)});return `O Iago VENCEU o ${name}!`}
 moodlet(`Iago foi esnobado no ${name}`,-15,-3,3);S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Iago sai de mãos vazias no ${name}`,l:Math.round(S.fans*0.05)});inbound('iago','perdi, né. todo mundo olhando pra minha cara...');
 return `Outro artista levou. O Iago foi esnobado e saiu abalado`;
}
function genInvite(){
 if(S.inv.length>=5)return;
 const y=Math.floor((S.D-1)/365),w=woy();
 const ok=Object.keys(INV).filter(k=>{const v=INV[k];return S.fans>=v.f&&(!v.mx||S.fans<v.mx)&&(!v.age||age()>=v.age)&&(!v.rep||S.rep>=v.rep)&&(!v.season||(w>=v.season[0]&&w<=v.season[1]))&&(!v.need||v.need(S))&&!S.inv.some(i=>i.k===k)&&!(v.once==='y'&&S.flags['i_'+k+y])&&!(v.once===1&&S.flags['i_'+k])});
 if(!ok.length)return;const k=pick(ok);const v=INV[k];if(v.once==='y')S.flags['i_'+k+y]=1;if(v.once===1)S.flags['i_'+k]=1;
 S.inv.push({id:S.uid++,k,dl:S.D+21});note(`Novo convite: ${v.t}`,'invites',v.from);
}
/* paradas */
function chartList(glob){
 const base=glob?[52e6,44e6,37e6,31e6,26e6,22e6,18e6,15e6,12e6,10e6]:[3.2e6,2.6e6,2.1e6,1.7e6,1.4e6,1.1e6,9e5,7.6e5,6.2e5,5e5];
 const src=glob?GCHART:CHART,g=1+S.D/3500,w=Math.floor(S.D/7);
 const L=src.map((x,i)=>({t:x[0],a:x[1],s:Math.round(base[i]*g*(0.85+0.3*((Math.sin(w*1.7+i*3.1)+1)/2)))}));
 S.tracks.filter(t=>t.out&&t.s>0).forEach(t=>L.push({t:t.t,a:t.feat?'Iago & '+t.feat:'Iago',s:t.s*(glob?1:0.7),me:1}));
 return L.sort((a,b)=>b.s-a.s);
}
function chartCheck(){
 if(S.fans<5000)return;
 const L=chartList(false),i=L.findIndex(x=>x.me);
 if(i>-1&&i<10){if(!S.inChart){S.inChart=1;S.flags.chart=1;moodlet('Música no Top 10',10,1,2);note(`"${L[i].t}" entrou no Top 10 em #${i+1}`,'charts')}
  if(i===0&&!S.flags.no1){S.flags.no1=1;moodlet('Número 1 nas paradas',20,2,3);note('Iago é o número 1 do Brasil!','charts')}}
 else S.inChart=0;
}
function unlocks(){
 APPS.forEach(a=>{if(!S.apps[a.id]&&S.fans>=a.f){S.apps[a.id]=S.D;if(a.f>0){note(`Novo app liberado: ${a.n}`,a.id);toast(`Novo app: ${a.n}`,'Já está na tela inicial',a.ic,'open:'+a.id)}}});
 CT.forEach(c=>{if(S.known[c.id]||S.fans<c.f)return;if(c.k==='cat'&&age()<18)return;
  S.known[c.id]=1;S.rel[c.id]=S.rel[c.id]||(c.k==='star'||c.k==='cat'?10:30);note(`Novo contato: ${c.n}`,'msg',c.r);
  if(c.id==='cat'){S.cat.st=1;inbound('cat','Hiii! Cat here 💫 my team said Iago is the next big thing. Prazer! (aprendi isso hoje haha)')}
  else if(c.id==='vidal')inbound('vidal','Oi! Marcos Vidal aqui. Tenho acompanhado o Iago. Bora conversar sobre o futuro dele?');
  else if(c.id==='carol')inbound('carol','Olá! Sou A&R da Nova Records. Temos interesse no Iago. Podemos falar sobre um contrato?');
  else if(c.id==='lucas')inbound('lucas','E aí! Sou do Portal Pop. Topa uma entrevista com o Iago?');
  else if(c.id==='lari')inbound('lari','Oi, Anthony! Aqui é a Lari. Tô de olho no teu irmão, hein.');
  else if(c.id==='santiago'){S.rel.santiago=40;inbound('santiago','¡Hola, Anthony! Soy Santiago, de Medellín. Escuché a tu hermano y quedé loco. ¿Hacemos un feat, parcero? Te mando la propuesta');newDeal('feat','santiago',{fee:15000,t:'Feat internacional com Santiago'});note('Primeira proposta internacional!','deals','Santiago, de Medellín')}
  else if(c.id==='chuy'){S.rel.chuy=35;inbound('chuy','Qué onda, compa. Chuy Alcázar aquí. Me gustó mucho la voz del Iago. ¿Platicamos?');newDeal('meeting','chuy',{days:5,t:'Reunião com Chuy Alcázar (México)'})}
  else if(c.k!=='star')inbound(c.id,'Opa! Salva meu número aí.')});
}
function achCheck(){ACH.forEach(a=>{if(!S.ach[a.id]&&a.c(S)){S.ach[a.id]=S.D;note(`Conquista: ${a.n}`,'trophy',a.d);toast(a.n,'Conquista desbloqueada','trophy')}});goalCheck()}

/* ---------- CAT MONROE: romance construído ---------- */
function catTick(){
 const c=S.cat;if(!S.known.cat||c.st===0)return false;
 const r=S.rel.cat||0;
 if(c.st===1&&r>=40){c.st=2;note('Iago e Cat Monroe viraram amigos','msg');inbound('iago','mano... a cat me mandou mensagem às 3h da manhã só pra falar de música. a gente virou amigo??')}
 if((S.D-1)%7!==6)return false;
 if(c.st>=3&&c.st<=5){S.rel.cat=cl(r-1);
  if(Math.random()<(S.team.seg?0.05:0.1)){catEvent();return true}
  if((S.rel.cat||0)<20){c.st=7;moodlet('Término com a Cat Monroe',-25,-3,4);S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:'Fim: Iago e Cat Monroe terminam',l:Math.round(S.fans*0.1)});inbound('iago','acabou, mano. a cat terminou comigo.');note('Iago e Cat terminaram','iago');return false}
  if(c.st===5&&S.D-c.since>140){sheet({who:'Cat & Iago',t:'O casamento',x:'Depois de meses de noivado, chegou o dia. Onde vai ser a cerimônia?',ch:[
   {l:'Em Marabá, na igreja da família (R$ 300 mil)',f:()=>{S.money-=300000;wed('em Marabá, com a família inteira chorando na primeira fila')}},
   {l:'Numa mansão em Los Angeles (R$ 3 milhões)',f:()=>{S.money-=3e6;S.hype=cl(S.hype+30);wed('numa mansão em Los Angeles, a festa do ano')}},
   {l:'Adiar mais um pouco',f:()=>{c.since=S.D-60;S.rel.cat=cl(S.rel.cat-8)}}]});return true}}
 return false;
}
function wed(where){S.cat.st=6;S.cat.since=S.D;credit('marco','Casamento com Cat Monroe','Cerimônia '+where);moodlet('Casou com a Cat',35,2,4);addF(S.fans*0.05);note('Iago e Cat se casaram!','iago');inbound('mae','Meu filho casou!!! Tô chorando até agora')}
const CATEV=[
 {t:'Paparazzi na porta',x:'Fotógrafos pegaram Iago e Cat saindo juntos de um restaurante.',ch:[['Soltar uma nota fofa assumindo',s=>{s.cat.pub=1;s.hype=cl(s.hype+12);s.rel.cat=cl(s.rel.cat+6)}],['Negar tudo',s=>{s.rel.cat=cl(s.rel.cat-10);moodlet('Teve que negar a Cat em público',-6)}]]},
 {t:'Ciúmes',x:'Um vídeo do Iago rindo com uma dançarina viralizou. A Cat não respondeu as mensagens dele o dia todo.',ch:[['Iago pega um voo para conversar com ela (R$ 40 mil)',s=>{s.money-=40000;s.rel.cat=cl(s.rel.cat+10);s.energy=cl(s.energy-15)}],['Deixar esfriar',s=>{s.rel.cat=cl(s.rel.cat-12);moodlet('Briga com a Cat',-8)}]]},
 {t:'Agendas impossíveis',x:'A Cat entra em turnê pela Ásia na mesma época dos shows do Iago no Brasil.',ch:[['Cancelar dois shows para visitá-la (−R$, fãs chateados)',s=>{s.money-=PH[s.phase].price*PH[s.phase].cap*0.2;s.rep=cl(s.rep-3);s.rel.cat=cl(s.rel.cat+12)}],['Manter a agenda e fazer videochamadas',s=>{s.rel.cat=cl(s.rel.cat-6)}]]},
 {t:'Fofoca falsa',x:'Um site de fofoca inventou que o Iago traiu a Cat. É mentira, mas está em todo lugar.',ch:[['Processar o site e desmentir',s=>{s.rep=cl(s.rep+3);s.money-=80000;s.rel.cat=cl(s.rel.cat+4)}],['Ignorar',s=>{s.rel.cat=cl(s.rel.cat-8);moodlet('Fofoca de traição',-10)}]]},
 {t:'Encontro com a família',x:'A Cat quer conhecer Marabá e almoçar na casa da Nelinha.',ch:[['Organizar o almoço com tacacá e açaí',s=>{s.rel.cat=cl(s.rel.cat+14);moodlet('Cat conheceu a família',10);inbound('mae','Que menina educada! Comeu dois pratos de tacacá')}],['Ainda é cedo',s=>{s.rel.cat=cl(s.rel.cat-4)}]]}];
function catEvent(){const e=pick(CATEV);sheet({who:'Iago & Cat Monroe',t:e.t,x:e.x,ch:e.ch.map(c=>({l:c[0],f:()=>{c[1](S);log(`Cat Monroe — ${esc(e.t)}: ${esc(c[0])}`)}}))})}

/* ---------- MENSAGENS: respostas prontas ---------- */
function intents(c){
 const r=S.rel[c.id]||0,L=[];
 const add=(l,cd,fx,ok=true)=>L.push({l,cd,fx,ok});
 if(c.id==='iago'){
  add('Tá tudo bem, mano?',2,()=>{const bad=S.mls.find(m=>m.now<0&&S.D-m.D<30);S.mood=cl(S.mood+(S.bond>60?7:3));S.bond=cl(S.bond+2);return bad?`sendo sincero... ainda tô pensando nisso: ${bad.t.toLowerCase()}. mas valeu por perguntar`:S.mood<40?'tô meio pra baixo, mas falar contigo ajuda':'tô bem! bora que bora'});
  add('Te mandei um meme',1,()=>{S.mood=cl(S.mood+3);return pick(['KKKKKKKK para','morri com esse','vou mandar pra mãe kkkk'])});
  add('Você mandou muito bem',5,()=>{S.mood=cl(S.mood+6);S.bond=cl(S.bond+3);return 'pô, ouvir isso de você vale muito'});
  add('Precisamos focar mais',10,()=>{S.energy=cl(S.energy-5);S.mood=cl(S.mood-6);S.vocal=cl(S.vocal+2);S.comp=cl(S.comp+2);S.stage=cl(S.stage+2);return S.mood<35?'sério que você vai me cobrar agora?':'tá bom, chefe. vou ralar mais'});
  add('Me desculpa pelo último mês',20,()=>{S.bond=cl(S.bond+10);S.mood=cl(S.mood+4);return 'tá tudo certo. a gente é time'},S.bond<60);
  if(S.known.cat&&S.cat.st>=2&&S.cat.st<7)add('E a Cat, hein?',5,()=>{const st=S.cat.st;return st===2?'para, mano kkkk a gente é só amigo... (acho)':st===3?'a gente tá se vendo, mas sem pressão':st===4?'tô muito apaixonado, sério':st===5?'mano, eu vou casar!!!':'a gente tá bem demais'});
 }
 if(c.id==='mae'){
  add('Faz aquele almoço de domingo?',28,()=>{moodlet('Almoço de domingo com a família',10);S.bond=cl(S.bond+3);S.energy=cl(S.energy+10);return 'Já tô temperando o frango! Traz teu irmão'});
  add('Conta as novidades pra ela',10,()=>{S.mood=cl(S.mood+3);return `Que orgulho! ${S.fans>1000?'Já mostrei pra todas as amigas da igreja':'Uma hora o mundo descobre ele'}`});
  add('Pedir R$ 2.000 emprestado',180,()=>{earn('outros',2000);return 'Tá aqui. Mas me devolve quando ele estourar, hein'},S.money<1000);
 }
 if(c.id==='pai'){
  add('Mostrar a música nova',20,()=>{if(S.phase>=1){S.rel.pai=cl(r+10);moodlet('O pai elogiou a música',8);return 'Tá bonita. Fala pro seu irmão que eu gostei'}S.rel.pai=cl(r+3);return 'Hum. É, dá pra ouvir.'},S.tracks.length>0);
  add('Chamar pro próximo show',40,()=>{if(r>=55||S.phase>=1){moodlet('O pai foi ao show',15,1,2);S.rel.pai=cl(r+8);return 'Vou sim. Guarda um lugar perto do palco'}S.rel.pai=cl(r+4);return 'Essa semana não dá, filho.'});
 }
 if(c.id==='carla'){
  add('Levar Theo e Luísa pra ver o tio',14,()=>{moodlet('Brincou com os sobrinhos',8);S.rel.carla=cl(r+4);return 'Eles vão surtar! O Theo já pegou o microfone de brinquedo'});
  add('Ajuda no figurino do Iago?',20,()=>{S.hype=cl(S.hype+6);S.rel.carla=cl(r+3);return 'Já separei três looks. Ele vai brilhar'});
  if(S.flags.carlaE&&!S.flags.etoile)add('Vamos abrir a Étoile (R$ 500 mil)',99,()=>{S.money-=500000;S.flags.etoile=1;S.etoile=Math.max(30000,S.fans*0.01);credit('marco','Grife Étoile','Iago e Carla viram sócios');return 'ÉTOILE EXISTE! Primeira coleção sai mês que vem'},S.money>=500000);
 }
 if(c.id==='helena'){
  add('Jantar só nós dois hoje',10,()=>{S.rel.helena=cl(r+8);return 'Finalmente! Te amo. Sem celular na mesa, hein'});
  add('Desabafar sobre o trabalho',7,()=>{S.rel.helena=cl(r+4);return pick(['Respira. Você tá fazendo um trabalho lindo com teu irmão','Você não precisa carregar tudo sozinho, amor','Hoje você desliga o celular às 22h. Combinado?'])});
  add('Chamar ela pro show do Iago',30,()=>{S.rel.helena=cl(r+6);moodlet('A cunhada Helena foi ao show',4);return 'Vou sim! Já separei a camisa com a cara dele'});
 }
 if(c.id==='victor'){
  add('Pedir um conselho',10,()=>{S.rel.victor=cl(r+4);S.rep=cl(S.rep+1);return pick(['Contrato, você lê duas vezes antes de assinar','Não deixa o Iago esquecer de onde veio','Guarda dinheiro, Anthony. Fama acaba, boleto não'])});
  add('Churrasco com a família no domingo',28,()=>{moodlet('Churrasco com os irmãos',8);S.bond=cl(S.bond+4);S.rel.victor=cl(r+5);return 'Fechado. Traz o Iago e não deixa ele cantar só as tristes'});
  add('Pedir R$ 1.000 emprestado',120,()=>{earn('outros',1000);S.rel.victor=cl(r-3);return 'Tá aqui. Mas é a última vez, hein'},S.money<800);
 }
 if(c.id==='mel'){add('Aula intensiva (R$ 200)',7,()=>{S.money-=200;enGain(5);return pick(['Great class today! He is improving fast','Hoje treinamos entrevista em inglês. He did well!'])},S.money>=200);add('Revisar uma letra em inglês',14,()=>{const s=S.songs.find(x=>x.lang==='en');if(!s)return 'Send me a song in English first, ok?';s.c=Math.min(100,s.c+4);return `Revisei "${s.t}". Corrigi a gramática, ficou muito mais natural`});add('Conversar em inglês com o Iago',5,()=>{enGain(1.2);S.mood=cl(S.mood+2);return 'We talked for an hour! Ele está perdendo a vergonha'})}
 if(c.id==='bene'){add('Pedir conselho de violão',10,()=>{S.comp=cl(S.comp+2);return 'Menino, música boa é a que dói e cura ao mesmo tempo. Escreve com a verdade'});add('Chamar pra tocar junto no show',30,()=>{S.stage=cl(S.stage+2);moodlet('Tocou com o Mestre Bené',8);addF(30+S.fans*0.01);return 'Levo meu violão de 40 anos. Vai ser bonito'})}
 if(c.id==='raimunda')add('Levar um bolo',14,()=>{S.rel.raimunda=cl(r+8);return pick(['Que bolo bom! Falei do Iago pra rua inteira, viu','Obrigada, meu filho. A neta da comadre quer autógrafo'])});
 if(c.id==='ze')add('Pastel por conta da casa?',7,()=>{S.mood=cl(S.mood+2);return 'Pode vir! Pastel de carne com caldo de cana pro artista'});
 if(c.id==='padre'){add('Iago cantar na missa de domingo',21,()=>{S.rep=cl(S.rep+2);addF(20+S.fans*0.01);moodlet('Cantou na missa',5);return 'Vai ser uma bênção. A comunidade inteira vai estar lá'});add('Pedir uma bênção para a carreira',30,()=>{S.mood=cl(S.mood+4);return 'Deus abençoe esse dom e a humildade de vocês'})}
 if(c.id==='clara')add('Sessão de fono (R$ 300)',7,()=>{S.money-=300;S.vocal=cl(S.vocal+2);S.energy=cl(S.energy+5);return 'Cordas vocais ótimas. Muita água e nada de gritar no show'},S.money>=300);
 if(c.id==='bia')add('Marcar ensaio de fotos (R$ 400)',21,()=>{S.money-=400;newDeal('photo','bia',{days:2});return 'Fechado! Sábado na Orla, as fotos vão ficar absurdas'},S.money>=400);
 if(c.id==='thay')add('Post sobre o Iago (R$ 250)',21,()=>{S.money-=250;S.hype=cl(S.hype+9);addF(S.fans*0.04+60);return 'Postei nos stories! Marabá inteira vai conhecer ele'},S.money>=250);
 if(c.id==='beto')add('Toca o Iago na rádio?',21,()=>{const t=S.tracks.filter(t=>t.out&&t.s>0).pop();if(!t)return 'Me manda uma música lançada que eu toco no programa da tarde';t.s=Math.round(t.s*1.3);addF(80+S.fans*0.03);S.mood=cl(S.mood+5);S.flags.radio=1;return `"${t.t}" vai tocar hoje às 17h na Itacaiúnas FM!`});
 if(c.id==='kaique')add('Me faz um beat? (R$ 800)',28,()=>{S.money-=800;const t=newTitle();S.songs.push({t,c:Math.min(100,S.comp+15)});return `Mandei o beat. O Iago já escreveu em cima: "${t}"`},S.money>=800);
 if(c.id==='vidal'){add('Ouvir a proposta',999,()=>{evVidal();return 'Te mandei os detalhes. Pensa com carinho.'});add('Não tenho interesse',999,()=>{S.rep=cl(S.rep+1);return 'Você vai se arrepender.'})}
 if(c.id==='lucas'){
  add('Topamos a entrevista',28,()=>{newDeal('interview','lucas',{days:3});return 'Fechado! Marquei pra daqui 3 dias, levo a câmera'});
  add('Divulga o single novo?',28,()=>{const t=S.tracks.filter(t=>t.out&&t.s>0).pop();if(t)t.s=Math.round(t.s*1.25);S.rep=cl(S.rep+1);return 'Coloquei na home do portal'},S.tracks.some(t=>t.out&&t.s>0));
 }
 if(c.id==='lari'&&r>=55)add('Show juntos no Rio?',90,()=>{newDeal('show','lari',{days:10,t:'Show com a Lari no Rio',fee:Math.round(S.fans*0.5+20000)});return 'Fechado, menino! Te espero no palco'});
 if(!FAMILY.includes(c.id)&&c.id!=='vidal')add('Marcar uma reunião',30,()=>{if(r<25&&Math.random()<0.5)return 'Essa semana não dá, desculpa';newDeal('meeting',c.id,{days:3+Math.floor(Math.random()*4)});return 'Pode ser! Te mando o endereço'});
 if(c.id==='lari')add('Pede um conselho pro Iago',14,()=>{S.mood=cl(S.mood+8);S.rep=cl(S.rep+1);S.rel.lari=cl(r+3);return pick(['Fala pra ele: quem canta com verdade nunca sai de moda','Diz pra ele não ler comentário. Nunca. Confia na tia Lari','O segredo é descansar. Artista cansado não brilha'])});
 if(c.id==='carol'){
  if(!S.label)add('Quero ouvir a proposta',60,()=>{evLabel();return 'Te mandei o contrato.'});
  else add('Pede mais divulgação',42,()=>{S.hype=cl(S.hype+15);return 'Vou colocar ele nas playlists da semana'});
 }
 if(c.id==='thiago')add('Espaço no programa?',56,()=>{if(r<40)return 'Agenda lotada, mas me procura de novo';newDeal('tv','thiago',{days:6,t:'Programa do Thiago Vox'});return 'Domingo que vem ele canta ao vivo comigo na TV Planeta!'});
 if(c.k==='star'||c.k==='tv'||c.k==='cat'||c.k==='gen')add('Puxar papo',3,()=>{const d=Math.random()<0.25?0:5;S.rel[c.id]=cl(r+d);return d?pick(['Haha verdade!','Bora marcar algo','Sou fã do Iago, sério']):'(visualizou e não respondeu)'});
 if(c.k==='star'||c.k==='cat')add(`Propor um feat (${money(c.fee)})`,56,()=>{
   const p=cl((r-25)/100+S.fans/(c.f*4),0.05,0.9);
   if(Math.random()<p){newDeal('feat',c.id,{fee:c.fee});S.rel[c.id]=cl(r+6);moodlet(`${c.n} topou o feat`,8);if(c.id==='cat'&&S.cat.st<2)S.rel.cat=cl(S.rel.cat+10);return 'Bora! Quando vocês estiverem no estúdio, é só me chamar'}
   S.rel[c.id]=cl(r-5);if(Math.random()<0.5){moodlet(`Esnobado por ${c.n}`,-10,-2,2);inbound('iago',`${c.n.split(' ')[0]} recusou, né? normal... (mentira, doeu)`)}
   return pick(['Agora não rola, minha agenda tá lotada','Acho que nossos estilos não combinam','Quem sabe um dia, quando ele crescer mais'])},S.money>=c.fee&&r>=30);
 if(c.id==='cat'){
  const st=S.cat.st;
  if(st>=2&&st<3)add('Combinar um jantar dos dois',21,()=>{const p=cl((r-35)/60+S.mood/300+S.en/300,0.05,0.85);if(Math.random()<p){S.cat.st=3;S.cat.since=S.D;moodlet('Primeiro encontro com a Cat',15);note('Iago e Cat estão ficando','iago');return 'Ok, it\'s a date 😳 não conta pra ninguém!'}S.rel.cat=cl(r-3);return 'Aww, this week is crazy... maybe later?'},r>=45);
  if(st===3)add('Iago quer assumir o namoro',30,()=>{if(r>=65&&Math.random()<0.7){S.cat.st=4;S.cat.since=S.D;S.hype=cl(S.hype+20);moodlet('Namorando a Cat Monroe',18,1,3);credit('marco','Namoro com Cat Monroe','Assumido para o mundo');return 'YES. Vamos contar pro mundo juntos 💗'}S.rel.cat=cl(r-6);moodlet('Cat pediu mais tempo',-6);return 'I really like him... mas preciso de mais tempo'});
  if(st===4)add('Ajudar no pedido de casamento',60,()=>{if(r>=80&&S.D-S.cat.since>180&&Math.random()<0.75){S.cat.st=5;S.cat.since=S.D;moodlet('Noivado com a Cat',25,1,3);S.hype=cl(S.hype+25);return 'OH MY GOD. Eu disse SIM!!! 💍'}S.rel.cat=cl(r-8);moodlet('Pedido recusado por enquanto',-12);return 'Isso é muito rápido pra mim... vamos com calma?'},S.money>=100000);
  if(st===7)add('Pedir uma segunda chance',60,()=>{if(r>=35&&Math.random()<0.5){S.cat.st=2;S.rel.cat=cl(r+10);return 'Ok... vamos começar como amigos de novo'}return 'Ainda dói. Me dá um tempo.'});
 }
 return L;
}
function send(cid,i){
 const c=ctById(cid),it=intents(c)[i];if(!it||!it.ok)return;
 const key=cid+':'+it.l;if((S.cd[key]||0)>S.D)return;
 S.cd[key]=S.D+it.cd;
 const th=(S.th[cid]=S.th[cid]||[]);
 th.push({f:'m',t:it.l.replace(/ \(R\$.*\)$/,''),D:S.D});
 const rep=it.fx();th.push({f:'t',t:rep,D:S.D});ui.newMsg=2;
 ui.inbox=ui.inbox.filter(m=>m.cid!==cid);achCheck();save();render();flushInbox();
}

/* ---------- IA: mensagens livres e imprevistos ---------- */
function ctx(){
 const c=S.cat;
 return `Capítulo atual: ${['1, O garoto de Marabá (início humilde, cena local)','2, Marabá descobre o Iago (primeiros singles, cena regional)','3, A consolidação (Brasil inteiro, primeiro álbum; COMEÇAM AS PROPOSTAS INTERNACIONAIS: artistas latinos, Miami, festivais fora do Brasil)','4, Além da música (fama mundial, cinema e TV)','5, A superestrela global (estádios, recordes)'][S.phase]}. Data no jogo: ${dTxt(S.D)}. Iago tem ${age()} anos${age()<18?' (MENOR DE IDADE: nada de romance ou conteúdo adulto envolvendo ele)':''}. Fase: ${PH[S.phase].n}. Fãs: ${num(S.fans)}. Dinheiro: ${money(S.money)}. Inglês do Iago: ${Math.round(S.en)}/100 (${enLabel(S.en)}). Humor do Iago: ${Math.round(S.mood)}/100 (${moodLabel(S.mood)}). Energia: ${Math.round(S.energy)}. Relação Anthony-Iago: ${Math.round(S.bond)}. Reputação: ${Math.round(S.rep)}. Hype: ${Math.round(S.hype)}. Gravadora: ${S.label?'Nova Records':'independente'}. Álbuns: ${S.albums.map(a=>a.n).join(', ')||'nenhum'}. Últimos singles: ${S.tracks.filter(t=>t.out).slice(-3).map(t=>t.t).join(', ')||'nenhum'}. Cat Monroe: ${S.known.cat?CAT_ST[c.st]:'ainda não conhece'}. Acontecimentos recentes: ${S.mls.slice(0,4).map(m=>m.t).join('; ')||'nada marcante'}. Créditos: ${S.credits.slice(-4).map(x=>x.t).join('; ')||'nenhum'}. Acontecendo agora: ${actFx().map(x=>x.t).join('; ')||'nada especial'}. Shows marcados: ${S.deals.filter(d=>d.k==='gig'&&d.st==='sched').map(d=>d.t+' em '+dShort(d.D)).join('; ')||'nenhum'}. Documentos prontos: ${Object.keys(S.docs).filter(docOk).map(k=>DOCS[k].n).join(', ')||'nenhum'}. ${S.trip&&S.trip.until>S.D?'Em viagem em '+S.trip.city+'.':''} Patrimônio: ${Object.keys(S.own).map(k=>PROPS.find(p=>p.id===k)?.n).filter(Boolean).join(', ')||'nenhum'}. Manchetes recentes: ${S.notes.slice(0,6).map(n=>n.t+(n.d?' ('+n.d+')':'')).join('; ')}.`;
}
const WORLD='Jogo "Do Quarto ao Mundo": simulador de carreira. O jogador é ANTHONY, irmão e empresário do cantor pop IAGO (o caçula), de Marabá, Pará (bairros reais: Folha 28, Folha 31, Cidade Nova, São Félix, Marabá Pioneira, Nova Marabá; Orla Sebastião Miranda; Praia do Tucunaré). Família: mãe Nelinha, pai Renato, Helena (esposa de Anthony, enfermeira), Victor (irmão mais velho de Anthony e Iago), Carla (esposa de Victor, futura sócia do Iago na grife Étoile), Theo e Luísa (filhos de Victor e Carla, sobrinhos de Anthony e Iago). Mundo fictício: Lari (rainha do pop BR, madrinha artística), Santiago (reggaeton colombiano), Chuy Alcázar (corridos mexicanos), Luli (pop gaúcha), Cat Monroe (popstar americana, possível amor do Iago), TV Planeta (emissora), Nova Records (gravadora), Portal Pop (site de fofoca). Nunca use pessoas reais famosas como personagens. ESTE UNIVERSO É SEPARADO DO MUNDO REAL: músicas, álbuns, artistas, bandas, gravadoras e paradas reais NÃO existem aqui; nunca cite nenhuma música ou artista do mundo real, invente nomes originais quando precisar. Português do Brasil. IMPORTANTE: quem joga e manda as mensagens é ANTHONY; sempre chame o jogador de Anthony. Victor é OUTRA pessoa (o irmão mais velho) e nunca é quem está mandando mensagem, a não ser na conversa com o próprio Victor.';
const dynCtx=()=>(S.dyn||[]).length?` Personagens que surgiram nesta partida (podem voltar à história): ${S.dyn.map(d=>d.n+' — '+d.r).join('; ')}.`:'';
const NEWCHAR='Se fizer sentido para a história, você PODE criar um personagem novo e original (nunca uma pessoa real), incluindo no JSON "new_character":{"name":"nome","role":"quem é, em até 6 palavras","personality":"jeito de ser e de escrever, 1 frase","first_message":"primeira mensagem que ele manda para Anthony"}. Personagens já criados também podem voltar.';
const DCOL=['#ff9ad0','#7c8cff','#34d399','#ffb84d','#38b6ff','#ff6b5b','#c58bff','#20c9b5'];
function addChar(nc,via){
 if(!nc||typeof nc.name!=='string'||!nc.name.trim())return null;
 const n=nc.name.trim().slice(0,30);if(allCT().some(c=>c.n.toLowerCase()===n.toLowerCase()))return null;
 S.dyn=S.dyn||[];if(S.dyn.filter(d=>d.via!=='e-mail').length>=30)return null;
 const c={id:'g'+(S.uid++),n,r:String(nc.role||'Personagem novo').slice(0,50),p:String(nc.personality||'').slice(0,300),c:DCOL[S.dyn.length%DCOL.length],k:'gen',f:0,born:S.D,via};
 S.dyn.push(c);S.known[c.id]=1;S.rel[c.id]=30;
 inbound(c.id,String(nc.first_message||'Oi, Anthony! Prazer, salva meu número.').slice(0,300));
 note(`Novo personagem: ${n}`,'msg',c.r);credit('marco',`${n} entra na história`,c.r);
 return c;
}
function clampFx(fx,big){
 const o={},lim={mood:12,bond:10,rel:12,hype:12,rep:6,energy:15,fans_pct:big?15:4};
 for(const k in lim)if(typeof fx?.[k]==='number')o[k]=Math.max(-lim[k],Math.min(lim[k],fx[k]));
 if(typeof fx?.money==='number'){const cap=big?Math.max(3000,S.fans*1.5,Math.abs(S.money)*0.15):Math.max(500,S.fans*0.1);o.money=Math.max(-cap,Math.min(cap,fx.money))}
 return o;
}
function applyFx(o,cid){
 if(o.mood)S.mood=cl(S.mood+o.mood);if(o.bond)S.bond=cl(S.bond+o.bond);if(o.hype)S.hype=cl(S.hype+o.hype);if(o.rep)S.rep=cl(S.rep+o.rep);if(o.energy)S.energy=cl(S.energy+o.energy);
 if(o.rel&&cid)S.rel[cid]=cl((S.rel[cid]||0)+o.rel);
 if(o.fans_pct)S.fans=Math.max(0,Math.round(S.fans*(1+o.fans_pct/100)));
 if(o.money){S.money+=o.money;S.L.outros=(S.L.outros||0)+o.money}
}
const fxTxt=o=>{const n={mood:'humor',bond:'relação',rel:'amizade',hype:'hype',rep:'reputação',energy:'energia',fans_pct:'% fãs'};return Object.keys(o).filter(k=>o[k]).map(k=>k==='money'?`${o[k]>0?'+':''}${money(o[k])}`:`${n[k]} ${o[k]>0?'+':''}${Math.round(o[k])}`).join(' · ')};
async function freeMsg(cid,text,att){
 const c=ctById(cid),th=(S.th[cid]=S.th[cid]||[]);
 th.push(att?{f:'m',t:text,D:S.D,att}:{f:'m',t:text,D:S.D});ui.typing=cid;render();
 const hist=th.slice(-12).map(m=>`${m.f==='m'?'Anthony':c.n}: ${m.t}`).join('\n');
 const prompt=`${WORLD}${dynCtx()}\n\nVocê interpreta ${c.n} (${c.r}). Personalidade: ${c.p}\nRelação de ${c.n} com Anthony/Iago: ${Math.round(S.rel[cid]||0)}/100.\n${ctx()}\n\nConversa no WhatsApp (mais recente por último):\n${hist}\n${att?`\nNa última mensagem, Anthony ANEXOU ${attDesc(att)}. Reaja a isso de forma concreta.\n`:''}Compromissos já combinados com ${c.n}: ${S.deals.filter(d=>d.cid===cid&&d.st!=='cancel').map(d=>d.t+' ('+({open:'falta gravar',rec:'gravado, falta lançar',sched:'marcado '+dShort(d.D),done:'feito'}[d.st])+')').join('; ')||'nenhum'}.\n\nResponda à última mensagem de Anthony como ${c.n}, em 1 a 3 frases curtas, estilo WhatsApp, coerente com tudo acima. Pode surpreender: revelar um segredo, propor algo, ficar chateado, contar uma novidade. Depois, diga como isso mexe no jogo.\nResponda SOMENTE com JSON: {"reply":"texto","effects":{"mood":0,"bond":0,"rel":0,"hype":0,"money":0},"event":"resumo curto de 1 frase se algo importante aconteceu, senão vazio","action":{"type":"none","title":"","in_days":3,"fee":0}}\nACTION: se nesta conversa ficou COMBINADO algo concreto entre ${c.n} e Anthony/Iago, preencha action.type com um de: feat (gravar música juntos), interview (entrevista), show (show juntos), meeting (reunião), photo (ensaio de fotos), tv (participação em TV). title = nome curto do compromisso; in_days = daqui a quantos dias (1 a 14); fee = quanto Anthony paga em reais (feat de famoso costuma ter cachê; o resto normalmente 0). Só crie se os dois concordaram; recusar ou adiar = none. ${FAMILY.includes(cid)?'Família não faz feat nem entrevista profissional: use none, salvo algo muito natural.':''}\nRegras dos efeitos: mood (humor do Iago) e bond (relação Anthony-Iago) de -10 a 10; rel (amizade com ${c.n}) de -10 a 10; hype de -8 a 8; money em reais, normalmente 0, negativo só se Anthony gastar algo. Seja justo: mensagens grosseiras pioram, carinho e boas ideias melhoram.\nSe ${c.n} mencionar alguém novo que vai importar (um produtor, um crush, um rival, um parente), crie essa pessoa: ${NEWCHAR}`;
 let out=null;
 try{out=await AI.json(prompt,{modelTier:'quick',cache:false})}catch(e){out=null}
 ui.typing=null;
 if(!out||typeof out.reply!=='string'){th.push({f:'t',t:c.id==='iago'?'(o sinal caiu... manda de novo?)':'(sem sinal agora)',D:S.D});render();return}
 const o=clampFx(out.effects||{},false);applyFx(o,cid);
 th.push({f:'t',t:out.reply.slice(0,400),D:S.D,fx:fxTxt(o)});ui.inbox=ui.inbox.filter(m=>m.cid!==cid);
 if(out.new_character){const nc=addChar(out.new_character,c.n);if(nc)toast('Novo personagem',nc.n+' — '+nc.r,'user')}
 {const ac=out.action;if(ac&&DK[ac.type]){const fee=ac.type==='feat'?(c.fee!=null?c.fee:Math.min(featFee(c),Math.max(0,+ac.fee||0)||featFee(c))):cl(Math.round(+ac.fee||0),0,Math.max(2000,S.money*0.2));newDeal(ac.type,cid,{t:ac.title,days:+ac.in_days||3,fee})}}
 if(out.event&&String(out.event).trim()){note(String(out.event).slice(0,140),'msg',c.n);log(`${esc(c.n)}: ${esc(String(out.event).slice(0,140))}`)}
 ui.newMsg=1;achCheck();save();render();
}
async function aiEvent(){
 ui.busy=true;render();toast('Algo está acontecendo…','Um imprevisto chegou','spark');
 const prompt=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nCrie UM imprevisto surpreendente e coerente com o momento da carreira (pode ser bom, ruim, engraçado, dramático, sobre família, fama, amor, dinheiro, Marabá, bastidores). Evite repetir clichês. Tem que MEXER no jogo: algo com consequência real que dure dias ou semanas (status), que faça as pessoas reagirem e, às vezes, que tenha continuação. 2 ou 3 escolhas para Anthony, com consequências diferentes e não óbvias.\nContatos que Anthony tem (use o id em reactions): ${allCT().filter(c=>S.known[c.id]).map(c=>c.id+'='+c.n).join(', ')}.\nResponda SOMENTE com JSON: {"who":"quem traz a notícia","title":"título curto","text":"2 a 3 frases","art":"uma de: palco, cidade, casa, celular, escola, tv, chuva, festa, estudio, aviao","choices":[{"label":"escolha curta","effects":{"mood":0,"bond":0,"hype":0,"rep":0,"energy":0,"fans_pct":0,"money":0},"status":{"name":"efeito que fica ativo (opcional)","days":7,"streams":1,"fans":1,"show_block":false,"mood_week":0,"hype_week":0,"money_week":0},"reactions":[{"contact":"id","text":"mensagem que essa pessoa manda depois"}],"followup":{"in_days":5,"who":"","title":"continuação","text":"","choices":[{"label":"","effects":{},"result":""}]},"result":"1 frase do que aconteceu"}]}\nstatus (opcional): days 3 a 30; streams e fans são multiplicadores 0.3 a 3; show_block suspende shows; mood_week/hype_week -6 a 6 por semana. reactions: 1 a 3 pessoas reagindo. followup: use em cerca de metade dos imprevistos, para a história continuar dias depois.\nEfeitos: mood/bond -12 a 12, hype -12 a 12, rep -6 a 6, energy -15 a 15, fans_pct -10 a 15, money em reais proporcional a ${money(S.money)} e ${num(S.fans)} fãs.\nEm cerca de 1 a cada 3 imprevistos, apresente alguém novo: ${NEWCHAR} O personagem novo entra nos contatos de Anthony.`;
 let ev=null;try{ev=await AI.json(prompt,{modelTier:'quick',cache:false})}catch(e){ev=null}
 ui.busy=false;
 if(!ev||!Array.isArray(ev.choices)||!ev.choices.length){const f=pickEvent(true);if(f)sheet(f);render();return}
 sheet(aiSheet(ev,0));
 render();
}

/* ---------- EFEITOS ATIVOS, CADEIAS E REAÇÕES ---------- */
const actFx=()=>S.fx.filter(x=>x.until>S.D);
const fxMult=k=>actFx().reduce((a,x)=>a*(x[k]??1),1);
const fxFlag=k=>actFx().some(x=>x[k]);
const fxSum=k=>actFx().reduce((a,x)=>a+(x[k]||0),0);
function addStatus(st){S.fx=S.fx.filter(x=>x.id!==st.id);st.until=S.D+st.days;S.fx.push(st);note(`Agora: ${st.t}`,null,`por ${st.days} dias`)}
function later(cid,t,days){S.mq.push({D:S.D+(days||1),cid,t})}
function react(list){list.forEach((r,i)=>{if(S.known[r[0]])later(r[0],r[1],r[2]??(1+i))})}
function blocked(id){if(['show','vocal','rec','recp'].includes(id)&&fxFlag('novoice'))return 'Iago está sem voz';if(id==='show'&&fxFlag('noshow'))return 'Shows suspensos';if(id==='post'&&fxFlag('nopost'))return 'Redes fora do ar';return ''}
const lastSong=()=>S.tracks.filter(t=>t.out&&t.s>0).pop();
function B(who,t,x,ch){return{who,t,x,ch:ch.map(c=>({l:c[0],f:()=>{const r=c[1]();log(`<b>${esc(t)}</b>: ${esc(c[0])}${r?' — '+esc(r):''}`);if(r){note(t,null,r);toast(r,t,'spark')}}}))}}
const BIG=[
 {id:'vaz',w:2,c:s=>s.tracks.some(t=>!t.out)&&s.fans>2000,e:()=>{const t=S.tracks.find(t=>!t.out);return B('DJ Kaique','Música vazou!',`"${t.t}" vazou na internet antes do lançamento. Já tem gente cantando o refrão nos vídeos.`,[
  ['Lançar oficialmente hoje',()=>{t.Q=Math.max(1,t.Q-8);release(t,S.wk.msgs,1.4);S.hype=cl(S.hype+15);react([['iago','mano, lançamos no susto kkkk mas tá bombando'],['kaique','A mix nem tava pronta, mas bora']]);return 'Lançamento no susto: estourou, mas sem a mixagem final'}],
  ['Processar e segurar a música',()=>{S.money-=5000;S.rep=cl(S.rep+3);moodlet('Música vazada',-8,-1,2);react([['iago','tô arrasado. era minha música preferida'],['lucas','Vi o vazamento. Quer dar uma declaração?']]);return 'O vazamento caiu, mas o Iago ficou abalado'}],
  ['Transformar em jogada de marketing',()=>{release(t,S.wk.msgs,1);addStatus({id:'leak',t:'Lançamento surpresa em alta',days:12,streams:1.6,hypew:4});react([['thay','GÊNIO. Todo mundo achando que foi de propósito'],['mae','Filho, a música do Iago tá tocando na feira!']]);return 'Todo mundo acha que foi de propósito'}]])}},
 {id:'trend',w:3,c:s=>!!lastSong()&&s.fans>500,e:()=>{const t=lastSong();return B('Bia','Virou trend!',`Uma dança com "${t.t}" está em todo lugar, de Marabá a São Paulo.`,[
  ['Iago grava a dança também',()=>{addStatus({id:'trend',t:`Trend de "${t.t}"`,days:16,streams:3,fans:1.5});moodlet('Virou trend',10);react([['bia','MEU DEUS o vídeo dele dançando já tem 2 milhões'],['iago','eu dancei mal demais mas ok kkkk']]);return 'Streams triplicaram'}],
  ['Deixar acontecer sozinho',()=>{addStatus({id:'trend',t:`Trend de "${t.t}"`,days:9,streams:2});return 'A trend rendeu, mas durou pouco'}]])}},
 {id:'voz',w:2,c:s=>s.phase>=1&&s.energy<55,e:()=>B('Médico','O Iago perdeu a voz','Depois de semanas puxadas, a voz sumiu. O médico pediu repouso.',[
  ['Fonoaudióloga particular',()=>{S.money-=Math.max(3000,S.fans*0.01);addStatus({id:'novoice',t:'Iago sem voz',days:6,novoice:1});S.energy=cl(S.energy+20);react([['mae','Chá de gengibre com mel, filho. Já tô indo aí']]);return 'Só 6 dias sem cantar'}],
  ['Repouso em casa',()=>{addStatus({id:'novoice',t:'Iago sem voz',days:14,novoice:1});S.energy=cl(S.energy+40);react([['iago','tô escrevendo no bloco de notas já que não posso cantar'],['helena','Me manda os sintomas, eu acompanho daqui']]);return 'Duas semanas sem shows e gravações'}],
  ['Cantar mesmo assim',()=>{S.vocal=cl(S.vocal-8);S.rep=cl(S.rep-4);moodlet('Desafinou no show',-12);react([['iago','desafinei no meio do show. que vergonha'],['victor','Eu avisei que ia dar ruim']]);return 'O vídeo da desafinada viralizou do jeito errado'}]])},
 {id:'cancel',w:2,c:s=>s.fans>20000&&s.rep>15,e:()=>B('Portal Pop','Foto antiga vira polêmica','Uma foto antiga do Iago foi tirada de contexto e a internet quer cancelá-lo.',[
  ['Vídeo pedindo desculpas',()=>{addStatus({id:'canc',t:'Polêmica nas redes',days:7,fans:0.4,repw:-1});S.rep=cl(S.rep+2);moodlet('Pediu desculpas em público',-6);react([['lari','Fez certo. Deixa a poeira baixar'],['mae','Filho, o pessoal da igreja tá do lado dele']]);return 'A crise esfriou rápido'}],
  ['Ficar em silêncio',()=>{addStatus({id:'canc',t:'Polêmica nas redes',days:20,fans:0.3,hypew:3});moodlet('Sendo atacado na internet',-10,-2,2);react([['iago','não consigo parar de ler o que estão falando'],['thay','O silêncio tá pegando mal, Anthony']]);return 'A polêmica se arrastou por semanas'}],
  ['Rebater com provas',()=>{if(Math.random()<0.5){S.rep=cl(S.rep+6);S.hype=cl(S.hype+20);react([['lucas','As provas mudaram tudo. Matéria saindo']]);return 'A internet virou a favor do Iago'}addStatus({id:'canc',t:'Polêmica nas redes',days:25,fans:0.2});S.rep=cl(S.rep-10);react([['victor','Isso foi burrice, Anthony']]);return 'Piorou muito'}]])},
 {id:'roubar',w:1.5,c:s=>s.fans>8000&&s.bond<75,e:()=>B('Iago','"Recebi uma proposta"',`${S.known.vidal?'O Marcos Vidal':'Um empresário de São Paulo'} chamou o Iago para conversar sem você saber. Ele te contou tudo, meio sem graça.`,[
  ['Conversa franca entre irmãos',()=>{if(S.bond>=55){S.bond=cl(S.bond+12);moodlet('Conversa sincera com o irmão',8);return 'Ele recusou: "Meu empresário é meu irmão"'}S.bond=cl(S.bond-15);return 'A conversa virou discussão'}],
  ['Dar mais autonomia ao Iago',()=>{S.bond=cl(S.bond+8);addStatus({id:'auto',t:'Iago decidindo mais a carreira',days:30,moodw:2,repw:-0.5});return 'Ele ficou, e agora quer opinar em tudo'}],
  ['Ameaçar o empresário com advogado',()=>{S.money-=8000;S.rep=cl(S.rep-2);S.bond=cl(S.bond+3);react([['vidal','Vai se arrepender disso.']]);return 'O empresário recuou, por enquanto'}]])},
 {id:'golpe',w:1,c:s=>s.money>40000,e:()=>{const v=Math.round(S.money*0.18);return B('Banco','Golpe no caixa',`Um falso contrato de show levou ${money(v)} da conta.`,[
  ['Contratar investigador (R$ 6 mil)',()=>{S.money-=v+6000;S.q.push({D:S.D+12,k:'golpe',v});return 'A investigação começou'}],
  ['Aceitar o prejuízo',()=>{S.money-=v;moodlet('Caíram num golpe',-4);return `Prejuízo de ${money(v)}`}]])}},
 {id:'festhoje',w:2,c:s=>s.phase>=1,e:()=>B('Produtora','Festival chamou em cima da hora','Uma atração cancelou. Querem o Iago no palco principal hoje à noite.',[
  ['Ir agora',()=>{S.energy=cl(S.energy-25);earn('shows',PH[S.phase].price*PH[S.phase].cap*0.25);addF(S.fans*0.1+200);addStatus({id:'fest',t:'Repercussão do festival',days:10,fans:1.4,hypew:3});react([['iago','MANO. eu cantei pra um mar de gente'],['pai','Vi o vídeo. Arrepiei.']]);return 'Show histórico'}],
  ['Recusar',()=>{S.rep=cl(S.rep-1);return 'Outro artista ocupou o espaço'}]])},
 {id:'bloqueio',w:1.5,c:s=>s.ti>2,e:()=>B('Iago','Bloqueio criativo','"Mano, faz semanas que não sai nada. Sento pra compor e fica tudo em branco."',[
  ['Viagem pra Alter do Chão',()=>{S.money-=Math.max(1500,S.money*0.03);moodlet('Viagem para Alter do Chão',14);S.comp=cl(S.comp+5);return 'Ele voltou com três músicas na cabeça'}],
  ['Esperar passar',()=>{addStatus({id:'block',t:'Bloqueio criativo',days:21,block:1,moodw:-2});return 'Três semanas sem compor'}],
  ['Madrugada de estúdio com o Kaique',()=>{if(!S.known.kaique){addStatus({id:'block',t:'Bloqueio criativo',days:10,block:1});return 'Sem o contato do Kaique, o bloqueio durou 10 dias'}S.money-=800;const t=newTitle();S.songs.push({t,c:S.comp});return `Saiu "${t}" numa madrugada de estúdio`}]])},
 {id:'cheia',w:3,c:s=>woy()>=6&&woy()<=14&&!s.flags['cheia'+Math.floor((s.D-1)/365)],e:()=>{S.flags['cheia'+Math.floor((S.D-1)/365)]=1;return B('Defesa Civil','Cheia do Tocantins','O rio subiu e bairros da Marabá Pioneira estão alagados. Os shows da região foram suspensos.',[
  ['Show beneficente para os desabrigados',()=>{addStatus({id:'cheia',t:'Cheia em Marabá',days:10,noshow:1});S.rep=cl(S.rep+6);moodlet('Ajudou as famílias da cheia',12);react([['mae','Que orgulho. A igreja vai ajudar na arrecadação'],['beto','Vou anunciar na rádio a tarde toda']]);return 'Marabá nunca vai esquecer esse gesto'}],
  ['Esperar a água baixar',()=>{addStatus({id:'cheia',t:'Cheia em Marabá',days:14,noshow:1});return 'Duas semanas sem shows'}]])}},
 {id:'novela',w:1.5,c:s=>s.fans>80000&&!!lastSong(),e:()=>{const t=lastSong();return B('TV Planeta','Tema de novela',`Querem "${t.t}" como tema do casal principal da novela das nove.`,[
  ['Fechar a licença',()=>{earn('outros',S.fans*0.3+20000);addStatus({id:'novela',t:`"${t.t}" na novela`,days:35,streams:2,hypew:2});react([['mae','A MÚSICA DO IAGO NA NOVELA!!!']]);return 'O Brasil inteiro aprendeu a letra'}],
  ['Recusar: a música é pessoal demais',()=>{moodlet('Protegeu uma música pessoal',4);return 'O Iago agradeceu'}]])}},
 {id:'estilo',w:1,c:s=>s.phase>=2,e:()=>B('Iago','"Quero mudar de som"','O Iago quer gravar algo mais experimental, longe das músicas que fizeram sucesso.',[
  ['Apoiar a nova fase',()=>{S.comp=cl(S.comp+8);addStatus({id:'nova',t:'Nova fase artística',days:30,fans:0.7,repw:1,moodw:2});return 'Os críticos amaram, parte dos fãs estranhou'}],
  ['Manter a fórmula',()=>{moodlet('Teve que manter a fórmula',-10,-1,2);S.bond=cl(S.bond-5);return 'Os números seguem, o Iago nem tanto'}]])},
 {id:'treta',w:1.5,c:s=>s.fans>250000&&s.known.ana,e:()=>B('Portal Pop','Treta com a Ana Lua','A Ana Lua soltou uma indireta sobre "artista de interior". Todo mundo entendeu que era sobre o Iago.',[
  ['Responder com uma música',()=>{const t=newTitle();S.songs.unshift({t:t+' (Resposta)',c:Math.min(100,S.comp+10)});S.hype=cl(S.hype+20);react([['ana','Achou que eu ia ficar calada?'],['lari','KKKKK a música de resposta é um hino']]);return 'A música-resposta está pronta para gravar'}],
  ['Ignorar com classe',()=>{S.rep=cl(S.rep+4);return 'A imprensa elogiou a postura do Iago'}],
  ['Rebater nas redes',()=>{S.hype=cl(S.hype+25);S.rep=cl(S.rep-5);addStatus({id:'treta',t:'Treta com a Ana Lua',days:14,hypew:5,repw:-1});return 'Treta nos assuntos do momento por duas semanas'}]])},
 {id:'marca',w:1.5,c:s=>s.fans>400000,e:()=>{const v=Math.round(S.fans*0.8+100000);return B('Agência','Contrato milionário',`Uma marca de energético oferece ${money(v)} para o Iago estrelar a campanha do ano.`,[
  ['Assinar',()=>{earn('outros',v);addStatus({id:'marca',t:'Rosto de marca',days:60,repw:-0.5});return 'Dinheiro na conta e o rosto do Iago em todo outdoor'}],
  ['Recusar',()=>{S.rep=cl(S.rep+3);return 'O Iago preferiu não vender a imagem'}]])}},
 {id:'hacker',w:1.5,c:s=>s.fans>10000,e:()=>B('Bia','Contas hackeadas','Hackearam as redes do Iago e estão postando coisas absurdas.',[
  ['Pagar empresa de segurança (R$ 5 mil)',()=>{S.money-=5000;addStatus({id:'hack',t:'Redes fora do ar',days:3,nopost:1});return 'Recuperadas em 3 dias'}],
  ['Recuperar pelo suporte',()=>{addStatus({id:'hack',t:'Redes fora do ar',days:12,nopost:1,hypew:-3});moodlet('Redes hackeadas',-5);return 'Quase duas semanas sem redes'}]])},
 {id:'ansiedade',w:1,c:s=>s.mood<45&&s.phase>=1,e:()=>B('Camarim','Crise antes do show','Minutos antes de subir ao palco, o Iago diz que não consegue respirar direito e não quer entrar.',[
  ['Cancelar o show e ficar com ele',()=>{S.bond=cl(S.bond+12);moodlet('O irmão ficou do lado dele',10);S.rep=cl(S.rep-2);react([['iago','obrigado por não me obrigar. sério'],['helena','Você fez o certo. Ele precisa de cuidado']]);return 'Show cancelado, mas o Iago se sentiu protegido'}],
  ['Convencer ele a subir',()=>{moodlet('Subiu ao palco sem estar bem',-15,-2,3);S.bond=cl(S.bond-8);earn('shows',PH[S.phase].price*PH[S.phase].cap*0.1);return 'O show aconteceu. Ele chorou no camarim depois'}],
  ['Psicólogo para a equipe',()=>{S.money-=Math.max(2000,S.fans*0.005);addStatus({id:'psi',t:'Acompanhamento psicológico',days:60,moodw:3});return 'O Iago começou a ter acompanhamento'}]])},
 {id:'rival',w:1.5,c:s=>!!lastSong()&&s.fans>5000,e:()=>B('Paradas','Lançamento no mesmo dia','Uma estrela gigante soltou um álbum surpresa no mesmo dia do single do Iago.',[
  ['Antecipar o clipe (R$ 8 mil)',()=>{S.money-=8000;const t=lastSong();if(t)t.s=Math.round(t.s*1.4);return 'O clipe segurou a música nas paradas'}],
  ['Aceitar a queda',()=>{addStatus({id:'rival',t:'Concorrência pesada nas paradas',days:10,streams:0.6});return 'Os streams caíram por uns dias'}]])},
 {id:'familia',w:1.5,c:s=>s.phase>=1,e:()=>B('Nelinha','"Vocês esqueceram de casa?"','A Nelinha liga chorando: faz meses que os filhos não aparecem no almoço de domingo em Marabá.',[
  ['Cancelar tudo e ir pra Marabá',()=>{moodlet('Domingo em família em Marabá',15);S.bond=cl(S.bond+6);S.rel.mae=cl(S.rel.mae+15);S.hype=cl(S.hype-5);react([['victor','Até que enfim, hein'],['carla','O Theo não larga o tio Iago']]);return 'Tacacá, açaí e risada até tarde'}],
  ['Mandar um presente',()=>{S.money-=Math.max(500,S.money*0.01);S.rel.mae=cl(S.rel.mae-5);return 'Ela agradeceu, mas a voz entregou a saudade'}]])},
 {id:'apagao',w:1.5,c:s=>s.phase>=1,e:()=>B('Produção','Apagão no meio do show','A luz acabou na metade do show. Milhares de celulares acesos na plateia.',[
  ['Iago canta à capela',()=>{if(S.vocal>=50){addF(S.fans*0.08+300);moodlet('O momento à capela viralizou',14);addStatus({id:'capela',t:'Vídeo à capela viralizando',days:8,fans:1.5});return 'Momento histórico: o vídeo rodou o mundo'}moodlet('A voz falhou à capela',-8);return 'A voz não aguentou sem microfone'}],
  ['Encerrar o show',()=>{S.rep=cl(S.rep-2);return 'Ingressos devolvidos'}]])},
 {id:'sumir',w:1,c:s=>s.hype>70,e:()=>B('Assessoria','Superexposição','Pesquisas mostram que o público está cansado de ver o Iago em todo lugar.',[
  ['Sumir por um mês',()=>{addStatus({id:'sumiu',t:'Iago em reclusão',days:30,nopost:1,hypew:-6,moodw:2});S.energy=cl(S.energy+40);return 'Silêncio estratégico'}],
  ['Continuar aparecendo',()=>{addStatus({id:'cansou',t:'Público saturado',days:21,fans:0.5});return 'Os números deram uma travada'}]])}];
function pickBig(){const ok=BIG.filter(b=>b.c(S)&&(S.D-(S.seen[b.id]??-999))>70);if(!ok.length)return null;let r=Math.random()*ok.reduce((a,b)=>a+b.w,0);for(const b of ok){r-=b.w;if(r<=0){S.seen[b.id]=S.D;const ev=b.e();if(b.art)ev.art=b.art;return ev}}return null}
const CHAIN={golpe:it=>B('Investigador','O golpista foi pego','A polícia encontrou o golpista e recuperou metade do dinheiro.',[['Ótimo',()=>{earn('outros',it.v*0.5);return `+${money(it.v*0.5)} de volta`}]])};
function showChain(it){if(it.k&&CHAIN[it.k]){const ev=CHAIN[it.k](it);if(!ev)return false;sheet(ev);return true}if(it.ai){sheet(aiSheet(it.ai,1));return true}return false}
function clampStatus(s){return{id:'ai'+(S.uid++),t:String(s.name).slice(0,50),days:cl(Math.round(+s.days||7),2,30),streams:cl(+s.streams||1,0.3,3),fans:cl(+s.fans||1,0.3,2),noshow:!!s.show_block,moodw:cl(+s.mood_week||0,-6,6),hypew:cl(+s.hype_week||0,-6,6),moneyw:cl(+s.money_week||0,-Math.max(2000,S.fans*0.05),Math.max(2000,S.fans*0.2))}}
function aiSheet(ev,depth){
 const nc=ev.new_character?addChar(ev.new_character,'imprevisto'):null;
 return {who:String(ev.who||'Imprevisto'),t:String(ev.title||'Imprevisto'),x:String(ev.text||''),raw:1,ai:1,art:ARTS.includes(ev.art)?ev.art:'celular',ch:(ev.choices||[]).slice(0,3).map(c=>({l:String(c.label||'Ok').slice(0,90),f:()=>{
  const o=clampFx(c.effects||{},true);applyFx(o);
  if(c.status&&c.status.name)addStatus(clampStatus(c.status));
  if(Array.isArray(c.reactions))c.reactions.slice(0,3).forEach((r,i)=>{if(r&&S.known[r.contact]&&typeof r.text==='string')later(r.contact,r.text.slice(0,240),1+i)});
  if(!depth&&c.followup&&Array.isArray(c.followup.choices)&&c.followup.choices.length)S.q.push({D:S.D+cl(Math.round(+c.followup.in_days||5),2,20),ai:c.followup});
  const r=String(c.result||'').slice(0,200);log(`<b>${esc(ev.title||'Imprevisto')}</b>: ${esc(c.label||'')} — ${esc(r)}`);note(String(ev.title||'Imprevisto'),null,r);toast(r||'Feito',fxTxt(o)+(nc?' · '+nc.n+' está nos seus contatos':''),'spark')}}))};
}
async function aiPing(){
 const known=allCT().filter(c=>S.known[c.id]);if(!known.length)return;
 const c=Math.random()<0.35?ctById('iago'):pick(known);
 const prompt=`${WORLD}${dynCtx()}\n\n${ctx()}\n\nVocê é ${c.n} (${c.r}). Personalidade: ${c.p||''}\nEscreva UMA mensagem de WhatsApp que ${c.n} mandaria espontaneamente para Anthony agora, reagindo a algo recente da história, contando uma novidade, pedindo algo, provocando uma decisão ou INDICANDO alguém influente para Anthony contatar. 1 a 2 frases, no jeito de ${c.n}.\nResponda SOMENTE com JSON: {"text":"mensagem","referral":null}\nEm cerca de 1 a cada 3 mensagens, indique um contato fictício e original (nunca pessoa real): referral = {"name":"nome","company":"empresa","sector":"prod|venue|label|media|artist|brand|agency","city":"cidade"} e cite a pessoa no texto.`;
 let out=null;try{out=await AI.json(prompt,{modelTier:'quick',cache:false})}catch(e){}
 if(out&&out.referral&&out.referral.name){const r=out.referral,city=String(r.city||'');genLead({name:r.name,co:r.company,sec:SEC[r.sector]?r.sector:null,city:city||null,reg:CITIES[city]||null,src:'indicação de '+c.n})}
 if(out&&typeof out.text==='string'&&out.text.trim()){inbound(c.id,out.text.trim().slice(0,280));save();render();flushInbox()}
}

/* ---------- v0.5: SEM REPETIÇÃO ---------- */
function pl(key,arr){S.used=S.used||{};const u=S.used[key]||[];let c=arr.map((_,i)=>i).filter(i=>!u.includes(i));if(!c.length)c=arr.map((_,i)=>i);const i=pick(c);u.push(i);while(u.length>Math.max(1,Math.min(arr.length-1,10)))u.shift();S.used[key]=u;return arr[i]}

/* ---------- v0.5: OBJETIVOS ---------- */
const GOALS=[
 {id:'g1',t:'Primeira música',d:'Compor a primeira música',p:s=>s.ti>=1?1:0,r:{mood:5}},
 {id:'g2',t:'Barzinho cheio',d:'Fazer um show para 30 pessoas',p:s=>(s.bestPub||0)/30,r:{money:400}},
 {id:'g3',t:'Primeiro single',d:'Lançar uma música',p:s=>s.tracks.some(t=>t.out)?1:0,r:{hype:10}},
 {id:'g4',t:'300 fãs',d:'Chegar a 300 fãs',p:s=>s.fans/300,r:{money:600}},
 {id:'g5',t:'Show perfeito',d:'Tirar 5 estrelas num show ao vivo',p:s=>s.flags.perfect?1:0,r:{mood:10,fans:150}},
 {id:'g6',t:'Home studio',d:'Montar o home studio (Banco)',p:s=>s.studio?1:0,r:{comp:3}},
 {id:'g7',t:'Na rádio',d:'Tocar na Itacaiúnas FM (fale com o Beto)',p:s=>s.flags.radio?1:0,r:{fans:200}},
 {id:'g8',t:'Mil fãs',d:'Chegar a 1 mil fãs',p:s=>s.fans/1000,r:{money:1500}},
 {id:'g9',t:'Irmãos unidos',d:'Relação com o Iago em 90',p:s=>s.bond/90,r:{mood:8}},
 {id:'g10',t:'Fã-clube',d:'Ter um fã-clube oficial',p:s=>s.flags.fanclub?1:0,r:{hype:10}},
 {id:'g11',t:'Show em Belém',d:'Cantar na capital do Pará',p:s=>s.flags.belem?1:0,r:{rep:5}},
 {id:'g12',t:'5 mil fãs',d:'Chegar a 5 mil fãs',p:s=>s.fans/5000,r:{money:5000}},
 {id:'g13',t:'Primeiro álbum',d:'Lançar um álbum (Estúdio)',p:s=>s.albums.length?1:0,r:{money:10000}},
 {id:'g14',t:'Na TV',d:'Aparecer na TV Planeta',p:s=>s.flags.tvp?1:0,r:{fans:3000}},
 {id:'g15',t:'Top 10',d:'Colocar uma música no Top 10',p:s=>s.flags.chart?1:0,r:{rep:5}},
 {id:'g16',t:'50 mil fãs',d:'Conquistar o Brasil',p:s=>s.fans/50000,r:{money:50000}},
 {id:'g16b',t:'Mundo afora',d:'Primeiro show ou gravação fora do Brasil',p:s=>s.flags.intl?1:0,r:{fans:5000,rep:3}},
 {id:'g17',t:'Decisão da gravadora',d:'Assinar ou recusar a Nova Records',p:s=>s.label||s.flags.indep?1:0,r:{rep:3}},
 {id:'g18',t:'Feat com famoso',d:'Gravar com um artista conhecido',p:s=>s.tracks.some(t=>t.feat)?1:0,r:{hype:15}},
 {id:'g19',t:'1 milhão de fãs',d:'Virar fenômeno',p:s=>s.fans/1e6,r:{money:500000}},
 {id:'g20',t:'Ator',d:'Primeiro papel em série ou filme',p:s=>s.credits.some(c=>c.k==='role')?1:0,r:{rep:5}},
 {id:'g21',t:'Grammy',d:'Vencer um Grammy',p:s=>s.grammys>0?1:0,r:{mood:15}},
 {id:'g22',t:'10 milhões',d:'Virar lenda',p:s=>s.fans/1e7,r:{money:5e6}},
 {id:'g23',t:'Todo Mundo no Rio',d:'O show em Copacabana',p:s=>s.flags.copa?1:0,r:{mood:20}}];
const activeGoals=()=>GOALS.filter(g=>!(S.goals||{})[g.id]).slice(0,3);
function goalCheck(){S.goals=S.goals||{};activeGoals().forEach(g=>{if(g.p(S)>=1){S.goals[g.id]=S.D;const r=g.r;let t=[];
 if(r.money){earn('outros',r.money);t.push('+'+money(r.money))}if(r.mood){S.mood=cl(S.mood+r.mood);t.push('humor +'+r.mood)}if(r.hype){S.hype=cl(S.hype+r.hype);t.push('hype +'+r.hype)}
 if(r.fans){S.fans+=r.fans;t.push('+'+num(r.fans)+' fãs')}if(r.rep){S.rep=cl(S.rep+r.rep);t.push('reputação +'+r.rep)}if(r.comp){S.comp=cl(S.comp+r.comp);t.push('composição +'+r.comp)}
 note(`Objetivo concluído: ${g.t}`,null,t.join(' · '));toast(`Objetivo: ${g.t}`,t.join(' · '),'star')}})}

/* ---------- v0.5: SHOW AO VIVO ---------- */
const CROWDS=[
 {n:'Plateia animada',d:'Todo mundo querendo pular',m:{hit:2,cover:1,dance:2,ballad:-1,capela:-1,story:0,fan:1,neu:0,bis:1}},
 {n:'Plateia fria',d:'Gente conversando no bar, pouca atenção',m:{hit:0,cover:2,dance:0,ballad:-1,capela:1,story:1,fan:2,neu:-2,bis:-1}},
 {n:'Plateia família',d:'Crianças, pais e avós',m:{hit:1,cover:2,dance:1,ballad:2,capela:1,story:2,fan:1,neu:-1,bis:0}},
 {n:'Plateia universitária',d:'Querem novidade',m:{hit:1,cover:-1,dance:1,ballad:0,capela:1,story:0,fan:1,neu:2,bis:1}},
 {n:'Show na chuva',d:'Começou a chover forte',m:{hit:2,cover:1,dance:2,ballad:1,capela:-2,story:1,fan:0,neu:-1,bis:2}},
 {n:'Plateia exigente',d:'Produtores e críticos assistindo',m:{hit:0,cover:-2,dance:-1,ballad:2,capela:2,story:0,fan:-1,neu:2,bis:0}},
 {n:'Plateia saudosa',d:'Gente que conhece o Iago desde o começo',m:{hit:2,cover:0,dance:0,ballad:2,capela:1,story:2,fan:1,neu:0,bis:1}}];
const ROUNDS=[
 {t:'Abertura',o:[['hit','Abrir com a música mais animada'],['cover','Abrir com um hit de outro artista do momento'],['capela','Começar à capela, só a voz']]},
 {t:'Meio do show',o:[['story','Contar a história de Marabá'],['fan','Chamar um fã ao palco'],['neu','Tocar uma música inédita'],['dance','Puxar uma dança com a plateia']]},
 {t:'Final',o:[['hit','Fechar com o maior sucesso'],['ballad','Balada emocionante'],['bis','Bis surpresa (energia −5)']]}];
function showScore(k,crowd){
 let v=crowd.m[k]||0;
 if(k==='capela'||k==='ballad')v+=(S.vocal-40)/30;
 if(k==='dance'||k==='fan')v+=(S.stage-40)/30;
 if(k==='neu')v+=(S.comp-40)/30;
 if(k==='hit')v+=S.tracks.some(t=>t.out)?0.5:-1.2;
 return v+(S.mood-50)/60+rnd(-1,1);
}
const REACT=v=>v>=2.5?'A plateia explodiu!':v>=1.2?'Todo mundo cantando junto':v>=0?'Reação morna':'Silêncio constrangedor…';
function openShow(){
 const ph=PH[S.phase];
 const X=S.liveShowX||null;S.liveShowX=null;
 ui.show={c:X&&X.gig&&X.gig.rained?CROWDS.find(c=>c.n==='Show na chuva'):pick(CROWDS),r:0,sc:[],h:[],ph:S.phase,x:X};
 renderShow();$('sheet').classList.add('on');
}
function renderShow(){
 const sh=ui.show,ph=PH[sh.ph],tot=sh.sc.reduce((a,b)=>a+b,0),heat=cl(50+tot*9,0,100);
 const done=sh.r>=3,stars=done?cl(Math.round((tot+3)/2.4)+1,1,5):0;
 const R=ROUNDS[sh.r];
 $('sbox').innerHTML=`<div class="grab"></div><div class="art">${art('palco',heat)}</div>
 <div class="who">Show ao vivo · ${esc(sh.x?sh.x.t:ph.venue)}</div><h2>${esc(sh.c.n)}</h2><p>${esc(sh.c.d)}.</p>
 ${sh.x&&sh.x.gig?`<p class="hint" style="margin:0 0 6px">${esc(sh.x.gig.city)} · ${VT[sh.x.gig.type].n} · ${num(sh.x.gig.cap)} lugares · ingresso R$ ${sh.x.gig.price}</p>`:''}<div class="heat"><span>Energia da plateia</span><div class="meter"><i style="background:${heat>60?'var(--ok)':heat>35?'var(--gold)':'var(--bad)'};transform:scaleX(${heat/100})"></i></div></div>
 ${sh.h.map(x=>`<div class="ml"><span>${esc(x[0])}</span><b class="${x[2]>=1.2?'pos':x[2]<0?'neg':''}">${esc(x[1])}</b></div>`).join('')}
 ${done?`<div class="stars" aria-label="${stars} estrelas">${'★'.repeat(stars)}<span>${'★'.repeat(5-stars)}</span></div><p>${esc(sh.res||'')}</p><div class="ch"><button class="btn press" data-x="showend">Continuar</button></div>`
 :`<div class="sec" style="margin-top:12px">${R.t}</div><div class="ch">${R.o.map(o=>`<button class="btn g press" data-x="sh:${o[0]}">${esc(o[1])}</button>`).join('')}</div>`}`;
 sheetCb=null;
}
function showPick(k){
 const sh=ui.show;if(!sh||sh.r>=3)return;const R=ROUNDS[sh.r],o=R.o.find(x=>x[0]===k);
 const v=showScore(k,sh.c)+(sh.x&&sh.x.gig?PRODK[sh.x.gig.prod||'simples'].b:0);sh.sc.push(v);sh.h.push([o[1],REACT(v),v]);sh.r++;if(k==='bis')S.energy=cl(S.energy-5);
 if(sh.r>=3){const tot=sh.sc.reduce((a,b)=>a+b,0),stars=cl(Math.round((tot+3)/2.4)+1,1,5);sh.res=showResult(stars)}
 renderShow();
}
function showResult(stars){
 const ph=PH[S.phase];S.energy-=20;
 const GX=ui.show&&ui.show.x&&ui.show.x.gig;
 const pub=GX?Math.round(Math.min(GX.cap,gigDemand(GX)*rnd(0.85,1.15)*(GX.rained?(OUTDOOR.includes(GX.type)?0.7:0.92):1))):Math.round(Math.min(ph.cap,8+S.fans*0.15*(0.5+S.stage/100)*(1+S.hype/100)*(0.8+S.mood/250)));
 S.bestPub=Math.max(S.bestPub||0,pub);
 const cash=GX?gigRev(GX,pub):pub*ph.price*0.3*(0.7+stars*0.12);earn('shows',cash);
 const f=addF((pub*(GX?0.35:0.25)*(0.5+S.stage/100)+1)*mm()*(0.4+stars*0.3));
 if(GX)gigOutcome(GX,pub,cash);
 S.hype=cl(S.hype+stars*2);S.rep=cl(S.rep+(stars-3)*0.6);S.stage=cl(S.stage+0.5+stars*0.2);
 if(stars>=5){S.flags.perfect=1;moodlet('Show perfeito',12);react([['iago','MANO, que show foi esse?? tô tremendo até agora']]);if(Math.random()<0.3)viral()}
 else if(stars>=4)moodlet('Show muito bom',5);
 else if(stars<=1){moodlet('Show fraco',-10);react([['iago','foi horrível. ninguém prestou atenção']])}
 const X=ui.show&&ui.show.x;if(X){const c=ctById(X.cid);if(X.fee)earn('shows',X.fee);addF(S.fans*0.03*stars);if(c){S.rel[c.id]=cl((S.rel[c.id]||0)+stars*2);react([[c.id,stars>=4?'Que noite! Bora repetir':'Foi bom, mas dá pra melhorar da próxima']])}}
 mkPost('fan',{t:stars>=4?pick(['Que show foi esse??? Ainda tô tremendo','O Iago ao vivo é outro nível','Melhor noite do ano']):pick(['Show ok, esperava mais','Som tava ruim lá atrás']),art:'palco',vid:stars>=4});if(stars>=4)postIago(pick(['Obrigado por essa noite. Vocês cantaram mais alto que eu','Ainda processando o que foi esse show']),'palco');
 S.wk.msgs.push(`Show ao vivo: ${stars} estrela${stars>1?'s':''}, ${num(pub)} pessoas`);
 log(`<b>Show ao vivo</b> — ${esc(ui.show.c.n)}: ${stars}★, ${num(pub)} pessoas, +${num(f)} fãs, +${money(cash)}`);
 achCheck();goalCheck();save();
 return `${num(pub)} pessoas · +${num(f)} fãs · +${money(cash)}`;
}

/* ---------- v0.5: ILUSTRAÇÕES ---------- */
function art(k,heat=60){
 const W='<svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
 const sky=(a,b)=>`<defs><linearGradient id="sk${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="120" fill="url(#sk${k})"/>`;
 let g='';
 if(k==='palco'){g+=sky('#140a26','#2a1240');for(let i=0;i<4;i++)g+=`<path d="M${40+i*80} 0 L${120+i*25} 86 L${150+i*10} 86Z" fill="${i%2?'#ff3d7f':'#ffc93c'}" opacity="${0.08+heat/700}"/>`;g+=`<rect x="70" y="80" width="180" height="10" fill="#3a2a4a"/><g transform="translate(160 52)"><rect x="-7" y="4" width="14" height="22" rx="6" fill="#ff3d7f"/><circle cy="-3" r="7" fill="#c98b62"/><path d="M-7 -5 Q0 -13 7 -5 L7 -7 Q0 -15 -7 -7Z" fill="#1d1420"/></g>`;const n=Math.round(8+heat/4);for(let i=0;i<n;i++){const x=(i+0.5)*320/n,y=100+(i%3)*6;g+=`<circle cx="${x}" cy="${y}" r="5" fill="hsl(${i*47%360} 40% 28%)"/>`;if(heat>55&&i%3===0)g+=`<rect x="${x-1}" y="${y-14-(heat-55)/6}" width="2" height="9" fill="#fff" opacity=".75"/>`}}
 else if(k==='cidade'){g+=sky('#ff9a5a','#5b2a6e')+`<circle cx="250" cy="44" r="16" fill="#ffd27a"/><path d="M0 70 L20 70 L20 52 L34 52 L34 64 L52 64 L52 44 L66 44 L66 70 L90 70 L90 58 L108 58 L108 70 L320 70 L320 120 L0 120Z" fill="#2a1838"/><rect y="78" width="320" height="42" fill="#2f4a7a"/><path d="M120 74 L300 74" stroke="#1a1026" stroke-width="5"/>${[130,160,190,220,250,280].map(x=>`<path d="M${x} 74 L${x} 96" stroke="#1a1026" stroke-width="4"/>`).join('')}<path d="M0 90 Q80 84 160 92 T320 88" stroke="#ffd27a" stroke-width="2" fill="none" opacity=".5"/>`}
 else if(k==='casa'){g+=sky('#3a2430','#22161f')+`<rect x="22" y="18" width="70" height="52" rx="4" fill="#ffd27a" opacity=".35"/><path d="M57 18 L57 70 M22 44 L92 44" stroke="#22161f" stroke-width="3"/><rect x="110" y="70" width="170" height="10" rx="3" fill="#7a4a30"/><rect x="120" y="80" width="8" height="34" fill="#5a3422"/><rect x="262" y="80" width="8" height="34" fill="#5a3422"/>${[140,180,220].map(x=>`<ellipse cx="${x}" cy="66" rx="14" ry="5" fill="#f2e6d8"/><ellipse cx="${x}" cy="64" rx="8" ry="3" fill="#c8641e"/>`).join('')}<path d="M200 34 q4 -8 0 -16 M210 34 q4 -8 0 -16" stroke="#fff" opacity=".4" fill="none" stroke-width="2"/>`}
 else if(k==='celular'){g+=sky('#1d1632','#0f0b1d')+`<rect x="120" y="8" width="80" height="112" rx="12" fill="#2a2440" stroke="#4d4470" stroke-width="3"/>${[24,44,64,84].map((y,i)=>`<rect x="${i%2?150:128}" y="${y}" width="42" height="13" rx="6" fill="${i%2?'#ff3d7f':'#3a3356'}"/>`).join('')}${[40,70,250,280].map((x,i)=>`<circle cx="${x}" cy="${30+i*18}" r="9" fill="${['#2bd46b','#ff9a3d','#6e9bff','#ffd45c'][i]}"/><text x="${x}" y="${34+i*18}" font-size="10" text-anchor="middle" fill="#111" font-family="Poppins">${i+1}</text>`).join('')}`}
 else if(k==='escola'){g+=sky('#e8d8b8','#cbb894')+`<rect x="40" y="14" width="240" height="56" rx="4" fill="#24503a" stroke="#7a5a3a" stroke-width="5"/><path d="M60 30 h60 M60 42 h90 M60 54 h40" stroke="#e8f0e8" stroke-width="2" opacity=".7"/><text x="200" y="50" font-size="22" fill="#e8f0e8" font-family="Righteous" opacity=".8">♪</text>${[50,130,210].map(x=>`<rect x="${x}" y="90" width="60" height="8" rx="2" fill="#a0703a"/><rect x="${x+6}" y="98" width="4" height="22" fill="#7a5a3a"/><rect x="${x+50}" y="98" width="4" height="22" fill="#7a5a3a"/>`).join('')}`}
 else if(k==='tv'){g+=sky('#0c1230','#1a0f2a')+`<path d="M40 0 L110 100 L150 100Z" fill="#6e9bff" opacity=".18"/><path d="M280 0 L190 100 L230 100Z" fill="#ff3d7f" opacity=".18"/><rect x="0" y="100" width="320" height="20" fill="#2a2140"/><rect x="230" y="56" width="44" height="28" rx="4" fill="#3a3356"/><circle cx="252" cy="70" r="8" fill="#111" stroke="#6e9bff" stroke-width="3"/><rect x="248" y="84" width="8" height="18" fill="#3a3356"/><circle cx="276" cy="58" r="4" fill="#ff5a5a"/><text x="70" y="40" font-size="20" fill="#ffd45c" font-family="Righteous">AO VIVO</text>`}
 else if(k==='chuva'){g+=sky('#2a3346','#1a2030')+`<ellipse cx="90" cy="20" rx="70" ry="22" fill="#4a5568"/><ellipse cx="220" cy="16" rx="90" ry="24" fill="#3d4757"/>${Array.from({length:40},(_,i)=>`<path d="M${(i*37)%320} ${30+(i*13)%60} l-6 14" stroke="#9fb4d8" stroke-width="1.6" opacity=".7"/>`).join('')}<rect y="96" width="320" height="24" fill="#3a5a8a" opacity=".85"/><path d="M0 98 Q40 94 80 98 T160 98 T240 98 T320 98" stroke="#cfe0ff" fill="none" opacity=".5"/>`}
 else if(k==='festa'){g+=sky('#2a1240','#140a26')+`<path d="M0 18 Q160 48 320 18" stroke="#ffd45c" fill="none"/>${Array.from({length:14},(_,i)=>{const x=10+i*22,y=18+Math.sin(i/13*Math.PI)*27;return `<path d="M${x} ${y} l9 0 l-4.5 11z" fill="${['#ff3d7f','#ffd45c','#2bd46b','#6e9bff'][i%4]}"/>`}).join('')}<path d="M150 120 L160 70 L170 120Z" fill="#ff9a3d"/><path d="M152 80 Q160 60 168 80" fill="#ffd45c"/>${Array.from({length:12},(_,i)=>`<circle cx="${20+i*27}" cy="${104+(i%2)*6}" r="6" fill="hsl(${i*40} 45% 35%)"/>`).join('')}`}
 else if(k==='estudio'){g+=sky('#1a1226','#0e0a18')+`<rect x="40" y="70" width="240" height="30" rx="6" fill="#2a2440"/>${Array.from({length:18},(_,i)=>`<rect x="${52+i*12}" y="${76+(i*7)%10}" width="5" height="10" rx="2" fill="${i%3?'#4d4470':'#20c9b5'}"/>`).join('')}<rect x="150" y="16" width="20" height="34" rx="10" fill="#888"/><path d="M160 50 v18" stroke="#666" stroke-width="3"/><path d="M60 40 q20 -20 40 0 t40 0" stroke="#ff3d7f" fill="none" stroke-width="2" opacity=".6"/><path d="M180 40 q20 -20 40 0 t40 0" stroke="#ffd45c" fill="none" stroke-width="2" opacity=".6"/>`}
 else if(k==='aviao'){g+=sky('#7fb0ff','#ffd2a8')+`<ellipse cx="80" cy="40" rx="40" ry="10" fill="#fff" opacity=".7"/><ellipse cx="250" cy="80" rx="50" ry="12" fill="#fff" opacity=".6"/><g transform="translate(160 54) rotate(-10)"><path d="M-50 0 L40 -4 Q56 0 40 4Z" fill="#f5f3fa"/><path d="M-10 0 L10 -26 L18 -26 L8 0Z" fill="#d8d4e6"/><path d="M-10 2 L10 26 L18 26 L8 2Z" fill="#d8d4e6"/><path d="M-50 0 L-58 -14 L-46 -2Z" fill="#ff3d7f"/></g>`}
 else g+=sky('#1d1632','#0f0b1d');
 return W+g+'</svg>';
}
const ARTS=['palco','cidade','casa','celular','escola','tv','chuva','festa','estudio','aviao'];

/* ---------- v0.5: ACONTECIMENTOS DE MARABÁ (início de carreira) ---------- */
const EARLY=[
 {id:'vizinho',w:2,art:'casa',c:s=>s.phase===0,e:()=>B('Dona Raimunda, vizinha','"Esse menino não para de cantar!"','A vizinha bateu na porta às 22h reclamando do ensaio. Ela ameaça chamar o síndico da rua.',[
  ['Levar um bolo e pedir desculpas',()=>{S.money-=30;react([['iago','a dona raimunda disse que vai no meu show kkkk']]);S.flags.raimunda=1;return 'Ela virou fã número 1 do Iago'}],
  ['Ensaiar com o violão bem baixinho',()=>{addStatus({id:'baixinho',t:'Ensaio no volume mínimo',days:10,moodw:-1});return 'Dez dias de ensaio sussurrado'}],
  ['Ensaiar na Orla à noite',()=>{S.energy=cl(S.energy-10);addF(25);return 'Juntou gente na Orla pra ouvir'}]])},
 {id:'escola',w:2,art:'escola',c:s=>age()<18&&s.phase<=1,e:()=>B('Escola','Concurso de talentos','A escola do Iago vai fazer um concurso de talentos. O prêmio é gravar uma música num estúdio de Belém.',[
  ['Inscrever com música própria',()=>{const ok=Math.random()<0.35+S.comp/200;if(ok){S.flags.belem=1;moodlet('Venceu o concurso da escola',14);addF(120);const t=newTitle();S.songs.push({t,c:S.comp+10});return `Venceu! Gravação em Belém garantida e saiu "${t}"`}moodlet('Ficou em segundo lugar',-4);return 'Segundo lugar, por um ponto'}],
  ['Inscrever com um cover',()=>{const ok=Math.random()<0.3+S.vocal/150;if(ok){S.flags.belem=1;moodlet('Venceu o concurso da escola',12);addF(100);return 'Venceu! A gravação em Belém está marcada'}return 'Não passou da semifinal'}],
  ['Não participar',()=>{moodlet('Ficou de fora do concurso',-3);return 'O Iago assistiu da plateia'}]])},
 {id:'junina',w:3,art:'festa',c:s=>woy()>=23&&woy()<=27&&s.phase<=1,e:()=>B('Paróquia','Festa junina na Folha 28','A quadrilha da paróquia quer o Iago cantando forró no arraial.',[
  ['Cantar forró no arraial',()=>{addF(60+S.fans*0.05);moodlet('Noite de arraial',8);S.rel.mae=cl(S.rel.mae+5);react([['mae','Todo mundo da igreja dançando com a música do Iago!']]);return 'Arraial lotado e quentão para todo mundo'}],
  ['Pedir cachê de R$ 300',()=>{earn('outros',300);addF(30);return 'Pagaram, mas o padre ficou meio chateado'}]])},
 {id:'cirio',w:3,art:'cidade',c:s=>woy()>=40&&woy()<=42&&s.fans>=300,e:()=>B('Arquidiocese de Belém','Cantar no Círio','Convidaram o Iago para cantar numa missa do Círio de Nazaré, em Belém.',[
  ['Ir para Belém',()=>{S.flags.belem=1;S.money-=400;addF(200+S.fans*0.06);moodlet('Cantou no Círio de Nazaré',15);react([['mae','Chorei do começo ao fim. Nossa Senhora abençoe meu filho'],['pai','Seu irmão cantou bonito.']]);return 'Uma das noites mais bonitas da vida dele'}],
  ['Ficar em Marabá',()=>{return 'Assistiram pela TV em casa'}]])},
 {id:'celular',w:2,art:'celular',c:s=>s.phase===0,e:()=>B('Iago','O celular quebrou','O celular que o Iago usava pra gravar tudo caiu na água. Era a única câmera da "produtora".',[
  ['Comprar um novo (R$ 1.200)',()=>{S.money-=1200;S.hype=cl(S.hype+4);return 'Câmera melhor, vídeos melhores'}],
  ['Usar o celular velho do Victor',()=>{addStatus({id:'cel',t:'Gravando com celular ruim',days:14,fans:0.7});react([['victor','A câmera desse é ruim, mas é o que tem']]);return 'Vídeos com qualidade de 2015 por duas semanas'}]])},
 {id:'fanclube',w:2,art:'celular',c:s=>s.fans>=500&&!s.flags.fanclub,e:()=>B('Mensagem anônima','Nasceu um fã-clube','Três adolescentes do São Félix criaram o primeiro fã-clube do Iago: "Iagonautas".',[
  ['Iago faz uma chamada de vídeo com elas',()=>{S.flags.fanclub=1;S.hype=cl(S.hype+10);moodlet('Conheceu o primeiro fã-clube',10);return 'Os Iagonautas espalharam o vídeo por toda Marabá'}],
  ['Mandar um áudio de agradecimento',()=>{S.flags.fanclub=1;S.hype=cl(S.hype+5);return 'O áudio virou toque de celular no fã-clube'}]])},
 {id:'carro',w:2,art:'cidade',c:s=>s.phase<=1,e:()=>B('Estrada','Carro quebrou a caminho do show','O carro do Anthony morreu na Transamazônica, a 20 minutos do show.',[
  ['Chamar mototáxi para os dois',()=>{S.money-=60;return 'Chegaram em cima da hora, suados e rindo'}],
  ['Pedir ajuda ao Victor',()=>{S.rel.victor=cl((S.rel.victor||0)+3);S.bond=cl(S.bond+3);react([['victor','Fica me devendo essa, hein']]);return 'O Victor apareceu com a caminhonete e ficou pro show'}],
  ['Cancelar o show',()=>{S.rep=cl(S.rep-3);moodlet('Perdeu o show por causa do carro',-6);return 'O dono do bar não gostou'}]])},
 {id:'somcarro',w:2,art:'cidade',c:s=>s.tracks.some(t=>t.out)&&s.phase<=1,e:()=>B('Rua','Música no carro de som','Um carro de som passou pela Cidade Nova tocando a música do Iago no último volume.',[
  ['Gravar o momento e postar',()=>{addF(90+S.fans*0.04);S.hype=cl(S.hype+8);moodlet('Ouviu a própria música na rua',10);return 'O vídeo viralizou em Marabá'}],
  ['Correr atrás do carro pra agradecer',()=>{moodlet('Conheceu o dono do carro de som',6);addStatus({id:'somcarro',t:'Música no carro de som',days:14,streams:1.4});return 'Agora o carro toca a música todo dia'}]])},
 {id:'golpebelem',w:1.5,art:'celular',c:s=>s.phase<=1&&s.fans>200,e:()=>B('Produtor de Belém','"Faço teu irmão famoso"','Um tal de "Rick Produções" promete clipe, rádio e TV por R$ 2.000 adiantados.',[
  ['Pagar',()=>{S.money-=2000;if(Math.random()<0.75){moodlet('Caíram num golpe',-8);return 'O Rick sumiu com o dinheiro'}addF(400);return 'Por incrível que pareça, era verdade!'}],
  ['Pedir referências primeiro',()=>{S.rep=cl(S.rep+1);return 'O Rick nunca mais respondeu'}]])},
 {id:'jingle',w:1.5,art:'estudio',c:s=>s.phase<=1,e:()=>B('Seu Zé da Pastelaria','Proposta de jingle','O Seu Zé quer um jingle para a pastelaria. Paga R$ 500 e pastel de graça por um mês.',[
  ['Fazer o jingle',()=>{earn('outros',500);S.comp=cl(S.comp+2);addStatus({id:'jingle',t:'Jingle tocando em Marabá',days:21,fans:1.2});return 'O jingle virou chiclete na Folha 28'}],
  ['Recusar, o Iago é artista sério',()=>{moodlet('Defendeu a própria arte',3);return 'O Seu Zé ficou chateado, mas entendeu'}]])},
 {id:'aparelhagem',w:2,art:'festa',c:s=>s.fans>=400&&s.phase<=1,e:()=>B('Aparelhagem Furacão Azul','Convite da aparelhagem','A maior aparelhagem da região quer o Iago numa festa de sábado, com milhares de pessoas.',[
  ['Topar e cantar tecnobrega',()=>{S.energy=cl(S.energy-15);addF(300+S.fans*0.1);S.hype=cl(S.hype+12);moodlet('Cantou na aparelhagem',8);return 'A galera do tecnobrega abraçou o Iago'}],
  ['Topar, mas só com as músicas dele',()=>{if(Math.random()<0.5){addF(200);return 'Funcionou: pediram bis'}moodlet('Plateia da aparelhagem não curtiu',-6);return 'A plateia queria tecnobrega'}],
  ['Recusar',()=>'']])},
 {id:'enem',w:2,art:'escola',c:s=>age()>=16&&age()<18,e:()=>B('Nelinha','Prova ou show?','A prova mais importante do ano do Iago cai no mesmo dia de um show grande.',[
  ['Fazer a prova',()=>{S.rel.mae=cl(S.rel.mae+10);S.rep=cl(S.rep-1);moodlet('Fez a prova',2);return 'A Nelinha ficou orgulhosa'}],
  ['Fazer o show',()=>{earn('shows',PH[S.phase].price*PH[S.phase].cap*0.3);addF(150);S.rel.mae=cl(S.rel.mae-15);react([['mae','Vocês dois vão me ouvir quando chegarem em casa']]);return 'Show lotado, mas a Nelinha está furiosa'}]])},
 {id:'radiopoll',w:1.5,art:'tv',c:s=>s.known.beto&&s.phase<=1,e:()=>B('Beto Show','Enquete da rádio','A Itacaiúnas FM fez uma enquete: "Quem é a revelação de Marabá?" O Iago está empatado com o MC Pantera.',[
  ['Pedir voto nas redes',()=>{if(Math.random()<0.6){S.flags.radio=1;addF(150);moodlet('Revelação de Marabá',10);return 'O Iago venceu a enquete!'}moodlet('Perdeu a enquete',-5);return 'O Pantera ganhou por 12 votos'}],
  ['Deixar rolar naturalmente',()=>{if(Math.random()<0.35){S.flags.radio=1;return 'Venceu mesmo sem campanha'}return 'O Pantera levou'}]])},
 {id:'chuvashow',w:2,art:'chuva',c:s=>s.phase<=1&&woy()<=20,e:()=>B('Produção','Temporal em Marabá','Caiu um temporal e o bar onde o Iago ia cantar alagou.',[
  ['Fazer live no quarto',()=>{S.hype=cl(S.hype+8);addF(50);return 'A live rendeu mais que o show'}],
  ['Remarcar',()=>{addStatus({id:'temporal',t:'Temporada de chuvas',days:7,noshow:1});return 'Uma semana sem shows'}]])}];

BIG.push(...EARLY);
const BART={vaz:'estudio',trend:'celular',voz:'palco',cancel:'celular',roubar:'casa',golpe:'celular',festhoje:'palco',bloqueio:'estudio',cheia:'chuva',novela:'tv',estilo:'estudio',treta:'tv',marca:'cidade',hacker:'celular',ansiedade:'palco',rival:'celular',familia:'casa',apagao:'palco',sumir:'casa'};BIG.forEach(b=>{if(!b.art)b.art=BART[b.id]});
/* ---------- v0.6: COMPROMISSOS (o que é combinado no chat vira jogo) ---------- */
const DK={gig:{n:'Show marcado',ic:'star'},feat:{n:'Feat',ic:'mic'},interview:{n:'Entrevista',ic:'msg'},show:{n:'Show juntos',ic:'star'},meeting:{n:'Reunião',ic:'users'},photo:{n:'Ensaio de fotos',ic:'spark'},tv:{n:'Participação na TV',ic:'film'}};
const FAMILY=['iago','mae','pai','helena','victor','carla'];
function newDeal(k,cid,o={}){
 const c=ctById(cid);if(!c||!DK[k])return null;
 if(S.deals.some(d=>d.k===k&&d.cid===cid&&(d.st==='open'||d.st==='rec'||d.st==='sched')))return null;
 const d={id:S.uid++,k,cid,t:String(o.t||`${DK[k].n} com ${c.n}`).slice(0,60),fee:Math.max(0,Math.round(o.fee||0)),D:k==='feat'?null:S.D+cl(Math.round(o.days||3),1,21),st:k==='feat'?'open':'sched',made:S.D,exp:S.D+45};
 S.deals.push(d);note(`Novo compromisso: ${d.t}`,'deals',d.D?'Marcado para '+dShort(d.D):'Grave no Estúdio');
 toast(`Compromisso: ${d.t}`,d.D?'Marcado para '+dShort(d.D):'Já está no Estúdio para gravar',DK[k].ic,k==='feat'?'open:studio':'open:deals');
 return d;
}
function featFee(c){return c.fee!=null?c.fee:Math.round(Math.max(500,Math.min(S.fans*0.3,200000)))}
function recordFeat(id){
 const d=S.deals.find(x=>x.id===id);if(!d||d.st!=='open')return;const c=ctById(d.cid);
 if(S.money<d.fee){toast('Dinheiro insuficiente',`Precisa de ${money(d.fee)}`,'wallet');return}
 if(S.energy<15){toast('Iago sem energia','Descanse antes de gravar','zap');return}
 S.money-=d.fee;S.L.outros=(S.L.outros||0)-d.fee;S.energy-=15;
 const s=S.songs.shift()||{t:newTitle(),c:S.comp};const Q=cl(quality(s.c,60)+(c.boost||6),1,100);
 S.tracks.push({t:`${s.t} (feat. ${c.n})`,Q,out:false,s:0,tot:0,feat:c.n,fid:c.id,deal:d.id,g:s.g||pick(GEN)});
 d.st='rec';S.rel[c.id]=cl((S.rel[c.id]||0)+6);moodlet(`Gravou feat com ${c.n}`,10);
 later(c.id,pl('featrec',['Gravei minha parte! Ficou absurdo','Ouvi a mix agora. Arrepiei','Que voz teu irmão tem, hein. Bora lançar?']),1);
 log(`<b>Estúdio</b>: feat "${esc(s.t)}" com ${esc(c.n)} gravado (qualidade ${Q})`);
 toast('Feat gravado',`"${s.t}" com ${c.n} · qualidade ${Q}`,'mic','open:studio');achCheck();save();render();
}
function recSong(i,tier){
 const s=S.songs[i];if(!s)return;const T0=REC[tier]||REC[0];if(S.fans<T0.f)return;const cost=T0.c;
 if(S.money<cost){toast('Dinheiro insuficiente',`Precisa de ${money(cost)}`,'wallet');return}
 if(S.energy<15){toast('Iago sem energia','Descanse antes de gravar','zap');return}
 S.money-=cost;S.energy-=15;S.songs.splice(i,1);$('sheet').classList.remove('on');const Q=quality(s.c,Math.max(T0.p,S.team.prod?55:0));S.tracks.push({t:s.t,Q:s.lang==='en'&&S.en<50?Math.max(1,Q-Math.round((50-S.en)/3)):Q,out:false,s:0,tot:0,g:s.g,tema:s.tema,lyr:s.lyr,au:s.au,lang:s.lang,lid:s.id});
 toast('Música gravada',`"${s.t}" · qualidade ${Q}`,'mic');achCheck();save();render();
}
function releaseIdx(i){
 const t=S.tracks[i];if(!t||t.out)return;
 if(S.energy<5){toast('Iago sem energia','Descanse antes do lançamento','zap');return}
 S.energy-=5;release(t,null);
 toast('Lançado!',`"${t.t}" · ${num(t.s)} streams na estreia`,'disc','open:charts');achCheck();save();render();
}
function featOut(t){
 const c=ctById(t.fid);if(!c)return;const d=S.deals.find(x=>x.id===t.deal);if(d)d.st='done';
 t.s=Math.round(t.s*(1+(c.boost||5)/20));addStatus({id:'feat'+c.id,t:`Feat com ${c.n} em alta`,days:14,streams:1.5});
 react([[c.id,'Saiu nosso feat!!! Já postei em todo lugar'],['iago',`mano, a ${c.n.split(' ')[0]} postou nossa música! tô passando mal`]]);
 S.q.push({D:S.D+10,k:'featfu',cid:c.id,tt:t.t});credit('marco',`Feat lançado: ${t.t}`,'');
 S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Iago e ${c.n} lançam "${t.t}" e a internet pira`,l:Math.round(S.fans*0.08)+50});
}
CHAIN.featfu=it=>{const c=ctById(it.cid);if(!c)return null;return Object.assign(B(c.n,`${c.n} quer mais`,`A parceria em "${it.tt}" deu tão certo que ${c.n} propôs um próximo passo.`,[
 ['Gravar um clipe juntos',()=>{S.money-=Math.max(5000,Math.min(S.fans*0.02,500000));const t=S.tracks.find(x=>x.t===it.tt);if(t)t.s=Math.round(t.s*1.8+S.fans*0.2);S.rel[it.cid]=cl((S.rel[it.cid]||0)+8);moodlet('Clipe com '+c.n,8);return 'O clipe estreou com milhões de views'}],
 ['Cantar juntos ao vivo',()=>{newDeal('show',it.cid,{days:5});return 'Show juntos marcado'}],
 ['Deixar a parceria descansar',()=>{S.rel[it.cid]=cl((S.rel[it.cid]||0)-3);return 'Ficou só no feat'}]]),{art:'estudio'})};
function resolveDeal(d){
 d.st='done';const c=ctById(d.cid)||{n:'Contato',id:d.cid};
 if(d.k==='interview'){sheet(Object.assign(B('Entrevista · '+c.n,d.t,`A câmera ligou. ${c.n} começa: "Como um menino de Marabá chegou até aqui?"`,[
  ['Contar a história de Marabá',()=>{S.rep=cl(S.rep+4);moodlet('Entrevista emocionante',6);addF(S.fans*0.04+50);react([['mae','Chorei vendo a entrevista']]);return 'A entrevista emocionou o público'}],
  ['Soltar uma polêmica calculada',()=>{S.hype=cl(S.hype+15);S.rep=cl(S.rep-4);addF(S.fans*0.06+80);react([['victor','Precisava disso, Anthony?']]);return 'Virou manchete, nem tudo positivo'}],
  ['Divulgar o lançamento',()=>{const t=lastSong();if(t)t.s=Math.round(t.s*1.35);S.hype=cl(S.hype+6);return t?`"${t.t}" ganhou fôlego`:'Divulgou o próximo trabalho'}]]),{art:'tv'}));return true}
 if(d.k==='meeting'){sheet(Object.assign(B('Reunião · '+c.n,d.t,`Vocês sentaram com ${c.n}. O que você quer tirar dessa conversa?`,[
  ['Pedir divulgação',()=>{S.hype=cl(S.hype+10);S.rel[c.id]=cl((S.rel[c.id]||0)+2);return 'Prometeram divulgar o Iago'}],
  ['Negociar dinheiro',()=>{const v=Math.round(Math.max(1000,S.fans*0.05)*(0.5+Math.random()));earn('outros',v);S.rel[c.id]=cl((S.rel[c.id]||0)-3);return `Fechou ${money(v)}`}],
  ['Fortalecer a parceria',()=>{S.rel[c.id]=cl((S.rel[c.id]||0)+12);return 'Saíram amigos'}]]),{art:'cidade'}));return true}
 if(d.k==='show'){S.liveShow=1;S.liveShowX={t:d.t,cid:d.cid,fee:d.fee};return true}
 if(d.k==='gig'){d.g.rained=Math.random()<(d.g.rp??0.2);S.liveShow=1;S.liveShowX={t:d.t,gig:d.g};return true}
 if(d.k==='photo'){S.hype=cl(S.hype+10);moodlet('Ensaio de fotos',4);note(`${d.t} aconteceu`,'deals','Hype +10');toast(d.t,'Fotos novas no ar · hype +10','spark');return false}
 if(d.k==='tv'){S.energy=cl(S.energy-10);const f=addF(S.fans*0.08+300);S.hype=cl(S.hype+18);if(c.id==='thiago')S.flags.tvp=1;note(`${d.t} foi ao ar`,'deals',`+${num(f)} fãs`);toast(d.t,`Foi ao ar · +${num(f)} fãs`,'film');return false}
 return false;
}
function dealTick(){
 S.deals.forEach(d=>{if(d.st==='open'&&S.D>d.exp){d.st='cancel';S.rel[d.cid]=cl((S.rel[d.cid]||0)-6);note(`Compromisso expirou: ${d.t}`,'deals','A pessoa ficou chateada');later(d.cid,'Achei que a gente ia gravar aquele feat... desisti',0)}});
 const dd=S.deals.find(x=>x.st==='sched'&&x.D<=S.D);return dd?resolveDeal(dd):false;
}

/* ---------- v0.6: RELATÓRIOS ---------- */
function makeReport(){
 const tot=S.tracks.reduce((a,t)=>a+(t.tot||0),0),top=S.tracks.filter(t=>t.out).sort((a,b)=>b.tot-a.tot).slice(0,3).map(t=>({t:t.t,n:Math.round(t.tot)}));
 const L=chartList(false),pos=L.findIndex(x=>x.me);
 const r={id:S.uid++,D:S.D,fans:S.fans,money:S.money,streams:tot,top,albums:S.albums.length,rep:Math.round(S.rep),hype:Math.round(S.hype),pos:pos>-1?pos+1:0,singles:S.tracks.filter(t=>t.out).length};
 S.reports.unshift(r);if(S.reports.length>12)S.reports.length=12;note('Relatório gerado','career',dShort(S.D));return r;
}
const repLink=r=>`doquartoaomundo.app/r/${r.id}`;
const repText=r=>`RELATÓRIO — IAGO\n${dTxt(r.D)}\nFãs: ${num(r.fans)}\nCaixa: ${money(r.money)}\nStreams totais: ${num(r.streams)}\nSingles: ${r.singles} · Álbuns: ${r.albums}\nReputação: ${r.rep} · Hype: ${r.hype}\nMelhor posição nas paradas: ${r.pos?'#'+r.pos:'fora'}\nTop faixas: ${r.top.map(t=>`${t.t} (${num(t.n)})`).join('; ')||'nenhuma'}\n${repLink(r)}`;
function reportSheet(id){
 const r=S.reports.find(x=>x.id===id);if(!r)return;
 $('sbox').innerHTML=`<div class="art">${art('celular')}</div><div class="who">Relatório · ${dShort(r.D)}</div><h2>Carreira do Iago</h2>
 <div class="rep"><div><small>Fãs</small><b>${num(r.fans)}</b></div><div><small>Streams</small><b>${num(r.streams)}</b></div><div><small>Caixa</small><b>${money(r.money)}</b></div><div><small>Paradas</small><b>${r.pos?'#'+r.pos:'—'}</b></div></div>
 <p style="font-size:13px;color:var(--mut)">${r.top.map(t=>esc(t.t)+' · '+num(t.n)).join('<br>')||'Nenhuma faixa lançada ainda.'}</p>
 <p class="link">${esc(repLink(r))}</p>
 <div class="ch"><button class="btn press" data-x="copyrep:${r.id}">Copiar link e texto</button><button class="btn g press" data-x="pickrep:${r.id}">Enviar no chat</button><button class="btn g press" data-x="close">Fechar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
function fallbackCopy(txt){$('sbox').innerHTML=`<div class="grab"></div><h2>Copie o relatório</h2><textarea class="field" style="min-height:200px;padding:12px" readonly>${esc(txt)}</textarea><div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;$('sheet').classList.add('on');const t=$('sbox').querySelector('textarea');t.focus();t.select()}
function pickContact(act,title){
 const L=allCT().filter(c=>S.known[c.id]);
 $('sbox').innerHTML=`<div class="grab"></div><h2>${esc(title)}</h2><div class="list" style="margin-top:10px">${L.map(c=>`<button class="row press" data-x="${act}:${c.id}"><div class="av" style="background:${c.c}">${esc(c.n.split(' ').map(x=>x[0]).join('').slice(0,2))}</div><div class="tx"><b>${esc(c.n)}</b><small>${esc(c.r)}</small></div></button>`).join('')}</div><div class="ch"><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}

/* ---------- v0.6: ANEXOS E PROPOSTAS NO CHAT ---------- */
function attachSheet(cid){
 const c=ctById(cid),fam=FAMILY.includes(cid),tr=S.tracks.map((t,i)=>[t,i]).reverse().slice(0,6);
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Anexar para ${esc(c.n)}</div><h2>Enviar ou propor</h2>
 <div class="sec">Música</div><div class="list">${tr.map(([t,i])=>`<button class="row press" data-x="attsong:${cid}:${i}"><div class="av" style="background:${t.out?'var(--ok)':'var(--s3)'};color:#111">${t.Q}</div><div class="tx"><b>${esc(t.t)}</b><small>${t.out?'Lançada':'Demo ainda não lançada'}</small></div></button>`).join('')||'<p class="hint">Nenhuma faixa gravada ainda.</p>'}</div>
 <div class="sec">Relatório</div><button class="row press" data-x="attrep:${cid}"><div class="av" style="background:var(--blue)">${ic('chart')}</div><div class="tx"><b>Relatório da carreira</b><small>Gera e envia o link</small></div></button>
 ${fam?'':`<div class="sec">Propostas</div><div class="chips">${['feat','interview','show','meeting'].map(k=>`<button class="press" data-x="prop:${cid}:${k}">${{feat:'Propor feat',interview:'Marcar entrevista',show:'Show juntos',meeting:'Marcar reunião'}[k]}</button>`).join('')}</div>`}
 <div class="ch"><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
const PROPTXT={feat:'Bora fazer um feat com o Iago?',interview:'Topa marcar uma entrevista com o Iago?',show:'Que tal um show juntos?',meeting:'Podemos marcar uma reunião?'};
function attDesc(a){if(!a)return '';if(a.k==='song'){const t=S.tracks[a.i];return t?`a música "${t.t}" (qualidade ${t.Q}/100, ${t.out?num(t.tot)+' streams':'demo inédita'})`:'uma música'}
 if(a.k==='report'){const r=S.reports.find(x=>x.id===a.id);return r?`o relatório da carreira: ${repText(r).replace(/\n/g,'; ')}`:'um relatório'}
 if(a.k==='prop')return `uma PROPOSTA de ${DK[a.p].n.toLowerCase()} entre ${ctById(a.cid)?.n||'a pessoa'} e o Iago`;return ''}
function sendAtt(cid,a){
 const c=ctById(cid),th=(S.th[cid]=S.th[cid]||[]);let txt='';
 if(a.k==='song'){const t=S.tracks[a.i];txt=t?`Música: ${t.t}`:'Música'}
 if(a.k==='report'){const r=S.reports.find(x=>x.id===a.id);txt=r?`Relatório: ${repLink(r)}`:'Relatório'}
 if(a.k==='prop'){a.cid=cid;txt=PROPTXT[a.p]}
 $('sheet').classList.remove('on');ui.app='msg';ui.cid=cid;
 if(AI)return freeMsg(cid,txt,a);
 th.push({f:'m',t:txt,D:S.D,att:a});
 const r=S.rel[cid]||0;let rep='';
 if(a.k==='song'){const t=S.tracks[a.i];const q=t?t.Q:50;S.rel[cid]=cl(r+(q>=65?5:1));rep=q>=75?'Que música! Isso aqui é hit':q>=55?'Gostei, tem potencial':'Hmm... acho que dá pra melhorar a produção';if(c.k==='star'&&q>=70&&r>=35&&Math.random()<0.4){newDeal('feat',cid,{fee:featFee(c)});rep+='. Topa colocar minha voz nela?'}}
 else if(a.k==='report'){S.rel[cid]=cl(r+2);rep=S.fans>50000?'Números absurdos. Parabéns pelo trabalho':'Tá crescendo, hein. Continua assim';if(cid==='carol'&&!S.label&&S.fans>=30000){rep='Vi o relatório. Quero conversar sobre contrato';evLabel()}}
 else if(a.k==='prop'){const p=FAMILY.includes(cid)?0:cl((r-20)/80+S.fans/((c.f||1000)*4),0.1,0.9);
  if(Math.random()<p){newDeal(a.p,cid,{fee:a.p==='feat'?featFee(c):0,days:a.p==='feat'?0:2+Math.floor(Math.random()*6)});S.rel[cid]=cl(r+3);rep=pick(['Fechado! Bora marcar','Topo! Me fala os detalhes','Demorou. Tô dentro'])}
  else{S.rel[cid]=cl(r-3);rep=pick(['Agora não dá, agenda lotada','Acho que ainda não é o momento','Deixa eu pensar e te falo'])}}
 th.push({f:'t',t:rep,D:S.D});ui.newMsg=2;save();render();
}

/* ---------- v0.7: MARCAR SHOW ---------- */
const REG={local:{n:'Marabá e região',m:0.6,tr:0},norte:{n:'Norte',m:0.8,tr:2000},br:{n:'Resto do Brasil',m:1,tr:6000},latam:{n:'América Latina',m:1.1,tr:25000},eu:{n:'Europa',m:1.6,tr:60000},us:{n:'EUA e Canadá',m:1.8,tr:60000},asia:{n:'Ásia e Oceania',m:1.7,tr:90000}};
const SHARE=[{local:.9,norte:.3,br:.15,latam:.01,eu:.005,us:.005,asia:.002},{local:.6,norte:.4,br:.4,latam:.03,eu:.01,us:.01,asia:.005},{local:.15,norte:.3,br:.8,latam:.15,eu:.05,us:.05,asia:.02},{local:.05,norte:.1,br:.6,latam:.35,eu:.3,us:.3,asia:.15},{local:.03,norte:.08,br:.5,latam:.4,eu:.4,us:.45,asia:.3}];
const CITIES={'Marabá':'local','Parauapebas':'local','Itupiranga':'local','Canaã dos Carajás':'local','Belém':'norte','Santarém':'norte','Imperatriz':'norte','Manaus':'norte','Palmas':'norte','São Paulo':'br','Rio de Janeiro':'br','Belo Horizonte':'br','Salvador':'br','Fortaleza':'br','Recife':'br','Brasília':'br','Porto Alegre':'br','Medellín':'latam','Bogotá':'latam','Cidade do México':'latam','Buenos Aires':'latam','Santiago do Chile':'latam','Lisboa':'eu','Madri':'eu','Londres':'eu','Paris':'eu','Miami':'us','Nova York':'us','Los Angeles':'us','Toronto':'us','Tóquio':'asia','Seul':'asia','Sydney':'asia'};
const VT={
 bar:{n:'Barzinho',cap:[60,150],rate:3,tk:[10,20,40],names:c=>c==='Marabá'?['Bar do Chicão, Marabá Pioneira','Quiosque da Orla Sebastião Miranda','Boteco da Folha 28']:[`Bar Central de ${c}`,'Boteco Ponto Certo','Quiosque Beira-Rio']},
 casa:{n:'Casa de show',cap:[500,2000],rate:4,tk:[30,60,120],names:c=>c==='Marabá'?['Casa de show da Cidade Nova','Espaço de eventos da Nova Marabá','Clube do São Félix']:[`${c} Music Hall`,'Casa Noturna Vibe',`Espaço Cultural de ${c}`]},
 teatro:{n:'Teatro',cap:[800,3000],rate:6,tk:[60,120,250],names:c=>[`Teatro Municipal de ${c}`,`Teatro Novo ${c}`,'Grande Teatro da Cidade']},
 arena:{n:'Arena',cap:[8000,20000],rate:8,tk:[120,250,500],names:c=>[`Arena ${c}`,`${c} Arena Hall`,`Ginásio Poliesportivo de ${c}`]},
 estadio:{n:'Estádio',cap:[40000,80000],rate:10,tk:[180,350,700],names:c=>[`Estádio Municipal de ${c}`,`Estádio Olímpico de ${c}`,`Parque Arena ${c}`]},
 festival:{n:'Festival próprio',cap:[20000,100000],rate:12,tk:[150,300,600],names:c=>[`Parque de Exposições de ${c}`,`Iago Day ${c}`,`Área de eventos central de ${c}`]}};
const LEAD=[7,14,30,60];
function gigDemand(g,fans){
 const sh=(SHARE[S.phase]||SHARE[4])[g.reg]+((g.reg==='latam'||g.reg==='eu')&&S.flags.intl?0.08:0)+((S.boost||{})[g.reg]||0)+(S.own&&S.own.aptosp&&g.reg==='br'?0.05:0)+(S.own&&S.own.casala&&g.reg==='us'?0.1:0);
 const tripB=S.trip&&S.trip.until>S.D&&S.trip.reg===g.reg?1.2:1;
 const v=VT[g.type],ref=v.tk[1]||1,pf=v.fixed?2.5:Math.pow(ref/Math.max(1,g.price),1.2);
 const lead=g.lead<=7?0.7:g.lead<=14?0.9:g.lead<=30?1:1.1;
 const vb=v.virtual?0.35/Math.max(0.05,sh):1,pm=g.prod==='mega'?1.1:1,ab=g.abertura?1.05:1;
 return Math.max(8,enMult(g.reg)*(fans??S.fans)*sh*0.12*(1+S.hype/100)*(0.7+S.mood/250)*pf*lead*tripB*regMult(g.reg)*vb*pm*ab*(v.virtual?0.25:1));
}
function gigCost(g){const v=VT[g.type];let c=v.virtual?5000:g.cap*v.rate*REG[g.reg].m;if(S.own&&S.own.casadeshow&&g.city==='Marabá')c*=0.3;c=c*(PRODK[g.prod||'simples'].k)+(v.virtual?0:REG[g.reg].tr);if(g.merch)c+=Math.min(g.cap,20000)*2;if(g.stream&&!v.virtual)c+=8000;if(g.abertura)c+=2000*REG[g.reg].m;if(g.vip)c+=g.cap*1.5;if(S.team.tour)c*=0.9;return Math.round(c)}
function bookSheet(){
 const b=ui.book;let h=`<div class="art">${art(b.step>=2?'palco':'cidade',50)}</div><div class="who">Marcar show · passo ${[1,1,2,3,4][b.step]} de 4</div>`;
 if(b.step===0){h+=`<h2>Em qual cidade?</h2><p>Escolha uma ou digite qualquer cidade do mundo.</p><input class="field" id="bkcity" maxlength="40" placeholder="Ex.: Parauapebas, Tóquio, Recife" aria-label="Cidade">
  <div class="ch" style="margin-top:0"><button class="btn press" data-x="bk:cityok">Continuar</button></div>
  ${Object.keys(REG).map(r=>`<div class="sec" style="font-size:13px;margin:12px 0 6px">${REG[r].n}</div><div class="chips">${Object.keys(CITIES).filter(c=>CITIES[c]===r).map(c=>`<button class="press" data-x="bk:city:${esc(c)}">${esc(c)}</button>`).join('')}</div>`).join('')}`}
 else if(b.step===1){h+=`<h2>${esc(b.city)} fica em qual região?</h2><p>A região define quantos fãs o Iago tem por lá.</p><div class="ch">${Object.keys(REG).map(r=>`<button class="btn g press" data-x="bk:reg:${r}">${REG[r].n}</button>`).join('')}</div>`}
 else if(b.step===2){h+=`<h2>Que tipo de lugar?</h2><p>${esc(b.city)} · ${REG[b.reg].n}</p><div class="list">${Object.keys(VT).map(k=>{const v=VT[k];return `<button class="row press" data-x="bk:type:${k}" ${S.fans<(v.f||0)?'disabled style="opacity:.45"':''}><div class="tx"><b>${v.n}</b><small>${S.fans<(v.f||0)?'Ninguém contrata ainda · libera com '+num(v.f)+' fãs · ':''}${v.virtual?'público online':num(v.cap[0])+' a '+num(v.cap[1])+' pessoas'} · ${v.fixed?'cachê fixo de ~'+money(gigFee({type:k})):'ingressos de R$ '+v.tk[0]+' a R$ '+v.tk[2]}${OUTDOOR.includes(k)?' · ao ar livre':''}</small></div></button>`}).join('')}</div>`}
 else if(b.step===3){if(!b.opts){const v=VT[b.type],nm=v.names(b.city);b.opts=nm.map((n,i)=>{const cap=Math.round((v.cap[0]+(v.cap[1]-v.cap[0])*(0.2+i*0.35+Math.random()*0.15))/10)*10;return{n,cap}})}
  h+=`<h2>Qual local?</h2><p>${VT[b.type].n} em ${esc(b.city)}</p><div class="list">${b.opts.map((o,i)=>{const cost=gigCost({cap:o.cap,type:b.type,reg:b.reg});return `<button class="row press" data-x="bk:venue:${i}"><div class="tx"><b>${esc(o.n)}</b><small>Capacidade ${num(o.cap)} · custo ${money(cost)} (aluguel, produção${REG[b.reg].tr?' e viagem':''})</small></div></button>`}).join('')}</div>`}
 else{const g=b.g,R=gigRisk(g);
  h+=`<h2>${esc(g.venue)}</h2><p>${esc(g.city)} · ${VT[g.type].n}${OUTDOOR.includes(g.type)?' ao ar livre':''} · ${num(g.cap)} lugares</p>
  <div class="sec" style="font-size:13px;margin:6px 0">Data do show</div><div class="chips">${LEAD.map(d=>`<button class="press${g.lead===d?' on':''}" data-x="bk:days:${d}">em ${d} dias</button>`).join('')}</div>
  ${VT[g.type].fixed?`<div class="sec" style="font-size:13px;margin:10px 0 6px">Cachê</div><p class="hint" style="margin:0">A organização paga ${money(gigFee(g))} fixo. Entrada gratuita para o público.</p>`:`<div class="sec" style="font-size:13px;margin:10px 0 6px">Preço do ingresso</div><div class="chips">${VT[g.type].tk.map(p=>`<button class="press${g.price===p?' on':''}" data-x="bk:price:${p}">R$ ${p}</button>`).join('')}</div>`}
  <div class="sec" style="font-size:13px;margin:10px 0 6px">Produção</div><div class="chips">${Object.keys(PRODK).map(k=>`<button class="press${g.prod===k?' on':''}" data-x="bk:prod:${k}">${PRODK[k].n}</button>`).join('')}</div>
  <div class="sec" style="font-size:13px;margin:10px 0 6px">Extras</div><div class="chips">${Object.keys(EXTRAS).filter(k=>!(VT[g.type].fixed&&k==='vip')&&!(VT[g.type].virtual&&(k==='stream'||k==='abertura'))).map(k=>`<button class="press${g[k]?' on':''}" data-x="bk:ex:${k}" title="${EXTRAS[k].d}">${EXTRAS[k].n}</button>`).join('')}</div>
  <div class="sec" style="font-size:13px;margin:12px 0 6px">Investimento e retorno</div>
  <div class="rep"><div><small>Investimento</small><b>${money(R.cost)}</b><small>aluguel, produção${REG[g.reg].tr?', viagem':''}</small></div><div><small>Ponto de equilíbrio</small><b>${num(R.be)}</b><small>${VT[g.type].fixed?'cachê fixo':'ingressos ('+Math.round(R.be/g.cap*100)+'% da casa)'}</small></div></div>
  <table class="cen"><thead><tr><th>Cenário</th><th>Público</th><th>Receita</th><th>Resultado</th></tr></thead><tbody>${R.cen.map(c=>`<tr><td>${c.n}</td><td>${num(c.p)}<small>${Math.round(c.p/g.cap*100)}%</small></td><td>${money(c.r)}</td><td class="${c.r-R.cost>=0?'pos':'neg'}">${money(c.r-R.cost)}</td></tr>`).join('')}</tbody></table>
  <div class="sec" style="font-size:13px;margin:12px 0 6px">Riscos</div>
  <div class="risks">${R.items.map(x=>`<div class="rk ${x.l}"><b>${x.l==='alto'?'Alto':x.l==='medio'?'Médio':'Baixo'}</b><span><strong>${esc(x.t)}</strong> ${esc(x.d)}</span></div>`).join('')}</div>
  <div class="ch"><button class="btn press" data-x="bk:confirm" ${S.money<R.cost?'disabled':''}>${S.money<R.cost?'Falta '+money(R.cost-S.money):'Marcar show por '+money(R.cost)}</button></div>`}
 h+=`<div class="ch" style="margin-top:8px">${b.step>0?'<button class="btn g press" data-x="bk:back">Voltar</button>':''}<button class="btn g press" data-x="close">Cancelar</button></div>`;
 $('sbox').innerHTML=h;sheetCb=null;$('sheet').classList.add('on');
}
function bookAct(a,c){
 const b=ui.book;if(!b)return;
 if(a==='city'||a==='cityok'){const v=a==='city'?c:($('bkcity').value||'').trim();if(!v){$('bkcity').focus();return}b.city=v.slice(0,40);const k=Object.keys(CITIES).find(x=>x.toLowerCase()===b.city.toLowerCase());if(k){b.city=k;b.reg=CITIES[k];b.step=2}else b.step=1}
 else if(a==='reg'){b.reg=c;b.step=2}
 else if(a==='type'){b.type=c;b.opts=null;b.step=3}
 else if(a==='venue'){const o=b.opts[+c];const v=VT[b.type];b.g={city:b.city,reg:b.reg,type:b.type,venue:o.n,cap:o.cap,lead:14,price:v.fixed?0:v.tk[1],prod:'simples'};b.step=4}
 else if(a==='prod')b.g.prod=c;
 else if(a==='ex')b.g[c]=!b.g[c];
 else if(a==='days')b.g.lead=+c;
 else if(a==='price')b.g.price=+c;
 else if(a==='back'){b.step=b.step===4?3:b.step===3?2:b.step===2?(CITIES[b.city]?0:1):0}
 else if(a==='confirm'){const g=b.g,cost=gigCost(g);if(S.money<cost)return;{const miss=needDocs(g.reg);if(miss.length){toast('Falta documento',miss.join(', ')+' (app Viagens)','clip','open:travel');return}}S.money-=cost;S.L.outros=(S.L.outros||0)-cost;
  const RK=gigRisk(g);const d={id:S.uid++,k:'gig',cid:'iago',t:`${g.venue} · ${g.city}`,fee:0,D:S.D+g.lead,st:'sched',made:S.D,exp:S.D+g.lead+1,g:Object.assign({},g,{cost,rp:RK.rp,risk:RK.items.some(x=>x.l==='alto')?'alto':RK.items.some(x=>x.l==='medio')?'médio':'baixo'})};
  S.deals.push(d);note(`Show marcado: ${d.t}`,'deals',`${dShort(d.D)} · ${num(g.cap)} lugares`);log(`<b>Show marcado</b>: ${esc(d.t)}, ${dShort(d.D)}, ingresso R$ ${g.price}, custo ${money(cost)}`);
  react([['iago',pick([`${g.city.toLowerCase()}?? mano, tô nervoso já`,`marcou ${VT[g.type].n.toLowerCase()}?! bora ensaiar todo dia`,'confio em ti, empresário'])],['helena','Vi que marcou show! Vou tentar ir']]);
  ui.book=null;$('sheet').classList.remove('on');toast('Show marcado',`${d.t} · ${dShort(d.D)}`,'star','open:deals');save();render();return}
 bookSheet();
}
const OUTDOOR=['estadio','festival'];
function rainProb(g){const m=dateOf(S.D+(g.lead||14)).m;let p;
 if(g.reg==='local'||g.reg==='norte')p=m<=4?0.6:m===11?0.35:0.12;else if(g.reg==='br')p=(m<=2||m===11)?0.35:0.15;else if(g.reg==='asia')p=(m>=5&&m<=8)?0.45:0.2;else p=0.22;
 return p}
function gigRisk(g){
 const dem=gigDemand(g),cost=gigCost(g),rp=VT[g.type].virtual?0:rainProb(g),out=OUTDOOR.includes(g.type),rainHit=out?0.3:0.08;
 const exp=Math.min(g.cap,dem*(1-rp*rainHit)),lo=Math.min(g.cap,dem*0.7*(1-rainHit)),hi=Math.min(g.cap,dem*1.2);
 const VV=VT[g.type],rv=p=>gigRev(g,p),be=VV.fixed?0:Math.ceil(cost/(Math.max(1,g.price)*0.85));
 const items=[],occ=exp/g.cap;
 items.push(occ<0.4?{l:'alto',t:'Público',d:`A previsão enche só ${Math.round(occ*100)}% da casa. O Iago ainda é pouco conhecido em ${g.city} para esse tamanho.`}:occ<0.8?{l:'medio',t:'Público',d:`Previsão de ${Math.round(occ*100)}% da casa; pode sobrar lugar.`}:{l:'baixo',t:'Público',d:'Tudo indica casa cheia.'});
 items.push(rp*(out?1:0.3)>0.3?{l:'alto',t:'Clima',d:`${Math.round(rp*100)}% de chance de chuva na data${out?', e o local é aberto':''}.`}:rp*(out?1:0.3)>0.12?{l:'medio',t:'Clima',d:`${Math.round(rp*100)}% de chance de chuva${out?' num local aberto':', mas o local é coberto'}.`}:{l:'baixo',t:'Clima',d:out?`Só ${Math.round(rp*100)}% de chance de chuva.`:'Local coberto, chuva quase não afeta.'});
 const ref=VT[g.type].tk[1];if(VT[g.type].fixed)items.push({l:'baixo',t:'Cachê fixo',d:`A organização paga ${money(gigFee(g))}; a entrada é gratuita para o público.`});else items.push(g.price>ref?{l:'medio',t:'Preço',d:'Ingresso caro: vende menos, mas cada venda rende mais.'}:g.price<ref?{l:'baixo',t:'Preço',d:'Ingresso barato: vende mais, receita por pessoa menor.'}:{l:'baixo',t:'Preço',d:'Preço na média do mercado.'});
 if(g.lead<=7)items.push({l:'medio',t:'Prazo',d:'Só 7 dias para vender ingressos.'});
 if(VT[g.type].virtual)items.push({l:'baixo',t:'Online',d:'Sem chuva e sem viagem; o alcance depende dos fãs no mundo todo.'});
 if(be>g.cap)items.push({l:'alto',t:'Conta não fecha',d:'Mesmo lotando, a receita não cobre o investimento.'});
 if(!['local','norte','br'].includes(g.reg)&&!S.flags.intl)items.push({l:'alto',t:'Território novo',d:'Primeira vez fora do Brasil: o público é uma incógnita.'});
 {const miss=needDocs(g.reg);if(miss.length)items.unshift({l:'alto',t:'Documentos',d:`Sem ${miss.join(', ')} não dá para marcar. Resolva no app Viagens.`})}
 if(S.energy<40||S.mood<40)items.push({l:'medio',t:'Iago',d:S.energy<40?'Está cansado agora; descanse antes do show.':'Está pra baixo; o humor afeta a venda e o palco.'});
 if((g.city.length*7+g.lead)%5===0)items.push({l:'medio',t:'Concorrência',d:'Outro evento grande foi anunciado para a mesma semana.'});
 return{cost,be,rp,items,cen:[{n:'Pior',p:Math.round(lo),r:rv(lo)},{n:'Esperado',p:Math.round(exp),r:rv(exp)},{n:'Melhor',p:Math.round(hi),r:rv(hi)}]};
}
function gigOutcome(g,pub,cash){
 const occ=pub/g.cap,prof=cash-(g.cost||0),d=S.deals.find(x=>x.g===g)||S.deals.find(x=>x.g&&x.g.venue===g.venue&&x.st==='done'&&!x.res);
 if(REG[g.reg]&&!['local','norte','br'].includes(g.reg)){S.flags.intl=1;if(!S.flags['c_'+g.city]){S.flags['c_'+g.city]=1;credit('tour',`Primeiro show em ${g.city}`,`${g.venue}, ${num(pub)} pessoas`)}}
 if(['arena','estadio','festival'].includes(g.type)&&!S.flags['v_'+g.type]){S.flags['v_'+g.type]=1;credit('tour',`Primeiro ${VT[g.type].n.toLowerCase()}`,`${g.venue}, ${g.city}`)}
 let res='';
 if(occ>=0.98){moodlet(`Ingressos esgotados em ${g.city}`,10);S.rep=cl(S.rep+3);S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Esgotado! Iago lota ${g.venue}`,l:Math.round(S.fans*0.06)+40});res=`Esgotado · ${num(pub)} pessoas · lucro ${money(prof)}`}
 else if(occ<0.4){moodlet(`Show esvaziado em ${g.city}`,-12,-1,2);S.rep=cl(S.rep-3);S.feed.unshift({D:S.D,a:'Hater anônimo',h:'@opiniao.sincera',t:`${g.venue} com metade vazia... o Iago não é tudo isso`,l:Math.round(S.fans*0.03)+20,hater:1});react([['iago','tinha mais cadeira vazia que gente, mano...']]);res=`Esvaziado · ${Math.round(occ*100)}% da casa · ${prof>=0?'lucro':'prejuízo'} ${money(Math.abs(prof))}`}
 else res=`${Math.round(occ*100)}% da casa · ${prof>=0?'lucro':'prejuízo'} ${money(Math.abs(prof))}`;
 if(d)d.res=res;log(`<b>${esc(g.venue)}</b> (${esc(g.city)}): ${esc(res)}`);
}
function gigSales(d){const g=d.g,lead=g.lead||14,prog=cl(1-(d.D-S.D)/lead,0.1,1);return Math.round(Math.min(g.cap,gigDemand(g))*prog)}

/* ---------- v0.8: PROSPECÇÃO POR E-MAIL ---------- */
const SEC={prod:{n:'Produtora de shows',p:[['show','Propor show contratado']]},venue:{n:'Casa de show / festival',p:[['show','Pedir data na agenda deles']]},label:{n:'Gravadora',p:[['meeting','Pedir reunião de apresentação']]},media:{n:'Imprensa / TV',p:[['interview','Sugerir pauta e entrevista']]},artist:{n:'Artista',p:[['feat','Propor parceria em música']]},brand:{n:'Marca',p:[['sponsor','Propor patrocínio']]},agency:{n:'Agência de booking',p:[['agency','Propor agenciamento na região']]}};
const NAMES={local:['Camila Menezes','Rodrigo Alves','Juliana Prado','Fábio Nunes','Patrícia Lobo','Marcelo Dias','Renata Farias','Thiago Bastos'],norte:['Aline Coutinho','Diego Matos','Fernanda Reis','Gustavo Pires','Larissa Barbalho','Paulo Sarmento'],br:['Beatriz Lacerda','Ricardo Moura','Tatiane Freitas','Eduardo Sampaio','Vanessa Queiroz','Leonardo Brandão'],latam:['Valentina Ruiz','Mateo Gómez','Camila Herrera','Andrés Castillo','Lucía Morales','Sebastián Vega'],eu:['Sophie Laurent','Miguel Costa','Hannah Becker','Luca Romano','Inês Duarte','Oliver Hughes'],us:['Madison Clark','Jordan Reed','Ashley Brooks','Tyler Grant','Morgan Lee','Chris Walker'],asia:['Yuki Tanaka','Min-jun Park','Hana Kim','Kenji Watanabe','Mei Chen','Ji-woo Lee']};
const COS={prod:['{c} Live','Produtora Horizonte','{c} Entretenimento','Palco Aberto Produções'],venue:['{c} Arena','Festival {c} Sounds','Casa {c} Hall'],label:['Selo Aurora','{c} Records','Onda Music','Prisma Discos'],media:['Portal {c} Notícias','Rádio {c} FM','TV {c}','Podcast Ondas'],artist:['carreira solo'],brand:['Açaí Amazônia Pura','Moda Rio Tocantins','TechPlay','Energético Voltz','Banco Futuro','Tênis Passo Firme'],agency:['Booking Mundo','{c} Talent','Agência Ponte Global']};
const NEED=[500,5000,50000,500000,5e6],CACHET=[800,5000,40000,300000,2e6],SPW=[300,2000,15000,100000,600000];
const regCities=r=>Object.keys(CITIES).filter(c=>CITIES[c]===r);
function genLead(o={}){
 const reg=o.reg||pick(S.phase<2?['local','norte','br']:S.phase<3?['br','norte','latam','eu']:Object.keys(REG));
 const city=o.city||pick(regCities(reg)),sec=o.sec||pick(Object.keys(SEC));
 const tier=o.tier||cl(Math.round(rnd(1,Math.min(5,S.phase+2.4))),1,5);
 const n=String(o.name||pick(NAMES[reg]||NAMES.br)).slice(0,30);
 const co=String(o.co||pick(COS[sec]).replace('{c}',city)).slice(0,40);
 if(S.leads.some(l=>l.n===n&&l.co===co))return null;
 const l={id:S.uid++,n,co,sec,reg,city,tier,st:'novo',src:o.src||'pesquisa',D:S.D};S.leads.unshift(l);if(S.leads.length>60)S.leads.length=60;return l;
}
function leadP(l){const trip=S.trip&&S.trip.until>S.D&&S.trip.city===l.city;return cl(0.1+0.55*Math.min(1.5,S.fans/NEED[l.tier-1])/1.5+S.rep/250+(l.src!=='pesquisa'?0.2:0)+(trip?0.15:0)+(l.fu?0.05:0)+(S.own&&S.own.escritorio?0.1:0)+(S.team.advogado?0.05:0)+(['us','eu','asia'].includes(l.reg)?(S.en-40)/400:0)-(l.tier-1)*0.03,0.03,0.92)}
function prospect(sec,reg){
 const cost=[0,300,800,2000,5000,8000][Math.min(5,S.phase+1)];
 if(S.money<cost){toast('Dinheiro insuficiente',`A pesquisa custa ${money(cost)}`,'wallet');return}
 if((S.pcd||0)>S.D){toast('Pesquisa em andamento',`Nova busca em ${S.pcd-S.D} dia(s)`,'mail2');return}
 S.money-=cost;S.L.outros=(S.L.outros||0)-cost;S.pcd=S.D+2;let n=0;
 for(let i=0;i<3;i++)if(genLead({sec:sec==='any'?null:sec,reg:reg==='any'?null:reg}))n++;
 toast('Prospecção feita',`${n} contatos novos na lista`,'mail2');$('sheet').classList.remove('on');save();render();
}
function sendProposal(lid,kind){
 const l=S.leads.find(x=>x.id===lid);if(!l)return;
 const body=mailBody(l,kind);(S.mail.length>80&&(S.mail.length=80),S.mail).unshift({id:S.uid++,lid,dir:'out',sub:SEC[l.sec].p.find(p=>p[0]===kind)?.[1]||'Proposta',body,D:S.D,r:1});
 l.st='enviado';l.kind=kind;l.sent=S.D;const p=leadP(l),ok=Math.random()<p,ghost=!ok&&Math.random()<0.45;
 S.leadq.push({D:S.D+2+Math.floor(Math.random()*6),lid,ok,ghost});
 $('sheet').classList.remove('on');toast('E-mail enviado',`Para ${l.n} (${l.co})`,'mail2');save();render();
}
function mailBody(l,kind){const hi={latam:'Hola',eu:'Hello',us:'Hello',asia:'Hello'}[l.reg]||'Olá';
 const what={show:'um show do Iago na agenda de vocês',meeting:'uma reunião para apresentar o Iago',interview:'uma pauta com a história do Iago, de Marabá para o mundo',feat:'uma parceria musical com o Iago',sponsor:'um patrocínio para a carreira do Iago',agency:'o agenciamento do Iago na região de vocês'}[kind];
 return `${hi}, ${l.n.split(' ')[0]}! Sou o Anthony, empresário do cantor Iago (${num(S.fans)} fãs, ${S.tracks.filter(t=>t.out).length} singles). Gostaria de propor ${what}. Envio o relatório da carreira em anexo. Abraço, Anthony.`}
function leadToContact(l){
 const c={id:'g'+(S.uid++),n:l.n,r:`${SEC[l.sec].n} · ${l.co}`,p:`${l.n}, ${SEC[l.sec].n.toLowerCase()} (${l.co}), de ${l.city}. Profissional, objetivo${l.reg==='latam'?', escreve em espanhol':['eu','us','asia'].includes(l.reg)?', escreve em inglês':''}.`,c:DCOL[(S.dyn||[]).length%DCOL.length],k:'gen',f:0,born:S.D,via:'e-mail',fee:l.sec==='artist'?Math.round(CACHET[l.tier-1]*0.6):undefined};
 S.dyn=S.dyn||[];const em=S.dyn.filter(d=>d.via==='e-mail');if(em.length>=25){const act=new Set(S.deals.filter(d=>['open','rec','sched'].includes(d.st)).map(d=>d.cid));const old=em.find(d=>!act.has(d.id));if(old){S.dyn=S.dyn.filter(d=>d!==old);delete S.th[old.id];delete S.known[old.id];delete S.unread[old.id]}}
 S.dyn.push(c);S.known[c.id]=1;S.rel[c.id]=40;l.cid=c.id;return c;
}
function leadReply(q){
 const l=S.leads.find(x=>x.id===q.lid);if(!l||l.st!=='enviado')return;
 if(q.ghost){l.st='sem resposta';return}
 const sub=`Re: ${SEC[l.sec].p.find(p=>p[0]===l.kind)?.[1]||'Proposta'}`;
 if(!q.ok){l.st='recusado';(S.mail.length>80&&(S.mail.length=80),S.mail).unshift({id:S.uid++,lid:l.id,dir:'in',sub,body:pick([`Obrigado pelo contato, Anthony. No momento não temos espaço, mas vamos acompanhar o Iago.`,`Agradecemos a proposta, mas não é o perfil que buscamos agora.`,`Vimos o material. Ainda é cedo para nós; voltem a falar quando ele crescer mais.`]),D:S.D,r:0});note(`Resposta de ${l.co}: recusado`,'mail',l.n);return}
 l.st='fechado';const c=leadToContact(l);let body='',fee=CACHET[l.tier-1];
 if(l.kind==='show'){const d=newDeal('show',c.id,{days:7+Math.floor(Math.random()*14),fee,t:`Show contratado · ${l.co} (${l.city})`});body=`Gostamos muito! Fechamos uma data com cachê de ${money(fee)}. Detalhes nos Compromissos.`}
 else if(l.kind==='meeting'){newDeal('meeting',c.id,{days:3+Math.floor(Math.random()*5),t:`Reunião com ${l.co}`});body='Topamos conversar. Marquei a reunião na sua agenda.'}
 else if(l.kind==='interview'){newDeal('interview',c.id,{days:2+Math.floor(Math.random()*5),t:`Entrevista · ${l.co}`});body='A pauta é ótima! Marcamos a entrevista.'}
 else if(l.kind==='feat'){newDeal('feat',c.id,{fee:c.fee||0,t:`Feat com ${l.n}`});body=`Adorei a ideia! Bora gravar. ${c.fee?'Meu cachê é '+money(c.fee)+'.':''}`}
 else if(l.kind==='sponsor'){const w=SPW[l.tier-1],days=30+Math.floor(Math.random()*60);addStatus({id:'sp'+l.id,t:`Patrocínio ${l.co}`,days,moneyw:w});credit('marco',`Patrocínio: ${l.co}`,`${money(w)}/semana`);body=`Fechado! Patrocínio de ${money(w)} por semana durante ${days} dias.`}
 else if(l.kind==='agency'){S.boost=S.boost||{};S.boost[l.reg]=(S.boost[l.reg]||0)+0.04*l.tier;addStatus({id:'ag'+l.id,t:`Agência ${l.co} trabalhando`,days:60,fans:1.1});body=`Vamos representar o Iago em ${REG[l.reg].n}. Os shows por lá devem vender mais.`}
 (S.mail.length>80&&(S.mail.length=80),S.mail).unshift({id:S.uid++,lid:l.id,dir:'in',sub,body,D:S.D,r:0});inbound(c.id,'Respondi seu e-mail! Vamos fazer acontecer.');
 note(`${l.co} aceitou a proposta!`,'mail',l.n);moodlet(`Nova parceria: ${l.co}`,5);
}
function referral(){
 const friends=['bia','thay','beto','kaique','lari','victor','carla','helena','pantera','lucas'].concat((S.dyn||[]).filter(d=>d.via!=='e-mail').map(d=>d.id)).filter(id=>S.known[id]);
 if(!friends.length)return;const f=ctById(pick(friends)),l=genLead({src:'indicação de '+f.n,tier:cl(Math.round(rnd(1,Math.min(5,S.phase+3))),1,5)});if(!l)return;
 inbound(f.id,pick([`Anthony, conheço a pessoa certa: ${l.n}, da ${l.co} (${l.city}). Te passei o contato, manda um e-mail!`,`Falei do Iago pra ${l.n}, ${SEC[l.sec].n.toLowerCase()} lá em ${l.city}. Tá na tua lista de contatos, fala com ela(e)!`,`Olha esse contato: ${l.n} (${l.co}). Pode dizer que fui eu que indiquei.`]));
}

/* ---------- v0.8: VIAGENS E DOCUMENTOS ---------- */
const DOCS={auth:{n:'Autorização de viagem (menor de idade)',c:0,d:3,need:()=>age()<18,x:'Assinada pela Nelinha e pelo Renato no cartório'},pass:{n:'Passaporte',c:260,d:10,x:'Obrigatório para sair do Brasil'},visa:{n:'Visto de trabalho EUA',c:15000,d:40,x:'Obrigatório para shows nos EUA; tem entrevista no consulado',req:'pass'}};
const docOk=k=>S.docs[k]&&S.docs[k].st==='ok';
function needDocs(reg){const m=[];if(!['local','norte','br'].includes(reg)){if(!docOk('pass'))m.push('passaporte');if(age()<18&&!docOk('auth'))m.push('autorização de viagem')}if(reg==='us'&&!docOk('visa'))m.push('visto de trabalho EUA');return m}
function reqDoc(k){const d=DOCS[k];if(d.req&&!docOk(d.req)){toast('Falta documento',`Primeiro tire o ${DOCS[d.req].n.toLowerCase()}`,'clip');return}if(S.money<d.c){toast('Dinheiro insuficiente',money(d.c),'wallet');return}
 S.money-=d.c;S.docs[k]={st:'proc',D:S.D+d.d};note(`${d.n} em andamento`,'travel',`Pronto em ${d.d} dias`);toast('Pedido enviado',`${d.n} · ${d.d} dias`,'clip');save();render()}
function docTick(){for(const k in S.docs){const d=S.docs[k];if(d.st==='proc'&&d.D<=S.D){if(k==='visa'&&Math.random()<0.15){d.st='none';note('Visto negado na entrevista','travel','Dá para tentar de novo');inbound('iago','negaram o visto, mano. o cônsul nem olhou na minha cara');moodlet('Visto negado',-8)}else{d.st='ok';note(`${DOCS[k].n} pronto`,'travel');toast('Documento pronto',DOCS[k].n,'clip','open:travel')}}}}
const TRANS={onibus:{n:'Ônibus',k:[0.15,0.4],e:-15,m:-2,ok:r=>['local','norte'].includes(r)},eco:{n:'Avião, econômica',k:[1,1],e:-10,m:0,ok:()=>true},exec:{n:'Avião, executiva',k:[3,3],e:-3,m:4,ok:()=>true},jato:{n:'Jatinho fretado',k:[25,25],e:0,m:8,ok:()=>true}};
const FLY={local:300,norte:900,br:1400,latam:3500,eu:6000,us:6500,asia:9000};
function tripCost(reg,tr,days,fam){const own=S.own||{};let c;if((tr==='jato'&&own.jato)||(tr==='heli'&&own.heli))c=2000*days;else if(tr==='carro'&&own.carro)c=days*({local:150,norte:300}[reg]||300);else c=(FLY[reg]*TRANS[tr].k[0]*2)+days*({local:150,norte:300,br:500,latam:700,eu:1400,us:1500,asia:1300}[reg]);return Math.round(c*(fam&&!['jato','jatog','heli'].includes(tr)?2.2:1))}
function tripSheet(){
 const t=ui.trip;let h=`<div class="art">${art('aviao')}</div><div class="who">Planejar viagem</div>`;
 if(!t.city){h+=`<h2>Para onde?</h2><input class="field" id="trcity" maxlength="40" placeholder="Qualquer cidade do mundo" aria-label="Cidade"><div class="ch" style="margin-top:0"><button class="btn press" data-x="tr:cityok">Continuar</button></div>${Object.keys(REG).map(r=>`<div class="sec" style="font-size:13px;margin:12px 0 6px">${REG[r].n}</div><div class="chips">${regCities(r).map(c=>`<button class="press" data-x="tr:city:${esc(c)}">${esc(c)}</button>`).join('')}</div>`).join('')}`}
 else if(!t.reg){h+=`<h2>${esc(t.city)} fica em qual região?</h2><div class="ch">${Object.keys(REG).map(r=>`<button class="btn g press" data-x="tr:reg:${r}">${REG[r].n}</button>`).join('')}</div>`}
 else{const miss=needDocs(t.reg),cost=tripCost(t.reg,t.tr,t.days,t.fam);
  h+=`<h2>${esc(t.city)}</h2><p>${REG[t.reg].n}</p><div class="sec" style="font-size:13px;margin:6px 0">Quantos dias</div><div class="chips">${[3,7,14].map(d=>`<button class="press${t.days===d?' on':''}" data-x="tr:days:${d}">${d} dias</button>`).join('')}</div>
  <div class="sec" style="font-size:13px;margin:10px 0 6px">Transporte</div><div class="chips">${Object.keys(TRANS).filter(k=>TRANS[k].ok(t.reg)&&S.fans>=(TRANS[k].f||0)).map(k=>`<button class="press${t.tr===k?' on':''}" data-x="tr:tr:${k}">${TRANS[k].n}${(k==='jato'&&S.own.jato)||(k==='heli'&&S.own.heli)||(k==='carro'&&S.own.carro)?' (próprio)':''}</button>`).join('')}</div>
  <div class="sec" style="font-size:13px;margin:10px 0 6px">Quem vai</div><div class="chips"><button class="press${!t.fam?' on':''}" data-x="tr:fam:0">Só Anthony e Iago</button><button class="press${t.fam?' on':''}" data-x="tr:fam:1">Levar a família</button></div>
  <div class="rep"><div><small>Custo total</small><b>${money(cost)}</b><small>passagens e hospedagem</small></div><div><small>Na viagem</small><b>${TRANS[t.tr].e<0?'energia '+TRANS[t.tr].e:'sem cansaço'}</b><small>humor ${TRANS[t.tr].m>=0?'+':''}${TRANS[t.tr].m}</small></div></div>
  <p class="hint">Na cidade, vocês fazem networking: aparecem contatos locais, propostas por e-mail ficam mais fáceis de fechar e shows marcados na região vendem mais.</p>
  ${miss.length?`<div class="rk alto"><b>Falta</b><span>${esc(miss.join(', '))}. Resolva em Documentos.</span></div>`:''}
  <div class="ch"><button class="btn press" data-x="tr:go" ${miss.length||S.money<cost?'disabled':''}>${S.money<cost?'Falta '+money(cost-S.money):'Viajar por '+money(cost)}</button></div>`}
 h+=`<div class="ch" style="margin-top:8px"><button class="btn g press" data-x="close">Cancelar</button></div>`;$('sbox').innerHTML=h;sheetCb=null;$('sheet').classList.add('on');
}
function tripAct(a,c){const t=ui.trip;if(!t)return;
 if(a==='city'||a==='cityok'){const v=a==='city'?c:($('trcity').value||'').trim();if(!v){$('trcity').focus();return}const k=Object.keys(CITIES).find(x=>x.toLowerCase()===v.toLowerCase());t.city=k||v.slice(0,40);t.reg=k?CITIES[k]:null;if(t.reg&&!TRANS[t.tr].ok(t.reg))t.tr='eco'}
 else if(a==='reg'){t.reg=c;if(!TRANS[t.tr].ok(c))t.tr='eco'}else if(a==='days')t.days=+c;else if(a==='tr')t.tr=c;else if(a==='fam')t.fam=c==='1';
 else if(a==='go'){const cost=tripCost(t.reg,t.tr,t.days,t.fam);if(t.fam){moodlet('Viagem em família',6);S.bond=cl(S.bond+4);S.rel.mae=cl((S.rel.mae||0)+8);S.rel.helena=cl((S.rel.helena||0)+8)}if(S.money<cost||needDocs(t.reg).length)return;S.money-=cost;S.L.outros=(S.L.outros||0)-cost;
  S.trip={city:t.city,reg:t.reg,until:S.D+t.days};S.energy=cl(S.energy+TRANS[t.tr].e);moodlet(`Viagem para ${t.city}`,TRANS[t.tr].m+4);
  addStatus({id:'trip',t:`Viagem: ${t.city}`,days:t.days,moodw:1});let n=0;for(let i=0;i<2+(t.days>=7?1:0)+(t.days>=14?1:0);i++)if(genLead({reg:t.reg,city:t.city,src:'viagem'}))n++;
  if(!S.flags['t_'+t.city]){S.flags['t_'+t.city]=1;if(!['local','norte'].includes(t.reg))credit('marco',`Primeira viagem a ${t.city}`,TRANS[t.tr].n)}
  if(!['local','norte','br'].includes(t.reg))S.flags.intl=1;
  const met=PLACES.filter(p=>p.meet).flatMap(p=>p.meet).map(ctById).filter(x=>x&&!S.known[x.id]&&x.k!=='cat'&&S.fans>=x.f/4&&((t.reg==='latam'&&['santiago','chuy'].includes(x.id))||(t.reg==='us'&&['jay','raiz'].includes(x.id))||(t.reg==='br'&&['lari','luli','rafa','duda','thiago','ana'].includes(x.id))||(t.reg==='asia'&&x.id==='mia')));
  let sub=`${n} contatos de ${t.city} no seu e-mail`;if(met.length&&Math.random()<0.5){const x=pick(met);S.known[x.id]=1;S.rel[x.id]=35;inbound(x.id,'Foi um prazer conhecer vocês aqui! Bora manter contato');sub=`Vocês conheceram ${x.n}!`}
  react([['iago',pick([`${t.city.toLowerCase()}, mano!!! olha essa vista`,'nunca imaginei estar aqui','tirei 300 fotos já kkkk'])],['mae','Manda foto! E come direito aí']]);
  ui.trip=null;$('sheet').classList.remove('on');toast(`Chegaram em ${t.city}`,sub,'plane','open:mail');save();render();return}
 tripSheet();
}

/* ---------- v0.8: PATRIMÔNIO ---------- */
const PROPS=[
 {id:'casamae',n:'Casa nova para a Nelinha e o Renato',d:'Em Marabá, com quintal e varanda',c:250000,wk:-800,fx:'A família inteira radiante'},
 {id:'estudio',n:'Estúdio próprio em Marabá',d:'Isolamento acústico, mesa de som de verdade',c:400000,wk:-2000,fx:'Toda gravação +18 de qualidade'},
 {id:'mosqueiro',n:'Casa de praia em Mosqueiro',d:'Refúgio na ilha, perto de Belém',c:600000,wk:-2500,fx:'Humor do Iago +2 por semana'},
 {id:'aptosp',n:'Apartamento em São Paulo',d:'Base no centro da indústria',c:1.2e6,wk:-6000,fx:'Shows no Brasil vendem 5% mais'},
 {id:'predio',n:'Prédio comercial em Marabá',d:'Salas alugadas na Nova Marabá',c:3e6,wk:35000,fx:'Renda de aluguel toda semana'},
 {id:'mansao',n:'Mansão em Marabá',d:'A casa mais comentada da cidade',c:5e6,wk:-20000,fx:'Reputação +5 na compra'},
 {id:'casala',n:'Casa em Los Angeles',d:'Base nos EUA',c:12e6,wk:-40000,fx:'Shows nos EUA vendem 10% mais'},
 {id:'jato',n:'Jatinho próprio',d:'Voa quando quiser',c:40e6,wk:-150000,fx:'Viagens de jatinho quase de graça'}];
function buyProp(id){const p=PROPS.find(x=>x.id===id);if(!p||S.own[id])return;if(S.money<p.c){toast('Dinheiro insuficiente',money(p.c),'wallet');return}
 S.money-=p.c;S.own[id]=S.D;credit('marco',`Comprou: ${p.n}`,money(p.c));
 if(id==='casamae'){moodlet('Deu uma casa para os pais',20,1,3);S.rel.mae=100;S.rel.pai=cl((S.rel.pai||0)+30);inbound('mae','Meu filho... eu não tenho palavras. Deus abençoe vocês dois');inbound('pai','Nunca pensei que ia ter uma casa assim. Obrigado, filhos.')}
 {const bf=BUYFX[id];if(bf&&bf.rep)S.rep=cl(S.rep+bf.rep)}
 if(id==='fazenda'){S.rel.pai=100;inbound('pai','Uma fazenda, filho? Vou cuidar dela como se fosse minha vida.')}
 toast('Comprado!',p.n,'home');save();render()}
function sellProp(id){const p=PROPS.find(x=>x.id===id);if(!p||!S.own[id])return;delete S.own[id];earn('outros',p.c*0.85);toast('Vendido',`${p.n} · ${money(p.c*0.85)}`,'home');save();render()}
function propWeek(){for(const id in S.own){const p=PROPS.find(x=>x.id===id);if(!p)continue;earn('patrimonio',p.wk);const w=WEEKFX[id];if(w){if(w.mood)S.mood=cl(S.mood+w.mood);if(w.energy)S.energy=cl(S.energy+w.energy);if(w.bond)S.bond=cl(S.bond+w.bond);if(w.hype)S.hype=cl(S.hype+w.hype)}}}

/* ---------- v0.9: MUITO MAIS OPÇÕES ---------- */
// cidades
Object.assign(CITIES,{'Ananindeua':'norte','Castanhal':'norte','Altamira':'norte','Tucuruí':'norte','Redenção':'local','Xinguara':'local','São Luís':'norte','Macapá':'norte','Boa Vista':'norte','Porto Velho':'norte','Goiânia':'br','Curitiba':'br','Florianópolis':'br','Natal':'br','Teresina':'br','Cuiabá':'br','Campo Grande':'br','Vitória':'br','João Pessoa':'br','Maceió':'br','Lima':'latam','Montevidéu':'latam','Assunção':'latam','Cartagena':'latam','Guadalajara':'latam','Quito':'latam','Panamá':'latam','Porto':'eu','Barcelona':'eu','Berlim':'eu','Roma':'eu','Amsterdã':'eu','Dublin':'eu','Milão':'eu','Chicago':'us','Las Vegas':'us','Orlando':'us','Houston':'us','Boston':'us','Vancouver':'us','Osaka':'asia','Bangkok':'asia','Singapura':'asia','Dubai':'asia','Melbourne':'asia','Hong Kong':'asia'});
// tipos de show
Object.assign(VT,{
 religioso:{n:'Evento religioso / quermesse',f:100,cap:[300,3000],rate:0.2,tk:[0],fixed:1,fee:600,names:c=>[`Quermesse da paróquia de ${c}`,`Festa do padroeiro de ${c}`,`Encontro de jovens em ${c}`]},
 corporativo:{n:'Evento corporativo',f:2000,cap:[150,800],rate:1,tk:[0],fixed:1,fee:2500,names:c=>[`Confraternização de empresa em ${c}`,`Convenção de vendas em ${c}`,`Festa de fim de ano corporativa`]},
 praca:{n:'Praça pública (prefeitura)',f:5000,cap:[3000,40000],rate:0.3,tk:[0],fixed:1,fee:4000,names:c=>[`Praça central de ${c}`,`Orla de ${c}`,`Arena aberta da prefeitura de ${c}`]},
 boate:{n:'Boate / clube',cap:[300,1200],rate:4,tk:[40,80,150],names:c=>[`Club ${c}`,'Boate Neon',`${c} Night Club`]},
 ginasio:{n:'Ginásio',cap:[3000,8000],rate:6,tk:[60,120,220],names:c=>[`Ginásio municipal de ${c}`,`Ginásio da universidade de ${c}`,`Centro de convenções de ${c}`]},
 cruzeiro:{n:'Show em cruzeiro',f:50000,cap:[1500,4000],rate:0,tk:[0],fixed:1,fee:15000,names:c=>[`Cruzeiro saindo de ${c}`,'Navio temático de música pop','Cruzeiro de réveillon']},
 live:{n:'Show online pago (live)',cap:[500000,5000000],rate:0,tk:[10,25,50],virtual:1,names:c=>['Live paga em plataforma de streaming','Show online direto do estúdio','Transmissão especial com convidados']}});
OUTDOOR.push('praca','cruzeiro');
const PRODK={simples:{n:'Simples',k:1,b:0},completa:{n:'Completa (telão, balé)',k:1.5,b:0.4},mega:{n:'Mega (fogos, palco giratório)',k:2.5,b:0.9}};
const EXTRAS={merch:{n:'Loja de produtos',d:'mais receita por pessoa'},stream:{n:'Transmissão paga',d:'fãs de longe pagam para assistir'},abertura:{n:'Show de abertura local',d:'atrai mais público'},vip:{n:'Área VIP',d:'ingressos premium'}};
const REGM={aptodoca:{norte:1.08,local:1.05},coberturario:{br:1.05},aptolisboa:{eu:1.08},condomiami:{latam:1.08,us:1.03},penthouse:{us:1.1},aptotoquio:{asia:1.1},casadeshow:{local:1.05}};
function regMult(reg){let m=1;for(const id in S.own){if(REGM[id]&&REGM[id][reg])m*=REGM[id][reg]}return m}
function gigFee(g){return Math.round(VT[g.type].fee*Math.pow((S.fans+500)/5000,0.75))}
function gigRev(g,pub){const v=VT[g.type];let r=v.fixed?gigFee(g):pub*g.price*0.85;if(g.vip&&!v.fixed)r*=1.15;if(g.merch)r+=pub*(6+S.phase*5)*(v.virtual?0.05:1);if(g.stream&&!v.virtual)r+=S.fans*0.002*8;return r}
// transporte
Object.assign(TRANS,{
 carro:{n:'Carro',k:[0.25,0.25],e:-12,m:0,ok:r=>['local','norte'].includes(r)},
 heli:{n:'Helicóptero',k:[8,8],e:0,m:6,ok:r=>['local','norte'].includes(r),f:500000},
 lowcost:{n:'Avião com escalas (barato)',k:[0.7,0.7],e:-16,m:-2,ok:r=>r!=='local'},
 premium:{n:'Econômica premium',k:[1.6,1.6],e:-7,m:1,ok:()=>true},
 first:{n:'Primeira classe',k:[6,6],e:0,m:7,ok:r=>r!=='local',f:100000},
 jatog:{n:'Jato executivo grande',k:[45,45],e:5,m:12,ok:()=>true,f:1e6}});
// patrimônio
PROPS.length=0;PROPS.push(
 {id:'aptofolha',cat:'Marabá',n:'Apartamento na Folha 31',d:'Base própria perto do centro',c:180000,wk:-600,fx:'Energia +5 por semana'},
 {id:'casamae',cat:'Marabá',n:'Casa nova para a Nelinha e o Renato',d:'Com quintal e varanda',c:250000,wk:-800,fx:'A família inteira radiante'},
 {id:'chacara',cat:'Marabá',n:'Chácara em Itupiranga',d:'Fim de semana na beira do rio',c:350000,wk:-1200,fx:'Humor +2 e relação +1 por semana'},
 {id:'estudio',cat:'Marabá',n:'Estúdio próprio em Marabá',d:'Isolamento acústico de verdade',c:400000,wk:-2000,fx:'Toda gravação +18 de qualidade'},
 {id:'condo',cat:'Marabá',n:'Casa em condomínio na Cidade Nova',d:'Segurança e piscina',c:450000,wk:-1500,fx:'Humor +1 por semana'},
 {id:'fazenda',cat:'Marabá',n:'Fazenda de gado em Marabá',d:'O sonho do Renato',c:2.5e6,wk:8000,fx:'Renda semanal; o pai fica orgulhoso'},
 {id:'predio',cat:'Marabá',n:'Prédio comercial na Nova Marabá',d:'Salas alugadas',c:3e6,wk:35000,fx:'Renda de aluguel'},
 {id:'mansao',cat:'Marabá',n:'Mansão em Marabá',d:'A casa mais comentada da cidade',c:5e6,wk:-20000,fx:'Reputação +5 na compra'},
 {id:'aptodoca',cat:'Pará',n:'Apartamento na Doca, em Belém',d:'Vista para a baía do Guajará',c:900000,wk:-3000,fx:'Shows no Norte vendem 8% mais'},
 {id:'mosqueiro',cat:'Pará',n:'Casa de praia em Mosqueiro',d:'Refúgio na ilha',c:600000,wk:-2500,fx:'Humor +2 por semana'},
 {id:'altercasa',cat:'Pará',n:'Casa em Alter do Chão',d:'O Caribe amazônico',c:1.5e6,wk:-4000,fx:'Humor +3 por semana'},
 {id:'aptosp',cat:'Brasil',n:'Apartamento em São Paulo',d:'Base no centro da indústria',c:1.2e6,wk:-6000,fx:'Shows no Brasil vendem mais'},
 {id:'escritorio',cat:'Brasil',n:'Escritório da produtora em São Paulo',d:'Equipe de prospecção',c:2e6,wk:-8000,fx:'Propostas por e-mail +10% de chance'},
 {id:'coberturario',cat:'Brasil',n:'Cobertura em Copacabana',d:'De frente para o mar',c:8e6,wk:-25000,fx:'Reputação +2; shows no Brasil +5%'},
 {id:'aptolisboa',cat:'Exterior',n:'Apartamento em Lisboa',d:'Porta de entrada na Europa',c:3e6,wk:-9000,fx:'Shows na Europa vendem 8% mais'},
 {id:'condomiami',cat:'Exterior',n:'Condomínio em Miami',d:'Capital da música latina',c:5e6,wk:-15000,fx:'Shows na América Latina +8%'},
 {id:'casala',cat:'Exterior',n:'Casa em Los Angeles',d:'Base nos EUA',c:12e6,wk:-40000,fx:'Shows nos EUA vendem mais'},
 {id:'aptotoquio',cat:'Exterior',n:'Apartamento em Tóquio',d:'Base na Ásia',c:9e6,wk:-30000,fx:'Shows na Ásia +10%'},
 {id:'penthouse',cat:'Exterior',n:'Cobertura em Nova York',d:'Manhattan aos pés',c:30e6,wk:-90000,fx:'Reputação +5; EUA +10%'},
 {id:'ilha',cat:'Exterior',n:'Ilha particular',d:'Ninguém encontra vocês lá',c:80e6,wk:-200000,fx:'Humor +5 por semana'},
 {id:'carro',cat:'Veículos',n:'Carro popular',d:'Para rodar Marabá',c:60000,wk:-300,fx:'Viagens de carro de graça; energia +2/sem'},
 {id:'suv',cat:'Veículos',n:'SUV blindada',d:'Conforto e segurança',c:350000,wk:-1200,fx:'Reputação +1 na compra'},
 {id:'barco',cat:'Veículos',n:'Lancha no Tocantins',d:'Passeios no rio',c:400000,wk:-1500,fx:'Humor +1 por semana'},
 {id:'esportivo',cat:'Veículos',n:'Carro esportivo',d:'Chama atenção em qualquer lugar',c:2e6,wk:-5000,fx:'Hype +2 por semana'},
 {id:'heli',cat:'Veículos',n:'Helicóptero próprio',d:'Marabá a Belém em uma hora',c:15e6,wk:-50000,fx:'Viagens de helicóptero quase de graça'},
 {id:'iate',cat:'Veículos',n:'Iate',d:'Festas em alto-mar',c:25e6,wk:-80000,fx:'Humor +3 por semana; reputação +2'},
 {id:'jato',cat:'Veículos',n:'Jatinho próprio',d:'Voa quando quiser',c:40e6,wk:-150000,fx:'Viagens de jatinho quase de graça'},
 {id:'acaiteria',cat:'Negócios',n:'Açaiteria Iago na Folha 28',d:'Franquia com o nome dele',c:200000,wk:2500,fx:'Renda semanal'},
 {id:'restaurante',cat:'Negócios',n:'Restaurante de comida paraense',d:'Tacacá, maniçoba e pato no tucupi',c:800000,wk:7000,fx:'Renda semanal'},
 {id:'escola',cat:'Negócios',n:'Escola de música para crianças',d:'Bolsas para a periferia de Marabá',c:1.5e6,wk:4000,fx:'Reputação +3 na compra'},
 {id:'casadeshow',cat:'Negócios',n:'Casa de show própria em Marabá',d:'Palco da família',c:4e6,wk:15000,fx:'Shows em Marabá com custo 70% menor'},
 {id:'selo',cat:'Negócios',n:'Gravadora própria',d:'O Iago dono das próprias músicas',c:20e6,wk:-60000,fx:'Royalties 100% e lançamentos +20%'});
const WEEKFX={aptofolha:{energy:5},chacara:{mood:2,bond:1},condo:{mood:1},mosqueiro:{mood:2},altercasa:{mood:3},ilha:{mood:5},carro:{energy:2},barco:{mood:1},esportivo:{hype:2},iate:{mood:3}};
const BUYFX={suv:{rep:1},coberturario:{rep:2},penthouse:{rep:5},escola:{rep:3},mansao:{rep:5},iate:{rep:2}};
// equipe
Object.assign(TEAM,{
 motorista:{n:'Motorista',w:400,f:500,d:'Energia +3/semana'},
 stylist:{n:'Stylist',w:600,f:2000,d:'Hype +2 e humor +1/semana'},
 coreografo:{n:'Coreógrafo',w:700,f:3000,d:'Palco +1/semana'},
 nutri:{n:'Nutricionista',w:500,f:5000,d:'Energia +2 e humor +1/semana'},
 advogado:{n:'Advogado',w:1500,f:10000,d:'Protege de golpes; e-mails +5%'},
 contador:{n:'Contador',w:1200,f:20000,d:'Recupera 1% do caixa em impostos por semana (até R$ 50 mil)'},
 tour:{n:'Tour manager',w:5000,f:50000,d:'Shows marcados custam 10% menos'},
 socialintl:{n:'Social media internacional',w:3000,f:100000,d:'Fãs fora do Brasil crescem toda semana'}});
// lugares
PLACES.splice(2,0,{id:'acai',n:'Açaí na Marabá Pioneira',d:'Açaí com peixe frito, do jeito paraense',f:0,c:30,m:4});
PLACES.splice(6,0,{id:'verop',n:'Ver-o-Peso, Belém',d:'Almoço no mercado mais famoso do Pará',f:2000,c:300,m:10,b:2});
PLACES.push({id:'churras',n:'Churrascaria em São Paulo',d:'Rodízio com a equipe',f:50000,c:2500,m:12},{id:'tapas',n:'Bar de tapas em Madri',d:'Noite espanhola',f:1e6,c:15000,m:18},{id:'toquio',n:'Restaurante de sushi em Tóquio',d:'Balcão de oito lugares',f:3e6,c:40000,m:22});
// música
const GEN=['Pop','Balada','Tecnobrega','Reggaeton','Sertanejo pop','R&B','Eletrônica','Gospel','Rock','Forró'];
const TEMAS=['Amor','Marabá','Superação','Festa','Fé','Saudade','Fama'];
const REC=[{n:'Caseiro',c:300,p:20,f:0},{n:'Produtor local',c:1500,p:55,f:0},{n:'Estúdio em Belém',c:5000,p:65,f:500},{n:'Estúdio em São Paulo',c:25000,p:75,f:10000},{n:'Produtor internacional (Miami)',c:120000,p:88,f:100000},{n:'Com orquestra',c:400000,p:92,f:1e6}];
const VERS={remix:{n:'Remix eletrônico',c:3000,f:0,q:[-4,8],g:'Eletrônica'},acustico:{n:'Versão acústica',c:1500,f:0,q:[0,6],g:'Balada',v:1},es:{n:'Versão em espanhol',c:8000,f:50000,q:[-3,5],lang:'es'},en:{n:'Versão em inglês',c:15000,f:200000,q:[-5,5],lang:'en',en:30},aovivo:{n:'Gravação ao vivo',c:6000,f:5000,q:[-2,6],g:null}};
function recSheet(i){const s=S.songs[i];if(!s)return;
 $('sbox').innerHTML=`<div class="art">${art('estudio')}</div><div class="who">Gravar · ${esc(s.g||'Pop')}${s.tema?' · '+esc(s.tema):''}</div><h2>${esc(s.t)}</h2><p>Onde gravar? Quanto melhor a produção, maior a qualidade.</p><div class="list">${REC.map((r,k)=>{const lock=S.fans<r.f;return `<button class="row press" data-x="recs:${i}:${k}" ${lock||S.money<r.c?'disabled':''}><div class="tx"><b>${r.n}</b><small>${lock?'Libera com '+num(r.f)+' fãs':money(r.c)+' · produção nível '+r.p}</small></div></button>`}).join('')}</div><div class="ch"><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on')}
function composeSheet(){const c=ui.comp||(ui.comp={g:'Pop',tema:'Amor'});
 $('sbox').innerHTML=`<div class="art">${art('estudio')}</div><div class="who">Compor com direção · energia −12</div><h2>Que música o Iago vai escrever?</h2>${S.trend?`<p class="hint">Em alta agora: <b>${esc(S.trend.g)}</b></p>`:''}
 <div class="sec" style="font-size:13px;margin:6px 0">Gênero</div><div class="chips">${GEN.map(g=>`<button class="press${c.g===g?' on':''}" data-x="cp:g:${g}">${g}</button>`).join('')}</div>
 <div class="sec" style="font-size:13px;margin:10px 0 6px">Tema</div><div class="chips">${TEMAS.map(g=>`<button class="press${c.tema===g?' on':''}" data-x="cp:tema:${g}">${g}</button>`).join('')}</div>
 <div class="ch"><button class="btn press" data-x="cp:go" ${S.energy<12?'disabled':''}>${S.energy<12?'Iago sem energia':'Compor agora'}</button><button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function composeGo(){const c=ui.comp;if(S.energy<12)return;S.energy-=12;S.comp=cl(S.comp+gain(S.comp)*0.6);$('sheet').classList.remove('on');
 const bonus=(c.tema==='Marabá'&&S.phase<=1?6:0)+(c.tema===moodTema()?5:0);
 if(!fxFlag('block')&&Math.random()<(0.35+S.comp/200)*mm()){const t=newTitle();S.songs.push({t,c:Math.min(100,S.comp+bonus),g:c.g,tema:c.tema});inbound('iago',`saiu! "${t}", um ${c.g.toLowerCase()} sobre ${c.tema.toLowerCase()}. acho que ficou bom`);toast('Música nova',`"${t}" · ${c.g} · ${c.tema}`,'mic');if(c.tema==='Fé')moodlet('Compôs uma música de fé',4)}
 else toast('Ainda não saiu',`O Iago guardou o rascunho; composição subiu`,'mic');achCheck();save();render()}
const moodTema=()=>S.mood<40?'Saudade':S.mood>75?'Festa':'Amor';
function verSheet(i){const t=S.tracks[i];if(!t)return;
 $('sbox').innerHTML=`<div class="art">${art('estudio')}</div><div class="who">Nova versão</div><h2>${esc(t.t)}</h2><p>A versão vira uma faixa nova para lançar.</p><div class="list">${Object.keys(VERS).map(k=>{const v=VERS[k],lock=S.fans<v.f||(v.en&&S.en<v.en);return `<button class="row press" data-x="ver:${i}:${k}" ${lock||S.money<v.c?'disabled':''}><div class="tx"><b>${v.n}</b><small>${lock?(v.en&&S.en<v.en?'O Iago precisa de inglês básico (nível '+v.en+')':'Libera com '+num(v.f)+' fãs'):money(v.c)+(v.lang?' · abre mercado '+(v.lang==='es'?'latino':'em inglês'):'')}</small></div></button>`}).join('')}</div><div class="ch"><button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function makeVersion(i,k){const t=S.tracks[i],v=VERS[k];if(!t||!v||S.money<v.c)return;S.money-=v.c;
 const base=t.t.replace(/ \(.*\)$/,''),Q=cl(Math.round(t.Q+rnd(v.q[0],v.q[1])+(v.v?(S.vocal-50)/10:0)+(v.lang==='en'?(S.en-60)/8:0)),1,100);
 S.tracks.push({t:`${base} (${v.n.replace('Versão ','').replace('Gravação ','')})`,Q,out:false,s:0,tot:0,g:v.g||t.g,lang:v.lang,feat:t.feat});
 $('sheet').classList.remove('on');toast('Versão gravada',`${v.n} · qualidade ${Q}`,'mic');save();render()}

/* ---------- v0.10: INGLÊS E LETRAS ---------- */
const enLabel=v=>v>=90?'nativo':v>=70?'fluente':v>=45?'intermediário':v>=25?'básico':'iniciante';
const enMult=reg=>['us','eu','asia'].includes(reg)?Math.min(1.2,0.5+S.en/130):1;
function enGain(n){const b=S.en;S.en=cl(S.en+n*(1-S.en/120));[25,45,70,90].forEach(t=>{if(b<t&&S.en>=t){note(`Inglês do Iago: ${enLabel(S.en)}`,'iago',`Nível ${Math.round(S.en)}`);if(t===45)inbound('mel','Your brother is doing great! Ele já consegue dar entrevista simples em inglês');if(t===70){credit('marco','Iago fluente em inglês','');moodlet('Ficou fluente em inglês',8)}}})}
function lyricSheet(){const L=ui.ly||(ui.ly={g:'Pop',t:'',x:''});
 $('sbox').innerHTML=`<div class="art">${art('estudio')}</div><div class="who">Composição · letra de Anthony</div><h2>Escreva a música</h2><p>O Iago lê, dá a opinião dele e a letra vira uma composição pronta para gravar.</p>
 <input class="field" id="lyt" maxlength="50" placeholder="Título da música" aria-label="Título" value="${esc(L.t)}">
 <div class="sec" style="font-size:13px;margin:4px 0 6px">Gênero</div><div class="chips">${GEN.map(g=>`<button class="press${L.g===g?' on':''}" data-x="ly:g:${g}">${g}</button>`).join('')}</div>
 <textarea class="field lyr" id="lyx" maxlength="3000" placeholder="Escreva a letra aqui. Verso, refrão, verso, refrão…" aria-label="Letra">${esc(L.x)}</textarea>
 <p class="hint">Dicas: repita o refrão, rime os finais dos versos e escreva de 12 a 40 linhas. Letras em inglês dependem do inglês do Iago (hoje: ${enLabel(S.en)}).</p>
 <div class="ch"><button class="btn press" data-x="ly:go">Entregar para o Iago</button><button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function lyricScore(x){
 const lines=x.split('\n').map(l=>l.trim()).filter(Boolean),n=lines.length;
 const cnt={};lines.forEach(l=>{const k=l.toLowerCase();cnt[k]=(cnt[k]||0)+1});const rep=Object.values(cnt).filter(v=>v>1).length;
 const end=l=>l.toLowerCase().replace(/[^a-zà-ú]/g,'').slice(-3);let rh=0;for(let i=1;i<n;i++){if(end(lines[i]).slice(-2)===end(lines[i-1]).slice(-2)||(i>1&&end(lines[i]).slice(-2)===end(lines[i-2]).slice(-2)))rh++}
 const avg=n?lines.reduce((a,l)=>a+l.length,0)/n:0;
 const words=x.toLowerCase().split(/[^a-zà-ú']+/),enW=words.filter(w=>['the','you','my','love','and','to','me','i','your','baby','is','in','of','we'].includes(w)).length,ptW=words.filter(w=>['que','você','meu','eu','de','não','amor','minha','te','pra','é','um','uma','nós'].includes(w)).length;
 const sc=cl(Math.round(28+Math.min(24,n*1.4)+(rep?Math.min(12,4+rep*2):0)+Math.min(16,rh*1.6)+(avg>=15&&avg<=60?10:0)+(n>45?-8:0)),15,92);
 return{sc,n,rep,rh,lang:enW>ptW*1.2&&enW>3?'en':'pt'};
}
function submitLyric(){
 const t=($('lyt').value||'').trim(),x=($('lyx').value||'').trim();ui.ly.t=t;ui.ly.x=x;
 if(!t){$('lyt').focus();toast('Falta o título','','mic');return}if(x.length<20){$('lyx').focus();toast('Letra muito curta','Escreva pelo menos alguns versos','mic');return}
 const R=lyricScore(x),c=Math.round(0.8*R.sc+0.2*S.comp);
 const song={t:t.slice(0,50),c,g:ui.ly.g,tema:'Autoral',lyr:x.slice(0,3000),au:'Anthony',lang:R.lang,id:S.uid++};S.songs.push(song);
 ui.ly=null;$('sheet').classList.remove('on');S.flags.lyric=1;
 const com=c>=75?'mano... essa letra é muito boa. tô arrepiado, bora gravar logo':c>=55?'gostei! o refrão gruda. dá pra lapidar umas partes no estúdio':'hmm, tem ideia boa, mas sinto que falta um refrão mais forte';
 inbound('iago',`li "${song.t}". ${com}${R.lang==='en'&&S.en<50?'. só que em inglês eu ainda tropeço na pronúncia...':''}`);
 toast('Composição entregue',`"${song.t}" · nota da letra ${c}`,'mic');log(`<b>Letra de Anthony</b>: "${esc(song.t)}" (${R.n} linhas, nota ${c})`);
 if(AI)aiLyric(song);achCheck();save();render();
}
async function aiLyric(song){
 const prompt=`${WORLD}\n\n${ctx()}\n\nAnthony escreveu esta letra para o Iago cantar (gênero ${song.g}):\nTÍTULO: ${song.t}\n${song.lyr}\n\nAvalie como um produtor musical honesto e responda como o IAGO falando com o irmão no WhatsApp (minúsculas, gírias do Norte).\nResponda SOMENTE com JSON: {"nota":0,"comentario":"1 a 2 frases do Iago sobre a letra","melhor_verso":"o verso mais forte, copiado da letra"}\nnota de 0 a 100: estrutura, refrão, rimas, emoção, originalidade.`;
 let o=null;try{o=await AI.json(prompt,{modelTier:'quick',cache:false})}catch(e){}
 if(!o||typeof o.nota!=='number')return;
 const s=S.songs.find(x=>x.id===song.id)||S.tracks.find(x=>x.lid===song.id);const n=cl(Math.round(o.nota),5,98);
 if(s){if('c' in s)s.c=Math.round(0.4*s.c+0.6*(0.8*n+0.2*S.comp))}
 inbound('iago',String(o.comentario||'').slice(0,300)+(o.melhor_verso?` — "${String(o.melhor_verso).slice(0,120)}" é o melhor verso`:''));
 toast('O Iago leu a letra',`Nota de produtor: ${n}`,'mic','openchat:iago');save();render();
}
function lyricView(text,title){$('sbox').innerHTML=`<div class="grab"></div><div class="who">Letra</div><h2>${esc(title)}</h2><p style="white-space:pre-wrap;font-size:14.5px;line-height:1.6">${esc(text)}</p><div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}

/* ---------- v0.11: TRENDING VIVO ---------- */
const FN=['Ju','Caio','Gabi','Pedro','Bruna','Nath','Rafa','Duda M.','Léo','Bia S.','Vitória','Kauã','Maju','Enzo','Sofia','Thiago R.','Ana C.','Lucas P.','Yasmin','Davi','Clara B.','Heitor','Lívia','Samuel'];
const fh=n=>'@'+n.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'')+pick(['.iago','_pop','2009','.mba','_oficial','fan','01','.pa','']);
const PAGES={local:[['Marabá Notícias','@marabanoticias'],['Folha 28 Online','@folha28news'],['Cidade Nova em Foco','@cidadenovaemfoco']],club:[['Iagonautas (fã-clube)','@iagonautas'],['Iago Brasil','@iagobrasil'],['Iago Updates','@iagoupdates']],press:[['Portal Pop','@portalpop'],['Pop Brasil','@popbrasil'],['Charts Brasil','@chartsbrasil'],['Fofoca Pop','@fofocapop']],meme:[['Memes do Norte','@memesdonorte'],['Paraense Raiz','@paraenseraiz'],['Pop Zoeira','@popzoeira']]};
const VERIF=new Set(['@portalpop','@popbrasil','@chartsbrasil','@fofocapop','@iago']);
const sng=()=>{const t=S.tracks.filter(x=>x.out);return t.length?pick(t.slice(-4)).t:null};
const TPL={
 fan:[s=>s?`Não consigo parar de ouvir "${s}"`:'Quando sai música nova do Iago?',s=>s?`Acordei com "${s}" na cabeça de novo`:'O Iago precisa lançar música logo',()=>'Iago merece muito mais',()=>'Quem mais tá com o Iago no repeat?',()=>`Fui no show do Iago e saí rouca de tanto cantar`,()=>'Marabá tem talento sim, olha o Iago',()=>'Meu pai, que não gosta de nada, curtiu o Iago',s=>s?`"${s}" no carro, vidro aberto, Transamazônica`:'Ouvindo os covers do Iago no ônibus',()=>'A voz do Iago ao vivo é outra coisa',()=>'Iago, olha pra mim no próximo show',s=>s?`Fiz cover de "${s}" no violão, ficou horrível mas é amor`:'Tentando tirar as músicas do Iago no violão',()=>'O Anthony é o melhor empresário, confia',()=>'Alguém tem ingresso sobrando pro próximo show?',()=>`Imagina o Iago cantando ${S.trend?S.trend.g.toLowerCase():'pop'}... ia ser histórico`,()=>'Sou fã desde quando ninguém conhecia, me respeitem',s=>s?`Tatuei um verso de "${s}"`:'Já tenho até a camiseta do Iago',()=>'Esse menino da Folha 28 vai longe',()=>'Chorando com a história do Iago e do irmão'],
 hater:[()=>'Iago é só mais um modinha',()=>'Hype do Iago é tudo comprado',()=>'Voz boa, música esquecível',()=>'Daqui a um ano ninguém lembra do Iago',s=>s?`"${s}" é a música mais chata do ano`:'Não entendo o que veem nesse cara',()=>'Esse empresário irmão é nepotismo puro',()=>'Fã do Iago é a fanbase mais chata da internet',()=>'Só faz sucesso em Marabá'],
 press:[s=>s?`"${s}" segue subindo nas plataformas`:'Iago prepara material inédito',()=>`Iago passa de ${num(S.fans)} fãs`,()=>'Bastidores: Anthony, o irmão por trás da carreira do Iago',()=>`Iago lota ${PH[S.phase].venue.toLowerCase()}`,()=>S.trend?`${S.trend.g} domina as plataformas; artistas correm atrás`:'Novos nomes do pop brasileiro',()=>S.cat&&S.cat.st>=3&&S.cat.st<7?'Iago e Cat Monroe juntos? Fãs não param de shippar':'Quem é o novo crush do Iago?',()=>'Iago é a revelação do ano?',()=>`O que se sabe sobre os próximos passos do Iago`],
 meme:[s=>s?`Ninguém:\nAbsolutamente ninguém:\nEu no busão: "${s}"`:'Eu esperando o Iago lançar música [foto de um esqueleto]',()=>'Marabá 37 graus e o Iago soltando hit',()=>'POV: seu crush canta igual o Iago',()=>'O Anthony negociando contrato vs o Anthony comendo pastel na Folha 28',()=>'Quando a mãe do Iago comenta nas fotos dele: "lindo, meu filho"',()=>'Eu fingindo que não fui no show do Iago 3 vezes'],
 local:[()=>'Cantor da Folha 28 movimenta Marabá',()=>'Fila na pastelaria do Seu Zé depois que o Iago passou lá',()=>'Iago é visto na Orla Sebastião Miranda no fim de tarde',()=>'Prefeitura comenta sucesso do cantor marabaense',()=>'Moradores da Folha 28 fazem faixa de apoio ao Iago'],
 club:[s=>s?`Mutirão de streaming de "${s}" hoje às 20h!`:'Mutirão de streaming hoje às 20h!',()=>'Projeto de faixas e cartazes no próximo show, quem topa?',()=>'Bem-vindos aos novos Iagonautas!',()=>'Contagem: faltam poucos dias pro próximo lançamento?']};
const tagsFor=(k,s)=>{const T=['#Iago'];if(s)T.push('#'+s.replace(/[^A-Za-zÀ-ú0-9]/g,''));if(k==='local'||Math.random()<0.2)T.push('#Marabá');if(k==='hater')T.push(pick(['#ForaIago','#Superestimado']));if(k==='club')T.push('#Iagonautas');if(S.trend&&Math.random()<0.25)T.push('#'+S.trend.g.replace(/\s/g,''));if(S.fans>50000&&Math.random()<0.3)T.push('#IagoNoTopo');return T};
function mkPost(k,o={}){
 const s=o.song!==undefined?o.song:sng();let a,h;
 if(o.a){a=o.a;h=o.h||fh(o.a)}else if(PAGES[k]){[a,h]=pick(PAGES[k])}else if(k==='hater'){a='Anônimo';h='@'+pick(['opiniao.sincera','critico_de_sofa','nada.original','verdade_doi','sem.filtro'])}else{a=pick(FN);h=fh(a)}
 const t=o.t||pl('fd_'+k,TPL[k]||TPL.fan)(s);
 const base=Math.max(3,S.fans*(k==='press'?0.04:k==='meme'?0.06:k==='hater'?0.02:0.012)*rnd(0.3,1.6)*(1+S.hype/100));
 const p={id:S.uid++,D:S.D,k,a,h,t,l:Math.round(base),cm:Math.round(base*rnd(0.02,0.08)),rp:Math.round(base*rnd(0.01,0.05)),tags:o.tags||tagsFor(k,s)};
 if(o.art)p.art=o.art;else if(k!=='hater'&&Math.random()<0.25)p.art=pick(['palco','cidade','celular','festa','casa']);
 if(o.poll)p.poll=o.poll;if(o.vid||(!o.t&&k==='fan'&&Math.random()<0.15)){p.vid=1;p.v=Math.round(base*rnd(4,15))}
 if(k==='hater'&&S.fans>3000&&(S.blockUntil||0)<S.D&&Math.random()<0.35)moodlet('Iago leu comentários de haters',-4,-1,2);
 if(k==='hater'&&(S.blockUntil||0)>S.D)return null;
 S.feed.unshift(p);if(S.feed.length>140)S.feed.length=140;return p;
}
function pollPost(){const songs=S.tracks.filter(x=>x.out).slice(-3).map(x=>x.t),stars=allCT().filter(c=>S.known[c.id]&&(c.k==='star'||c.k==='cat')).map(c=>c.n);
 let q,o;if(songs.length>=2){q='Qual a melhor música do Iago?';o=songs}else if(stars.length>=2){q='Iago deveria fazer feat com quem?';o=pick([stars.slice(0,3),stars.slice(-3)])}else{q='Qual o melhor lugar para ver o Iago?';o=['Barzinho','Orla','Arena lotada']}
 let rem=100;const R=o.map((x,i)=>{const v=i===o.length-1?rem:Math.round(rnd(10,rem-10*(o.length-i-1)));rem-=v;return[x,v]});
 return mkPost('club',{t:q,poll:R,tags:['#Iago','#Enquete']})}
function genFeed(){
 S.feed.forEach(p=>{const a=S.D-p.D;if(a>0&&a<8){p.l+=Math.round(p.l*rnd(0.04,0.3)/a);p.cm+=Math.round(p.cm*rnd(0,0.2)/a);if(p.v)p.v+=Math.round(p.v*rnd(0.1,0.4)/a)}});
 if(S.fans<40){if(Math.random()<0.35)mkPost(pick(['fan','local']));return}
 const n=Math.min(9,1+Math.floor(Math.log10(S.fans+10))+Math.floor(rnd(0,3)));
 for(let i=0;i<n;i++){const r=Math.random();let k=r<0.4?'fan':r<0.52?(S.hype>25?'hater':'fan'):r<0.64?(S.fans>2000?'press':'local'):r<0.75?'meme':r<0.85?(S.phase<=1?'local':'press'):'club';
  if(k==='club'&&Math.random()<0.25){pollPost();continue}
  if(Math.random()<0.08){const st=allCT().filter(c=>S.known[c.id]&&!FAMILY.includes(c.id)&&c.id!=='iago');if(st.length){const c=pick(st);mkPost('celeb',{a:c.n,h:'@'+c.n.toLowerCase().normalize('NFD').replace(/[^a-z]/g,''),t:pl('fd_celeb',[`Ouvindo o Iago por aqui. Esse menino é diferente`,`Que orgulho de ver o Iago crescendo`,`Encontrei o Iago e o Anthony hoje, gente boa demais`,`Quem ainda não ouviu o Iago tá perdendo`,`Bora, Iago! Tamo junto`])});continue}}
  mkPost(k)}
}
function postIago(t,art,o={}){const p=mkPost('iago',Object.assign({a:'Iago',h:'@iago',t,art,tags:['#Iago'].concat(o.tags||[])},o));if(p){p.l=Math.round(Math.max(5,S.fans*rnd(0.05,0.14)*(1+S.hype/100)));p.cm=Math.round(p.l*rnd(0.04,0.09));p.rp=Math.round(p.l*0.03);p.mine=1}return p}
const IPOST={
 bast:{n:'Foto nos bastidores',d:'Hype +5',art:'estudio',t:()=>pick(['Dia de estúdio. Vem coisa boa aí','Ensaiando até a voz pedir arrego','Bastidores de hoje. Obrigado por tudo, gente']),f:()=>{S.hype=cl(S.hype+5)}},
 teaser:{n:'Teaser de música nova',d:'Hype +8; a música rende 20% mais no lançamento',art:'estudio',ok:()=>S.tracks.some(t=>!t.out&&!t.teased),t:()=>{const t=S.tracks.find(x=>!x.out&&!x.teased);t.teased=1;return `Um pedacinho de "${t.t}"... quem quer ouvir inteira?`},f:()=>{S.hype=cl(S.hype+8)}},
 familia:{n:'Foto com a família',d:'Humor +3, relação +3',art:'casa',t:()=>pick(['Domingo com a família em Marabá. Isso aqui é tudo','Almoço da Nelinha não tem igual','Meus sobrinhos são meus maiores fãs']),f:()=>{S.mood=cl(S.mood+3);S.bond=cl(S.bond+3);S.hype=cl(S.hype+2)}},
 enquete:{n:'Enquete com os fãs',d:'Humor +2, engajamento alto',art:null,t:()=>'Vocês escolhem: qual música entra no próximo show?',f:()=>{S.mood=cl(S.mood+2);S.hype=cl(S.hype+3)},poll:1},
 trend:{n:'Vídeo dançando a trend',d:'Mais fãs se o gênero estiver em alta',art:'festa',t:()=>`Tentei a dança do momento. Não me julguem`,f:()=>{addF((S.fans*0.02+20)*(S.trend?1.5:1));S.hype=cl(S.hype+4)},vid:1},
 obrigado:{n:'Agradecimento aos fãs',d:'Reputação +1, hype +3',art:'palco',t:()=>pick(['Obrigado por cada mensagem. Eu leio todas','De Marabá pro mundo, com vocês do meu lado','Nada disso existe sem vocês']),f:()=>{S.rep=cl(S.rep+1);S.hype=cl(S.hype+3)}},
 desabafo:{n:'Desabafo sincero',d:'Fãs acolhem; humor sobe se ele estiver mal',art:null,t:()=>pick(['Tem dias que pesa. Mas eu sigo','Nem tudo é palco e aplauso. Obrigado por entenderem','Hoje eu só queria agradecer quem fica do meu lado nos dias ruins']),f:()=>{if(S.mood<45)moodlet('Fãs acolheram o desabafo',8);else S.hype=cl(S.hype+3)}},
 show:{n:'Divulgar show marcado',d:'O show vende 6% mais',art:'palco',ok:()=>S.deals.some(d=>d.k==='gig'&&d.st==='sched'&&!d.g.promo),t:()=>{const d=S.deals.find(x=>x.k==='gig'&&x.st==='sched'&&!x.g.promo);d.g.promo=1;return `${d.g.city}, ${dShort(d.D)}! Ingressos à venda. Bora?`},f:()=>{S.hype=cl(S.hype+3)}}};
function iagoPostSheet(){
 const done=(S.lastIP||0)===S.D;
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Perfil do Iago · @iago</div><h2>O que o Iago vai postar?</h2><p>${done?'O Iago já postou hoje. Amanhã tem mais.':'Um post por dia. Cada tipo mexe diferente no jogo.'}</p><div class="list">${Object.keys(IPOST).map(k=>{const v=IPOST[k],ok=!v.ok||v.ok();return `<button class="row press" data-x="ipost:${k}" ${done||!ok?'disabled':''}><div class="tx"><b>${v.n}</b><small>${ok?v.d:'Indisponível agora'}</small></div></button>`}).join('')}</div><div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function iagoPost(k){const v=IPOST[k];if(!v||(S.lastIP||0)===S.D||(v.ok&&!v.ok()))return;S.lastIP=S.D;const t=v.t();v.f();
 let poll=null;if(v.poll){const o=S.tracks.filter(x=>x.out).slice(-3).map(x=>x.t);const L=o.length>=2?o:['Música nova','Cover surpresa','Acústico'];let rem=100;poll=L.map((x,i)=>{const val=i===L.length-1?rem:Math.round(rnd(15,rem-15*(L.length-i-1)));rem-=val;return[x,val]})}
 const p=postIago(t,v.art,{poll,vid:v.vid});$('sheet').classList.remove('on');
 setTimeout(()=>{for(let i=0;i<2;i++)mkPost('fan',{t:pick(['O Iago postou!!! Corre','Esse post do Iago me ganhou','Comentei e ele curtiu, tô passando mal','Que fofo esse post'])});render()},300);
 toast('Post publicado',`${num(p.l)} curtidas na primeira hora`,'trend');achCheck();save();render()}
const CMT={fan:['Que lindo!','Te amo, Iago','Melhor artista do Pará','Vem pra minha cidade!','Chorei','Já salvei','Hino'],hater:['Concordo, muito superestimado','Para de hate, gente','Fã do Iago vai surtar kkkk','Respeita o menino','Melhor que muito famoso aí'],press:['Merecido demais','Notícia boa demais','Fonte?','Orgulho de Marabá'],meme:['KKKKKKKK','Me sentindo atacada','Real demais','Marca o Iago'],local:['Orgulho da Folha 28!','Marabá no mapa','Eu conheço a família dele'],club:['Eu vou!','Contem comigo','Que organização linda'],celeb:['Que parceria!','Os dois juntos seria demais','Feat quando?'],iago:['Te amo!!!','Lindo demais','Que orgulho','Primeira!','Manda música nova','Marabá te ama']};
const RPL={fan:[['Obrigado pelo carinho! — equipe Iago',{fans:1}],['Te esperamos no próximo show!',{hype:0.5}]],hater:[['Respeitamos sua opinião. Seguimos trabalhando.',{rep:1}],['Obrigado pela audiência ;)',{hype:3,rep:-1}],['Bloquear e silenciar haters por 7 dias',{block:1}]],press:[['Obrigado pela matéria!',{rep:0.5}],['Corrigindo: essa informação não procede',{rep:1,hype:1}]],meme:[['KKKKKK o Iago viu e riu muito',{hype:2}]],local:[['Marabá é tudo pra gente!',{fans:1}]],club:[['Vocês são incríveis! Obrigado, Iagonautas',{fans:1,mood:2}]],celeb:[['Obrigado pelo carinho! Bora fazer algo juntos?',{rel:3}]],iago:[['Obrigado, família! — Anthony',{mood:1}]]};
function ensureCms(p){if(p.cms)return;const pool=CMT[p.k]||CMT.fan;p.cms=Array.from({length:3+Math.floor(Math.random()*3)},()=>{const n=pick(FN);return{a:n,h:fh(n),t:pick(pool),l:Math.round(p.l*rnd(0.005,0.05))}})}
function postSheet(id){const p=S.feed.find(x=>x.id===id);if(!p)return;ensureCms(p);
 $('sbox').innerHTML=`<div class="grab"></div>${postHTML(p,true)}<div class="sec" style="font-size:13px;margin:12px 0 6px">Comentários</div><div class="list">${p.cms.map(c=>`<div class="cmt"><b>${esc(c.a)}</b> <small>${esc(c.h)}</small><p>${esc(c.t)}</p><small>${ic('heart')}${num(c.l)}</small></div>`).join('')}</div>
 ${p.replied?'<p class="hint" style="margin-top:10px">Você já respondeu este post.</p>':`<div class="sec" style="font-size:13px;margin:12px 0 6px">Responder como equipe do Iago</div><div class="ch" style="margin-top:0">${(RPL[p.k]||RPL.fan).map((r,i)=>`<button class="btn g press" data-x="frp:${p.id}:${i}">${esc(r[0])}</button>`).join('')}</div><form class="compose" id="fcform"><input id="fctext" maxlength="200" placeholder="Escrever um comentário…" aria-label="Comentário"><button type="submit" aria-label="Enviar">${ic('send')}</button></form>`}
 <div class="ch"><button class="btn g press" data-x="close">Fechar</button></div>`;sheetCb=null;$('sheet').classList.add('on');
 const f=$('fcform');if(f)f.onsubmit=e=>{e.preventDefault();const v=$('fctext').value.trim();if(!v)return;p.cms.push({a:'Equipe Iago',h:'@anthony.oficial',t:v.slice(0,200),l:0,me:1});p.replied=1;p.cm++;if(p.k==='hater')S.hype=cl(S.hype+1);else S.hype=cl(S.hype+0.5);save();postSheet(p.id)}}
function replyPost(id,i){const p=S.feed.find(x=>x.id===id);if(!p||p.replied)return;const r=(RPL[p.k]||RPL.fan)[i];if(!r)return;const fx=r[1];p.replied=1;ensureCms(p);
 if(fx.block){S.blockUntil=S.D+7;toast('Haters silenciados','Por 7 dias o Iago não vê ataques','trend')}else{p.cms.push({a:'Equipe Iago',h:'@anthony.oficial',t:r[0],l:Math.round(p.l*0.1),me:1});p.cm++}
 if(fx.fans)addF(S.fans*0.002*fx.fans+3);if(fx.hype)S.hype=cl(S.hype+fx.hype);if(fx.rep)S.rep=cl(S.rep+fx.rep);if(fx.mood)S.mood=cl(S.mood+fx.mood);
 if(fx.rel){const c=allCT().find(c=>c.n===p.a);if(c)S.rel[c.id]=cl((S.rel[c.id]||0)+fx.rel)}
 save();postSheet(id)}
const ago=D=>{const a=S.D-D;return a<=0?'hoje':a===1?'ontem':`há ${a} dias`};
function postHTML(p,full){const ver=VERIF.has(p.h),avc=p.k==='iago'?'var(--pink)':p.k==='hater'?'var(--s3)':p.k==='press'?'var(--gold)':p.k==='meme'?'#7c8cff':p.k==='local'?'#20c9b5':p.k==='club'?'#ff9ad0':p.k==='celeb'?'#ffb84d':'#ff5a7a';
 return `<article class="post${p.k==='iago'?' mine':''}"><header><div class="av" style="background:${avc}">${esc((p.a||'?')[0])}</div><div style="min-width:0"><b>${esc(p.a)}${ver?` <span class="vf" aria-label="verificado">${ic('star')}</span>`:''}</b><br><small style="color:var(--mut)">${esc(p.h)} · ${ago(p.D)}</small></div></header>
 <p style="white-space:pre-line">${esc(p.t)}</p>${p.art?`<div class="pimg">${art(p.art,70)}${p.vid?`<span class="play">${num(p.v||0)} views</span>`:''}</div>`:p.vid?`<div class="pimg">${art('palco',70)}<span class="play">${num(p.v||0)} views</span></div>`:''}
 ${p.poll?`<div class="poll">${p.poll.map(o=>`<div><span style="width:${o[1]}%"></span><b>${esc(o[0])}</b><em>${o[1]}%</em></div>`).join('')}</div>`:''}
 ${p.tags&&p.tags.length?`<p class="tags">${p.tags.map(esc).join(' ')}</p>`:''}
 <footer><button class="press${p.liked?' on':''}" data-x="fl:${p.id}" aria-label="Curtir">${ic('heart')}${num(p.l)}</button><button class="press" data-x="fc:${p.id}" aria-label="Comentar">${ic('msg')}${num(p.cm||0)}</button><button class="press${p.repo?' on':''}" data-x="fr:${p.id}" aria-label="Repostar">${ic('fwd')}${num(p.rp||0)}</button></footer></article>`}
function trendingTags(){const c={};S.feed.filter(p=>S.D-p.D<=4).forEach(p=>(p.tags||[]).forEach(t=>c[t]=(c[t]||0)+p.l+50));return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6)}
async function aiFeed(){
 const prompt=`${WORLD}\n\n${ctx()}\n\nEscreva 5 publicações curtas de rede social (estilo X/Instagram) que estariam circulando HOJE sobre o Iago, reagindo ao que aconteceu recentemente. Varie: fãs, um hater, imprensa de fofoca, uma página de memes, uma página de Marabá. Autores fictícios, nunca pessoas reais.\nResponda SOMENTE com JSON: {"posts":[{"author":"nome","handle":"@arroba","type":"fan|hater|press|meme|local|club","text":"até 200 caracteres","tags":["#Iago"]}]}`;
 let o=null;try{o=await AI.json(prompt,{modelTier:'quick',cache:false})}catch(e){}
 if(!o||!Array.isArray(o.posts))return;
 o.posts.slice(0,6).forEach(x=>{if(!x||typeof x.text!=='string')return;const k=TPL[x.type]?x.type:'fan';mkPost(k,{a:String(x.author||'Fã').slice(0,30),h:String(x.handle||'').slice(0,30)||undefined,t:x.text.slice(0,220),tags:Array.isArray(x.tags)?x.tags.slice(0,4).map(t=>String(t).slice(0,30)):undefined})});
 save();if(ui.app==='feed')render();else renderHome();
}

/* ---------- EVENTOS ROTEIRIZADOS ---------- */
function evVidal(){setTimeout(()=>sheet({who:'Marcos Vidal',t:'A proposta',x:'R$ 15.000 agora para ele agenciar o Iago. Você vira "assistente".',ch:[{l:'Aceitar o dinheiro (relação −35)',f:()=>{earn('outros',15000);S.bond=cl(S.bond-35);moodlet('Sentiu-se vendido pelo irmão',-20,-2,3)}},{l:'"Meu irmão não está à venda" (relação +10)',f:()=>{S.bond=cl(S.bond+10);S.rep=cl(S.rep+2)}}]}),50)}
function evLabel(){setTimeout(()=>sheet({who:'Nova Records',t:'Contrato com gravadora',x:'Adiantamento de R$ 150.000 e streams em dobro. O Iago passa a ficar com 35% dos royalties.',ch:[{l:'Assinar',f:()=>{earn('outros',150000);S.label=true;moodlet('Assinou com uma gravadora',10);note('Contrato assinado com a Nova Records','label');credit('marco','Contrato com a Nova Records','')}},{l:'Seguir independente (reputação +5)',f:()=>{S.rep=cl(S.rep+5);S.flags.indep=1}}]}),50)}
function hiatoEvent(){sheet({who:'Iago',t:'"Mano, eu quero parar"',x:'Depois de anos no topo, o Iago te chama na varanda: quer lançar um último álbum, Memórias Póstumas, e se afastar dos palcos para viver uma vida normal.',ch:[
 {l:'Apoiar e lançar Memórias Póstumas',f:()=>{credit('album','Memórias Póstumas','Álbum de encerramento de ciclo');endGame('Final Memórias Póstumas','O Iago lança Memórias Póstumas e anuncia o hiato. Não promete nunca mais voltar, mas pede que ninguém fique esperando. Você assina o comunicado oficial. O menino de Marabá escolheu ser feliz.')}},
 {l:'Pedir mais uma turnê antes',f:()=>{moodlet('Pediu para adiar a pausa',-20,-2,4);S.bond=cl(S.bond-15);S.flags.hiato=0}}]})}
const EV=[
 {id:'radio',p:.5,c:s=>s.fans>5000,who:'Rádio Itacaiúnas FM',t:'Tiraram a música da programação',x:'A rádio trocou a música do Iago por um hit de outro artista. Ele viu no story do locutor.',ch:[{l:'Mandar mensagem de apoio pro Iago',f:()=>{moodlet('Música tirada da rádio',-4)}},{l:'Ligar pra rádio e reclamar',f:()=>{S.rep=cl(S.rep-3);moodlet('Música tirada da rádio',-8,-1,2)}}]},
 {id:'hater',p:.5,c:s=>s.fans>800,who:'Redes sociais',t:'Hater famoso',x:'Um influenciador disse que o Iago "canta igual robô". O vídeo tem milhares de views.',ch:[{l:'Responder com humor',f:()=>{S.hype=cl(S.hype+12);S.rep=cl(S.rep-4)}},{l:'Ignorar',f:()=>{moodlet('Ataque de um influenciador',-6,-1,2);S.rep=cl(S.rep+2)}}]},
 {id:'pai',p:.4,c:s=>s.D>40&&s.phase<2,who:'Renato',t:'O pai cobrou',x:'"Esse menino largou o estudo por causa de música? E você apoiando?"',ch:[{l:'Pagar um curso pro Iago (−R$ 800)',f:()=>{S.money-=800;S.bond=cl(S.bond+5)}},{l:'Defender o sonho dele',f:()=>{moodlet('Briga em casa por causa da música',-5);S.rel.pai=cl(S.rel.pai-10)}}]},
 {id:'helena',p:.4,c:s=>s.D>60,who:'Helena',t:'"E o nosso casamento?"',x:'A Helena reclama que você só vive para a carreira do Iago. Faz semanas que vocês não saem juntos.',ch:[{l:'Tirar o fim de semana só com ela',f:()=>{S.rel.helena=cl(S.rel.helena+12);S.hype=cl(S.hype-5)}},{l:'Prometer que depois melhora',f:()=>{S.rel.helena=cl(S.rel.helena-12)}}]},
 {id:'victor',p:.3,c:s=>s.D>90&&s.phase<3,who:'Victor',t:'O irmão mais velho duvidou',x:'No churrasco, o Victor diz na frente de todo mundo que o Iago devia arrumar um emprego de verdade.',ch:[{l:'Defender o Iago na hora',f:()=>{S.bond=cl(S.bond+6);S.rel.victor=cl(S.rel.victor-8)}},{l:'Deixar pra lá',f:()=>{moodlet('O Victor duvidou dele',-8)}}]},
 {id:'roubo',p:.3,c:s=>s.money>3000,who:'Depois do show',t:'Equipamento roubado',x:'Levaram a caixa de som e o microfone do carro.',ch:[{l:'Repor tudo (−R$ 1.200)',f:()=>{S.money-=1200}}]},
 {id:'doente',p:1,c:s=>s.energy<25,who:'Iago',t:'O Iago ficou doente',x:'Febre e garganta inflamada depois de semanas puxadas.',ch:[{l:'Cancelar a agenda (energia cheia, hype cai)',f:()=>{S.energy=100;S.hype=cl(S.hype*0.6)}},{l:'Seguir mesmo assim',f:()=>{S.bond=cl(S.bond-10);moodlet('Cantou doente',-10)}}]},
 {id:'briga',p:1,c:s=>s.bond<40,who:'Iago',t:'Briga de irmãos',x:'"Você só pensa em número. Eu sou seu irmão ou seu produto?"',ch:[{l:'Pedir desculpas e dar folga',f:()=>{S.bond=cl(S.bond+12);S.energy=cl(S.energy+30);S.hype=cl(S.hype-5)}},{l:'Insistir no plano',f:()=>{S.bond=cl(S.bond-10);moodlet('Brigou com o irmão',-10)}}]},
 {id:'fanart',p:.4,c:s=>s.fans>2000,who:'Fã-clube',t:'Presente dos fãs',x:'O fã-clube mandou um quadro com a primeira foto do Iago no barzinho da Marabá Pioneira.',ch:[{l:'Mostrar pro Iago',f:()=>{moodlet('Ganhou presente dos fãs',10)}}]},
 {id:'cancel',p:.3,c:s=>s.phase>=1,who:'Produção',t:'Show cancelado',x:'A casa de show cancelou em cima da hora por causa da chuva.',ch:[{l:'Fazer uma live no lugar',f:()=>{S.hype=cl(S.hype+8)}},{l:'Aceitar',f:()=>{moodlet('Show cancelado',-5)}}]}];
function pickEvent(force){
 const ok=EV.filter(e=>e.c(S)&&(force||Math.random()<e.p));if(!ok.length)return null;
 const e=pick(ok);return{who:e.who,t:e.t,x:e.x,ch:e.ch.map(c=>({l:c.l,f:()=>{c.f();log(`${e.t}: ${c.l}`)}}))};
}
function endGame(t,x){
 S.over=true;S.ended=t;save();
 setTimeout(()=>sheet({who:'Fim de jogo',t,x:x+`<br><br>${num(S.fans)} fãs · ${money(S.money)} · ${S.albums.length} álbuns · ${S.grammys} Grammys · ${Object.keys(S.ach).length} conquistas`,ch:[{l:'Ver a carreira',f:()=>{ui.app='career'}},{l:'Jogar de novo',f:()=>{S=fresh();unlocks();save();intro()}}]}),60);
}
function ending(){
 if(S.over)return true;let e=null;
 if(S.bond<=0)e=['Final Estrela Solitária','O Iago contratou outro empresário. Ele segue cantando, mas sem você na lateral do palco.'];
 else if(S.money<-5000)e=['Final Falência','As dívidas passaram do limite. O sonho vai ter que esperar.'];
 else if(S.zero>=4)e=['Final Desistência','Sem energia e sem ânimo há semanas, o Iago decidiu parar. "Eu só queria cantar, mano."'];
 else if(age()>=47)e=['32 anos de carreira','Do quarto na Folha 28 até o mundo. O Iago se despede dos palcos depois de 32 anos de carreira.'];
 if(!e)return false;endGame(e[0],e[1]);return true;
}

/* ---------- UI ---------- */
const $=id=>document.getElementById(id);
let sheetCb=null;
function sheet(m){
 const x=m.raw?esc(m.x):m.x;
 $('sbox').innerHTML=`${m.art?'<div class="art">'+art(m.art)+'</div>':'<div class="grab"></div>'}<div class="who">${m.ai?'<span class="ai">'+ic('spark')+'Imprevisto</span> · ':''}${esc(m.who)}</div><h2>${esc(m.t)}</h2><p>${x}</p><div class="ch">${m.ch.map((c,i)=>`<button class="btn press${i?' g':''}" data-x="ch:${i}">${esc(c.l)}</button>`).join('')}</div>`;
 sheetCb=m.ch;$('sheet').classList.add('on');
}
let tt;const TQ=[];let tbusy=false;
function toast(t,sub,icn,act){TQ.push({t,sub,icn,act});if(TQ.length>6)TQ.splice(0,TQ.length-6);if(!tbusy)nextToast()}
function nextToast(){const m=TQ.shift(),el=$('toast');if(!m){tbusy=false;return}tbusy=true;
 const c=m.av?ctById(m.av):null;
 el.innerHTML=`<div class="ti"${c?` style="background:${c.c}"`:''}>${c?esc(c.n.split(' ').map(x=>x[0]).join('').slice(0,2)):ic(m.icn||'bell')}</div><div style="min-width:0;flex:1"><b>${esc(m.t)}</b><small style="color:var(--mut);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.sub||'')}</small></div>`;
 if(m.act){el.dataset.x=m.act;el.classList.add('tap')}else{el.removeAttribute('data-x');el.classList.remove('tap')}
 el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{el.classList.remove('on');setTimeout(nextToast,380)},m.act?4300:3000)}
function msgToast(cid,t){const c=ctById(cid);if(!c)return;TQ.push({t:c.n,sub:t,av:cid,act:'openchat:'+cid});if(TQ.length>6)TQ.splice(0,TQ.length-6);if(!tbusy)nextToast()}
function flushInbox(){const ib=ui.inbox.splice(0);if(!ib.length)return;
 if(ib.length<=2)ib.forEach(m=>msgToast(m.cid,m.t));
 else{const last=ib[ib.length-1],names=[...new Set(ib.map(m=>ctById(m.cid)?.n).filter(Boolean))];toast(`${ib.length} mensagens novas`,names.slice(0,4).join(', '),'msg','open:msg');msgToast(last.cid,last.t)}}
function stageSVG(){
 const p=S.phase,h=S.hype;let g='';
 if(p===0){
  g+=`<rect width="320" height="200" fill="#241a33"/><rect y="146" width="320" height="54" fill="#33243a"/>
  <rect x="214" y="36" width="72" height="58" rx="5" fill="#0e1a3a" stroke="#4d3d62" stroke-width="5"/><circle cx="266" cy="52" r="6" fill="#f7f1c8"/>
  <rect x="18" y="118" width="112" height="36" rx="9" fill="#5a3a6a"/><rect x="18" y="108" width="38" height="17" rx="7" fill="#e8d9f0"/>
  <path d="M160 40 L124 156 L196 156Z" fill="#ffc93c" opacity=".13"/><rect x="154" y="28" width="12" height="13" rx="2" fill="#ffc93c"/>`;
 }else{
  g+=`<rect width="320" height="200" fill="${['','#1a0f2a','#140a26','#0c0820','#06041a'][p]}"/>`;
  if(p>=3)for(let i=0;i<34;i++)g+=`<circle cx="${(i*53)%320}" cy="${(i*29)%70+4}" r="${i%3?0.8:1.4}" fill="#fff" opacity=".6"/>`;
  if(p>=4)g+=`<path d="M0 80 Q160 26 320 80 L320 124 L0 124Z" fill="#241536"/>`;
  const B=p+1;for(let i=0;i<B;i++){const x=(i+0.5)*320/B;g+=`<path d="M${x} 0 L${130+i*60/Math.max(1,B-1)} 128 L${160+i*4} 128Z" fill="${i%2?'#ff3d7f':'#ffc93c'}" opacity="${0.1+h/600}"/>`}
  g+=`<rect x="64" y="120" width="192" height="18" fill="#3a2a4a"/><rect x="64" y="120" width="192" height="3" fill="#ffc93c" opacity=".6"/>`;
  const rows=Math.min(5,p+1),per=[0,8,14,20,26][p];
  for(let r=0;r<rows;r++)for(let i=0;i<per+r*2;i++){const x=(i+0.5)*320/(per+r*2)+(r%2)*6,y=150+r*10;g+=`<circle cx="${x}" cy="${y}" r="${5.5-r*0.4}" fill="hsl(${(i*37+r*50)%360} 40% ${20+r*4}%)"/>`;if((i+r)%5===0&&h>30)g+=`<rect x="${x-1}" y="${y-13}" width="2" height="8" fill="#fff" opacity=".7"/>`}
 }
 const fy=p===0?106:80,sad=S.mood<35;
 g+=`<g transform="translate(160 ${fy})"><ellipse cy="42" rx="17" ry="3" fill="#000" opacity=".4"/><rect x="-9" y="6" width="18" height="27" rx="7" fill="#ff3d7f"/><rect x="-8" y="31" width="7" height="12" rx="2" fill="#2b2140"/><rect x="1" y="31" width="7" height="12" rx="2" fill="#2b2140"/><g transform="${sad?'rotate(12) translate(2 2)':''}"><circle cy="-2" r="8" fill="#c98b62"/><path d="M-8 -4 Q0 -14 8 -4 L8 -6 Q0 -16 -8 -6Z" fill="#1d1420"/></g>${sad?'':'<rect x="7" y="-2" width="3" height="14" rx="1" fill="#ddd" transform="rotate(25 8 5)"/><circle cx="11" cy="-3" r="3" fill="#888"/>'}</g>`;
 return g;
}
const badgeFor=id=>{
 if(id==='msg')return Object.values(S.unread).reduce((a,b)=>a+b,0);
 if(id==='notif')return S.notes.filter(n=>!n.r).length;
 if(id==='invites')return S.inv.length;
 if(id==='feed')return Math.min(99,S.feed.filter(p=>p.id>(S.fseen||0)&&p.k!=='iago').length);
 if(id==='mail')return S.mail.filter(m=>!m.r).length;
 if(id==='deals')return S.deals.filter(d=>d.st==='open'||d.st==='rec'||(d.st==='sched'&&d.D-S.D<=2)).length;
 if(id==='iago')return S.mood<35?1:0;
 return 0};
function renderHome(){
 const ph=PH[S.phase],nx=PH[S.phase+1];
 $('sbDate').textContent=dTxt(S.D);
 $('sbMoney').textContent=money(S.money);$('sbMoney').className=S.money<0?'neg':'';
 const L=S.last;
 $('home').innerHTML=`
 <div class="hero"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="O palco do Iago">${stageSVG()}</svg>
  <div class="top"><span class="chip">Fase ${S.phase+1} · ${ph.n}</span><span class="chip">${S.phase<=1?'Marabá':S.phase===2?'Turnê pelo Brasil':'Mundo'} · ${S.phase<=1&&dateOf(S.D).m<=4?'chuva':'sol'}</span></div>
  <div class="bot"><div><h1>Iago</h1><span class="chip" style="background:none;padding:0;color:${moodCol(S.mood)}">${age()} anos · ${moodLabel(S.mood)}</span></div>
  <div class="fans">fãs<b>${num(S.fans)}</b>${L?`<span class="${L.fans>=0?'pos':'neg'}">+${num(L.fans)} na semana</span>`:''}</div></div></div>
 <div class="qs">
  <div class="q"><small>${ic(moodIc(S.mood))}Humor</small><b>${Math.round(S.mood)}</b><div class="meter"><i style="background:${moodCol(S.mood)};transform:scaleX(${S.mood/100})"></i></div></div>
  <div class="q"><small>${ic('zap')}Energia</small><b>${Math.round(S.energy)}</b><div class="meter"><i style="background:var(--gold);transform:scaleX(${S.energy/100})"></i></div></div>
  <div class="q"><small>${ic('star')}${nx?'Próxima fase':'Lenda'}</small><b>${nx?num(nx.min):'Topo'}</b><div class="meter"><i style="background:var(--pink);transform:scaleX(${nx?cl((S.fans-ph.min)/(nx.min-ph.min),0,1):1})"></i></div></div>
 </div>
 <div class="goals"><b>Objetivos</b>${activeGoals().map(g=>{const p=cl(g.p(S),0,1);return `<div class="goal"><div><span>${g.t}</span><small>${g.d}</small></div><div class="meter"><i style="transform:scaleX(${p})"></i></div></div>`}).join('')||'<small>Todos concluídos. Lenda.</small>'}</div>
 ${actFx().length?`<div class="now"><b>Acontecendo agora</b>${actFx().map(x=>`<span>${esc(x.t)}<em>${x.until-S.D}d</em></span>`).join('')}</div>`:''}
 <div class="grid">${APPS.filter(a=>S.apps[a.id]).map(a=>{const bd=badgeFor(a.id),nw=a.f>0&&S.D-S.apps[a.id]<10;
  return `<button class="app press${nw?' fresh':''}" data-x="open:${a.id}"><div class="ic" style="background:${a.c}">${ic(a.ic)}</div><span>${a.n}</span>${bd?`<i class="badge">${bd>99?'99+':bd}</i>`:nw?'<i class="badge new">novo</i>':''}</button>`}).join('')}</div>`;
}
const T={};
T.agenda=()=>{const cost=S.plan.reduce((s,id)=>s+ACTS[id].e,0),after=Math.round(cl(S.energy-cost+10));
 return `<button class="btn press bigbtn" data-x="book">${ic('star')}Marcar show em qualquer lugar do mundo</button><p class="hint">Escolha até 3 atividades da semana. Elas acontecem na terça, quinta e sábado, na ordem escolhida. Energia prevista no fim da semana: <b class="${after<15?'neg':''}">${after}</b>. Shows: ${PH[S.phase].venue}, até ${num(PH[S.phase].cap)} pessoas.${S.mood<25?' <b class="neg">Com o humor baixo, o Iago pode se recusar a trabalhar.</b>':''}</p>
 <div class="card" style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap">${['Ter','Qui','Sáb'].map((d,i)=>`<span class="chip" style="background:var(--s2)">${d}: ${S.plan[i]?ACTS[S.plan[i]].n:'livre'}</span>`).join('')}</div>
 <div class="acts">${Object.keys(ACTS).map(id=>{const a=ACTS[id],on=S.plan.includes(id),ok=can(id);return`<button class="act press" data-x="act:${id}" aria-pressed="${on}" ${!ok&&!on?'disabled':''}><b>${a.n}</b><small>${a.e>0?'−'+a.e:'+'+(-a.e)} energia · ${a.d}</small></button>`}).join('')}</div>`};
T.iago=()=>{const B=[['Humor',S.mood,moodCol(S.mood)],['Energia',S.energy,'var(--gold)'],['Relação',S.bond,'var(--ok)'],['Hype',S.hype,'var(--pink)'],['Reputação',S.rep,'var(--blue)'],['Inglês',S.en,'var(--blue)'],['Vocal',S.vocal,'var(--pink)'],['Composição',S.comp,'var(--pink)'],['Palco',S.stage,'var(--pink)']];
 return `<div class="card" style="display:flex;gap:14px;align-items:center"><div class="av" style="width:64px;height:64px;background:${moodCol(S.mood)};color:#111">${ic(moodIc(S.mood))}</div><div><h2 style="font-size:24px">Iago, ${age()} anos</h2><small style="color:var(--mut)">Está ${moodLabel(S.mood).toLowerCase()} · ${Math.round(mm()*100)}% de rendimento${S.known.cat&&S.cat.st>0?' · Cat: '+CAT_ST[S.cat.st].toLowerCase():''}</small></div></div>
 <div class="sec">Atributos</div><div class="card">${B.map(b=>`<div class="stat"><span>${b[0]}</span><div class="meter"><i style="background:${b[2]};transform:scaleX(${cl(b[1])/100})"></i></div><b>${Math.round(cl(b[1]))}</b></div>`).join('')}</div>
 <div class="sec">O que mexeu com o humor</div><div class="card">${S.mls.length?S.mls.map(m=>`<div class="ml"><span>${esc(m.t)}</span><b class="${m.now>=0?'pos':'neg'}">${m.now>=0?'+':''}${m.now}${m.w>0?` · ${m.v>0?'+':''}${m.v}/sem por ${m.w} sem`:''}</b></div>`).join(''):'<p class="hint" style="margin:0">Nada marcante nas últimas semanas.</p>'}</div>
 <div class="sec">Como levantar o humor</div><p class="hint">Converse com ele em Mensagens (pode escrever o que quiser), leve para comer em Lugares, marque Descansar ou Rolê de irmãos, chame a família. O humor mexe na qualidade das músicas, no público dos shows e no quanto ele evolui.</p>`};
T.msg=()=>{
 if(ui.cid){const c=ctById(ui.cid),th=S.th[c.id]||[];let lw=0;
  const its=intents(c);
  return `<div class="thread">${th.slice(-40).map((m,i,a)=>{const dd=Math.floor(m.D/7);const wk=dd!==lw?`<div class="wk">${dShort(m.D)}</div>`:'';lw=dd;const isNew=i>=a.length-ui.newMsg;return wk+`<div class="bub ${m.f==='m'?'me':'them'}${isNew?' new':''}${m.att?' att':''}">${m.att?`<span class="attic">${ic(m.att.k==='song'?'mic':m.att.k==='report'?'chart':'clip')}</span>`:''}${esc(m.t)}${m.fx?`<small style="display:block;opacity:.7;font-size:11px;margin-top:3px">${esc(m.fx)}</small>`:''}</div>`}).join('')||'<p class="hint">Nenhuma mensagem ainda.</p>'}${ui.typing===c.id?'<div class="typing" aria-label="digitando"><i></i><i></i><i></i></div>':''}</div>
  <div class="replies">${its.map((it,i)=>{const cd=(S.cd[c.id+':'+it.l]||0)-S.D;return `<button class="press" data-x="send:${c.id}:${i}" ${!it.ok||cd>0?'disabled':''}>${esc(it.l)}${cd>0?`<small>de novo em ${cd} dias</small>`:''}</button>`}).join('')}</div>
  ${AI?`<form class="compose" id="compose"><button type="button" class="plus press" data-x="attach:${c.id}" aria-label="Anexar">${ic('plus')}</button><input id="ctext" maxlength="300" autocomplete="off" placeholder="Escreva para ${esc(c.n.split(' ')[0])}…" aria-label="Mensagem" ${ui.typing?'disabled':''}><button type="submit" aria-label="Enviar" ${ui.typing?'disabled':''}>${ic('send')}</button></form>`:`<div class="compose"><button type="button" class="plus press" data-x="attach:${c.id}" aria-label="Anexar">${ic('plus')}</button><p class="hint" style="margin:0;align-self:center">Anexe músicas, relatórios e propostas. Texto livre precisa da IA ligada.</p></div>`}`}
 const known=allCT().filter(c=>S.known[c.id]),locked=[];
 known.sort((a,b)=>(S.unread[b.id]||0)-(S.unread[a.id]||0));
 return `<div class="list">${known.map(c=>{const th=S.th[c.id]||[],last=th[th.length-1],u=S.unread[c.id]||0;return `<button class="row press" data-x="chat:${c.id}"><div class="av" style="background:${c.c}">${c.n.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div class="tx"><b>${c.n}</b><small>${last?(last.f==='m'?'Você: ':'')+esc(last.t):c.r}</small></div>${u?'<i class="dot"></i>':''}</button>`}).join('')}</div>
 ${locked.length?`<div class="sec">Ainda não tem o contato</div><div class="list">${locked.map(c=>`<div class="row" style="opacity:.5"><div class="av" style="background:var(--s3)">${ic('lock')}</div><div class="tx"><b>${c.n}</b><small>${c.r} · libera com ${num(c.f)} fãs${c.k==='star'?' ou conhecendo em Lugares':''}</small></div></div>`).join('')}</div>`:''}`};
T.notif=()=>`<div class="list">${S.notes.map(n=>`<button class="row press" data-x="${n.app&&S.apps[n.app]?'open:'+n.app:'noop'}">${n.r?'':'<i class="dot"></i>'}<div class="tx"><b>${esc(n.t)}</b><small>${dShort(n.D)}${n.d?' · '+esc(n.d):''}</small></div></button>`).join('')||'<p class="hint">Sem alertas por enquanto.</p>'}</div>
 <div class="sec">Diário da carreira</div><div class="card">${S.log.slice(0,30).map(l=>`<p style="margin:0;padding:7px 0;border-bottom:1px solid var(--s2);font-size:13px">${l.t}</p>`).join('')||'<p class="hint" style="margin:0">Avance os primeiros dias.</p>'}</div>`;
T.studio=()=>{const loose=S.tracks.filter(t=>!t.alb);
 return `<p class="hint">Grave e lance direto aqui ou pela Agenda. Feats combinados nas conversas aparecem no topo. Humor alto na gravação deixa a faixa melhor.${S.studio?' Home studio ativo.':''}</p>
 ${S.trend?`<div class="now" style="margin:0 0 10px"><b>Em alta nas plataformas</b><span>${esc(S.trend.g)}<em>${S.trend.until-S.D}d</em></span></div>`:''}<div class="bt2" style="margin-bottom:12px"><button class="btn press" style="flex:1" data-x="compose">Iago compõe</button><button class="btn press" style="flex:1;background:var(--gold);color:#2a1c00" data-x="lyric">Escrever uma letra</button></div>
 <div class="card" style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><div class="tx" style="flex:1"><b>Lançar um EP</b><small style="color:var(--mut);display:block">3 a 5 faixas fora de álbum · R$ 2.500</small></div><button class="btn press" data-x="ep" ${loose.length<3||S.money<2500?'disabled':''}>${Math.min(loose.length,3)}/3</button></div>
 <div class="card" style="display:flex;align-items:center;gap:12px"><div class="tx" style="flex:1"><b>Lançar um álbum</b><small style="color:var(--mut);display:block">Junta até 12 faixas fora de álbum (precisa de 6) · R$ 5.000</small></div><button class="btn press" data-x="album" ${loose.length<6||S.money<5000?'disabled':''}>${loose.length}/6</button></div>
 ${featRows()}
 <div class="sec">Composições prontas (${S.songs.length})</div><div class="list">${S.songs.map((s,i)=>`<div class="row"><div class="av" style="background:var(--s3)">${ic('mic')}</div><div class="tx"><b>${esc(s.t)}</b><small>${s.au?'Letra de Anthony · ':''}${esc(s.g||'Pop')}${s.tema&&s.tema!=='Autoral'?' · '+esc(s.tema):''}${s.lang==='en'?' · em inglês':''} · composição ${Math.round(s.c)}${S.trend&&s.g===S.trend.g?' · em alta':''}</small></div><div class="bt2">${s.lyr?`<button class="btn g press" data-x="lyrs:${i}">Letra</button>`:''}<button class="btn press" data-x="recsheet:${i}" ${S.money<300?'disabled':''}>Gravar</button></div></div>`).join('')||'<p class="hint">Nenhuma. Marque Compor na Agenda.</p>'}</div>
 <div class="sec">Faixas</div><div class="list">${S.tracks.map((t,i)=>[t,i]).reverse().slice(0,40).map(([t,i])=>`<div class="row"><div class="av" style="background:${t.out?'var(--ok)':'var(--s3)'};color:#111">${t.Q}</div><div class="tx"><b>${esc(t.t)}</b><small>${t.g?esc(t.g)+' · ':''}${t.alb?esc(t.alb)+' · ':''}${t.out?`${num(t.tot)} streams · ${t.s>0?num(t.s)+'/sem':'fora das paradas'}`:'Gravada, ainda não lançada'}</small></div>${t.out?`<div class="bt2">${t.lyr?`<button class="btn g press" data-x="lyrt:${i}">Letra</button>`:''}<button class="btn g press" data-x="versheet:${i}">Versões</button><button class="btn g press" data-x="sendsong:${i}" aria-label="Enviar">${ic('send')}</button></div>`:`<button class="btn press" data-x="rel:${i}">Lançar</button>`}</div>`).join('')||'<p class="hint">Nenhuma faixa gravada.</p>'}</div>`};
function featRows(){const F=S.deals.filter(d=>d.k==='feat'&&(d.st==='open'||d.st==='rec'));if(!F.length)return '';
 return `<div class="sec">Feats combinados</div><div class="list">${F.map(d=>{const c=ctById(d.cid);if(d.st==='open')return `<div class="row"><div class="av" style="background:${c.c}">${esc(c.n[0])}</div><div class="tx"><b>${esc(d.t)}</b><small>Combinado · ${d.fee?'cachê '+money(d.fee):'sem cachê'} · expira em ${Math.max(0,d.exp-S.D)} dias</small></div><button class="btn press" data-x="recfeat:${d.id}" ${S.money<d.fee?'disabled':''}>Gravar</button></div>`;
  const i=S.tracks.findIndex(t=>t.deal===d.id);return `<div class="row"><div class="av" style="background:${c.c}">${esc(c.n[0])}</div><div class="tx"><b>${esc(S.tracks[i]?.t||d.t)}</b><small>Gravado · qualidade ${S.tracks[i]?.Q??'?'}</small></div><button class="btn ok press" data-x="rel:${i}">Lançar</button></div>`}).join('')}</div>`}
T.bank=()=>{const L=S.L,lab={shows:'Shows',streams:'Streams',bico:'Bicos',etoile:'Étoile',patrimonio:'Patrimônio',outros:'Outros',equipe:'Equipe',vida:'Custo de vida'};const last=S.tracks.filter(t=>t.out&&t.s>0).pop();
 return `<div class="card"><small style="color:var(--mut)">Saldo</small><h2 style="font-size:34px" class="${S.money<0?'neg':''}">${money(S.money)}</h2><small style="color:var(--mut)">Abaixo de −R$ 5.000 é falência</small></div>
 <div class="sec">Esta semana</div><div class="card">${Object.keys(lab).filter(k=>L[k]).map(k=>`<div class="ml"><span>${lab[k]}</span><b class="${L[k]>=0?'pos':'neg'}">${L[k]>=0?'+':''}${money(L[k])}</b></div>`).join('')||'<p class="hint" style="margin:0">Sem movimento ainda.</p>'}</div>
 <div class="sec">Investimentos</div><div class="list">
 <div class="row"><div class="tx"><b>Home studio</b><small>R$ 2.500 · +12 de qualidade em toda gravação</small></div><button class="btn press" data-x="buy:studio" ${S.studio||S.money<2500?'disabled':''}>${S.studio?'Comprado':'Comprar'}</button></div>
 <div class="row"><div class="tx"><b>Anúncio pago</b><small>R$ 600 · hype +15 e novos fãs</small></div><button class="btn press" data-x="buy:ads" ${S.money<600?'disabled':''}>Investir</button></div>
 <div class="row"><div class="tx"><b>Videoclipe</b><small>R$ 8.000 · ${last?`streams de "${esc(last.t)}" ×1,6`:'precisa de um single tocando'}</small></div><button class="btn press" data-x="buy:clip" ${!last||S.money<8000?'disabled':''}>Produzir</button></div>
 ${S.flags.etoile?`<div class="row"><div class="tx"><b>Étoile</b><small>Grife com a Carla · ${money(S.etoile)}/semana</small></div></div>`:''}</div>`};
T.career=()=>{const C=S.credits.slice().reverse();const n=k=>S.credits.filter(c=>c.k===k).length;
 return `<div class="qs" style="margin-top:0"><div class="q"><small>Álbuns</small><b>${S.albums.length}</b></div><div class="q"><small>Papéis</small><b>${n('role')}</b></div><div class="q"><small>Grammys</small><b>${S.grammys}</b></div></div>
 <div class="card" style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><div class="tx" style="flex:1"><b>Relatórios</b><small style="color:var(--mut);display:block">Gere um relatório, copie o link ou mande no chat</small></div><button class="btn press" data-x="newrep">Gerar</button></div>
 ${S.reports.length?`<div class="list" style="margin-bottom:14px">${S.reports.slice(0,4).map(r=>`<button class="row press" data-x="viewrep:${r.id}"><div class="av" style="background:var(--blue)">${ic('chart')}</div><div class="tx"><b>Relatório de ${dShort(r.D)}</b><small>${num(r.fans)} fãs · ${num(r.streams)} streams · ${esc(repLink(r))}</small></div></button>`).join('')}</div>`:''}
 <div class="sec">Linha do tempo</div>
 <div class="tl">${C.map(c=>`<div class="it ${c.k}"><b>${esc(c.t)}</b><small>${dShort(c.D)} · ${c.age} anos${c.d?' · '+esc(c.d):''}</small></div>`).join('')||'<p class="hint">A história do Iago começa agora.</p>'}</div>`};
T.deals=()=>{const D=S.deals,row=d=>{const c=ctById(d.cid)||{n:'?',c:'var(--s3)'};const st={open:'Falta gravar no Estúdio',rec:'Gravado, falta lançar',sched:`${dShort(d.D)} · em ${d.D-S.D} dia${d.D-S.D===1?'':'s'}${d.g?` · ${num(gigSales(d))}/${num(d.g.cap)} vendidos · risco ${d.g.risk||'?'}`:''}`,done:d.g&&d.res?d.res:'Concluído',cancel:'Cancelado'}[d.st];
  const act=d.st==='open'?`<button class="btn press" data-x="recfeat:${d.id}" ${S.money<d.fee?'disabled':''}>Gravar</button>`:d.st==='rec'?`<button class="btn ok press" data-x="rel:${S.tracks.findIndex(t=>t.deal===d.id)}">Lançar</button>`:d.st==='sched'?`<button class="btn g press" data-x="dcancel:${d.id}">Cancelar</button>`:'';
  return `<div class="row"><div class="av" style="background:${c.c}">${ic(DK[d.k].ic)}</div><div class="tx"><b>${esc(d.t)}</b><small>${esc(c.n)} · ${st}${d.fee&&d.st!=='done'?' · '+money(d.fee):''}</small></div>${act}</div>`};
 const act=D.filter(d=>['open','rec','sched'].includes(d.st)).sort((a,b)=>(a.D||0)-(b.D||0)),old=D.filter(d=>d.st==='done'||d.st==='cancel').slice(-8).reverse();
 return `<button class="btn press bigbtn" data-x="book">${ic('star')}Marcar show</button><p class="hint">Tudo o que você combina nas conversas aparece aqui. Proponha coisas pelo botão + em qualquer chat.</p><div class="list">${act.map(row).join('')||'<p class="hint">Nenhum compromisso agora.</p>'}</div>${old.length?`<div class="sec">Histórico</div><div class="list" style="opacity:.7">${old.map(row).join('')}</div>`:''}`};
T.mail=()=>`<button class="btn press bigbtn" data-x="prosp">${ic('mail2')}Prospectar novos contatos</button>
 <div class="sec">Caixa de entrada</div><div class="list">${S.mail.slice(0,25).map(m=>{const l=S.leads.find(x=>x.id===m.lid)||{};return `<button class="row press" data-x="mailopen:${m.id}">${m.r?'':'<i class="dot"></i>'}<div class="tx"><b>${m.dir==='out'?'Para: ':''}${esc(l.n||'')} · ${esc(l.co||'')}</b><small>${esc(m.sub)} · ${dShort(m.D)}</small></div></button>`}).join('')||'<p class="hint">Nenhum e-mail ainda. Prospecte contatos e mande propostas.</p>'}</div>
 <div class="sec">Contatos prospectados (${S.leads.length})</div><div class="list">${S.leads.slice(0,40).map(l=>{const act=l.st==='novo'?`<button class="btn press" data-x="lead:${l.id}">Propor</button>`:l.st==='sem resposta'&&!l.fu?`<button class="btn g press" data-x="fu:${l.id}">Cobrar</button>`:'';return `<div class="row"><div class="av" style="background:var(--s3);font-size:12px">N${l.tier}</div><div class="tx"><b>${esc(l.n)} · ${esc(l.co)}</b><small>${SEC[l.sec].n} · ${esc(l.city)} · <span class="${l.st==='fechado'?'pos':l.st==='recusado'?'neg':''}">${l.st}</span>${l.src!=='pesquisa'?' · '+esc(l.src):''}</small></div>${act}</div>`}).join('')||'<p class="hint">Lista vazia.</p>'}</div>`;
function prospSheet(){const P=ui.pr;$('sbox').innerHTML=`<div class="art">${art('celular')}</div><div class="who">Prospecção</div><h2>Quem você quer encontrar?</h2><p>A pesquisa traz 3 contatos novos para a sua lista de e-mail.</p>
 <div class="sec" style="font-size:13px;margin:6px 0">Setor</div><div class="chips"><button class="press${P.sec==='any'?' on':''}" data-x="pr:sec:any">Qualquer</button>${Object.keys(SEC).map(k=>`<button class="press${P.sec===k?' on':''}" data-x="pr:sec:${k}">${SEC[k].n}</button>`).join('')}</div>
 <div class="sec" style="font-size:13px;margin:10px 0 6px">Região</div><div class="chips"><button class="press${P.reg==='any'?' on':''}" data-x="pr:reg:any">Qualquer</button>${Object.keys(REG).map(k=>`<button class="press${P.reg===k?' on':''}" data-x="pr:reg:${k}">${REG[k].n}</button>`).join('')}</div>
 <div class="ch"><button class="btn press" data-x="pr:go">Pesquisar (${money([0,300,800,2000,5000,8000][Math.min(5,S.phase+1)])})</button><button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function leadSheet(id){const l=S.leads.find(x=>x.id===id);if(!l)return;const p=leadP(l);
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">${SEC[l.sec].n} · ${esc(l.city)} · nível ${l.tier}</div><h2>${esc(l.n)}</h2><p>${esc(l.co)}${l.src!=='pesquisa'?' · '+esc(l.src):''}</p>
 <div class="rk ${p>0.5?'baixo':p>0.25?'medio':'alto'}"><b>${Math.round(p*100)}%</b><span>Chance de resposta positiva. ${S.fans<NEED[l.tier-1]?'É um contato grande para o tamanho atual do Iago.':'O Iago já tem tamanho para esse contato.'}${S.trip&&S.trip.until>S.D&&S.trip.city===l.city?' Vocês estão na cidade: bônus de networking.':''}</span></div>
 <p style="font-size:13px;color:var(--mut);margin-top:10px">${esc(mailBody(l,SEC[l.sec].p[0][0]))}</p>
 <div class="ch">${SEC[l.sec].p.map(x=>`<button class="btn press" data-x="mailsend:${l.id}:${x[0]}">${x[1]}</button>`).join('')}<button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
T.travel=()=>`${S.trip&&S.trip.until>S.D?`<div class="card" style="margin-bottom:10px"><b>Em viagem: ${esc(S.trip.city)}</b><small style="color:var(--mut);display:block">Voltam em ${S.trip.until-S.D} dias · networking ativo</small></div>`:''}
 <button class="btn press bigbtn" data-x="trip">${ic('plane')}Planejar viagem</button>
 <div class="sec">Documentos</div><div class="list">${Object.keys(DOCS).filter(k=>!DOCS[k].need||DOCS[k].need()||S.docs[k]).map(k=>{const d=DOCS[k],st=(S.docs[k]&&S.docs[k].st)||'none';return `<div class="row"><div class="av" style="background:${st==='ok'?'var(--ok)':st==='proc'?'var(--gold)':'var(--s3)'};color:#111">${ic('clip')}</div><div class="tx"><b>${d.n}</b><small>${st==='ok'?'Pronto':st==='proc'?`Em andamento · pronto em ${S.docs[k].D-S.D} dias`:`${d.x} · ${d.c?money(d.c):'grátis'} · ${d.d} dias`}</small></div>${st==='none'?`<button class="btn press" data-x="doc:${k}">Tirar</button>`:''}</div>`}).join('')}</div>
 <p class="hint" style="margin-top:10px">Shows fora do Brasil exigem passaporte${age()<18?' e autorização de viagem (o Iago é menor de idade)':''}. Shows nos EUA exigem visto de trabalho.</p>`;
T.assets=()=>{const cats=[...new Set(PROPS.map(p=>p.cat))],cat=ui.pcat||cats[0];return `<p class="hint">Imóveis, veículos e negócios têm custo ou renda toda semana e mexem no jogo. Você tem ${Object.keys(S.own).length} bens.</p><div class="chips" style="margin-bottom:10px">${cats.map(c=>`<button class="press${c===cat?' on':''}" data-x="pcat:${c}">${c}</button>`).join('')}</div><div class="list">${PROPS.filter(p=>p.cat===cat).map(p=>{const own=S.own[p.id];return `<div class="row"><div class="av" style="background:${own?'linear-gradient(140deg,#e2b97a,#a8783a)':'var(--s3)'}">${ic('home')}</div><div class="tx"><b>${p.n}</b><small>${p.d} · ${money(p.c)} · ${p.wk>=0?'+':''}${money(p.wk)}/sem · ${p.fx}</small></div>${own?`<button class="btn g press" data-x="psell:${p.id}">Vender</button>`:`<button class="btn press" data-x="pbuy:${p.id}" ${S.money<p.c?'disabled':''}>Comprar</button>`}</div>`}).join('')}</div>`};
T.feed=()=>{S.fseen=S.uid;S.feed.forEach(p=>{if(!p.id)p.id=S.uid++;if(!p.k)p.k=p.hater?'hater':p.h==='@portalpop'?'press':'fan';if(p.cm==null){p.cm=Math.round((p.l||10)*0.05);p.rp=Math.round((p.l||10)*0.02)}});
 const tab=ui.ftab||'all',L=S.feed.filter(p=>tab==='all'?true:tab==='iago'?p.k==='iago':tab==='news'?['press','local'].includes(p.k):p.k==='hater').slice(0,60),TT=trendingTags();
 return `<div class="card prof"><div class="av" style="width:52px;height:52px;background:var(--pink)">I</div><div style="flex:1;min-width:0"><b>Iago <span class="vf">${ic('star')}</span></b><small>@iago · ${num(S.fans)} seguidores · ${S.feed.filter(p=>p.k==='iago').length} posts</small></div><button class="btn press" data-x="ipsheet">Postar</button></div>
 ${TT.length?`<div class="sec" style="font-size:13px;margin:12px 0 6px">Em alta</div><div class="chips trend">${TT.map(([t,v])=>`<span>${esc(t)}<em>${num(v)}</em></span>`).join('')}</div>`:''}
 <div class="chips" style="margin:12px 0">${[['all','Para você'],['iago','Perfil do Iago'],['news','Notícias'],['hater','Críticas']].map(([k,n])=>`<button class="press${tab===k?' on':''}" data-x="ftab:${k}">${n}</button>`).join('')}</div>
 <div class="list">${L.map(p=>postHTML(p)).join('')||'<p class="hint">Nada por aqui ainda.</p>'}</div>`};
T.settings=()=>`<div class="card"><b>Seu save</b><small style="color:var(--mut);display:block">${dTxt(S.D)} · ${num(S.fans)} fãs · ${money(S.money)} · ${S.albums.length} álbuns · ${S.grammys} Grammys</small></div>
 <div class="list" style="margin-top:10px"><button class="row press" data-x="sexp"><div class="tx"><b>Exportar save</b><small>Copia o progresso inteiro (código JSON) para levar a outro aparelho ou ao sistema novo</small></div></button>
 <button class="row press" data-x="simp"><div class="tx"><b>Importar save</b><small>Cola um save exportado e continua de onde parou</small></div></button>
 <button class="row press" data-x="sreset"><div class="tx"><b>Recomeçar do zero</b><small>Apaga o progresso deste aparelho e da nuvem</small></div></button></div>
 <p class="hint" style="margin-top:12px">O save também fica guardado na sua conta e é recuperado sozinho quando você abre o jogo.</p>`;
function exportSave(){const txt=JSON.stringify(S);
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Exportar save</div><h2>Código do seu save</h2><p>${num(txt.length)} caracteres. Copie e guarde num arquivo .json.</p><textarea class="field" id="sxt" style="min-height:220px;padding:12px;font-size:12px" readonly>${esc(txt)}</textarea><div class="ch"><button class="btn press" data-x="scopy">Copiar</button><button class="btn g press" data-x="close">Fechar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function importSheet(){$('sbox').innerHTML=`<div class="grab"></div><div class="who">Importar save</div><h2>Cole o código do save</h2><p>O progresso atual será substituído.</p><textarea class="field" id="sit" style="min-height:220px;padding:12px;font-size:12px" placeholder='{"v":3,...}'></textarea><div class="ch"><button class="btn press" data-x="sgo">Importar</button><button class="btn g press" data-x="close">Cancelar</button></div>`;sheetCb=null;$('sheet').classList.add('on')}
function importGo(){let x=null;try{x=JSON.parse($('sit').value)}catch(e){}
 if(!x||x.v!==3||typeof x.D!=='number'){toast('Save inválido','Confira se colou o código inteiro','clip');return}
 const base=fresh();for(const k in base)if(x[k]===undefined)x[k]=base[k];S=migrate(x);save();$('sheet').classList.remove('on');ui.app=null;toast('Save importado',dTxt(S.D),'clip');render()}
T.trophy=()=>`<div class="list">${ACH.map(a=>`<div class="row" style="${S.ach[a.id]?'':'opacity:.45'}"><div class="av" style="background:${S.ach[a.id]?'linear-gradient(140deg,#ffd45c,#f0a81c)':'var(--s3)'};color:#3a2500">${ic(S.ach[a.id]?'trophy':'lock')}</div><div class="tx"><b>${a.n}</b><small>${a.d}${S.ach[a.id]?' · '+dShort(S.ach[a.id]):''}</small></div></div>`).join('')}</div>`;
T.feedOld=()=>`<div class="list">${S.feed.map(p=>`<article class="post"><header><div class="av" style="background:${p.hater?'var(--s3)':p.h==='@portalpop'?'var(--gold)':'var(--pink)'}">${esc(p.a[0])}</div><div><b>${esc(p.a)}</b><br><small style="color:var(--mut)">${esc(p.h)} · ${dShort(p.D)}</small></div></header><p>${esc(p.t)}</p><footer>${ic('heart')}${num(p.l)}</footer></article>`).join('')||'<p class="hint">Ainda ninguém falando. Poste mais!</p>'}</div>`;
T.invites=()=>`<p class="hint">Convites expiram. Aceitar gasta a energia indicada.</p><div class="list">${S.inv.map(v=>{const d=INV[v.k];return `<div class="card"><small style="color:var(--pink);font-weight:600">${d.from} · expira em ${v.dl-S.D} dias</small><h3 style="font-size:18px;margin:2px 0 4px">${d.t}</h3><p style="margin:0 0 10px;font-size:14px">${d.d} <span style="color:var(--mut)">Energia −${d.e}.</span></p><div style="display:flex;gap:8px"><button class="btn ok press" data-x="inv:${v.id}:1" ${S.energy<d.e?'disabled':''}>Aceitar</button><button class="btn g press" data-x="inv:${v.id}:0">Recusar</button></div></div>`}).join('')||'<p class="hint">Nenhum convite agora. Eles aparecem com o tempo.</p>'}</div>`;
T.places=()=>`<p class="hint">Uma saída por semana. Lugares melhores levantam mais o humor e podem render contatos de famosos.</p><div class="list">${PLACES.map(p=>{const w=woy(),off=p.season&&(w<27||w>39),lock=S.fans<p.f;return `<div class="row" style="${lock?'opacity:.45':''}"><div class="av" style="background:${lock?'var(--s3)':'linear-gradient(140deg,#ff6b5b,#d63a2e)'}">${ic(lock?'lock':'place')}</div><div class="tx"><b>${p.n}</b><small>${lock?`Libera com ${num(p.f)} fãs`:`${p.d} · ${money(p.c)} · humor +${p.m}`}</small></div>${lock?'':`<button class="btn press" data-x="dine:${p.id}" ${S.dined||off||S.money<p.c?'disabled':''}>${off?'Cheia':'Ir'}</button>`}</div>`}).join('')}</div>${S.dined?'<p class="hint" style="margin-top:10px">Vocês já saíram esta semana.</p>':''}`;
T.team=()=>`<p class="hint">Custo semanal, descontado todo domingo.</p><div class="list">${Object.keys(TEAM).map(k=>{const t=TEAM[k],lock=S.fans<t.f;return`<div class="row"><div class="tx"><b>${t.n}</b><small>${money(t.w)}/sem · ${t.d}${lock?` · libera com ${num(t.f)} fãs`:''}</small></div><button class="btn press ${S.team[k]?'g':''}" data-x="hire:${k}" ${lock?'disabled':''}>${S.team[k]?'Demitir':'Contratar'}</button></div>`}).join('')}</div>`;
T.charts=()=>{const row=(x,i)=>`<div class="rank ${x.me?'me':''}"><b>${i+1}</b><div><strong style="font-weight:600">${esc(x.t)}</strong><small>${esc(x.a)}</small></div><small>${num(x.s)}/sem</small></div>`;
 const nat=chartList(false),g=S.fans>=1e6?chartList(true):null,mi=nat.findIndex(x=>x.me);
 return `<p class="hint">Streams por semana. Músicas do Iago em destaque.</p><div class="sec">Top 10 Brasil</div>${nat.slice(0,10).map(row).join('')}${mi>=10?`<p class="hint" style="margin-top:8px">Melhor posição do Iago agora: #${mi+1}</p>`:''}${g?`<div class="sec">Top 10 Global</div>${g.slice(0,10).map(row).join('')}`:''}`};
T.label=()=>S.label?`<div class="card"><h3 style="font-size:20px">Nova Records</h3><p class="hint" style="margin:6px 0 0">Contrato ativo. Streams ×2, o Iago fica com 35% dos royalties. Fale com a Carol em Mensagens para pedir divulgação.</p></div>`:`<div class="card"><h3 style="font-size:20px">Nenhum contrato</h3><p class="hint" style="margin:6px 0 10px">Independente: 100% dos royalties, sem empurrão da gravadora.</p><button class="btn press" data-x="labelask">Ver proposta da Nova Records</button></div>`;
function albumSheet(kind){ui.alk=kind==='ep'?'ep':'album';
 $('sbox').innerHTML=`<div class="grab"></div><div class="who">Estúdio</div><h2>Nome do ${ui.alk==='ep'?'EP':'álbum'}</h2><p>Escolha uma ideia ou escreva o seu.</p><div class="chips">${ALBUM_IDEAS.filter(n=>!S.albums.some(a=>a.n===n)).map(n=>`<button class="press" data-x="aname:${esc(n)}">${esc(n)}</button>`).join('')}</div><input class="field" id="albname" maxlength="40" placeholder="Nome do álbum" aria-label="Nome do álbum"><div class="ch"><button class="btn press" data-x="albgo">Lançar ${ui.alk==='ep'?'EP':'álbum'}</button><button class="btn g press" data-x="close">Cancelar</button></div>`;
 sheetCb=null;$('sheet').classList.add('on');
}
function releaseAlbum(name,kind){const ep=kind==='ep';
 const tr=S.tracks.filter(t=>!t.alb).slice(0,ep?5:12);if(tr.length<(ep?3:6))return;
 S.money-=ep?2500:5000;const msgs=[];
 tr.forEach(t=>{t.alb=name;if(!t.out)release(t,msgs,0.35);else t.s=Math.round(t.s*1.3)});
 const q=Math.round(tr.reduce((a,t)=>a+t.Q,0)/tr.length),feats=tr.filter(t=>t.feat).map(t=>t.feat);
 S.albums.push({n:name,D:S.D,q,feats});credit('album',name,`${tr.length} faixas · nota ${q}${feats.length?' · com '+feats.join(', '):''}`);
 S.hype=cl(S.hype+20);S.rep=cl(S.rep+(q>65?6:2));addF(S.fans*(0.05+q/1000));
 if(q>=70)moodlet(`Álbum "${name}" aclamado`,15,1,3);else if(q<50)moodlet(`Álbum "${name}" recebeu críticas duras`,-12,-2,3);else moodlet(`Lançou o álbum "${name}"`,8);
 S.feed.unshift({D:S.D,a:'Portal Pop',h:'@portalpop',t:`Iago lança "${name}": ${q>=70?'uma obra-prima pop':q<50?'faltou ousadia':'um álbum sólido'}`,l:Math.round(S.fans*0.1)});
 achCheck();save();toast(`"${name}" lançado`,`Nota da crítica ${q}`,'disc');
}
function render(){
 renderHome();
 const sc=$('screen');
 if(ui.app){const a=APPS.find(x=>x.id===ui.app);
  $('stitle').textContent=ui.app==='msg'&&ui.cid?ctById(ui.cid).n:a.n;
  $('body').innerHTML=T[ui.app]();sc.classList.add('on');sc.setAttribute('aria-hidden','false');
  if(ui.app==='msg'&&ui.cid){S.unread[ui.cid]=0;$('body').scrollTop=1e6;const f=$('compose');if(f)f.onsubmit=e=>{e.preventDefault();const v=$('ctext').value.trim();if(v&&!ui.typing&&AI)freeMsg(ui.cid,v)}}
  if(ui.app==='notif')S.notes.forEach(n=>n.r=1);
 }else{sc.classList.remove('on');sc.setAttribute('aria-hidden','true')}
 ui.newMsg=0;
 ['go2','go7','go30','go365'].forEach(id=>$(id).disabled=S.over||ui.busy);
}
function run(n){
 if(S.over||ui.busy)return;
 if(!S.plan.length){ui.app='agenda';render();toast('Agenda vazia','Escolha ao menos uma atividade','calendar');return}
 const f0=S.fans,m0=S.money,u0=badgeFor('msg'),i0=S.inv.length;let d=0,stopped=false;
 for(let i=0;i<n;i++){d++;if(day(n>2,n<=7)){stopped=true;break}if(S.over)break}
 save();
 const ni=S.inv.length-i0;
 toast(`${d} dia${d>1?'s':''}: ${S.fans-f0>=0?'+':''}${num(S.fans-f0)} fãs · ${S.money-m0>=0?'+':''}${money(S.money-m0)}`,[ni>0?ni+' convite(s) novo(s)':'','Iago '+moodLabel(S.mood).toLowerCase()].filter(Boolean).join(' · '),'fwd',ni>0?'open:invites':'');
 flushInbox();
 if(ui.app==='agenda')ui.app=null;
 render();
 if(S.liveShow){S.liveShow=0;setTimeout(openShow,450);return}
 if(AI&&!S.over&&S.D>3&&S.fans>=100&&Math.random()<0.35)setTimeout(aiFeed,1500);
 if(AI&&!stopped&&!S.over&&S.D>5){const p=Math.min(0.8,0.2+d*0.03);if(Math.random()<p)setTimeout(aiEvent,600);else if(Math.random()<0.55)setTimeout(aiPing,900)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-x]');if(!b||b.disabled)return;
 const [k,a,c]=b.dataset.x.split(':');
 if(k==='run')return run(+a);
 if(k==='open'){ui.app=a;ui.cid=null;$('body').scrollTop=0;$('toast').classList.remove('on');return render()}
 if(k==='sh')return showPick(a);
 if(k==='showend'){$('sheet').classList.remove('on');ui.show=null;flushInbox();return render()}
 if(k==='openchat'){ui.app='msg';ui.cid=a;$('toast').classList.remove('on');return render()}
 if(k==='back'){if(ui.app==='msg'&&ui.cid){ui.cid=null;return render()}ui.app=null;return render()}
 if(k==='chat'){ui.cid=a;return render()}
 if(k==='send')return send(a,+c);
 if(k==='act'){if(S.plan.includes(a))S.plan=S.plan.filter(x=>x!==a);else if(S.plan.length<3)S.plan.push(a);else{S.plan.shift();S.plan.push(a)}save();return render()}
 if(k==='hire'){S.team[a]=!S.team[a];save();return render()}
 if(k==='buy'){
  if(a==='studio'){S.money-=2500;S.studio=true;log('Compramos o home studio')}
  if(a==='ads'){S.money-=600;S.hype=cl(S.hype+15);const f=addF(S.fans*0.03+40*(1+S.hype/50));toast('Anúncio no ar',`+${num(f)} fãs`,'trend')}
  if(a==='clip'){const t=S.tracks.filter(t=>t.out&&t.s>0).pop();S.money-=8000;t.s=Math.round(t.s*1.6);S.hype=cl(S.hype+25);toast('Videoclipe lançado',t.t,'disc')}
  achCheck();save();return render()}
 if(k==='album')return albumSheet();
 if(k==='book'){ui.book={step:0};return bookSheet()}
 if(k==='prosp'){ui.pr={sec:'any',reg:'any'};return prospSheet()}
 if(k==='pr'){if(a==='go')return prospect(ui.pr.sec,ui.pr.reg);ui.pr[a]=c;return prospSheet()}
 if(k==='lead')return leadSheet(+a);
 if(k==='mailsend')return sendProposal(+a,c);
 if(k==='fu'){const l=S.leads.find(x=>x.id==a);if(l&&!l.fu){l.fu=1;l.st='enviado';const p=leadP(l),ok=Math.random()<p;S.leadq.push({D:S.D+2+Math.floor(Math.random()*4),lid:l.id,ok,ghost:!ok&&Math.random()<0.5});(S.mail.length>80&&(S.mail.length=80),S.mail).unshift({id:S.uid++,lid:l.id,dir:'out',sub:'Retomando nossa conversa',body:`Olá, ${l.n.split(' ')[0]}! Passando para saber se viram a proposta do Iago. Seguimos à disposição. Anthony.`,D:S.D,r:1});toast('E-mail de cobrança enviado',l.co,'mail2');save();render()}return}
 if(k==='mailopen'){const m=S.mail.find(x=>x.id==a);if(m){m.r=1;const l=S.leads.find(x=>x.id===m.lid)||{};$('sbox').innerHTML=`<div class="grab"></div><div class="who">${m.dir==='out'?'Enviado para':'De'} ${esc(l.n||'')} · ${esc(l.co||'')}</div><h2>${esc(m.sub)}</h2><p style="white-space:pre-wrap">${esc(m.body)}</p><small style="color:var(--mut)">${dShort(m.D)}</small><div class="ch">${l.cid&&m.dir==='in'?`<button class="btn press" data-x="openchat:${l.cid}">Conversar no chat</button>`:''}<button class="btn g press" data-x="close">Fechar</button></div>`;sheetCb=null;$('sheet').classList.add('on');save();renderHome()}return}
 if(k==='trip'){ui.trip={city:null,reg:null,days:7,tr:'eco'};return tripSheet()}
 if(k==='tr')return tripAct(a,b.dataset.x.split(':').slice(2).join(':'));
 if(k==='doc')return reqDoc(a);
 if(k==='pbuy')return buyProp(a);
 if(k==='pcat'){ui.pcat=a;return render()}
 if(k==='sexp')return exportSave();
 if(k==='scopy'){const t=$('sxt');t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('Copiado','Cole num arquivo .json','clip'),()=>{})}catch(e){}return}
 if(k==='simp')return importSheet();
 if(k==='sgo')return importGo();
 if(k==='sreset'){sheet({who:'Ajustes',t:'Apagar o progresso?',x:'O jogo volta para o primeiro dia em Marabá. Exporte o save antes se quiser guardar.',ch:[{l:'Sim, recomeçar',f:()=>{S=fresh();unlocks();save();intro()}},{l:'Cancelar',f:()=>{}}]});return}
 if(k==='ftab'){ui.ftab=a;$('body').scrollTop=0;return render()}
 if(k==='ipsheet')return iagoPostSheet();
 if(k==='ipost')return iagoPost(a);
 if(k==='fl'){const p=S.feed.find(x=>x.id==a);if(p){p.liked=!p.liked;p.l+=p.liked?1:-1;save();render()}return}
 if(k==='fr'){const p=S.feed.find(x=>x.id==a);if(p&&!p.repo){p.repo=1;p.rp++;if(p.k==='hater'){S.hype=cl(S.hype+4);S.rep=cl(S.rep-1);toast('Repost com resposta','A treta rendeu hype, mas pegou mal com parte do público','trend')}else if(p.k==='press'){S.rep=cl(S.rep+0.5);S.hype=cl(S.hype+1)}else{S.hype=cl(S.hype+0.5);addF(3)}save();render()}return}
 if(k==='fc')return postSheet(+a);
 if(k==='frp')return replyPost(+a,+c);
 if(k==='psell')return sellProp(a);
 if(k==='bk')return bookAct(a,b.dataset.x.split(':').slice(2).join(':'));
 if(k==='recfeat')return recordFeat(+a);
 if(k==='recs')return recSong(+a,+c);
 if(k==='recsheet')return recSheet(+a);
 if(k==='compose'){return composeSheet()}
 if(k==='lyric')return lyricSheet();
 if(k==='ly'){if(a==='go')return submitLyric();ui.ly.t=$('lyt').value;ui.ly.x=$('lyx').value;ui.ly[a]=b.dataset.x.split(':').slice(2).join(':');return lyricSheet()}
 if(k==='lyrs'){const x=S.songs[+a];return x&&x.lyr?lyricView(x.lyr,x.t):null}
 if(k==='lyrt'){const x=S.tracks[+a];return x&&x.lyr?lyricView(x.lyr,x.t):null}
 if(k==='cp'){if(a==='go')return composeGo();ui.comp[a]=b.dataset.x.split(':').slice(2).join(':');return composeSheet()}
 if(k==='versheet')return verSheet(+a);
 if(k==='ver')return makeVersion(+a,c);
 if(k==='ep')return albumSheet('ep');
 if(k==='rel')return releaseIdx(+a);
 if(k==='dcancel'){const d=S.deals.find(x=>x.id==a);if(d){d.st='cancel';S.rel[d.cid]=cl((S.rel[d.cid]||0)-5);later(d.cid,'Poxa, cancelaram em cima da hora...',0);save();render()}return}
 if(k==='attach')return attachSheet(a);
 if(k==='attsong')return sendAtt(a,{k:'song',i:+c});
 if(k==='attrep'){const r=makeReport();return sendAtt(a,{k:'report',id:r.id})}
 if(k==='prop')return sendAtt(a,{k:'prop',p:c});
 if(k==='sendsong'){ui.att={k:'song',i:+a};return pickContact('sendto','Enviar música para…')}
 if(k==='sendto'){const at=ui.att;ui.att=null;return at?sendAtt(a,at):null}
 if(k==='newrep'){const r=makeReport();save();render();return reportSheet(r.id)}
 if(k==='viewrep')return reportSheet(+a);
 if(k==='pickrep'){ui.att={k:'report',id:+a};return pickContact('sendto','Enviar relatório para…')}
 if(k==='copyrep'){const r=S.reports.find(x=>x.id==a);const txt=repText(r);try{navigator.clipboard.writeText(txt).then(()=>toast('Copiado','Cole onde quiser','chart'),()=>fallbackCopy(txt))}catch(e){fallbackCopy(txt)}return}
 if(k==='aname'){$('albname').value=b.dataset.x.slice(6);return}
 if(k==='albgo'){const v=$('albname').value.trim();if(!v){$('albname').focus();return}$('sheet').classList.remove('on');releaseAlbum(v.slice(0,40),ui.alk);return render()}
 if(k==='close'){$('sheet').classList.remove('on');return}
 if(k==='dine'){const p=PLACES.find(x=>x.id===a);S.money-=p.c;S.dined=1;moodlet(`Saiu para ${p.n}`,p.m);if(p.b)S.bond=cl(S.bond+p.b);if(p.full)S.energy=100;
  let sub='Humor +'+p.m;const cand=(p.meet||[]).filter(id=>{const x=ctById(id);return !S.known[id]&&S.fans>=x.f/3&&!(x.k==='cat'&&age()<18)});
  if(cand.length&&Math.random()<0.45){const x=ctById(pick(cand));S.known[x.id]=1;S.rel[x.id]=35;if(x.id==='cat')S.cat.st=1;inbound(x.id,x.id==='cat'?'OMG foi tão bom conhecer vocês hoje!! Iago canta demais 🫶':'Foi muito bom conhecer vocês hoje! Salva meu número');note(`Vocês conheceram ${x.n} no ${p.n}`,'msg',x.r);sub=`Vocês conheceram ${x.n}!`}
  toast(p.n,sub,'place');save();return render()}
 if(k==='inv'){const v=S.inv.find(x=>x.id==a),d=INV[v.k];S.inv=S.inv.filter(x=>x!==v);
  if(c==='1'){S.energy=cl(S.energy-d.e);const r=d.acc(S);note(`${d.t}: ${r}`,'invites');sheet({who:d.from,t:d.t,x:esc(r),ch:[{l:'Ok',f:()=>{}}]})}
  achCheck();save();return render()}
 if(k==='labelask'){evLabel();return}
 if(k==='ch'){if(!sheetCb)return;const f=sheetCb[+a].f;$('sheet').classList.remove('on');f();achCheck();save();return render()}
});
function intro(){sheet({who:'Prólogo',t:'Um quarto, um celular e uma voz',x:'Marabá, Pará. Seu irmão caçula, Iago, tem 15 anos e canta no quarto, numa casa simples da Folha 28. Você é o Anthony, irmão do meio. Ontem ouviu uma gravação dele e ficou arrepiado. Hoje decidiu ser o empresário dele.<br><br>Este celular agora é o escritório de vocês. Apps, contatos e convites aparecem conforme a fama cresce. Você pode escrever o que quiser nas conversas, e imprevistos podem surgir a qualquer momento.',ch:[{l:'Começar',f:()=>{inbound('iago','mano, sério que tu vai ser meu empresário?? bora fazer isso dar certo');save()}}]})}

/* ---------- INÍCIO ---------- */
unlocks();render();
if(isNew)intro();
(async()=>{
 try{if(window.claude&&window.claude.use){
  claude.use('sample').then(s=>{if(s){AI=s;render()}}).catch(()=>{});
  const db=await claude.use('db'),user=await claude.use('user');
  if(db&&user){const id=await user.id();const ref=db.collection('data/users/'+id).doc('save');
   const snap=await ref.get();
   if(snap.exists){const d=snap.data();if(d&&d.json&&(d.at||0)>(S.savedAt||0)){try{const x=JSON.parse(d.json);if(x&&x.v===3){S=migrate(x);$('sheet').classList.remove('on');render();toast('Jogo recuperado','Progresso salvo na nuvem','spark')}}catch(e){}}}
   cloud=ref;if(!snap.exists||!snap.data()?.json)save();
  }}}catch(e){}
})();
}
