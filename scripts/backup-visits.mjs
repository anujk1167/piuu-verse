// Safe to run while the site is live: VACUUM INTO writes a consistent copy.
import { existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const file = process.env.VISITS_DB_PATH || join(homedir(), ".piuu-verse", "visits.db");
if (!existsSync(file)) {
  console.error(`No visit database at ${file}`);
  process.exit(1);
}

const dir = join(dirname(file), "backups");
mkdirSync(dir, { recursive: true });
const target = join(dir, `visits-${new Date().toISOString().replace(/[:.]/g, "-")}.db`);

const db = new DatabaseSync(file);
db.exec("PRAGMA busy_timeout = 5000");
db.prepare("VACUUM INTO ?").run(target);
db.close();
console.log(`Backed up to ${target}`);
