import { randomUUID } from "node:crypto";
import type { APIRoute } from "astro";
import { parseSetup, startCheckout } from "../../../lib/automation/checkout";
import { createOrder, openStore } from "../../../lib/automation/store";
import { transaction } from "../../../lib/automation/stripe";

import { clientIp } from "../../../lib/client-ip";

export const prerender = false;
let reset = 0;
const usage = new Map<string, number>();
export const POST: APIRoute = async ({ request, clientAddress }) => {
  const fail = (status: number, error: string) => Response.json({ error }, { status });
  const length = Number(request.headers.get("content-length"));
  if (
    !length ||
    length > 4096 ||
    request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded"
  )
    return fail(400, "Ungültige Eingabe.");
  if (Date.now() > reset) {
    usage.clear();
    reset = Date.now() + 60000;
  }
  const ip = clientIp(request, clientAddress);
  const count = usage.get(ip) ?? 0;
  if (count >= 5 || usage.size >= 500)
    return fail(429, "Bitte versuchen Sie es in einer Minute erneut.");
  usage.set(ip, count + 1);
  const form = new URLSearchParams(await request.text());
  let setup: ReturnType<typeof parseSetup>;
  try {
    setup = parseSetup(form);
  } catch {
    return fail(
      400,
      "Bitte prüfen Sie Ihre Angaben. Verwenden Sie für Bewertungen den direkten Google-Bewertungslink und für das Monitoring nur eine Domain.",
    );
  }
  try {
    const db = openStore();
    try {
      const token = form.get("token");
      if (token) {
        const configured = transaction(db, () => {
          const receipt = db
            .prepare(
              "UPDATE receipts SET token=NULL,email=NULL WHERE token=? AND kind=? RETURNING session",
            )
            .get(token, setup.kind);
          if (!receipt) return false;
          createOrder(db, randomUUID(), String(receipt.session), setup, Date.now());
          return true;
        });
        return configured
          ? Response.json({ configured: true })
          : fail(400, "Dieser Einrichtungslink ist ungültig oder wurde bereits verwendet.");
      }
      const url = await startCheckout(db, setup);
      if (!url)
        return fail(
          422,
          "Die Startseite oder das gewünschte Formular ist nicht abrufbar. Bitte prüfen Sie die Domain mit der Live-Probe.",
        );
      return Response.json({ url }, { headers: { "Cache-Control": "no-store" } });
    } finally {
      db.close();
    }
  } catch {
    return fail(
      503,
      "Der Checkout ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.",
    );
  }
};
