// Tabelas do Anel. Login (dq_users, dq_sessions) foi mantido do app anterior, assim a mesma conta continua valendo.
// As tabelas antigas do jogo (dq_saves, dq_kv, dq_push) não são apagadas.
const OPT = "ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";

export const TABLES = [
  `CREATE TABLE IF NOT EXISTS dq_users (
     id CHAR(24) PRIMARY KEY,
     email VARCHAR(190) NOT NULL UNIQUE,
     pass VARCHAR(200) NOT NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS dq_sessions (
     token_hash CHAR(64) PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     expires_at DATETIME NOT NULL,
     INDEX (user_id)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_users (
     user_id CHAR(24) PRIMARY KEY,
     name VARCHAR(80) NOT NULL DEFAULT 'Iago',
     ingest_token VARCHAR(80) NOT NULL UNIQUE,
     last_sync DATETIME NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_raw_ingest (
     id BIGINT AUTO_INCREMENT PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     received_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
     bytes INT NOT NULL,
     body_gz LONGBLOB NOT NULL,
     INDEX (user_id, received_at)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_samples (
     user_id CHAR(24) NOT NULL,
     metric VARCHAR(64) NOT NULL,
     ts DATETIME NOT NULL,
     src VARCHAR(120) NOT NULL,
     agg TINYINT NOT NULL DEFAULT 0,
     v DOUBLE NULL,
     vmin DOUBLE NULL,
     vmax DOUBLE NULL,
     extra TEXT NULL,
     PRIMARY KEY (user_id, metric, ts, src),
     INDEX (user_id, ts)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_workouts (
     user_id CHAR(24) NOT NULL,
     start_ts DATETIME NOT NULL,
     name VARCHAR(120) NOT NULL,
     end_ts DATETIME NOT NULL,
     src VARCHAR(120) NOT NULL,
     duration_min DOUBLE NULL,
     kcal DOUBLE NULL,
     avg_hr DOUBLE NULL,
     max_hr DOUBLE NULL,
     extra MEDIUMTEXT NULL,
     PRIMARY KEY (user_id, start_ts, name)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_daily_metrics (
     user_id CHAR(24) NOT NULL,
     day DATE NOT NULL,
     json TEXT NOT NULL,
     updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
     PRIMARY KEY (user_id, day)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_insights (
     user_id CHAR(24) NOT NULL,
     day DATE NOT NULL,
     json TEXT NOT NULL,
     input_hash CHAR(40) NOT NULL,
     source VARCHAR(10) NOT NULL DEFAULT 'ia',
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
     PRIMARY KEY (user_id, day)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_chat (
     id BIGINT AUTO_INCREMENT PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     role VARCHAR(10) NOT NULL,
     text TEXT NOT NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
     INDEX (user_id, id)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_symptoms (
     id BIGINT AUTO_INCREMENT PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     day DATE NOT NULL,
     text VARCHAR(300) NOT NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
     INDEX (user_id, day)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_ingest_log (
     id BIGINT AUTO_INCREMENT PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     received_at DATETIME NOT NULL,
     bytes INT NOT NULL DEFAULT 0,
     ok TINYINT NOT NULL DEFAULT 1,
     samples INT NOT NULL DEFAULT 0,
     workouts INT NOT NULL DEFAULT 0,
     metrics TEXT NULL,
     first_ts DATETIME NULL,
     last_ts DATETIME NULL,
     ms INT NULL,
     error VARCHAR(200) NULL,
     INDEX (user_id, received_at)
   ) ${OPT}`,
  `CREATE TABLE IF NOT EXISTS anel_prefs (
     user_id CHAR(24) PRIMARY KEY,
     app_name VARCHAR(24) NULL
   ) ${OPT}`,
];
