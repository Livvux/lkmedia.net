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

export function checkSupport(order: string, sender: string): SupportResult {
  const entry = examples.find((row) => row.order === order && row.sender === sender);
  if (!entry) {
    return {
      kind: "handoff",
      reason:
        "Die Anfrage lässt sich nicht sicher zuordnen. Bitte prüfen Sie die Angaben persönlich.",
    };
  }

  if (entry.shop === "sent" && entry.carrier === "handed-over") {
    return {
      kind: "draft",
      source: `Versandprotokoll · ${entry.order}`,
      detail: "An den Paketdienst übergeben. Ein Liefertermin ist noch offen.",
      reply: `Guten Tag,\n\nIhre Bestellung ${entry.order} wurde an den Paketdienst übergeben. Ein Liefertermin ist noch nicht bestätigt.\n\nViele Grüße vom Support-Team`,
    };
  }

  if (entry.shop === "processing" && entry.carrier === "unconfirmed") {
    return {
      kind: "draft",
      source: `Bestellübersicht · ${entry.order}`,
      detail: "In Bearbeitung. Der Versand ist noch nicht bestätigt.",
      reply: `Guten Tag,\n\nwir bearbeiten Ihre Bestellung ${entry.order}. Eine Versandbestätigung liegt uns noch nicht vor.\n\nViele Grüße vom Support-Team`,
    };
  }

  return {
    kind: "handoff",
    reason: "Die Angaben in den Quellen widersprechen sich. Bitte klären Sie den Fall persönlich.",
  };
}
