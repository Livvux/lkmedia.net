// LK Media's verified website entry in the existing self-hosted Umami account.
export const UMAMI_WEBSITE_ID = "f88c7448-64e5-4ca8-a31b-afaf1a079e2c";
export const UMAMI_SCRIPT_URL = "https://rpscripts.net/_sr/s.js";

const PRODUCTION_HOSTS = new Set(["lkmedia.net", "www.lkmedia.net"]);
const PRIVATE_PATH =
  /\/(?:api|admin|auth|account|login|signin|checkout|purchase|reset|password|passwort|onboarding|danke|thanks|aenderung|link|token|session)(?:\/|$)/i;
const PRIVATE_PARAMETER =
  /^(?:session(?:_?id)?|token|access(?:_?token)?|refresh_?token|id_?token|code|state|key|email|order(?:_?id)?|customer(?:_?id)?|password|reset|auth|next)$/i;

export function validUmamiWebsiteId(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

/** The canonical comes from this rendered public page's trusted source, not the request URL. */
export function publicUmamiPath(value: string): string | null {
  if (!value.startsWith("/") || value.startsWith("//") || /[?#\\\s]/.test(value)) return null;
  try {
    if (PRIVATE_PATH.test(decodeURIComponent(value))) return null;
  } catch {
    return null;
  }
  return value.replace(/\/+$/, "") || "/";
}

interface PrivacySignals {
  doNotTrack?: string | null;
  msDoNotTrack?: string | null;
  globalPrivacyControl?: boolean;
}

export function umamiPageAllowed(
  websiteId: string,
  expectedPath: string,
  url: URL,
  privacy: PrivacySignals,
  legacyDoNotTrack?: string | number | null,
): boolean {
  const path = publicUmamiPath(expectedPath);
  const dnt = [legacyDoNotTrack, privacy.doNotTrack, privacy.msDoNotTrack];
  return (
    validUmamiWebsiteId(websiteId) &&
    url.protocol === "https:" &&
    url.port === "" &&
    url.username === "" &&
    url.password === "" &&
    PRODUCTION_HOSTS.has(url.hostname.toLowerCase()) &&
    path !== null &&
    publicUmamiPath(url.pathname) === path &&
    ![...url.searchParams.keys()].some((name) => PRIVATE_PARAMETER.test(name)) &&
    ![...new URLSearchParams(url.hash.slice(1)).keys()].some((name) =>
      PRIVATE_PARAMETER.test(name),
    ) &&
    !dnt.some((value) => value === 1 || value === "1" || value === "yes") &&
    privacy.globalPrivacyControl !== true
  );
}

interface UmamiPayload {
  website: string;
  hostname: string;
  url: string;
  title: string;
  referrer: string;
  name?:
    | "contact_click"
    | "checkout_click"
    | "demo_click"
    | "ai_demo"
    | "package_click"
    | "pricing_click";
  data?: { target: string };
}

/** Only fixed destinations are reported; link queries, fragments and labels never leave the page. */
export function conversionLink(
  href: string,
  pagePath: string,
): Pick<UmamiPayload, "name" | "data"> | null {
  let url: URL;
  try {
    // A skip link or jump to the FAQ is not a contact or package selection.
    if (href.startsWith("#")) {
      if (!["#pakete", "#branchen", "#preis"].includes(href)) return null;
      href = pagePath + href;
    }
    url = new URL(href, "https://lkmedia.net");
  } catch {
    return null;
  }
  if (url.username || url.password || url.port) return null;
  if (url.protocol === "mailto:" && url.pathname === "lucas@lkmedia.net") {
    return { name: "contact_click", data: { target: "email" } };
  }
  if (url.protocol !== "https:") return null;
  if (url.hostname === "cal.com" && url.pathname === "/lucas-lkmedia/15min") {
    return { name: "contact_click", data: { target: "appointment" } };
  }
  const contactPaths: (string | null)[] = ["/kontakt", "/en/contact"];
  if (PRODUCTION_HOSTS.has(url.hostname) && contactPaths.includes(publicUmamiPath(url.pathname))) {
    return {
      name: "contact_click",
      data: { target: url.hash === "#termin" ? "appointment" : "form" },
    };
  }
  const products: Record<string, string> = {
    "/docweb": "docweb",
    "/handwerk": "handwerkweb",
    "/fahrschule-webdesign": "fahrschulweb",
  };
  if (PRODUCTION_HOSTS.has(url.hostname)) {
    const path = publicUmamiPath(url.pathname);
    if (path === "/" && url.hash === "#pakete") {
      return { name: "package_click", data: { target: "overview" } };
    }
    if (path === "/leistungen" && url.hash === "#branchen") {
      return { name: "package_click", data: { target: "comparison" } };
    }
    if (path && Object.hasOwn(products, path) && (!url.hash || url.hash === "#preis")) {
      return {
        name: url.hash === "#preis" ? "pricing_click" : "package_click",
        data: { target: products[path] },
      };
    }
  }
  const product = products[pagePath];
  if (product && url.hostname === "buy.stripe.com" && /^\/[a-zA-Z0-9]+$/.test(url.pathname)) {
    return { name: "checkout_click", data: { target: product } };
  }
  const demos: Record<string, string> = {
    "docweb.lkmedia.net": "docweb",
    "handwerk.lkmedia.net": "handwerkweb",
    "fahrschule.lkmedia.net": "fahrschulweb",
  };
  if (Object.hasOwn(demos, url.hostname) && url.pathname === "/") {
    return { name: "demo_click", data: { target: demos[url.hostname] } };
  }
  return null;
}

declare global {
  interface Window {
    umami?: { track: (payload: UmamiPayload) => Promise<void> };
  }
}

/** This Astro site uses full document navigation; each public document sends once. */
export function startUmami(websiteId: string, expectedPath: string): void {
  const allowed = () =>
    umamiPageAllowed(
      websiteId,
      expectedPath,
      new URL(window.location.href),
      navigator as Navigator & PrivacySignals,
      (window as Window & { doNotTrack?: string | number }).doNotTrack,
    );
  if (!allowed() || document.getElementById("lkmedia-umami-script")) return;

  const payload = (): UmamiPayload => ({
    website: websiteId,
    hostname: window.location.hostname,
    url: publicUmamiPath(expectedPath) ?? "/",
    title: document.title,
    referrer: "",
  });
  const click = (event: MouseEvent) => {
    if (
      (event.type === "click" && event.button !== 0) ||
      (event.type === "auxclick" && event.button !== 1)
    )
      return;
    if (!allowed() || !window.umami || !(event.target instanceof Element)) return;
    const link = event.target.closest("a[href]");
    const href = link?.getAttribute("href");
    const conversion =
      href === "#anfrage" && document.querySelector('#anfrage form[action="/api/contact"]')
        ? { name: "contact_click" as const, data: { target: "form" } }
        : event.target.closest("button[data-contact-calendar]")
          ? { name: "contact_click" as const, data: { target: "appointment" } }
          : href && conversionLink(href, expectedPath);
    if (conversion) void window.umami.track({ ...payload(), ...conversion }).catch(() => {});
  };
  document.addEventListener("click", click);
  // Die KI-Demo meldet nur ihre zwei festen Schritte, nie Eingaben.
  document.addEventListener("lkmedia:demo", (event) => {
    const action = (event as CustomEvent<{ action?: string }>).detail?.action;
    if (!allowed() || !window.umami || (action !== "generate" && action !== "approve")) return;
    void window.umami
      .track({ ...payload(), name: "ai_demo", data: { target: action } })
      .catch(() => {});
  });
  document.addEventListener("auxclick", click);

  let sent = false;
  const send = () => {
    if (sent || document.visibilityState !== "visible" || !allowed() || !window.umami) return;
    sent = true;
    document.removeEventListener("visibilitychange", send);
    void window.umami.track(payload()).catch(() => {});
  };

  const script = document.createElement("script");
  script.id = "lkmedia-umami-script";
  script.src = UMAMI_SCRIPT_URL;
  script.defer = true;
  script.referrerPolicy = "no-referrer";
  script.dataset.websiteId = websiteId;
  script.dataset.autoTrack = "false";
  script.dataset.doNotTrack = "true";
  script.dataset.excludeSearch = "true";
  script.dataset.excludeHash = "true";
  script.dataset.domains = [...PRODUCTION_HOSTS].join(",");
  script.addEventListener(
    "load",
    () => {
      document.addEventListener("visibilitychange", send);
      send();
    },
    { once: true },
  );
  document.head.append(script);
}
