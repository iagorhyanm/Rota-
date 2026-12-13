# Backup do app anterior (jogo "Do Quarto ao Mundo")

O Anel substituiu o jogo no mesmo endereço (rota.bylab21.com). Nada do jogo foi perdido:

- **Backup completo da Hostinger (antes do Anel):** feito em 13/12/2026 às 00:43 (Belém), conta `u280212529`:
  - banco do app: `u280212529_rota.20261213034306.sql.gz`
  - arquivos da conta: `u280212529.20261213034306.tar.gz`
  - Onde baixar/restaurar: hPanel → Arquivos → Backups (ficam guardados por ~49 dias).

- **Código completo do jogo:** está no histórico do git, no commit `b1f44a6`
  ("Gravadora: aprovação de singles, feats e repertório…"), branch `claude/eloquent-carson-6g2kzr`
  do repositório `iagorhyanm/Rota-`. Para baixar: no GitHub, abra o commit e use
  "Browse files" → "Code" → "Download ZIP", ou rode `git checkout b1f44a6`.
- **Banco de dados:** as tabelas do jogo (`dq_saves`, `dq_kv`, `dq_push`) **não foram apagadas nem alteradas**.
  O Anel usa tabelas novas com prefixo `anel_`. As contas de login (`dq_users`, `dq_sessions`) continuam as mesmas.
- **Variáveis de ambiente** (DB_*, ANTHROPIC_API_KEY, ANTHROPIC_MODEL): ficam no hPanel e não foram mexidas.

Para voltar o jogo: faça deploy do commit `b1f44a6` (ou reverta os commits do Anel nessa branch).
