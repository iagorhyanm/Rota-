# Rota — design system

Estilo inspirado na referência "Rayah Multi-Currency Wallet App" (Behance): fundo claro com brilho verde-menta, cartões de vidro menta, verde-floresta quase preto para ações principais, números grandes com tipografia apertada e navegação flutuante de vidro.

Os valores exatos estão em `design/tokens.css` e `design/tokens.json`. Em caso de dúvida, os arquivos de `design/screens/` são a fonte da verdade visual.

## Cores

| Token | Hex | Uso |
|-------|-----|-----|
| `--ink` | `#0C1F1B` | Texto principal |
| `--primary` | `#0E2E28` | Botões principais, cartões escuros, item ativo da navegação |
| `--muted` | `#5E6B67` | Texto secundário (contraste 5,6:1 no branco) |
| `--faint` | `#7D8A85` | Parte "apagada" de títulos grandes (ex.: "· PA"). Só em texto de 24 px ou mais |
| `--line` | `#E4EBE8` | Bordas e divisórias |
| `--bg` | `#F5F8F6` | Fundo das telas |
| `--glow` | `#DDF3E8` | Brilho radial no topo do fundo |
| `--mint` | `#CDEFE0` | Chips, botão da IA, destaques suaves |
| `--mint-glass-from` / `--mint-glass-to` | `#D6F1E4` → `#EFFAF4` | Gradiente dos cartões de vidro |
| `--success` | `#1F9D6B` | Ícones e pontos de status positivo, rota do dia no mapa |
| `--success-text` | `#157A53` | Texto positivo ("Você recebe R$ 95,00") |
| `--success-bg` | `#E6F6EE` | Fundo de chips "Confirmado" |
| `--warn-bg` / `--warn-text` | `#FEF3E2` / `#8A4F08` | Pendências ("Reservar", "Último posto") |
| `--plan` | `#5B6BB5` | Marcador "Planejado" no mapa |
| `--dream` | `#D9822B` | Marcador "Sonho" no mapa |

Fundo da tela: `radial-gradient(120% 38% at 50% 0%, #DDF3E8 0%, #F5F8F6 62%)`.

## Tipografia

- Fonte: **Inter Tight** (Google Fonts), pesos 400, 500, 600 e 700. Alternativa: system-ui.
- O tracking diminui conforme o tamanho aumenta:

| Estilo | Tamanho / altura | Peso | Tracking |
|--------|------------------|------|----------|
| Display (destino, valores) | 46 / 52 | 600 | -0.035em |
| Título de tela | 28 / 32 | 600 | -0.02em |
| Título de seção | 17 | 600 | -0.01em |
| Corpo destaque | 15 / 21 | 500 | 0 |
| Corpo | 14 / 20 | 400–600 | 0 |
| Secundário | 12–13 | 400–500 | 0 |
| Chip / legenda | 11 | 600 | 0 |

Nunca usar texto menor que 11 px.

## Forma e espaço

- Raios: cartões 22 px; tiles de atalho 20 px; bolhas de chat 20 px, com o canto do lado de quem fala em 6 px; botões e chips em pílula (999 px); ícones em círculo.
- Espaçamento: margem lateral 20 px; espaço entre blocos 12–18 px; padding de cartão 16 px.
- Sombras suaves: cartão de vidro `0 8px 24px rgba(14,46,40,.07)`; navegação `0 12px 32px rgba(12,31,27,.12)`.

## Componentes

- **Cartão branco:** fundo `#FFF`, borda 1 px `--line`, raio 22.
- **Cartão de vidro menta:** gradiente 155° de `#D6F1E4` para `#EFFAF4`, borda 1 px branca, sombra suave.
- **Cartão escuro:** `--primary` com listras diagonais sutis: `repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 2px, transparent 2px 10px)`. Texto branco; texto secundário `#B9CEC7`.
- **Botão primário:** pílula de 40–44 px de altura, fundo `--primary`, texto branco 13 px / 600.
- **Botão secundário:** pílula com fundo `#F1F5F3` e texto `--ink`.
- **Chip de status:** pílula com 11 px / 600 e cores do status.
- **Tile de atalho:** 76 px de altura, ícone de 20 px e rótulo de 11 px; o principal é escuro e os outros brancos com borda.
- **Navegação flutuante:** pílula de vidro com 64 px de altura, 36 px das laterais e 22 px do fundo; `background: rgba(255,255,255,.8)`, `backdrop-filter: blur(20px) saturate(180%)`, borda branca. Cinco botões circulares de 48 px; o ativo fica com fundo `--primary` e ícone branco; o da IA fica sempre com fundo `--mint`. Cada botão tem `aria-label`.
- **Linha de lista:** ícone em círculo de 44 px, título 14/600 e subtítulo 12 `--muted`, chip à direita, divisória `--line`.
- **Controle segmentado:** trilho `#E7EEEB` com raio 22; item ativo é uma pílula branca com sombra leve.
- **Interruptor:** 50 × 30 px; trilho `--primary` quando ligado e `#C9D3CF` quando desligado; bolinha branca de 24 px.
- **Bottom sheet (motorhome):** raio superior de 28 px, alça de 36 × 5 px e sobreposição de 28 px sobre o mapa.
- **Ícones:** traço de 1,8 px, cantos arredondados, estilo Lucide. Nunca emoji.

## Movimento

- Toque: botões e links encolhem para `scale(.97)` em 120 ms ease-out, com resposta imediata ao apertar.
- Interruptor: a bolinha desliza em 220 ms `cubic-bezier(.2,.8,.2,1)`; a cor muda em 200 ms.
- Folhas e drawers: spring sem quique (damping 1.0, response ~0,35 s). Quique leve só depois de gestos com impulso (arrastar e soltar).
- Cartões de viagem deslizam com scroll-snap.
- `prefers-reduced-motion: reduce`: sem escala nem deslize; só troca de opacidade.
- `prefers-reduced-transparency`: a navegação fica branca sólida, sem blur.

## Acessibilidade

- Contraste mínimo de 4,5:1 para texto (o `--faint` só aparece em texto grande).
- Alvo de toque de no mínimo 44 × 44 px.
- Botões de verdade (`<button>`, `<a href>`), com `aria-label` nos que só têm ícone.
- Campos com `<label>` (pode ser visualmente oculto).
- Status nunca só por cor: sempre com texto ("Confirmado", "Reservar").
