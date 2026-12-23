import { promises as fs } from "node:fs";
import path from "node:path";
import type { InvitationData, InvitationViewRecord, RsvpRecord } from "../schema";
import { SEED_INVITATIONS, SEED_RSVPS, SEED_VIEWS } from "./seed";

interface LocalDbSchema {
  invitations: InvitationData[];
  rsvps: RsvpRecord[];
  views: InvitationViewRecord[];
}

const DATA_DIR =
  process.env.VERCEL === "1"
    ? path.join("/tmp", "utsav-data")
    : path.join(process.cwd(), ".data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function createInitialDb(): LocalDbSchema {
  return {
    invitations: structuredClone(SEED_INVITATIONS),
    rsvps: structuredClone(SEED_RSVPS),
    views: structuredClone(SEED_VIEWS),
  };
}

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureDbFile(): Promise<LocalDbSchema> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as LocalDbSchema;
    if (!Array.isArray(parsed.invitations)) {
      throw new Error("Invalid db.json");
    }
    return parsed;
  } catch {
    const initial = createInitialDb();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

export async function readLocalDb(): Promise<LocalDbSchema> {
  return ensureDbFile();
}

export async function mutateLocalDb<T>(fn: (db: LocalDbSchema) => T | Promise<T>): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await ensureDbFile();
    result = await fn(db);
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${DB_PATH}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_PATH);
  };
  writeQueue = writeQueue.then(run, run);
  await writeQueue;
  return result;
}
