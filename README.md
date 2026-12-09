# Rota

App de viagens pessoal, mobile-first e instalável (PWA). Junta as viagens planejadas, as reservas, a organização com a família, o roteiro de estrada, o inglês do dia a dia, as fotos e uma IA que resolve problemas da viagem.

A especificação completa está em [`rota-handoff/`](rota-handoff/README.md):
- [`docs/PRODUTO.md`](rota-handoff/docs/PRODUTO.md): telas, funcionalidades, dados, integrações e a ordem do MVP.
- [`docs/DESIGN_SYSTEM.md`](rota-handoff/docs/DESIGN_SYSTEM.md): cores, tipografia, componentes, movimento e acessibilidade.
- `design/screens/*.html`: as 8 telas de referência (a fonte da verdade visual).

Publicado em **https://rota.bylab21.com** (Hostinger: Node.js + MySQL).

## Rodar

Precisa de um MySQL/MariaDB local (o esquema é criado sozinho na primeira execução, `src/server/schema.ts`).

```bash
npm install
cp .env.example .env.local   # preencha DB_* (e, se quiser, ANTHROPIC_API_KEY)
npm run dev                  # http://localhost:3000
```

Crie uma conta em `/entrar` e toque em **Usar exemplos** para carregar Belém, o motorhome pelo Oeste e NY · Orlando · Miami.

Produção local (o service worker só é registrado em produção):

```bash
npm run build && npm start
```

### Comparar com as referências

Com o app rodando em produção, gere prints do app e das telas de referência lado a lado em `compare/index.html`:

```bash
npm run compare              # 390 px; WIDTH=360 npm run compare para outra largura
```

Precisa do Playwright com o Chromium (`npm i -D playwright && npx playwright install chromium`).

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 (tokens de `src/styles/tokens.css` viram utilitários no `@theme` de `src/app/globals.css`).
- Tudo na Hostinger: app Node.js, **MySQL** (`mysql2`, SQL puro, migrações em `src/server/schema.ts`), arquivos do Diário em `UPLOAD_DIR` (fora da pasta do app).
- Login próprio: senha com scrypt, sessão em cookie httpOnly (hash do token no banco, 60 dias). Sem e-mail de recuperação de senha.
- Claude API só no servidor (`@anthropic-ai/sdk`, modelo `claude-opus-5-5`, *fallbacks* do lado do servidor ligados). Sem a chave, o app funciona e só as partes de IA avisam que estão desligadas.
- Mapas: MapLibre GL com OpenFreeMap (sem chave) ou MapTiler (`NEXT_PUBLIC_MAPTILER_KEY`). O worker do MapLibre é copiado para `public/vendor` no `prebuild`.
- Serviços públicos, sem chave, com cache no MySQL: OSRM (rota e tempo de estrada), Overpass/OpenStreetMap (postos no caminho), Nominatim (geocodificação), Open-Meteo (clima), AwesomeAPI com reserva em open.er-api.com (câmbio).

## Estrutura

```
src/
  app/                        rotas
    page.tsx                  Início (vazio → "Usar exemplos")
    entrar/, conta/, avisos/  login/cadastro, conta, avisos
    viagem/nova/              criar viagem (gera um dia por data)
    viagem/[id]/              reservas, caixa de e-mail, checklist
      roteiro/                modo motorhome (mapa, dia a dia) ou lista de dias
      dia/[n]/                editar dia e pontos
      grupo/                  convite, votação ao vivo, gastos e acertos, visão simples
      guardar/                meta em reais, câmbio, projeção
      editar/                 dados da viagem
    convite/[token]/          aceitar convite
    ingles/ diario/ mapa/ ia/ demais telas
    api/media/                upload e entrega das fotos (só para quem é do grupo)
    api/diario/[id]/export/   zip para o DaVinci (mídias + timeline.edl + timeline.json)
    api/inbox/[token]/        webhook da caixa de reservas por e-mail
  server/                     só servidor: db, schema, auth, repo (checa acesso), actions/,
                              claude.ts, rota-ai.ts (laço de ferramentas), inbox.ts, geo.ts, fx.ts, icloud.ts
  components/                 ui/ (design system), map/, trip/, diario/, ia/, ...
  lib/                        tipos, formatos, saldos do grupo, rascunho de vídeo
```

## Rota IA

- Laço manual de *tool use*: a IA consulta roteiro, reservas, economia, grupo, lugares e clima.
- Mudanças só por `propose_change`: a proposta fica salva e **nada muda até tocar em "Aplicar"** (trocar dias, mudar um dia, adicionar reserva ou checklist).
- Também lê e-mails de confirmação (colar ou webhook) e corrige frases do Inglês, com saída estruturada.

## Caixa de reservas por e-mail

Cada viagem tem um token. Qualquer serviço de e-mail de entrada (Cloudflare Email Routing, ImprovMX, Mailgun…) pode fazer `POST /api/inbox/<token>` com JSON `{subject, text}` ou texto puro. Com `INBOX_EMAIL_DOMAIN` definido, a tela mostra o endereço `viagens+<token>@<domínio>` para encaminhar. Sem isso, use **Colar e-mail**.

## Experimental

- Álbum do iCloud (`NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM=true`): lê um álbum compartilhado **público** pelo endpoint não oficial da Apple e copia as fotos para o Diário. Pode parar de funcionar se a Apple mudar.

## Fases

| # | Fase | Status |
|---|------|--------|
| 0 | Base do projeto, tokens, PWA, script de comparação | pronta |
| 1 | Design system + as 8 telas | pronta |
| 2 | Autenticação + CRUD de viagens + Início real (MySQL) | pronta |
| 3 | Reservas manuais + status + pendências + checklist + economia | pronta |
| 4 | Rota IA com contexto e "Aplicar no roteiro" | pronta (precisa da chave) |
| 5 | Grupo: convite, votação e divisão de gastos | pronta |
| 6 | Modo motorhome com mapa real, rota e postos | pronta |
| 7 | Diário com upload de fotos e vídeos | pronta |
| 8 | Inglês na hora (voz + IA) | pronta (correção precisa da chave) |
| 9 | Caixa de reservas por e-mail | pronta (colar + webhook) |
| 10 | Álbum público do iCloud + rascunho de vídeo (DaVinci) | experimental |
