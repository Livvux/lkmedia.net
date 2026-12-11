import type { APIRoute } from "astro";
import { clientIp } from "../../lib/client-ip";
import { checkHomepage, publicHost } from "../../lib/tools/site-check";

export const prerender = false;
const usage = new Map<string, number>();
let reset = 0;
let active = 0;
export const POST: APIRoute = async ({ request, clientAddress }) => {
  const reply = (status: number, result: unknown = {}) =>
    Response.json(result, { status, headers: { "Cache-Control": "no-store" } });
  if (
    request.headers.get("content-type")?.split(";")[0] !== "text/plain" ||
    Number(request.headers.get("content-length")) > 512 ||
    !Number(request.headers.get("content-length"))
  )
    return reply(400);
  const ip = clientIp(request, clientAddress);
  if (Date.now() > reset) {
    usage.clear();
    reset = Date.now() + 60_000;
  }
  const count = usage.get(ip) ?? 0;
  if (count >= 8 || usage.size >= 1000) return reply(429);
  usage.set(ip, count + 1);
  let host: string;
  try {
    host = publicHost(await request.text());
  } catch {
    return reply(400);
  }
  if (active >= 6) return reply(429);
  active++;
  try {
    return reply(200, await checkHomepage(host));
  } catch {
    return reply(422);
  } finally {
    active--;
  }
};
