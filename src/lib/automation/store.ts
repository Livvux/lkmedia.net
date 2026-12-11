import { DatabaseSync } from "node:sqlite";
import type { Setup } from "./catalog.ts";

export const directory = "/var/lib/lkmedia-products";
export interface Order {
  id: string;
  session: string;
  setup: Setup;
  state: "pending" | "active" | "paused" | "closed" | "delivered";
  email: string;
  subscription: string;
  failures: number;
  down: boolean;
  checked: number;
  duration: number;
  created: number;
  due: number;
  attempts: number;
}
export function openStore(path = `${directory}/db/orders.sqlite`) {
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA busy_timeout=5000;
 PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, session TEXT UNIQUE NOT NULL, data TEXT NOT NULL, due INTEGER NOT NULL, lease INTEGER NOT NULL DEFAULT 0);
 CREATE INDEX IF NOT EXISTS due_orders ON orders(due);
 CREATE TABLE IF NOT EXISTS drafts(id TEXT PRIMARY KEY, setup TEXT NOT NULL, created INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS subscriptions(id TEXT PRIMARY KEY, status TEXT NOT NULL, updated INTEGER NOT NULL, until INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS receipts(session TEXT PRIMARY KEY, kind TEXT NOT NULL, token TEXT UNIQUE, email TEXT, created INTEGER NOT NULL, notified INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS worker(id INTEGER PRIMARY KEY, seen INTEGER NOT NULL);`);
  return db;
}
export type Store = ReturnType<typeof openStore>;
export function createOrder(db: Store, id: string, session: string, setup: Setup, now: number) {
  const order: Order = {
    id,
    session,
    setup,
    state: "pending",
    email: "",
    subscription: "",
    failures: 0,
    down: false,
    checked: 0,
    duration: 0,
    created: now,
    due: now,
    attempts: 0,
  };
  db.prepare(
    "INSERT INTO orders(id,session,data,due) VALUES(?,?,?,?) ON CONFLICT(id) DO NOTHING",
  ).run(id, session, JSON.stringify(order), now);
}
export function lookup(db: Store, session: string): Order | undefined {
  const row = db.prepare("SELECT data FROM orders WHERE session=?").get(session);
  return row ? JSON.parse(String(row.data)) : undefined;
}
export function claim(db: Store, now: number): Order | undefined {
  const row = db
    .prepare(
      "UPDATE orders SET lease=? WHERE id=(SELECT id FROM orders WHERE due<=? AND lease<=? ORDER BY due LIMIT 1) RETURNING data",
    )
    .get(now + 180000, now, now);
  return row ? JSON.parse(String(row.data)) : undefined;
}
export function save(db: Store, o: Order) {
  db.prepare("UPDATE orders SET data=?, due=?,lease=0 WHERE id=?").run(
    JSON.stringify(o),
    o.due,
    o.id,
  );
}
