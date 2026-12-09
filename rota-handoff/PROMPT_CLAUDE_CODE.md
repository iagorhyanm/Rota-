# Prompt para colar no Claude Code

Copie tudo abaixo da linha e cole no Claude Code, com a pasta `rota-handoff` dentro do projeto.

---

Quero construir o **Rota**, um app de viagens pessoal, como um web app mobile-first (PWA). Esta pasta (`rota-handoff/`) tem tudo o que você precisa:

- `docs/PRODUTO.md`: visão, telas, funcionalidades, modelo de dados, integrações e a ordem do MVP.
- `docs/DESIGN_SYSTEM.md`, `design/tokens.css` e `design/tokens.json`: cores, tipografia, componentes, movimento e acessibilidade.
- `design/screens/*.html`: as 8 telas de referência, navegáveis. Abra `design/screens/index.html` no navegador para ver todas. **Elas são a fonte da verdade visual: o app tem que ficar igual a elas.**
- `design/source/*.dc.html`: o código-fonte original das telas (marcação + lógica de estado), caso precise de um detalhe exato.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS, com os tokens de `design/tokens.css` mapeados no `tailwind.config`.
- Supabase (auth, Postgres e storage) para dados, login e fotos.
- MapLibre GL JS para o mapa do modo motorhome (tiles do MapTiler; a chave vai no `.env`).
- Claude API (Anthropic) para a Rota IA, chamada **só** do servidor (route handler); a chave nunca vai para o navegador.
- Ícones: lucide-react. Fonte: Inter Tight via `next/font`.
- PWA: manifest + ícones + service worker simples.

Se você tiver um bom motivo para trocar alguma peça da stack, me explique antes de trocar.

## Como trabalhar

1. Leia `docs/PRODUTO.md` e `docs/DESIGN_SYSTEM.md` inteiros e abra as telas de referência antes de escrever código.
2. Me mostre um plano curto por fases, seguindo o "MVP sugerido" do PRODUTO.md, e espere meu OK.
3. **Fase 1:** design system em componentes (Card, GlassCard, DarkCard, Button, Chip, Tile, ListRow, SegmentedControl, Toggle, FloatingNav, BottomSheet) e as 8 telas com os dados de exemplo (seed), navegando entre si, idênticas às referências em 390 px de largura.
4. Depois, siga as fases uma por vez. No fim de cada fase, rode o app, confira as telas contra as referências e me diga o que ficou pronto e o que falta.
5. Tudo em português do Brasil na interface. Código e nomes de variáveis em inglês.

## Regras

- Mobile-first: deve funcionar bem de 360 a 430 px de largura. No desktop, centralize uma coluna de 430 px.
- Alvos de toque com no mínimo 44 px, `aria-label` em botões que só têm ícone, contraste de 4,5:1 e respeito a `prefers-reduced-motion`.
- A Rota IA só **propõe** mudanças. Ela altera dados apenas quando eu toco em "Aplicar".
- Álbum do iCloud: não há API oficial para web. Comece com upload de fotos pelo celular e deixe a leitura de álbum público do iCloud como experimento atrás de um feature flag (detalhes no PRODUTO.md).
- Não coloque chaves de API no código. Use `.env.local` e crie um `.env.example`.
