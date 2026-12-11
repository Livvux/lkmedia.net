import { Resolver } from "node:dns/promises";
import { get } from "node:https";
import { isIPv4 } from "node:net";
import { type DefaultTreeAdapterMap, parse } from "parse5";

export function publicHost(input: string) {
  const raw = input.trim();
  if (!raw || raw.length > 300 || /[\\\s@?#]/.test(raw)) throw Error();
  const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  const host = url.hostname;
  if (
    url.port ||
    url.pathname !== "/" ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host) ||
    /\.(internal|local|localhost|home|arpa|test|invalid)$/.test(host)
  )
    throw Error();
  return host;
}

export function publicAddress(ip: string) {
  if (!isIPv4(ip)) return false;
  const [a, b, c] = ip.split(".").map(Number);
  return !(
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113)
  );
}

export function inspectPage(html: string) {
  const queue: DefaultTreeAdapterMap["node"][] = [parse(html)];
  let title = false,
    description = false,
    viewport = false,
    canonical = false,
    form = false,
    contact = false,
    wordpress = false,
    language = false;
  let headings = 0,
    images = 0,
    missing = 0;
  while (queue.length) {
    const node = queue.pop();
    if (!node) break;
    if ("childNodes" in node) for (const child of node.childNodes) queue.push(child);
    if (!("tagName" in node)) continue;
    const attr = (name: string) => node.attrs.find((x) => x.name === name)?.value.trim() ?? "";
    const tag = node.tagName;
    if (tag === "html") language = !!attr("lang");
    if (tag === "title" && node.parentNode?.nodeName === "head")
      title = node.childNodes.some((child) => "value" in child && !!child.value.trim());
    if (tag === "meta") {
      const name = attr("name").toLowerCase();
      if (name === "description") description ||= !!attr("content");
      if (name === "viewport") viewport ||= /width\s*=\s*device-width/i.test(attr("content"));
      if (name === "generator") wordpress ||= /^wordpress\b/i.test(attr("content"));
    }
    if (tag === "h1") headings++;
    if (tag === "link" && attr("rel").toLowerCase() === "canonical") canonical ||= !!attr("href");
    if (tag === "form") form = true;
    if (tag === "a") contact ||= /^(mailto:|tel:)|kontakt|contact/i.test(attr("href"));
    if (tag === "img") {
      images++;
      if (!node.attrs.some((a) => a.name === "alt")) missing++;
    }
    wordpress ||= /\/wp-(?:content|includes)\//i.test(attr("src") || attr("href"));
  }
  return {
    title,
    description,
    viewport,
    headings,
    images,
    missing,
    canonical,
    language,
    contact,
    form,
    wordpress,
  };
}

// Only retrieve the public homepage. Pin the verified address through TLS, even on a DNS change.
export async function checkHomepage(host: string) {
  const resolver = new Resolver({ timeout: 1800, tries: 1 });
  const started = Date.now();
  for (let hop = 0; hop < 2; hop++) {
    const addresses = await resolver.resolve4(host);
    if (!addresses.length || !addresses.every(publicAddress)) throw Error();
    const response = await new Promise<import("node:http").IncomingMessage>((resolve, reject) => {
      get(
        {
          hostname: addresses[0],
          servername: host,
          agent: false,
          signal: AbortSignal.timeout(6000),
          headers: {
            Host: host,
            Accept: "text/html",
            "User-Agent": "LKMedia Website-Check (+https://lkmedia.net/tools/website-check)",
          },
        },
        resolve,
      ).on("error", reject);
    });
    const { statusCode, headers } = response;
    if (statusCode !== 200 || !/^text\/html\b/i.test(headers["content-type"] ?? "")) {
      response.destroy();
      if (statusCode && [301, 302, 307, 308].includes(statusCode) && headers.location) {
        const next = new URL(headers.location, `https://${host}/`);
        if (
          next.protocol === "https:" &&
          publicHost(next.href).replace(/^www\./, "") === host.replace(/^www\./, "")
        ) {
          host = next.hostname;
          continue;
        }
      }
      throw Error();
    }
    const chunks: Buffer[] = [];
    let bytes = 0;
    for await (const part of response) {
      bytes += part.length;
      if (bytes > 1_000_000) throw Error();
      chunks.push(part);
    }
    return {
      host,
      ms: Date.now() - started,
      bytes,
      ...inspectPage(Buffer.concat(chunks).toString()),
    };
  }
  throw Error();
}
