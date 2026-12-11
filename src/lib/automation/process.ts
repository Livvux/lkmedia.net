import type { OutgoingMail } from "../mailer.ts";
import type { checkHomepage } from "../tools/site-check.ts";
import { portal } from "./catalog.ts";
import type { Order } from "./store.ts";
import { type PaidSession, paid } from "./stripe.ts";

export interface Dependencies {
  session: (id: string) => Promise<PaidSession>;
  subscription: (id: string) => Promise<string>;
  check: typeof checkHomepage;
  send: (message: OutgoingMail) => Promise<void>;
}
export const minute = 60_000;
const day = 1440 * minute;
export async function processOrder(
  original: Order,
  now: number,
  api: Dependencies,
): Promise<Order | null> {
  const o = { ...original, attempts: 0 };
  if (o.state === "delivered" || o.state === "closed") return null;
  const mail = (subject: string, text: string) =>
    api.send({ to: o.email, subject, text, attachments: [] });
  const manage =
    "\n\nRechnungen, Zahlungsmittel und Kündigung zum Ende des bezahlten Monats finden Sie im Stripe-Kundenportal. Melden Sie sich mit Ihrer Bestelladresse an:\n" +
    portal;
  if (o.state === "pending") {
    const s = await api.session(o.session);
    if (s.status === "expired") return null;
    if (s.id !== o.session || !paid(o.setup.kind, s)) {
      if (s.status === "complete" && s.payment_status === "paid") throw Error("Payment mismatch");
      o.due = now + (now - o.created < 10 * minute ? 15000 : 5 * minute);
      return now - o.created > 3 * day ? null : o;
    }
    o.email = s.customer_details?.email ?? "";
    if (!/^[^\s,;<>@]+@[^\s,;<>@]+$/.test(o.email)) throw Error("Invalid recipient");
    if (o.setup.kind === "review") {
      await mail(
        "Ihr Bewertungspaket von lk media",
        `Ihr Paket für ${o.setup.company} ist bereit. Öffnen Sie diesen persönlichen Link innerhalb von 90 Tagen, um die ZIP-Datei mit Bewertungsseite, QR-Code, Druckkarte und Textvorlagen zu laden. Bitte geben Sie den Link nicht weiter.\n\nhttps://lkmedia.net/bestellung#${o.id}\n\nPrüfen Sie den QR-Code vor dem Druck.`,
      );
      o.state = "delivered";
      o.email = "";
      o.due = now + 90 * day;
      return o;
    }
    o.subscription = s.subscription ?? "";
  }
  if (o.setup.kind !== "monitor") throw Error("Order type");
  const sub = await api.subscription(o.subscription);
  const host = o.setup.host;
  if (["canceled", "incomplete_expired"].includes(sub)) {
    o.state = "closed";
    o.due = now + day;
    o.email = "";
    return o;
  }
  if (sub !== "active") {
    if (o.state !== "paused")
      await mail(
        "Monitoring pausiert",
        `Für ${host} liegt kein aktives, bezahltes Abo vor. Die Prüfungen pausieren, bis Stripe das Abo wieder aktiviert.${manage}`,
      );
    o.state = "paused";
    o.due = now + 5 * minute;
    return o;
  }
  const result = await api.check(host).catch(() => null);
  const failed = !result || (o.setup.form && !result.form);
  o.checked = now;
  o.duration = result?.ms ?? 0;
  o.failures = failed ? o.failures + 1 : 0;
  const description = `Wir prüfen die HTTPS-Startseite von ${host} alle fünf Minuten${o.setup.form ? " einschließlich des Formulars im HTML" : ""}. Nach zwei fehlgeschlagenen Prüfungen in Folge erhalten Sie eine Warnung und nach der Erholung eine Entwarnung.`;
  if (o.state !== "active") {
    await mail(
      `Website-Monitoring aktiv · ${host}`,
      description +
        (failed
          ? "\n\nDie erste Prüfung war nicht erfolgreich."
          : `\n\nErster HTML-Abruf: ${o.duration} ms.`) +
        manage,
    );
  } else if (o.failures >= 2 && !o.down) {
    await mail(
      `Monitoring-Warnung · ${host}`,
      (result
        ? "Das erwartete Formular fehlt im HTML."
        : "Die HTTPS-Startseite konnte nicht abgerufen werden.") +
        " Zwei aufeinanderfolgende Prüfungen sind fehlgeschlagen. Prüfen Sie die Seite auch von Ihrem Standort aus. Eine Zugriffssperre für automatisierte Abrufe kann ebenfalls die Ursache sein." +
        manage,
    );
    o.down = true;
  } else if (!failed && o.down) {
    await mail(
      `Entwarnung · ${host}`,
      `Die Prüfung ist wieder erfolgreich. HTML-Abruf: ${o.duration} ms.${manage}`,
    );
    o.down = false;
  }
  o.state = "active";
  o.due = now + 5 * minute;
  return o;
}
