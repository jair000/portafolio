// Mide si cada tarjeta cabe en pantalla y si la barra superior la tapa.
import { chromium } from "playwright-core";
const base = process.env.PREVIEW_URL ?? "http://localhost:8791/";
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const nav = await chromium.launch({ executablePath: chrome, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [w, h, m] of [[1440, 900, false], [390, 844, true]]) {
  const p = await nav.newPage({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m });
  await p.goto(base, { waitUntil: "networkidle" });
  await p.waitForTimeout(2000);
  const r = await p.evaluate(() => [...document.querySelectorAll("main > section")].map((s) => {
    const panel = s.querySelector("article, .panel, ul") ;
    const items = [...s.querySelectorAll("li")].length;
    const words = (s.innerText || "").split(/\s+/).filter(Boolean).length;
    const pr = panel ? panel.getBoundingClientRect().height : 0;
    return { id: s.id, panelAlto: Math.round(pr), palabras: words };
  }));
  console.log(`${w}x${h} (cabe si panelAlto <= ${h - 110})`);
  console.table(r);
  await p.close();
}
await nav.close();
