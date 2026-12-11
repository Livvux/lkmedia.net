import { readFileSync } from "node:fs";
import type { APIRoute } from "astro";
import { directory, openStore } from "../../../lib/automation/store";
import { recordEvent, transaction, verifySignature } from "../../../lib/automation/stripe";
export const prerender = false;
export const POST: APIRoute = async ({ request }) => {
  const signature = request.headers.get("stripe-signature");
  const size = Number(request.headers.get("content-length"));
  if (!signature || !request.body || size > 1048576) return new Response(null, { status: 400 });
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    length += part.value.byteLength;
    if (length > 1048576) {
      await reader.cancel();
      return new Response(null, { status: 413 });
    }
    chunks.push(part.value);
  }
  const body = Buffer.concat(chunks).toString("utf8");
  try {
    if (
      !verifySignature(
        body,
        signature,
        readFileSync(`${directory}/webhook`, "utf8").trim(),
        Date.now(),
      )
    )
      return new Response(null, { status: 400 });
    const db = openStore();
    try {
      transaction(db, () => recordEvent(db, JSON.parse(body), Date.now()));
    } finally {
      db.close();
    }
    return new Response(null, { status: 200 });
  } catch {
    return new Response(null, { status: 503 });
  }
};
