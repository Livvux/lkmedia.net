import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { catalog, type Setup } from "./catalog.ts";
import { createOrder, type Store } from "./store.ts";

export interface PaidSession {
  id: string;
  status: string;
  payment_status: string;
  currency: string;
  amount_total: number;
  mode: string;
  livemode: boolean;
  payment_link: string;
  client_reference_id?: string;
  customer_details?: { email?: string };
  subscription?: string;
}
export function paid(kind: Setup["kind"], s: PaidSession) {
  const item = catalog[kind];
  return (
    s.livemode === true &&
    /^cs_live_[a-zA-Z0-9]+$/.test(s.id) &&
    s.status === "complete" &&
    s.payment_status === "paid" &&
    s.mode === item.mode &&
    s.currency === "eur" &&
    s.amount_total === item.amount &&
    s.payment_link === item.link &&
    !!s.customer_details?.email &&
    (kind === "review" || /^sub_[A-Za-z0-9]+$/.test(s.subscription ?? ""))
  );
}
export function verifySignature(body: string, header: string, secret: string, now: number) {
  const parts = header.split(",");
  const t = parts.find((x) => x.startsWith("t="))?.slice(2);
  if (!t || !/^\d+$/.test(t) || Math.abs(now / 1000 - Number(t)) > 300 || !secret) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest();
  return parts.some(
    (x) => /^v1=[a-f0-9]{64}$/.test(x) && timingSafeEqual(expected, Buffer.from(x.slice(3), "hex")),
  );
}
type Subscription = {
  id: string;
  status: string;
  metadata?: { lk_product?: string };
  pause_collection?: unknown;
  current_period_end?: number;
  items?: { data: { price: { id: string }; current_period_end?: number }[] };
};
interface Invoice {
  subscription?: string;
  parent?: { subscription_details?: { subscription?: string } };
  lines?: {
    data: {
      price?: { id: string };
      pricing?: { price_details?: { price?: string } };
      period?: { end: number };
    }[];
  };
}
export function recordEvent(
  db: Store,
  event: { type: string; created: number; livemode: boolean; data: { object: unknown } },
  now: number,
) {
  if (!event.livemode) return;
  const obj = event.data.object;
  if (event.type === "checkout.session.completed") {
    const s = obj as PaidSession;
    const kind = s.payment_link === catalog.monitor.link ? "monitor" : "review";
    if (!paid(kind, s)) return;
    const draft = db
      .prepare("SELECT setup FROM drafts WHERE id=?")
      .get(s.client_reference_id ?? "");
    const config: Setup | undefined = draft ? JSON.parse(String(draft.setup)) : undefined;
    const configured = config?.kind === kind;
    const inserted = db
      .prepare("INSERT OR IGNORE INTO receipts(session,kind,token,email,created) VALUES(?,?,?,?,?)")
      .run(
        s.id,
        kind,
        configured ? null : randomUUID(),
        configured ? null : (s.customer_details?.email ?? ""),
        now,
      );
    if (inserted.changes && configured) createOrder(db, randomUUID(), s.id, config, now);
    return;
  }
  let id: string,
    status: string,
    until = 0;
  if (event.type.startsWith("customer.subscription.")) {
    const s = obj as Subscription;
    if (
      s.metadata?.lk_product !== "monitor" ||
      s.items?.data[0]?.price.id !== catalog.monitor.price
    )
      return;
    id = s.id;
    status =
      event.type === "customer.subscription.deleted"
        ? "canceled"
        : s.pause_collection
          ? "paused"
          : s.status;
    until = s.items.data[0]?.current_period_end ?? s.current_period_end ?? 0;
  } else if (event.type === "invoice.payment_failed" || event.type === "invoice.paid") {
    const invoice = obj as Invoice;
    const line = invoice.lines?.data.find(
      (x) => (x.price?.id ?? x.pricing?.price_details?.price) === catalog.monitor.price,
    );
    if (!line) return;
    id = invoice.parent?.subscription_details?.subscription ?? invoice.subscription ?? "";
    status = event.type === "invoice.paid" ? "active" : "past_due";
    until = line.period?.end ?? 0;
  } else return;
  if (!id) return;
  db.prepare(`INSERT INTO subscriptions(id,status,updated,until) VALUES(?,?,?,?)
 ON CONFLICT(id) DO UPDATE SET status=excluded.status,updated=excluded.updated,until=max(subscriptions.until,excluded.until)
 WHERE subscriptions.status!='canceled' AND (excluded.status='canceled' OR excluded.updated>subscriptions.updated OR (excluded.updated=subscriptions.updated AND subscriptions.status='incomplete'))`).run(
    id,
    status,
    event.created,
    until,
  );
}
export function transaction<T>(db: Store, action: () => T) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = action();
    db.exec("COMMIT");
    return result;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
