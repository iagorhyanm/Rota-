# Rota — especificação do produto

## Visão

Rota é um app de viagens pessoal para quem vive planejando a próxima viagem. Ele junta num lugar só o que hoje fica espalhado: as viagens planejadas, as reservas, a organização com a família, o roteiro de estrada, o inglês do dia a dia, as fotos e uma IA que resolve problemas da viagem.

- **Usuário principal:** Iago, que planeja várias viagens ao mesmo tempo, viaja em família e cria vídeos das viagens.
- **Plataforma:** web app mobile-first, instalável como PWA. Toda tela é desenhada para 390 px de largura e deve funcionar bem de 360 a 430 px.
- **Idioma da interface:** português do Brasil. Datas no formato "6 jul 2027". Moeda em reais ("R$ 1.500,00").

## Telas (ver `design/screens/`)

| # | Tela | Arquivo de referência | Função |
|---|------|------------------------|--------|
| 1 | Início | `Main.html` | Próxima viagem em destaque, cartões das viagens, atalhos e o cartão da Rota IA |
| 2 | Viagem: reservas | `Viagem.html` | Abas Roteiro, Reservas e Grupo; caixa de reservas por e-mail; lista de reservas com status |
| 3 | Grupo / modo família | `Grupo.html` | Membros, votação de paradas, divisão de gastos e "visão simples pros pais" |
| 4 | Modo motorhome | `Motorhome.html` | Mapa da rota, horas dirigindo comparadas com o limite do dia, alertas de posto, camping e água |
| 5 | Inglês na hora | `Ingles.html` | Situações de viagem, comparação entre a frase dita e a mais natural, foco em tempos verbais |
| 6 | Diário | `Diario.html` | Álbum compartilhado do iCloud, fotos por dia e lugar, gerador de rascunho de vídeo |
| 7 | Seus lugares | `Mapa.html` | Mapa pessoal com filtros Já fui / Planejado / Sonho |
| 8 | Rota IA | `IA.html` | Chat com contexto da viagem; propõe mudanças e aplica no roteiro |

Navegação: barra flutuante com 5 destinos (Viagens, Mapa, Rota IA, Diário, Inglês). As telas Viagem, Grupo e Motorhome ficam dentro de uma viagem.

## Funcionalidades em detalhe

### 1. Painel de viagens (Início)
- A próxima viagem aparece em destaque, com destino, evento, data e contagem regressiva ("faltam 209 dias").
- Cartões que deslizam para o lado, um por viagem, com data, resumo e número de pendências.
- Pendências vêm das reservas com status "a reservar" e de checklists da viagem.
- A tela inicial **não** destaca dinheiro. A economia fica dentro de cada viagem e no atalho "Guardar".

### 2. Meta de economia por viagem
- Cada viagem tem custo estimado (em BRL, USD ou EUR, convertido para BRL com a cotação do dia) e valor guardado.
- Projeção do tipo "guardando R$ X por mês, você chega lá em <mês>".
- Alerta quando a moeda da viagem cai (variação semanal acima de um limite).
- Cotação: uma API pública de câmbio (por exemplo, AwesomeAPI para BRL), com cache de 1 hora.

### 3. Caixa de reservas
- Cada usuário tem um endereço do tipo `viagens+<id>@dominio` para encaminhar e-mails de confirmação.
- O backend recebe o e-mail (inbound parse do Postmark, SendGrid ou Resend), usa a IA para extrair tipo, data, local, código e horário, e cria a reserva na viagem certa com o status "Novo".
- O usuário confirma ou corrige a reserva extraída.

### 4. Modo família / grupo
- Convite por link. Papéis: organizador e participante.
- Votação de opções (ex.: "Onde parar na quinta?"), com um voto por pessoa e resultado ao vivo.
- Divisão de gastos: quem pagou, quanto, e saldo de cada um ("Você recebe R$ 95,00").
- "Visão simples": troca a tela por um cartão de letra grande só com o plano do dia (destino, horários, lembrete).

### 5. Modo motorhome / road trip
- Roteiro dia a dia com trechos de estrada.
- Tempo dirigindo no dia comparado com o limite que o grupo definiu.
- Pontos de interesse: postos (com aviso de "último posto por N km"), campings reservados e pontos de água e despejo.
- Mapa real com zoom e GPS: MapLibre GL com tiles do MapTiler ou Mapbox. O mapa desenhado no design é só referência de estilo (cores, rota do dia em verde, rota futura pontilhada).

### 6. Inglês na hora
- Situações por tipo (Motorhome, Restaurante, Hotel, Aeroporto, outras).
- O usuário fala ou digita a frase; a IA devolve a versão mais natural e uma dica curta de gramática.
- Progresso com foco em tempos verbais ("7 de 10 frases no passado certas").
- Voz: Web Speech API para reconhecimento, com alternativa de digitação.

### 7. Diário que vira vídeo
- Fotos e vídeos organizados por dia e lugar da viagem (EXIF: data e GPS).
- **Álbum compartilhado do iCloud:** veja a seção "Integrações" abaixo; não existe API oficial para web.
- Gera um rascunho de vídeo: um corte por dia, legendas e mapa animado da rota. No MVP, o "rascunho" pode ser uma lista de cortes sugeridos (EDL/JSON), exportável para o DaVinci Resolve.

### 8. Mapa de lugares
- Lugares marcados como Já fui, Planejado ou Sonho, com filtros.
- Lugares planejados vêm das viagens automaticamente.

### 9. Rota IA (assistente)
- Sempre sabe qual viagem está aberta ("Olhando: Motorhome pelo Oeste").
- Responde e **propõe ações** em cartões com botões ("Aplicar no roteiro", "Avisar o grupo"). Nada muda sem o usuário tocar no botão.
- Entrada por texto, voz ou foto (ex.: traduzir uma placa).
- Ferramentas que a IA pode chamar: ler e editar o roteiro, ler reservas, calcular economia, consultar clima, buscar lugares.
- Implementação: Claude API (Anthropic) no backend, com tool use. A chave fica só no servidor, nunca no navegador.

## Modelo de dados (rascunho)

- `User` (id, nome, email)
- `Trip` (id, owner_id, título, destino, evento, data_início, data_fim, tipo: avião | road_trip | bate-volta, custo_estimado, moeda, guardado)
- `TripMember` (trip_id, user_id, papel, apelido)
- `Day` (trip_id, número, data, origem, destino, limite_horas_direção)
- `Booking` (trip_id, day_id?, tipo: voo | veículo | hospedagem | camping | ingresso | outro, título, código, status: confirmado | novo | a_reservar, fonte: email | manual, dados_brutos)
- `Poi` (day_id, tipo: posto | camping | água | atração, nome, lat, lng, nota)
- `Poll` / `PollOption` / `Vote`
- `Expense` (trip_id, pagador_id, valor, moeda, descrição, divisão)
- `Place` (user_id, nome, lat, lng, status: já_fui | planejado | sonho, trip_id?)
- `Media` (trip_id, day_id?, autor, url, tipo, tirada_em, lat, lng, origem: upload | icloud)
- `EnglishAttempt` (user_id, situação, frase_dita, frase_sugerida, tópico_gramatical, acertou)
- `AiMessage` (trip_id, papel, conteúdo, ação_proposta, ação_aplicada)

## Integrações e limites reais

- **iCloud (álbum compartilhado):** a Apple não oferece API oficial para ler álbuns compartilhados num site. Opções, em ordem de esforço:
  1. **MVP:** upload direto do celular (o seletor de fotos do iPhone abre a galeria, que inclui os álbuns compartilhados).
  2. Ler um álbum com "Site público" ativado pelo link de compartilhamento. Funciona só para leitura e depende de um endpoint não oficial que pode mudar. Deixar atrás de um *feature flag*.
  3. Versão nativa para iOS no futuro, com PhotoKit, que acessa os álbuns compartilhados de forma oficial.
- **Mapas:** MapLibre GL JS + MapTiler (ou Mapbox). Rotas de carro: OpenRouteService ou Mapbox Directions.
- **Clima:** Open-Meteo (gratuito, sem chave).
- **E-mail de entrada:** Postmark, SendGrid ou Resend (inbound).
- **IA:** Claude API no backend.

## MVP sugerido (ordem de construção)

1. Base do app: design system, navegação flutuante, rotas das 8 telas com os dados de exemplo das referências.
2. Autenticação + CRUD de viagens + tela Início real.
3. Reservas manuais + status + pendências.
4. Rota IA com contexto da viagem (texto) e uma ação: editar o roteiro.
5. Grupo: convite, votação e divisão de gastos.
6. Modo motorhome com mapa real.
7. Diário com upload de fotos.
8. Inglês na hora.
9. Caixa de reservas por e-mail.
10. Integração experimental com álbum público do iCloud e geração de rascunho de vídeo.

## Dados de exemplo (usar como seed)

- **Vocal Livre · Belém (PA):** show em 6 jul 2027, bate-volta de avião saindo de Marabá, com os pais. 2 pendências.
- **Motorhome pelo Oeste dos EUA:** set 2027, 10 dias em loop saindo de Los Angeles: Los Angeles → Las Vegas → Zion → Grand Canyon → volta. Em família (pais, irmão, cunhada, 2 sobrinhos).
- **Férias NY · Orlando · Miami:** 25 out a 8 nov 2027.
- **Lugares:** Estados Unidos (já fui, out 2026), Europa com neve (sonho).
- Os valores em reais, os códigos de reserva e os textos da IA nas telas são **exemplos**.
