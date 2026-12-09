import "server-only";
import mysql, { type Pool, type PoolConnection, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

// Na Hostinger o MySQL fica no mesmo servidor: DB_HOST=127.0.0.1 (nunca o srvNNNN.hstgr.io).
function createPool(): Pool {
  return mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5,
    charset: "utf8mb4_unicode_ci",
    dateStrings: true, // DATE e DATETIME voltam como texto ("2027-07-06")
    decimalNumbers: true,
    timezone: "Z",
    supportBigNumbers: true,
  });
}

const g = globalThis as unknown as { __rotaPool?: Pool };
export const pool: Pool = (g.__rotaPool ??= createPool());

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Params = any[];
type Executor = Pool | PoolConnection;

export async function query<T = Record<string, unknown>>(sql: string, params: Params = [], conn: Executor = pool): Promise<T[]> {
  const [rows] = await conn.query<RowDataPacket[]>(sql, params);
  return rows as unknown as T[];
}

export async function queryOne<T = Record<string, unknown>>(sql: string, params: Params = [], conn: Executor = pool): Promise<T | null> {
  const rows = await query<T>(sql, params, conn);
  return rows[0] ?? null;
}

export async function execute(sql: string, params: Params = [], conn: Executor = pool): Promise<ResultSetHeader> {
  const [res] = await conn.query<ResultSetHeader>(sql, params);
  return res;
}

export async function transaction<T>(fn: (conn: PoolConnection) => Promise<T>): Promise<T> {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const out = await fn(conn);
    await conn.commit();
    return out;
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}
