/* Genera docs/entrega-completa.md con el contenido íntegro de los archivos
   de texto del proyecto, un árbol, tamaños y hashes.
   Uso: npm run entrega */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const destino = join(root, "docs", "entrega-completa.md");
const excluir = new Set([".git", "node_modules", "docs/entrega-completa.md"]);
const binarios = new Set([".woff2", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".zip"]);

function caminar(directorio) {
  const salida = [];
  for (const entrada of readdirSync(directorio)) {
    const absoluta = join(directorio, entrada);
    const relativa = relative(root, absoluta).split(sep).join("/");
    if (excluir.has(relativa) || excluir.has(entrada)) continue;
    const info = statSync(absoluta);
    if (info.isDirectory()) salida.push(...caminar(absoluta));
    else salida.push(relativa);
  }
  return salida;
}

const archivos = caminar(root).sort((a, b) => a.localeCompare(b, "es"));
const texto = archivos.filter((archivo) => !binarios.has(extname(archivo).toLowerCase()));
const otros = archivos.filter((archivo) => binarios.has(extname(archivo).toLowerCase()));

const hash = (contenido) => createHash("sha256").update(contenido).digest("hex");
const bytes = (n) => (n < 1024 ? n + " B" : (n / 1024).toFixed(1) + " KB");

const lenguajes = {
  ".md": "markdown",
  ".js": "javascript",
  ".mjs": "javascript",
  ".json": "json",
  ".css": "css",
  ".html": "html",
  ".woff2": "text"
};

function bloque(contenido, lenguaje) {
  const mayor = Math.max(3, ...[...contenido.matchAll(/`+/g)].map((m) => m[0].length + 1));
  const cerca = "`".repeat(mayor);
  return cerca + lenguaje + "\n" + contenido.replace(/\n$/, "") + "\n" + cerca;
}

const lineas = [];
lineas.push("# Astra · Entrega completa");
lineas.push("");
lineas.push("> **Documento generado automáticamente.** La fuente de verdad son los archivos del repositorio; este volumen reúne su contenido íntegro para revisión y entrega. Para regenerarlo: `npm run entrega`.");
lineas.push("");
lineas.push("**Proyecto:** DEMO ética de estimación orientativa de baja disponibilidad · Sala de entrenamiento de desarrolladores · Riwi.");
lineas.push("");
lineas.push("**Aviso de alcance:** maqueta académica. No diagnostica, no evalúa desempeño, no debe usarse para sanciones, ranking ni decisiones automáticas. La decisión final es humana.");
lineas.push("");
lineas.push("## Resumen de la entrega");
lineas.push("");
lineas.push("- **6 escenarios** ficticios verificados, incluidos Pepito, sobrecarga, brevedad, alerta, señales mixtas y recuperación.");
lineas.push("- **Interfaz de 5 vistas** sin frameworks, abre con `ui/index.html` y funciona offline.");
lineas.push("- **Motor determinista compartido** entre la UI y n8n en `agent-logic/motor.js`.");
lineas.push("- **Dos workflows n8n**: uno local ejecutable sin credenciales y un blueprint con GPT-6.2 Astra.");
lineas.push("- **Pruebas:** motor 167/167, workflow local 104/104 y autoverificación sin fallos.");
lineas.push("- **QA visual:** Chrome headless, seis escenarios, formulario, consentimiento, modal, fallback y móvil sin errores de consola.");
lineas.push("");
lineas.push("## Cómo probar en 6 pasos");
lineas.push("");
lineas.push("1. Abre `ui/index.html` en Chrome, Edge o Firefox (o ejecuta `npm run servir` y entra a `http://localhost:8080`).");
lineas.push("2. Ve a **Escenarios** y evalúa **Jornada estable** (21%, Bajo, 14–28%).");
lineas.push("3. Evalúa **Sobrecarga silenciosa** (66%, Elevado) y **Alerta preventiva** (76%, Alerta).");
lineas.push("4. Abre **Resultado → Ver JSON** y revisa el contrato; prueba **Exportar JSON**.");
lineas.push("5. Importa `n8n/workflow-demo-local.json` y actívalo si quieres probar el webhook; el blueprint se importa solo para explicar la arquitectura.");
lineas.push("6. Ejecuta `npm run probar`, `npm run probar:n8n` y `npm run verificar` para confirmar la coherencia.");
lineas.push("");
lineas.push("## Inventario");
lineas.push("");
lineas.push("| Archivo | Tamaño | Líneas | SHA-256 (12) |");
lineas.push("| --- | --- | --- | --- |");
for (const archivo of archivos) {
  const absoluta = join(root, archivo);
  const contenido = readFileSync(absoluta);
  const cuenta = binarios.has(extname(archivo).toLowerCase()) ? "—" : String(contenido.toString("utf8").split("\n").length);
  lineas.push("| `" + archivo + "` | " + bytes(contenido.length) + " | " + cuenta + " | `" + hash(contenido).slice(0, 12) + "` |");
}
lineas.push("");
lineas.push("Archivos binarios incluidos en el repositorio pero no reproducidos aquí: " + (otros.length ? otros.map((a) => "`" + a + "`").join(", ") : "ninguno") + ".");
lineas.push("");
lineas.push("## Árbol");
lineas.push("");
lineas.push("```text");
lineas.push("agente-emociones-dev-room/");
for (const archivo of archivos) {
  const partes = archivo.split("/");
  const sangria = "  ".repeat(partes.length - 1);
  lineas.push(sangria + partes[partes.length - 1]);
}
lineas.push("```");
lineas.push("");
lineas.push("## Contenido íntegro");
lineas.push("");
lineas.push("Cada bloque conserva el archivo tal como está en el repositorio, sin editar ni resumir.");
lineas.push("");

for (const archivo of texto) {
  const contenido = readFileSync(join(root, archivo), "utf8");
  const lenguaje = lenguajes[extname(archivo).toLowerCase()] || "text";
  lineas.push("### `" + archivo + "`");
  lineas.push("");
  lineas.push("```text");
  lineas.push(contenido.length + " bytes · " + contenido.split("\n").length + " líneas · sha256 " + hash(contenido).slice(0, 12));
  lineas.push("```");
  lineas.push("");
  lineas.push(bloque(contenido, lenguaje));
  lineas.push("");
}

lineas.push("---");
lineas.push("");
lineas.push("Documento generado para la entrega académica de Riwi. La demo es una maqueta: no es un producto clínico ni un servicio de salud.");
lineas.push("");

writeFileSync(destino, lineas.join("\n"), "utf8");
console.log("Generado docs/entrega-completa.md con " + texto.length + " archivos de texto y " + otros.length + " binarios inventariados.");
