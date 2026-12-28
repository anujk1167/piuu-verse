import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { profile } from "@/data/profile";

export type Visits = { total: number; since: string | null };

// The number shown for the very first visit. Only real visits are stored in the database.
const FIRST_VISIT_NUMBER = 100;

let db: DatabaseSync | undefined;

// Lives outside the project folder so a deploy can never overwrite it.
// scripts/backup-visits.mjs resolves the same path; keep them in step.
function open() {
  if (db) return db;
  const file = process.env.VISITS_DB_PATH || join(homedir(), ".piuu-verse", "visits.db");
  mkdirSync(dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS visits (day TEXT PRIMARY KEY, count INTEGER NOT NULL) STRICT;
  `);
  db = conn;
  return conn;
}

/** Adds one visit to today's row (YYYY-MM-DD in the profile's timezone). */
export function recordVisit() {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: profile.timezone }).format(new Date());
  open()
    .prepare("INSERT INTO visits (day, count) VALUES (?, 1) ON CONFLICT (day) DO UPDATE SET count = count + 1")
    .run(day);
}

export function readVisits(): Visits {
  const row = open().prepare("SELECT COALESCE(SUM(count), 0) AS total, MIN(day) AS since FROM visits").get() as Visits;
  return { total: FIRST_VISIT_NUMBER - 1 + row.total, since: row.since };
}
