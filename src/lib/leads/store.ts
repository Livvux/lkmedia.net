import { randomBytes } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import {
  DISCOVERY_CHANNELS,
  discoveryChannel,
  leadSource,
  SERVICES,
  serviceInterest,
} from "../lead-source.ts";

export function leadId() {
  return randomBytes(6).toString("hex");
}

export function berlinDay(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(now);
}

function checkDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || new Date(day).toISOString().slice(0, 10) !== day)
    throw Error("Datum als JJJJ-MM-TT angeben");
}

export function withLeads<T>(path: string, readOnly: boolean, action: (db: DatabaseSync) => T) {
  const db = new DatabaseSync(path, { readOnly });
  try {
    db.exec("PRAGMA busy_timeout=1000");
    if (!readOnly) {
      db.exec(`CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY, day TEXT NOT NULL, channel TEXT NOT NULL,
        source TEXT NOT NULL, service TEXT NOT NULL, discovery TEXT NOT NULL
      ) STRICT;
      CREATE TABLE IF NOT EXISTS reviews (
        revision INTEGER PRIMARY KEY, id TEXT NOT NULL REFERENCES leads(id),
        updated TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        quality TEXT NOT NULL, meeting TEXT NOT NULL, offer TEXT NOT NULL,
        outcome TEXT NOT NULL, paid TEXT NOT NULL
      ) STRICT;
      CREATE INDEX IF NOT EXISTS reviews_id ON reviews(id, revision);
      CREATE VIEW IF NOT EXISTS current_leads AS
        SELECT l.*, coalesce(r.quality,'open') quality, coalesce(r.meeting,'no') meeting,
          coalesce(r.offer,'no') offer, coalesce(r.outcome,'open') outcome,
          coalesce(r.paid,'no') paid
        FROM leads l LEFT JOIN reviews r ON r.revision=(
          SELECT max(revision) FROM reviews WHERE id=l.id
        )`);
    }
    return action(db);
  } finally {
    db.close();
  }
}

export function recordLead(
  db: DatabaseSync,
  id: string,
  day: string,
  channel: string,
  service: string,
  discovery: string,
  source = "",
) {
  checkDay(day);
  if (
    !/^[a-f0-9]{12}$/.test(id) ||
    !["form", "email", "phone", "appointment", "personal"].includes(channel)
  )
    throw Error("Ungültige Kennung oder Kontaktweg");
  db.prepare("INSERT INTO leads(id,day,channel,source,service,discovery) VALUES(?,?,?,?,?,?)").run(
    id,
    day,
    channel,
    channel === "form" ? leadSource(source) : "",
    serviceInterest(service),
    discoveryChannel(discovery),
  );
}

const options = {
  quality: ["open", "yes", "no", "duplicate", "spam", "test", "existing"],
  meeting: ["yes", "no"],
  offer: ["yes", "no"],
  outcome: ["open", "won", "lost"],
  paid: ["yes", "no"],
};

export function review(db: DatabaseSync, id: string, changes: string[]) {
  if (!changes.length) throw Error("Bewertung fehlt");
  const values = new Map<string, string>();
  for (const change of changes) {
    const [key, value] = change.split("=");
    if (
      !Object.hasOwn(options, key) ||
      !options[key as keyof typeof options].includes(value) ||
      change !== `${key}=${value}` ||
      values.has(key)
    )
      throw Error("Ungültige Bewertung");
    values.set(key, value);
  }
  // Ein neuer Stand je Änderung. Frühere Bewertungen bleiben nachvollziehbar.
  const result = db
    .prepare(`INSERT INTO reviews(id,quality,meeting,offer,outcome,paid)
    SELECT id,coalesce(?,quality),coalesce(?,meeting),coalesce(?,offer),coalesce(?,outcome),coalesce(?,paid)
    FROM current_leads WHERE id=?`)
    .run(
      values.get("quality") ?? null,
      values.get("meeting") ?? null,
      values.get("offer") ?? null,
      values.get("outcome") ?? null,
      values.get("paid") ?? null,
      id,
    );
  if (result.changes !== 1) throw Error("Kennung unbekannt");
}

export function runLeads(db: DatabaseSync, args: string[]) {
  const [command, first, second, third, fourth] = args;
  if (command === "init" && args.length === 1)
    return db.prepare("SELECT count(*) records FROM current_leads").get();
  if (
    command === "add" &&
    args.length === 5 &&
    first !== "form" &&
    Object.hasOwn(SERVICES, third) &&
    Object.hasOwn(DISCOVERY_CHANNELS, fourth)
  ) {
    const id = leadId();
    recordLead(db, id, second, first, third, fourth);
    return { id };
  }
  if (command === "set") {
    review(db, first, args.slice(2));
    return db.prepare("SELECT * FROM current_leads WHERE id=?").get(first);
  }
  if ((command !== "report" && command !== "list") || args.length !== 3)
    throw Error("Aufruf siehe docs/seo/measurement.md");
  checkDay(first);
  checkDay(second);
  if (first > second) throw Error("Zeitraum vertauscht");
  if (command === "list")
    return db
      .prepare("SELECT * FROM current_leads WHERE day BETWEEN ? AND ? ORDER BY day,id")
      .all(first, second);
  return db
    .prepare(`SELECT service,discovery,source,channel,
    count(*) records,
    sum(quality IN ('open','yes','no')) enquiries,
    sum(quality='open') pending,
    sum(quality='yes') qualified,
    sum(quality IN ('open','yes','no') AND meeting='yes') meetings,
    sum(quality IN ('open','yes','no') AND offer='yes') offers,
    sum(quality IN ('open','yes','no') AND outcome='won') won,
    sum(quality IN ('open','yes','no') AND paid='yes') paid
    FROM current_leads WHERE day BETWEEN ? AND ?
    GROUP BY service,discovery,source,channel ORDER BY service,discovery,source,channel`)
    .all(first, second);
}
