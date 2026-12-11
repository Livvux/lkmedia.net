import { accessSync, constants } from "node:fs";
import { sendMail } from "../mailer.ts";
import { checkHomepage } from "../tools/site-check.ts";
import { minute, processOrder } from "./process.ts";
import { claim, directory, openStore, save } from "./store.ts";

const db = openStore();
const api = {
  session: async (id: string) => {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw Error(`Stripe ${res.status}`);
    return res.json();
  },
  subscription: async (id: string) => {
    const row = db.prepare("SELECT status,until FROM subscriptions WHERE id=?").get(id);
    if (!row) throw Error("Waiting for subscription event");
    if (row.status === "active" && Number(row.until) * 1000 <= Date.now()) return "paused";
    return String(row.status);
  },
  check: checkHomepage,
  send: sendMail,
};
async function run() {
  const order = claim(db, Date.now());
  if (!order) return;
  try {
    const result = await processOrder(order, Date.now(), api);
    if (result) save(db, result);
    else db.prepare("DELETE FROM orders WHERE id=?").run(order.id);
  } catch (e) {
    order.attempts++;
    order.due = Date.now() + Math.min(15, 2 ** Math.min(order.attempts - 1, 4)) * minute;
    save(db, order);
    console.error(
      "[products] retry",
      order.setup.kind,
      order.attempts,
      e instanceof Error && /^Stripe \d+$/.test(e.message) ? e.message : "processing",
    );
  }
}
async function unconfigured() {
  const receipt = db
    .prepare(
      "UPDATE receipts SET notified=? WHERE session=(SELECT session FROM receipts WHERE token IS NOT NULL AND notified<=? LIMIT 1) RETURNING session,email,token,kind",
    )
    .get(Date.now() + 300000, Date.now());
  if (!receipt) return;
  const slug = receipt.kind === "monitor" ? "website-monitoring" : "bewertungsassistent";
  await sendMail({
    to: String(receipt.email),
    subject: "Bitte schließen Sie Ihre Bestellung ab",
    text: `Die Zahlung ist eingegangen. Bitte ergänzen Sie Ihre Angaben über diesen persönlichen Link. Es ist keine weitere Zahlung erforderlich.\nhttps://lkmedia.net/produkte/${slug}#setup-${receipt.token}`,
    attachments: [],
  });
  db.prepare("UPDATE receipts SET notified=?,email=NULL WHERE session=?").run(
    Number.MAX_SAFE_INTEGER,
    String(receipt.session),
  );
}
let cleanup = 0;
async function tick() {
  try {
    accessSync(`${directory}/webhook`, constants.R_OK);
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.STRIPE_SECRET_KEY ||
      !process.env.SMTP_HOST
    )
      throw Error("configuration");
    if (Date.now() > cleanup) {
      db.prepare("DELETE FROM drafts WHERE created<?").run(Date.now() - 48 * 60 * minute);
      db.prepare(
        "DELETE FROM receipts WHERE created<? AND token IS NULL AND session NOT IN (SELECT session FROM orders)",
      ).run(Date.now() - 91 * 1440 * minute);
      db.prepare("DELETE FROM subscriptions WHERE status='canceled' AND updated<?").run(
        Math.floor(Date.now() / 1000) - 90 * 86400,
      );
      cleanup = Date.now() + 60 * minute;
    }
    db.prepare("INSERT OR REPLACE INTO worker(id,seen) VALUES(1,?)").run(Date.now());
    await Promise.all([run(), run(), run(), run(), unconfigured()]);
  } catch {
    console.error("[products] worker unavailable");
  }
  setTimeout(tick, 5000).unref();
}
void tick();
