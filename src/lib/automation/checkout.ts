import { randomUUID } from "node:crypto";
import { checkHomepage, publicHost } from "../tools/site-check.ts";
import { catalog, type Setup } from "./catalog.ts";
import type { Store } from "./store.ts";

export function parseSetup(form: URLSearchParams): Setup {
  if (form.get("business") !== "yes") throw Error();
  if (form.get("kind") === "monitor")
    return {
      kind: "monitor",
      host: publicHost(form.get("host") ?? ""),
      form: form.get("form") === "yes",
    };
  const company = form.get("company")?.trim() ?? "";
  const color = form.get("color") ?? "";
  const url = new URL(form.get("link") ?? "");
  if (
    form.get("kind") !== "review" ||
    !company ||
    company.length > 80 ||
    /[\r\n]/.test(company) ||
    !/^#[\da-f]{6}$/i.test(color) ||
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    url.href.length > 500
  )
    throw Error();
  const google =
    (url.hostname === "g.page" && /^\/[^/]+(?:\/[^/]+)*\/review\/?$/.test(url.pathname)) ||
    (url.hostname === "search.google.com" &&
      url.pathname === "/local/writereview" &&
      !!url.searchParams.get("placeid")) ||
    (url.hostname === "maps.app.goo.gl" && url.pathname.length > 2) ||
    (/^(?:www\.|maps\.)?google\.(?:de|com)$/.test(url.hostname) &&
      url.pathname.startsWith("/maps/"));
  if (!google) throw Error();
  return { kind: "review", company, color, link: url.href };
}
export async function startCheckout(db: Store, setup: Setup, check = checkHomepage) {
  const heartbeat = db.prepare("SELECT seen FROM worker WHERE id=1").get();
  if (!heartbeat || Number(heartbeat.seen) < Date.now() - 120000) throw Error("offline");
  if (setup.kind === "monitor") {
    const result = await check(setup.host).catch(() => null);
    if (!result || (setup.form && !result.form)) return null;
  }
  const id = randomUUID();
  db.prepare("INSERT INTO drafts(id,setup,created) VALUES(?,?,?)").run(
    id,
    JSON.stringify(setup),
    Date.now(),
  );
  return `${catalog[setup.kind].url}?client_reference_id=${id}`;
}
