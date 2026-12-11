import { strToU8, zipSync } from "fflate";
import QRCode from "qrcode";
import type { Setup } from "./catalog.ts";

export async function reviewKit(config: Extract<Setup, { kind: "review" }>) {
  const { company, link, color } = config;
  const htmlEscape = (s: string) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const qr = await QRCode.toBuffer(link, { width: 1200, margin: 4, errorCorrectionLevel: "M" });
  const html = (print: boolean) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${htmlEscape(company)} · Ihre Bewertung</title>
<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer">
<style>
*{box-sizing:border-box}body{margin:0;color:#171715;font:18px/1.5 system-ui,sans-serif;background:#f7f5f0;display:grid;place-items:center;min-height:100vh}
main{width:min(92%,560px);margin:24px auto;text-align:center;padding:clamp(20px,5vw,56px);background:white;border-top:12px solid ${color};overflow-wrap:anywhere}
h1{font-size:clamp(28px,5vw,44px);line-height:1.12;letter-spacing:-.04em}img{width:205px;max-width:90%;display:block;margin:auto}
a,button{display:inline-block;background:#161615;color:white;padding:14px 22px;text-decoration:none;border:0;border-radius:30px;font:inherit;cursor:pointer}
@media print{@page{size:A5;margin:12mm}body{background:white;min-height:0}main{width:100%;margin:0;padding:7mm 0;break-inside:avoid}button,a{display:none}img{width:54mm}h1{font-size:24pt}}
</style></head>
<body><main><strong>${htmlEscape(company)}</strong><h1>Wie war Ihr Besuch?</h1>
<p>Ihre ehrliche Meinung hilft uns und anderen Gästen. Vielen Dank für Ihre Zeit.</p>
${print ? "<p>Scannen Sie den Code mit Ihrer Handykamera und bewerten Sie uns auf Google.</p>" : `<a rel="noreferrer" href="${htmlEscape(link)}">Auf Google bewerten</a>`}
<img src="data:image/png;base64,${qr.toString("base64")}" alt="QR-Code zur Google-Bewertung">
${print ? '<button onclick="window.print()">Drucken oder PDF sichern</button>' : ""}</main></body></html>`;
  return Buffer.from(
    zipSync({
      "bewertung.html": strToU8(html(false)),
      "druckkarte-a5.html": strToU8(html(true)),
      "qr-code.png": qr,
      "Anleitung.txt": strToU8(
        `${company}\n\n1. Öffnen und prüfen Sie bewertung.html. Laden Sie die Datei in Ihren Webspace und verlinken Sie sie von Ihrer Website. Die Gestaltung ist eingebettet. Ergänzen Sie vor Veröffentlichung die Links zu Ihrem Impressum und Datenschutz.\n2. Öffnen Sie druckkarte-a5.html im Browser und drucken Sie auf A5 ohne Kopf- und Fußzeilen oder speichern Sie als PDF. Testen Sie den QR-Code vor dem Druck. Er führt direkt zu Google.\n3. qr-code.png können Sie auch auf eigenen Drucksachen verwenden. Bewahren Sie den weißen Rand.\n\nZiel: ${link}`,
      ),
      "Textvorlagen.txt": strToU8(
        `Persönlich\nWie war Ihr Besuch bei uns? Wenn Sie möchten, teilen Sie Ihre Erfahrung über diesen QR-Code.\n\nKurznachricht\nDanke für Ihren Besuch bei ${company}. Wir freuen uns über Ihre ehrliche Bewertung: ${link}\n\nE-Mail\nBetreff: Wie war Ihre Erfahrung bei ${company}?\n\nGuten Tag,\nwas hat gut funktioniert und wo können wir uns verbessern? Wenn Sie einen Moment Zeit haben, freuen wir uns über Ihre Rückmeldung auf Google.\n${link}\n\nVielen Dank!\nIhr Team von ${company}`,
      ),
    }),
  );
}
