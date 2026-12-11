import type { APIRoute } from "astro";
import { reviewKit } from "../../../lib/automation/package";
import { lookup, type Order, openStore } from "../../../lib/automation/store";
export const prerender = false;
export const POST: APIRoute = async ({ request }) => {
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
  if (
    request.headers.get("content-type")?.split(";")[0] !== "text/plain" ||
    !Number(request.headers.get("content-length")) ||
    Number(request.headers.get("content-length")) > 220
  )
    return new Response(null, { status: 400 });
  const key = await request.text();
  const db = openStore();
  try {
    if (/^cs_live_[a-zA-Z0-9]+$/.test(key)) {
      const order = lookup(db, key);
      if (order)
        return Response.json(
          { state: order.state, download: order.state === "delivered" ? order.id : undefined },
          { headers },
        );
    } else if (/^[a-f0-9-]{36}$/.test(key)) {
      const row = db.prepare("SELECT data FROM orders WHERE id=?").get(key);
      const o: Order | undefined = row ? JSON.parse(String(row.data)) : undefined;
      if (o?.state === "delivered" && o.setup.kind === "review" && o.due > Date.now()) {
        const kit = await reviewKit(o.setup);
        return new Response(new Uint8Array(kit), {
          headers: {
            ...headers,
            "Content-Type": "application/zip",
            "Content-Disposition": 'attachment; filename="lk-media-bewertung.zip"',
          },
        });
      }
    }
    return new Response(null, { status: 404, headers });
  } finally {
    db.close();
  }
};
