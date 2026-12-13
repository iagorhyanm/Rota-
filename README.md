# Anel

Agente de saúde pessoal com IA. Os dados do anel **HALO** e do **Apple Watch** saem do app Saúde do iPhone
pelo app **Health Auto Export** e chegam aqui. O Anel aprende o seu padrão (mediana dos últimos 28 dias)
e avisa quando algo sai dele, inclusive sinais de que você pode estar começando a adoecer.

> O Anel mostra **sinais, não diagnósticos**. Febre, falta de ar, dor forte ou SpO2 muito baixa: procure um médico.

## Onde roda

- Hostinger, **Node.js app** do hPanel, domínio `rota.bylab21.com` (o mesmo do app anterior).
- Deploy automático: cada push na branch `claude/eloquent-carson-6g2kzr` do GitHub gera um build novo (cerca de 2 min).
- Next.js 16 (App Router) + TypeScript, `output: "standalone"`.
- Banco MySQL da Hostinger (as tabelas são criadas sozinhas; o SQL está em `sql/anel.sql`).
- Backup do app anterior: veja [BACKUP.md](BACKUP.md).

## Telas

1. **Hoje**: prontidão, sono, atividade, estresse e radar; o fundo muda pelo estado (montanha, amanhecer, lago, floresta).
2. **Sono**: hipnograma, 30 dias e horário de dormir.
3. **Tendências**: 7/30/90 dias com a faixa do "meu normal".
4. **Agente**: chat com 30 dias de contexto; o que você contar (ex.: "dor de garganta") entra nas análises seguintes.
5. **Ajustes**: URL e token para o Health Auto Export, última sincronização, importar arquivo.

## Passo a passo (sem programar)

### 1. Variáveis no hPanel
hPanel → Sites → rota.bylab21.com → **Node.js** → Variáveis de ambiente. Elas já existem do app anterior:
`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`. Não precisa mudar nada.
(Modelo usado: o que estiver em `ANTHROPIC_MODEL`.)

### 2. Entrar
Abra **https://rota.bylab21.com** no iPhone. Entre com a conta que você já tinha (ou toque em "Criar conta").
Para instalar como app: Safari → Compartilhar → **Adicionar à Tela de Início**.

### 3. Carga inicial
No Health Auto Export: **Exportar** → formato **JSON** → período de 30 a 90 dias → salve o arquivo.
No Anel: **Ajustes → Importar arquivo** e escolha o JSON. Pronto.
(Pelo computador também dá: `node scripts/importar.mjs arquivo.json https://rota.bylab21.com/api/ingest SEU_TOKEN`.)

### 4. Automação no Health Auto Export (envio automático)
1. Health Auto Export → **Automações** → **+** → tipo **REST API**.
2. **URL**: `https://rota.bylab21.com/api/ingest` (copie em Ajustes).
3. **Headers**: adicione `Authorization` com o valor `Bearer SEU_TOKEN` (o token está em Ajustes → Mostrar token).
4. **Formato**: JSON, versão 2. **Tipo de dado**: Health Metrics. Ligue também **Workouts**, se quiser os treinos.
5. **Agrupamento / Aggregate data**: **desligado** (amostra por amostra). Sem agrupar por dia.
6. **Métricas**: Heart Rate Variability, Heart Rate, Resting Heart Rate, Body Temperature,
   Apple Sleeping Wrist Temperature, Respiratory Rate, Blood Oxygen Saturation, Sleep Analysis,
   Step Count, Active Energy, VO2 Max.
7. **Período**: desde a última sincronização. **Frequência**: a cada 1 hora.
8. Toque em **Testar/Enviar agora**. Em Ajustes do Anel, "Última sincronização" deve mudar.

Pode reenviar dados repetidos sem medo: o Anel ignora duplicatas (chave: métrica + data + fonte).

## Como o Anel calcula

- **VFC principal**: `heart_rate_variability_rmssd` do HALO. A VFC do Apple Watch (SDNN) fica separada.
- **FC de repouso noturna**: média dos 30 min mais baixos durante o sono (HALO); sem amostras, usa a FC de repouso do Watch.
- **Temperatura**: só medições durante o sono (com dados agregados por dia, usa a média do dia).
- **Sono**: se HALO e Watch registrarem a mesma noite, vale o HALO. A noite pertence ao dia em que você acorda.
- **Linha de base**: mediana + MAD dos últimos 28 dias (mínimo 7; antes disso, "aprendendo seu padrão").
- **Radar**: temperatura +0,3 °C, FC de repouso +3 bpm, VFC z < −1,5, respiração ↑, SpO2 ↓, sono pior. Noites seguidas pesam mais.
  Status `normal` / `atencao` / `alerta`.
- **Prontidão** (0–100): VFC 30%, FC de repouso 20%, temperatura 15%, sono 25%, treino do dia anterior 10%.
- **Sono** (0–100): duração 40%, fases 20%, eficiência 20%, horário e regularidade 20% (dormir depois de 23h30 pesa).
- **Estresse**: FC acima da base em horas paradas (poucos passos). Precisa de dados por hora (automação).
- **Memória de padrões**: procura dias passados com desvios parecidos ("a última vez foi em 3 de outubro").
- **Agente**: a cada dia novo manda métricas, base, desvios, radar, 7 dias, episódios parecidos e sintomas para a IA,
  que devolve `{ status, titulo, resumo, destaques, sugestoes, comparacao_historica }`. Sem IA, o Anel escreve uma análise automática.

## Scripts

```bash
npm run dados-falsos -- dados.json              # 60 dias agregados por dia, com episódio de "quase gripe"
npm run dados-falsos -- dados.json --amostras   # mesmo período, amostra por amostra + sono por estágio
npm run importar -- dados.json https://rota.bylab21.com/api/ingest SEU_TOKEN
```

## Rodar no computador

```bash
cp .env.example .env   # preencha com um MySQL local
npm install
npm run dev
```

## API

- `POST /api/ingest` (header `Authorization: Bearer <token>`): corpo do Health Auto Export. Responde `{ ok, titulo, ... }`.
- `GET /api/summary`, `POST /api/insight`, `GET|POST /api/chat`, `GET|POST /api/settings`: usados pelo app (precisam de login).

Estrutura: `lib/anel/parse.ts` (leitura do JSON), `daily.ts` (resumo por dia), `analyze.ts` (base, radar, notas),
`agent.ts` (IA), `store.ts` (banco), `app/page.tsx` (telas).
