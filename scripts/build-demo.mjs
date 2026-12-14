import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "data", "escenarios.json");
const target = join(root, "ui", "escenarios.js");

const data = JSON.parse(readFileSync(source, "utf8"));

if (!Array.isArray(data.escenarios) || data.escenarios.length < 4) {
  throw new Error("data/escenarios.json debe incluir al menos 4 escenarios.");
}

const header = `/* ARCHIVO GENERADO AUTOMÁTICAMENTE por scripts/build-demo.mjs.
   Fuente de verdad: data/escenarios.json
   No editar a mano: ejecuta \`npm run build\` después de cambiar los escenarios. */

`;

const body = `window.ESCENARIOS = ${JSON.stringify(data, null, 2)};\n`;
writeFileSync(target, header + body, "utf8");

console.log(`Generado ${target} con ${data.escenarios.length} escenarios.`);
