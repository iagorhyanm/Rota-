import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

// Na Hostinger o MySQL fica no mesmo servidor: DB_HOST=127.0.0.1 (nunca o srvNNNN.hstgr.io).
const g = globalThis as unknown as { __dqPool?: Pool; __dqMigrated?: Promise<void> };

export const pool: Pool = (g.__dqPool ??= mysql.createPool({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
  charset: "utf8mb4_unicode_ci",
  timezone: "Z",
}));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Params = any[];

export async function query<T>(sql: string, params: Params = []): Promise<T[]> {
  await migrate();
  const [rows] = await pool.query<RowDataPacket[]>(sql, params);
  return rows as unknown as T[];
}

export async function queryOne<T>(sql: string, params: Params = []): Promise<T | null> {
  return (await query<T>(sql, params))[0] ?? null;
}

export async function execute(sql: string, params: Params = []): Promise<ResultSetHeader> {
  await migrate();
  const [res] = await pool.query<ResultSetHeader>(sql, params);
  return res;
}

const TABLES = [
  `CREATE TABLE IF NOT EXISTS dq_users (
     id CHAR(24) PRIMARY KEY,
     email VARCHAR(190) NOT NULL UNIQUE,
     pass VARCHAR(200) NOT NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS dq_sessions (
     token_hash CHAR(64) PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     expires_at DATETIME NOT NULL,
     INDEX (user_id)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS dq_saves (
     user_id CHAR(24) NOT NULL,
     slot TINYINT NOT NULL DEFAULT 1,
     json LONGTEXT NOT NULL,
     saved_at BIGINT NOT NULL,
     version INT NOT NULL,
     updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
     PRIMARY KEY (user_id, slot)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS dq_kv (
     k VARCHAR(64) PRIMARY KEY,
     v TEXT NOT NULL
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS dq_push (
     id CHAR(64) PRIMARY KEY,
     user_id CHAR(24) NOT NULL,
     sub TEXT NOT NULL,
     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
     last_sent BIGINT NOT NULL DEFAULT 0,
     last_save BIGINT NOT NULL DEFAULT 0,
     INDEX (user_id)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

function migrate(): Promise<void> {
  return (g.__dqMigrated ??= (async () => {
    for (const sql of TABLES) await pool.query(sql);
  })().catch((e) => {
    g.__dqMigrated = undefined;
    throw e;
  }));
}
