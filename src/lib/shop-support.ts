import type { Lang } from "./i18n";

export type SupportResult =
  | { kind: "draft"; source: string; detail: string; reply: string }
  | { kind: "handoff"; reason: string };

// Fiktive, fest auswählbare Beispiele. Der Abgleich ist kein Identitätsnachweis für echte Shops.
const examples = [
  { order: "TEST-1042", sender: "mira@example.invalid", shop: "sent", carrier: "handed-over" },
  {
    order: "TEST-1043",
    sender: "noah@example.invalid",
    shop: "processing",
    carrier: "unconfirmed",
  },
  { order: "TEST-1044", sender: "lea@example.invalid", shop: "processing", carrier: "handed-over" },
] as const;

export function checkSupport(order: string, sender: string, lang: Lang = "de"): SupportResult {
  const en = lang === "en";
  const entry = examples.find((row) => row.order === order && row.sender === sender);
  if (!entry) {
    return {
      kind: "handoff",
      reason: en
        ? "We can’t reliably match this request to an order. Verify the customer’s identity and check the order record before replying."
        : "Die Anfrage lässt sich nicht sicher zuordnen. Bitte prüfen Sie die Angaben persönlich.",
    };
  }

  if (entry.shop === "sent" && entry.carrier === "handed-over") {
    return {
      kind: "draft",
      source: en ? `Shipping log · ${entry.order}` : `Versandprotokoll · ${entry.order}`,
      detail: en
        ? "Handed to the carrier. No delivery date confirmed."
        : "An den Paketdienst übergeben. Ein Liefertermin ist noch offen.",
      reply: en
        ? `Hello,\n\nYour order ${entry.order} has been handed to the carrier. A delivery date has not been confirmed.\n\nKind regards,\nThe support team`
        : `Guten Tag,\n\nIhre Bestellung ${entry.order} wurde an den Paketdienst übergeben. Ein Liefertermin ist noch nicht bestätigt.\n\nViele Grüße vom Support-Team`,
    };
  }

  if (entry.shop === "processing" && entry.carrier === "unconfirmed") {
    return {
      kind: "draft",
      source: en ? `Order summary · ${entry.order}` : `Bestellübersicht · ${entry.order}`,
      detail: en
        ? "Processing. Dispatch has not been confirmed."
        : "In Bearbeitung. Der Versand ist noch nicht bestätigt.",
      reply: en
        ? `Hello,\n\nWe’re processing your order ${entry.order}. We don’t have confirmation of dispatch yet.\n\nKind regards,\nThe support team`
        : `Guten Tag,\n\nwir bearbeiten Ihre Bestellung ${entry.order}. Eine Versandbestätigung liegt uns noch nicht vor.\n\nViele Grüße vom Support-Team`,
    };
  }

  return {
    kind: "handoff",
    reason: en
      ? "The records disagree. Please review the order yourself."
      : "Die Angaben in den Quellen widersprechen sich. Bitte klären Sie den Fall persönlich.",
  };
}
