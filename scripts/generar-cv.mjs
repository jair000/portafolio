// Genera public/CV_Jairo_Perez.pdf desde scripts/cv.html (A4, una hoja).
import { chromium } from "playwright-core";
import path from "node:path";
import { pathToFileURL } from "node:url";

const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const origen = pathToFileURL(path.join(process.cwd(), "scripts", "cv.html")).href;
const salida = path.join(process.cwd(), "public", "CV_Jairo_Perez.pdf");
const navegador = await chromium.launch({ executablePath: chrome });
const pagina = await navegador.newPage();
await pagina.goto(origen);
await pagina.pdf({ path: salida, format: "A4", preferCSSPageSize: true, printBackground: true });
await navegador.close();
console.log("CV generado:", salida);
