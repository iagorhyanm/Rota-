# Rota

App de viagens pessoal, mobile-first e instalável (PWA). Junta as viagens planejadas, as reservas, a organização com a família, o roteiro de estrada, o inglês do dia a dia, as fotos e uma IA que resolve problemas da viagem.

A especificação completa está em [`rota-handoff/`](rota-handoff/README.md):
- [`docs/PRODUTO.md`](rota-handoff/docs/PRODUTO.md): telas, funcionalidades, dados, integrações e a ordem do MVP.
- [`docs/DESIGN_SYSTEM.md`](rota-handoff/docs/DESIGN_SYSTEM.md): cores, tipografia, componentes, movimento e acessibilidade.
- `design/screens/*.html`: as 8 telas de referência (a fonte da verdade visual).

## Rodar

```bash
npm install
cp .env.example .env.local   # só é preciso a partir da Fase 2
npm run dev                  # http://localhost:3000
```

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

- Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind CSS 4.
  No Tailwind 4 não existe mais `tailwind.config`: os tokens de `src/styles/tokens.css` (cópia de `rota-handoff/design/tokens.css`) viram utilitários no bloco `@theme` de `src/app/globals.css` (`bg-primary`, `text-muted`, `rounded-card`, `shadow-glass`...).
- Inter Tight via `next/font`, ícones lucide-react (o ícone da Rota IA é o desenho próprio da referência, `SparkIcon`).
- PWA: `src/app/manifest.ts`, ícones em `public/icons/` e `public/sw.js`.
- Próximas fases: Supabase (auth, Postgres, storage), Claude API só no servidor, MapLibre GL + MapTiler.

## Estrutura

```
src/
  app/                      rotas (uma pasta por tela)
    page.tsx                1 · Início
    viagem/[id]/page.tsx    2 · Viagem: reservas
    viagem/[id]/grupo/      3 · Grupo / modo família
    viagem/[id]/roteiro/    4 · Modo motorhome (road trip) ou lista de dias
    ingles/                 5 · Inglês na hora
    diario/                 6 · Diário
    mapa/                   7 · Seus lugares
    ia/                     8 · Rota IA
  components/
    ui/                     design system (Card, GlassCard, DarkCard, Button, Chip, Tile,
                            ListRow, SegmentedControl, Toggle, BottomSheet...)
    nav/floating-nav.tsx    navegação flutuante
    <tela>/                 partes interativas de cada tela
  lib/
    seed.ts                 dados de exemplo (viram o seed do banco na Fase 2)
    types.ts, format.ts     tipos do domínio, datas "6 jul 2027" e moeda "R$ 1.500,00"
```

## Fases

| # | Fase | Status |
|---|------|--------|
| 0 | Base do projeto, tokens, PWA, script de comparação | pronta |
| 1 | Design system + as 8 telas com dados de exemplo | pronta |
| 2 | Autenticação + CRUD de viagens + Início real (Supabase) | a fazer |
| 3 | Reservas manuais + status + pendências | a fazer |
| 4 | Rota IA com contexto da viagem e a ação "editar o roteiro" | a fazer |
| 5 | Grupo: convite, votação e divisão de gastos | a fazer |
| 6 | Modo motorhome com mapa real (MapLibre + MapTiler) | a fazer |
| 7 | Diário com upload de fotos | a fazer |
| 8 | Inglês na hora (IA + voz) | a fazer |
| 9 | Caixa de reservas por e-mail | a fazer |
| 10 | Álbum público do iCloud (experimental) + rascunho de vídeo | a fazer |
