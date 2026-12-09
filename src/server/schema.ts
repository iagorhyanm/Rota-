import "server-only";
import { execute, query } from "./db";

/**
 * Esquema do banco. Cada migração roda uma vez, em ordem, e fica registrada em schema_migrations.
 * Para mudar o banco, ADICIONE uma migração no fim; nunca edite uma que já rodou em produção.
 * Roda sozinho quando o servidor sobe (src/instrumentation.ts).
 */
const MIGRATIONS: { id: string; sql: string[] }[] = [
  {
    id: "001_base",
    sql: [
      `CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(80) NOT NULL,
        email VARCHAR(190) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS sessions (
        token_hash CHAR(64) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX (user_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS trips (
        id VARCHAR(36) PRIMARY KEY,
        owner_id VARCHAR(36) NOT NULL,
        title VARCHAR(120) NOT NULL,
        card_title VARCHAR(60) NULL,
        destination VARCHAR(120) NOT NULL,
        destination_region VARCHAR(40) NULL,
        subtitle VARCHAR(120) NULL,
        event VARCHAR(120) NULL,
        summary VARCHAR(160) NULL,
        header_note VARCHAR(160) NULL,
        group_label VARCHAR(60) NULL,
        kind ENUM('flight','road_trip','day_trip') NOT NULL DEFAULT 'flight',
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        date_label VARCHAR(40) NULL,
        estimated_cost BIGINT NOT NULL DEFAULT 0,
        currency ENUM('BRL','USD','EUR') NOT NULL DEFAULT 'BRL',
        saved BIGINT NOT NULL DEFAULT 0,
        monthly_saving BIGINT NOT NULL DEFAULT 0,
        fx_alert_pct DECIMAL(5,2) NOT NULL DEFAULT 2.00,
        inbox_token VARCHAR(16) NOT NULL UNIQUE,
        album_url VARCHAR(255) NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX (owner_id),
        FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS trip_members (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NULL,
        nickname VARCHAR(40) NOT NULL,
        role ENUM('organizer','participant') NOT NULL DEFAULT 'participant',
        position INT NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY trip_user (trip_id, user_id),
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )`,
      `CREATE TABLE IF NOT EXISTS trip_invites (
        token VARCHAR(32) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        member_id VARCHAR(36) NULL,
        created_by VARCHAR(36) NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS days (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        number INT NOT NULL,
        date DATE NOT NULL,
        origin VARCHAR(120) NOT NULL,
        origin_lat DOUBLE NULL,
        origin_lng DOUBLE NULL,
        destination VARCHAR(120) NOT NULL,
        dest_lat DOUBLE NULL,
        dest_lng DOUBLE NULL,
        drive_limit_minutes INT NULL,
        drive_minutes INT NULL,
        drive_km INT NULL,
        route_geojson MEDIUMTEXT NULL,
        plan TEXT NULL,
        reminder VARCHAR(200) NULL,
        UNIQUE KEY trip_day (trip_id, number),
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS bookings (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        day_number INT NULL,
        type ENUM('flight','vehicle','lodging','camping','ticket','other') NOT NULL DEFAULT 'other',
        title VARCHAR(160) NOT NULL,
        note VARCHAR(255) NULL,
        code VARCHAR(80) NULL,
        starts_at VARCHAR(40) NULL,
        place VARCHAR(160) NULL,
        status ENUM('confirmed','new','to_book') NOT NULL DEFAULT 'to_book',
        source ENUM('email','manual') NOT NULL DEFAULT 'manual',
        raw MEDIUMTEXT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX (trip_id),
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS checklist_items (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        text VARCHAR(200) NOT NULL,
        done TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS pois (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        day_number INT NOT NULL,
        type ENUM('fuel','camping','water','attraction') NOT NULL,
        name VARCHAR(160) NOT NULL,
        note VARCHAR(255) NULL,
        lat DOUBLE NULL,
        lng DOUBLE NULL,
        source ENUM('manual','osm') NOT NULL DEFAULT 'manual',
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS polls (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        question VARCHAR(200) NOT NULL,
        created_by VARCHAR(36) NULL,
        closed TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS poll_options (
        id VARCHAR(36) PRIMARY KEY,
        poll_id VARCHAR(36) NOT NULL,
        label VARCHAR(120) NOT NULL,
        position INT NOT NULL DEFAULT 0,
        seed_votes INT NOT NULL DEFAULT 0,
        FOREIGN KEY (poll_id) REFERENCES polls(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS votes (
        poll_id VARCHAR(36) NOT NULL,
        member_id VARCHAR(36) NOT NULL,
        option_id VARCHAR(36) NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (poll_id, member_id),
        FOREIGN KEY (poll_id) REFERENCES polls(id) ON DELETE CASCADE,
        FOREIGN KEY (member_id) REFERENCES trip_members(id) ON DELETE CASCADE,
        FOREIGN KEY (option_id) REFERENCES poll_options(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS expenses (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        payer_member_id VARCHAR(36) NOT NULL,
        amount BIGINT NOT NULL,
        currency ENUM('BRL','USD','EUR') NOT NULL DEFAULT 'BRL',
        amount_brl BIGINT NOT NULL,
        description VARCHAR(160) NOT NULL,
        split_member_ids TEXT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
        FOREIGN KEY (payer_member_id) REFERENCES trip_members(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS settlements (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        from_member_id VARCHAR(36) NOT NULL,
        to_member_id VARCHAR(36) NOT NULL,
        amount BIGINT NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS places (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        name VARCHAR(160) NOT NULL,
        note VARCHAR(200) NULL,
        lat DOUBLE NULL,
        lng DOUBLE NULL,
        status ENUM('been','planned','dream') NOT NULL,
        trip_id VARCHAR(36) NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS media (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NOT NULL,
        day_number INT NULL,
        author_user_id VARCHAR(36) NULL,
        kind ENUM('photo','video') NOT NULL,
        file_name VARCHAR(120) NULL,
        thumb_name VARCHAR(120) NULL,
        remote_url TEXT NULL,
        remote_thumb_url TEXT NULL,
        mime VARCHAR(60) NULL,
        width INT NULL,
        height INT NULL,
        duration_s DOUBLE NULL,
        taken_at DATETIME NULL,
        lat DOUBLE NULL,
        lng DOUBLE NULL,
        origin ENUM('upload','icloud') NOT NULL DEFAULT 'upload',
        external_id VARCHAR(120) NULL,
        caption VARCHAR(200) NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX (trip_id, day_number),
        UNIQUE KEY ext (trip_id, external_id),
        FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS english_attempts (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        situation VARCHAR(40) NOT NULL,
        prompt VARCHAR(255) NOT NULL,
        said TEXT NOT NULL,
        suggested TEXT NOT NULL,
        tip VARCHAR(300) NULL,
        grammar_topic VARCHAR(60) NULL,
        correct TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX (user_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS ai_messages (
        id VARCHAR(36) PRIMARY KEY,
        trip_id VARCHAR(36) NULL,
        user_id VARCHAR(36) NOT NULL,
        role ENUM('user','assistant') NOT NULL,
        content MEDIUMTEXT NOT NULL,
        action_json MEDIUMTEXT NULL,
        action_status ENUM('proposed','applied','dismissed') NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        INDEX (user_id, trip_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `CREATE TABLE IF NOT EXISTS kv_cache (
        k VARCHAR(190) PRIMARY KEY,
        v MEDIUMTEXT NOT NULL,
        expires_at DATETIME NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS dismissals (
        user_id VARCHAR(36) NOT NULL,
        k VARCHAR(120) NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, k)
      )`,
    ],
  },
  {
    // País de cada lugar, para agrupar a tela "Seus lugares".
    id: "002_places_country",
    sql: [
      `ALTER TABLE places ADD COLUMN country VARCHAR(80) NULL, ADD COLUMN country_code CHAR(2) NULL`,
    ],
  },
  {
    // Link público (só leitura) do roteiro, para mandar no WhatsApp.
    id: "003_trip_share",
    sql: [`ALTER TABLE trips ADD COLUMN share_token VARCHAR(32) NULL, ADD UNIQUE KEY uq_trips_share (share_token)`],
  },
];

let ran: Promise<void> | null = null;

export function migrate(): Promise<void> {
  return (ran ??= run().catch((e) => {
    ran = null; // tenta de novo na próxima chamada
    throw e;
  }));
}

async function run() {
  await execute(`CREATE TABLE IF NOT EXISTS schema_migrations (id VARCHAR(80) PRIMARY KEY, ran_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
  const done = new Set((await query<{ id: string }>(`SELECT id FROM schema_migrations`)).map((r) => r.id));
  for (const m of MIGRATIONS) {
    if (done.has(m.id)) continue;
    for (const stmt of m.sql) await execute(stmt);
    await execute(`INSERT INTO schema_migrations (id) VALUES (?)`, [m.id]);
    console.log(`[rota] migração ${m.id} aplicada`);
  }
}
