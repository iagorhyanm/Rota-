# Rota — pacote para o Claude Code

Tudo o que o Claude Code precisa para construir o app Rota a partir do esboço.

## Como usar

1. Descompacte esta pasta dentro de uma pasta nova de projeto (ex.: `~/Projetos/rota/rota-handoff`).
2. Abra o Claude Code na pasta do projeto (`~/Projetos/rota`).
3. Abra `PROMPT_CLAUDE_CODE.md`, copie o texto abaixo da linha e cole no Claude Code.
4. Ele vai ler tudo, propor um plano por fases e esperar seu OK antes de começar.

## O que tem aqui

```
rota-handoff/
├── README.md                ← este arquivo
├── PROMPT_CLAUDE_CODE.md    ← o prompt pra colar
├── docs/
│   ├── PRODUTO.md           ← telas, funcionalidades, dados, integrações, MVP
│   └── DESIGN_SYSTEM.md     ← cores, tipos, componentes, movimento
└── design/
    ├── tokens.css           ← variáveis CSS prontas
    ├── tokens.json          ← os mesmos tokens em JSON
    ├── screens/
    │   ├── index.html       ← abra no navegador: as 8 telas lado a lado
    │   └── *.html           ← cada tela sozinha (clicável)
    └── source/              ← código-fonte original do esboço
```

## Antes de começar, tenha à mão

- Conta no **Supabase** (gratuita), para login, banco e fotos.
- Chave da **Claude API** (console.anthropic.com), para a Rota IA.
- Chave do **MapTiler** (gratuita), para o mapa.

Os valores em reais, os códigos de reserva e as respostas da IA nas telas são exemplos.
