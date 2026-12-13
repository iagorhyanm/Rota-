import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { TABLES } from "./schema";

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


function migrate(): Promise<void> {
  return (g.__dqMigrated ??= (async () => {
    for (const sql of TABLES) await pool.query(sql);
  })().catch((e) => {
    g.__dqMigrated = undefined;
    throw e;
  }));
}
