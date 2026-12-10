# Pedido para o Claude Code: "Do Quarto ao Mundo" v1.0

Construa o sistema real do jogo **Do Quarto ao Mundo**. Hoje ele é um protótipo de um arquivo só (`prototipo/index.html` + `prototipo/game.js`, cerca de 1.800 linhas). Ele funciona: use-o como **fonte da verdade** para regras, fórmulas, textos e visual. A versão nova precisa:

1. separar o código em módulos com tipos, sem mudar o que já funciona;
2. ter contas e save na nuvem;
3. **importar o save do jogador** (`save/save_anthony_ano3_dia942.json`) como save inicial da conta dele, para que o jogo continue exatamente daquele ponto;
4. receber as melhorias da seção 6.

Leia antes `docs/universo.md`. As regras de mundo dali são obrigatórias, inclusive nos prompts de IA.

---

## 1. Stack sugerida
- **Front:** Vite + React + TypeScript, sendo um PWA mobile-first (instalável no celular). Para estado, Zustand ou um reducer próprio. O CSS deve partir das variáveis do protótipo.
- **Back:** Supabase (auth com e-mail/Google, Postgres, Edge Functions) ou um Node/Express com Postgres. Os saves ficam numa tabela `saves(user_id, slot, json jsonb, version int, updated_at)`.
- **IA:** use uma Edge Function que chama a API da Anthropic, com a chave no servidor e nunca no cliente. Use um modelo rápido para chats/feed e um mais forte para eventos grandes. Coloque limite por usuário e por dia, e um cache.
- **Testes:** Vitest para a lógica pura. Porte o harness de simulação: 2 partidas de 33 anos jogadas automaticamente, com asserts de que não há NaN, dinheiro infinito ou crescimento descontrolado.

## 2. Arquitetura
```
src/
  engine/     # lógica pura, sem DOM: state.ts, time.ts, economy.ts, events.ts, gigs.ts,
              # studio.ts, social.ts (feed), leads.ts, travel.ts, assets.ts, english.ts,
              # lyrics.ts, goals.ts, achievements.ts, migrate.ts, rng.ts (seedável)
  data/       # constantes do protótipo: PH, STORY, TITLES, VT, REG, PROPS, DOCS, TRANS,
              # GEN, REC, VERS, CROWDS, ROUNDS, GOALS, ACH, SEC, TPL, CMT/RPL, CHAIN, BIG, EARLY...
  ai/         # prompts (WORLD, ctx()), chamadas e validação JSON com zod e fallback local
  ui/         # tela de celular, home com ícones, apps, sheets, toasts, dock de tempo
  apps/       # um componente por app (lista na seção 3)
  cloud/      # auth, sync de save, import/export
```
O motor precisa ser **determinístico dado um seed**, para os testes. A IA só complementa: se falhar, o jogo continua com o conteúdo local (é assim no protótipo).

## 3. Telas e apps (celular)
Os ícones aparecem só quando são liberados (`S.apps[id] = dia em que liberou`). Liberar não apaga o histórico.

Os apps são: Agenda · Iago · Mensagens · Alertas · Compromissos · Estúdio · Banco · Carreira · Conquistas · E-mail · Viagens · Patrimônio · Trending · Convites · Lugares · Equipe · Paradas · Gravadora · **Ajustes (novo: exportar, importar, recomeçar)**.

- **Dock de tempo:** +2 dias · +1 sem · +1 mês · +1 ano. Os eventos interrompem o avanço.
- **Visual:**
  - fundo OLED `#0b0a12`, rosa `#ff3d7f`, dourado `#ffc93c`, verde `#22c55e`;
  - fontes Righteous (títulos) e Poppins;
  - ícones SVG, nunca emoji como ícone;
  - alvos de toque com pelo menos 44px;
  - respeitar `prefers-reduced-motion`.

## 4. Modelo de dados (save `v:3`)
Mantenha **os mesmos nomes de campo** do protótipo, para o save importar sem conversão. Os principais:

- **Tempo e números:** `D` (dia; ano de 365 dias; idade do Iago = 15 + anos), `money`, `fans`, `hype`, `energy`, `mood`, `bond`, `vocal`, `comp`, `stage`, `rep`, `en` (inglês 0–100).
- **Música:**
  - `tracks[]` com `t`, `Q`, `out`, `s` (streams/semana), `tot`, `D` e `alb`, além de `feat`, `g`, `tema`, `au`, `lang` e `lyr` quando houver;
  - `songs[]` (não lançadas), `albums[]`, `credits[]`, `grammys`.
- **Equipe e progresso:** `team{}`, `studio`, `label`, `phase`, `flags{}`, `goals{}`, `ach{}`.
- **Pessoas e conversas:** `th{contato:[{f:'m'|'t', t, D, fx?, att?}]}`, `unread{}`, `rel{}` (relação 0–100), `known{}`, `dyn[]` (personagens criados pela IA: id, n, r, p, c, via, born).
- **Efeitos e eventos:** `fx[]` (status com prazo: mult/flag/sum), `q[]` (cadeias de eventos), `mq[]` (reações atrasadas), `seen{}` (cooldown de eventos).
- **Negócios:** `deals[]` (feat, interview, show, meeting, photo, tv, gig; com `g{}` de show marcado), `reports[]`, `leads[]`, `mail[]`, `leadq[]`.
- **Viagem e bens:** `docs{auth,pass,visa}`, `trip`, `own{}`, `boost{us,eu,latam,asia}`.
- **Mundo e controle:** `feed[]`, `trend{g,until}`, `cat{st,since,pub}` (romance com Cat Monroe), `savedAt`.

`migrate()` precisa preencher campos novos com padrões e versionar (`v:4` quando mudar algo). Nunca perca dados antigos.

## 5. Sistemas (portar do `game.js`)
- **Fases:** O Quarto (0) → Marabá (1 mil fãs) → O País (50 mil) → O Mundo (1 mi) → A Lenda (10 mi). Cada fase tem capítulo, texto da história e apps novos.
- **Semana:**
  - a agenda tem 3 slots (ter/qui/sáb) com ações de treino, compor, gravar, show, descanso, irmão, estudar inglês etc.;
  - se a energia for insuficiente, a ação vira descanso;
  - o fechamento da semana (`weekEnd`) mostra o resumo e o saldo.
- **Economia:**
  - os streams caem com a idade da faixa; a conversão de streams é 0,004;
  - a saturação é `sat()=1/sqrt(1+fans/8000)`;
  - há multiplicadores de álbum e de gênero em alta (`trend`, +35%).
- **Shows:**
  - o wizard "Marcar show" pergunta cidade (qualquer uma), região, tipo de casa (`VT`), local, capacidade, data, ingresso, produção e extras;
  - o painel de risco mostra investimento, público esperado, chance de chuva, retorno e risco;
  - o show ao vivo é um minijogo (`CROWDS`/`ROUNDS`) e o resultado vai para `gigOutcome`;
  - cachê fixo só com fãs mínimos (religioso 100, corporativo 2 mil, praça 5 mil, cruzeiro 50 mil), seguindo `gigFee = fee*((fans+500)/5000)^0.75`.
- **Estúdio:** composição, gravação, versões, EP/álbum, feats combinados no chat que viram deals e depois faixas reais. O **editor de letra** dá nota com 0,8 × letra + 0,2 × composição.
- **Chats:** texto livre gerado por IA, com efeitos (humor, relação, amizade, hype). Anexos de música e de relatório (link `doquartoaomundo.app/r/<id>`). O que for combinado na conversa cria um compromisso.
- **Eventos:**
  - eventos roteirizados (BIG, EARLY) e gerados por IA, com status persistente, reações em cadeia, follow-up e **personagens novos**;
  - mensagens espontâneas e indicações de contatos por amigos (`aiPing`).
- **Prospecção:**
  - leads por setor (SEC), e-mail de proposta, resposta com atraso;
  - quando fecha, o lead vira contato e deal.
- **Viagens:** documentos (autorização, passaporte, visto) com prazo, transporte (ônibus, avião, executiva, jatinho fretado), custo, viagem que gera leads locais.
- **Patrimônio:** imóveis e bens com efeito semanal (`WEEKFX`) e efeito de compra (`BUYFX`).
- **Inglês:** a Teacher Mel dá aulas, há ganho por aula e o nível multiplica os resultados no exterior.
- **Trending:**
  - feed vivo com muitos posts por dia (fã, fã-clube, meme, imprensa, hater, celebridade, local, Iago);
  - curtidas, comentários, respostas, enquetes e tags em alta;
  - o jogador posta pelo perfil do Iago.
- **Metas e conquistas:** `GOALS` e `ACH`. A linha do tempo de créditos registra a carreira.

## 6. Melhorias para esta versão
1. **Contas e nuvem:**
   - login, save automático com debounce e vários slots;
   - em caso de conflito, vence o `savedAt` maior, e o jogo pergunta antes de sobrescrever;
   - exportar e importar JSON (já existe no protótipo, no app Ajustes).
2. **Import do save do jogador:** na primeira entrada da conta dele, carregar `save/save_anthony_ano3_dia942.json` e rodar `migrate()`. O jogo deve abrir no **dia 942 (Ano 3, 31/jul)** com 5,59 mi de fãs e R$ 60,2 mi.
3. **Memória de longo prazo da IA:** gerar resumos por capítulo dos acontecimentos (`S.memo[]`) e mandar ao modelo, em vez do histórico cru. Assim os personagens lembram do que aconteceu há meses.
4. **Anti-repetição de verdade:**
   - nenhuma fala local se repete antes de 60 dias;
   - os posts do feed não repetem texto na mesma semana (hoje há repetições visíveis, como "Iago passa de 5,6 mi fãs");
   - mais variações geradas por IA em lote, com cache.
5. **Cadeias com consequência:** o vazamento da gravação de Marabá e a briga com a Folha 31 viram arcos com 3 a 5 etapas e um desfecho que muda números e relações.
6. **Capítulos do dossiê:** marcos jogáveis para I3 World Tour, Memórias Póstumas, show em Copacabana, a grife Étoile (com a Carla, sociedade e lucros) e a atuação (testes, papéis, créditos). A carreira termina num hiato quando o Iago passar dos 30 anos, com tela de legado.
7. **Turnê como sistema:** montar uma turnê com N datas e regiões, mostrando logística, custo, fadiga do Iago e bilheteria por data.
8. **Saúde do Iago:** a energia, o humor e a voz (fono) afetam a nota dos shows. Leitura de hater gera um moodlet negativo, e terapia, família e folga ajudam. Ao chegar ao limite, isso vira evento.
9. **Notificações push (PWA)** para mensagens e convites quando o jogo estiver fechado. É opcional e ligado em Ajustes.
10. **Balanceamento a partir de 5 mi de fãs:** a curva de crescimento fica mais lenta, os custos de nível internacional ficam maiores e existe risco real de prejuízo em estádio.
11. **Acessibilidade:** contraste AA, labels nos botões de ícone, foco visível e redução de movimento.


## 6B. Mundo livre (prioridade máxima desta versão)
Referência visual: o quadro "Do Quarto ao Mundo — 3 layouts" (telas 1 a 11). Layout principal: **linha do tempo** (tela 1), com o mapa como aba.

### Conversas e reuniões em texto livre
- Reunião é uma **cena**: participantes (com o Iago às vezes na sala), pauta, falas da IA e respostas **digitadas** pelo jogador. Não há botões de resposta pronta, só atalhos opcionais.
- Cada personagem tem ficha: personalidade, objetivos, confiança, paciência, memória (resumo do que já viveu com o jogador). A IA responde no papel e pode ceder, endurecer, blefar ou sair da sala.
- Ao fim de cada fala, um passo de **extração de acordos** (JSON validado) lê a conversa e devolve: o que foi prometido, por quem, data, valor, local e condições. Entra numa "mesa" visível ("na mesa até agora").
- Ao encerrar, o que estiver fechado vira **compromisso**: trava a agenda, cria prazos (viagem, entrega), gera pendências do que ficou aberto. A frase do jogador fica registrada no contrato.
- O motor **cobra** os compromissos: no dia, o show acontece com os números daquele momento. Promessa quebrada gera multa, queda de confiança e memória ruim no personagem ("você atrasou em Paris").
- Mensagens comuns passam pela mesma extração: combinar algo no chat também vira compromisso.

### Autonomia do Iago
- Traços que mudam com o tempo: ego, impulsividade, lealdade à família, ambição artística, cansaço. E **confiança no Anthony** (0–100).
- A cada ciclo, o Iago pode: fazer um **pedido** (show em tal lugar, lançar agora, vetar alguém) ou **agir sozinho** (gravar com quem quiser, postar, brigar, viajar). O jogador fica sabendo depois.
- O jogo detecta conflitos com a agenda, os contratos e o orçamento. O jogador responde em texto livre: atender, negociar, enrolar ou negar, e isso mexe na confiança. Confiança muito baixa: o Iago ameaça trocar de empresário (derrota possível).

### Crises
- Crise tem nível (1–5), prazo, barra que cresce sozinha e **frentes**: gravadora, fãs, imprensa, patrocinadores, família, o próprio Iago, cada uma com humor.
- O jogador escreve um **plano** em texto livre. A IA avalia contra o estado real (dinheiro, contatos, reputação, contratos, personalidade das partes) e devolve consequências por frente. Pode resolver, piorar, virar outra crise ou virar marketing.
- Sem resposta “certa”: toda saída tem chance de dar muito certo ou muito errado (rolagem com seed, ponderada pela qualidade do plano).

### Variância e mundo ativo
- Apostas grandes com resultado extremo: estádio vazio quebra o caixa, polêmica bem conduzida dobra o hype; dá para perder contrato, patrocínio e prêmio.
- Gravadora, rivais e imprensa têm objetivos próprios e agem sozinhos (lançar no mesmo dia, assediar o Iago por fora, publicar sem ouvir o outro lado).

## 6C. App Turnê
Libera quando o jogador **cria a ideia de turnê** (ou aceita uma proposta). Telas 8 a 11 do quadro.

- **Visão geral:** nome, número de datas, regiões, tipo de casa, data de estreia, orçamento total e comprometido por categoria (palco, som, luz/LED, transporte, figurino, equipe, logística, seguro).
- **Conceito do Iago:** ele chega com ideias de show ("o quarto que sobe do chão", "o palco vira o Rio Tocantins"). Cada ideia vira **itens necessários** com status: cotado, sem preço, estoura orçamento. Cortar uma ideia dele mexe na confiança e no humor.
- **Equipe:** contratar diretor de turnê, diretor de palco, coreógrafo, técnicos etc. Cada pessoa tem currículo (turnês anteriores), salário, personalidade e histórico (ex.: "brigou na última turnê"). Contratação negociada por chat.
- **Fornecedores por categoria:** nenhum vende tudo. Cada um tem catálogo próprio, região, preço base, prazo de entrega, confiabilidade (chance de atraso/defeito), idioma e personalidade do comercial. Exemplos: um só faz elevadores e plataformas, outro faz cenografia completa com desconto em pacote, outro é premium e rápido, outro é barato e atrasa.
- **Cotação no chat:** o jogador pede itens em texto livre. O fornecedor responde no papel e emite um **orçamento estruturado** (itens, quantidade, preço, desconto, validade, prazo). Preço varia com quantidade, pacote, urgência, relação, fama do Iago e barganha. Orçamentos ficam salvos.
- **Comparar e fechar:** cenários montados misturando fornecedores (cada item pode vir de um diferente), mostrando total, quanto sobra ou estoura e risco. Fechar vira compromisso com pagamento em parcelas e data de entrega.
- **Execução:** as datas acontecem uma a uma (público, cachê, custo, fadiga do Iago). Itens podem atrasar ou quebrar conforme a confiabilidade do fornecedor e geram crise. Resultado final da turnê entra nos créditos.
- Dados: `S.tour = {name, dates[], budget, spent{cat}, concept[], crew[], vendors[], quotes[], orders[], status}`; fornecedores gerados por região com seed e completados pela IA.

## 7. Prompts de IA (manter as regras)
O texto-base `WORLD` do protótipo deve ir em todas as chamadas, junto com `ctx()`. O `ctx()` informa:
- capítulo, idade (e um aviso se o Iago for menor);
- fãs, dinheiro, humor e inglês;
- compromissos, documentos, viagem e bens.

Respostas sempre em **JSON validado**. As regras não podem ser negociadas:
- universo separado do real;
- nenhuma pessoa famosa real;
- o jogador é Anthony;
- o Iago, menor de 18, não tem romance;
- português do Brasil com sotaque paraense para os locais, inglês ou espanhol para os contatos estrangeiros.

## 8. Critérios de aceite
- [ ] `npm run sim` roda 2 partidas de 33 anos sem erros, NaN ou números absurdos.
- [ ] Importar o save abre o jogo no dia 942 com os mesmos números, faixas, álbuns, contatos e apps liberados.
- [ ] Exportar e reimportar mantém o estado idêntico.
- [ ] Funciona offline (sem IA), usando o conteúdo local.
- [ ] Uma reunião em texto livre que combina data e valor gera um compromisso que é cumprido (ou cobrado) na data.
- [ ] Turnê: cotar o mesmo item com 2 fornecedores dá preços diferentes, e o pacote dá desconto.
- [ ] Os prints em 390×844 não estouram o layout e as telas não rolam na horizontal.
