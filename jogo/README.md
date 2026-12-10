# Do Quarto ao Mundo: pacote completo

O jogo de gestão de carreira do Iago, com o seu save atual (Ano 3, 31 de julho, dia 942).

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `jogar.html` | O jogo pronto, com o seu save embutido. Abra no navegador (celular ou PC) e ele continua de onde você parou. |
| `PROMPT_CLAUDE_CODE.md` | A especificação completa para o Claude Code gerar o sistema de verdade (app com backend, contas e save na nuvem), incluindo as melhorias novas. |
| `save/save_anthony_ano3_dia942.json` | O seu save, em JSON. Dá para importar em qualquer versão: no app **Ajustes → Importar save**, ou no sistema novo. |
| `docs/universo.md` | O universo do jogo: personagens, regras de mundo, linha do tempo da sua partida. |
| `prototipo/` | O código-fonte do protótipo (`index.html` + `game.js`) e a versão publicada inteira, como referência para o Claude Code. |

## Como continuar o save

1. **Mais rápido:** abra `jogar.html`. Na primeira vez, ele carrega o save embutido. Depois disso, o progresso fica salvo naquele navegador.
2. **No jogo publicado no Claude:** o save continua guardado na sua conta, então é só abrir o jogo. O app novo **Ajustes** permite exportar o save completo a qualquer momento.
3. **No sistema novo:** entregue esta pasta ao Claude Code com o pedido abaixo. Ele deve importar o `save/*.json` como o primeiro save da sua conta.

## Como pedir ao Claude Code

Abra o Claude Code dentro desta pasta e diga:

> Leia o PROMPT_CLAUDE_CODE.md e construa o sistema seguindo a especificação. Use o protótipo em `prototipo/` como referência de regras e visual, e importe `save/save_anthony_ano3_dia942.json` como o save da minha conta.

## Observações sobre o save

- Estão no save: dinheiro, fãs, as 23 faixas, os 3 álbuns, os 2 Grammys, os créditos, a casa em Los Angeles, os documentos, o inglês do Iago, os contatos e os leads que estavam abertos.
- O histórico das conversas e o feed do Trending foram resumidos para o arquivo ficar leve. O mundo volta a se encher sozinho na primeira semana jogada.
- As letras completas coladas nas faixas autorais não vieram para o pacote. Os títulos, as notas e os números das faixas foram mantidos.
- Para levar o save **inteiro** (com todas as conversas), use **Ajustes → Exportar save** no jogo publicado e salve o texto num arquivo `.json`.
