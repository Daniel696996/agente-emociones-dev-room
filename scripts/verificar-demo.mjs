/* Autoverificación de la entrega.
   Uso: npm run verificar
   Comprueba coherencia entre archivos, escenarios, motor, UI, workflows,
   prompts, documentación y contrato. Falla con código 1 si algo no cuadra. */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import "./../agent-logic/motor.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const motor = globalThis.AstraMotor;
const fallos = [];
let total = 0;
let grupoActual = "general";
const grupos = new Map();

function grupo(nombre) {
  grupoActual = nombre;
  if (!grupos.has(nombre)) grupos.set(nombre, { total: 0, fallos: 0 });
}

function check(condicion, mensaje, detalle = "") {
  total += 1;
  const g = grupos.get(grupoActual) || { total: 0, fallos: 0 };
  g.total += 1;
  grupos.set(grupoActual, g);
  if (!condicion) {
    g.fallos += 1;
    fallos.push({ grupo: grupoActual, mensaje, detalle });
  }
}

function leer(ruta) {
  return readFileSync(join(root, ruta), "utf8");
}

function existe(ruta) {
  return existsSync(join(root, ruta));
}

function json(ruta) {
  return JSON.parse(leer(ruta));
}

function sinAcentos(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/* ------------------------------------------------------------------ */
/* 1. Archivos esperados                                               */
/* ------------------------------------------------------------------ */

grupo("archivos");

const rutasEsperadas = [
  "README.md",
  "package.json",
  "agent-logic/motor.js",
  "data/escenarios.json",
  "data/esquema-escenarios.schema.json",
  "ui/index.html",
  "ui/app.js",
  "ui/escenarios.js",
  "ui/assets/fonts.css",
  "ui/assets/instrument-sans.woff2",
  "ui/assets/instrument-sans-italic.woff2",
  "ui/assets/instrument-serif.woff2",
  "ui/assets/instrument-serif-italic.woff2",
  "ui/styles/base.css",
  "ui/styles/layout.css",
  "ui/styles/forms.css",
  "ui/styles/result.css",
  "ui/styles/views.css",
  "ui/styles/overlays.css",
  "n8n/workflow-demo-local.json",
  "n8n/workflow-produccion-astra.json",
  "n8n/docker-compose.yml",
  "n8n/ejemplo-entrada.json",
  "n8n/ejemplo-sin-consentimiento.json",
  "prompts/README.md",
  "prompts/orquestador-astra.md",
  "prompts/subagente-emocional.md",
  "prompts/subagente-sesgos.md",
  "prompts/subagente-contexto.md",
  "prompts/calibracion-ia.md",
  "prompts/contexto-agentes.md",
  "docs/guia-cero-codigo.md",
  "docs/resumen-ejecutivo.md",
  "docs/roles-y-flujo.md",
  "docs/sesgos-y-casos-de-prueba.md",
  "docs/etica-y-limites.md",
  "docs/contrato-json.md",
  "docs/pruebas-y-verificacion.md",
  "docs/conectar-n8n.md",
  "scripts/build-demo.mjs",
  "scripts/build-n8n.mjs",
  "scripts/probar-motor.mjs",
  "scripts/probar-n8n.mjs",
  "scripts/verificar-demo.mjs",
  "scripts/generar-entrega-completa.mjs",
  "scripts/n8n-arrancar.sh"
];

for (const ruta of rutasEsperadas) {
  check(existe(ruta), "existe " + ruta, "ruta ausente");
}

for (const ruta of rutasEsperadas.filter((r) => !/\.(woff2)$/.test(r))) {
  if (!existe(ruta)) continue;
  check(leer(ruta).trim().length > 0, "no está vacío " + ruta, "archivo vacío");
}

/* ------------------------------------------------------------------ */
/* 2. Datos y esquema                                                  */
/* ------------------------------------------------------------------ */

grupo("datos");
const datos = json("data/escenarios.json");
const esquema = json("data/esquema-escenarios.schema.json");

check(datos.version === "1.0.0-demo", "la versión de datos es 1.0.0-demo", datos.version);
check(Array.isArray(datos.escenarios) && datos.escenarios.length === 6, "hay exactamente 6 escenarios", String(datos.escenarios.length));
check(esquema.$schema.includes("json-schema.org"), "el esquema se declara como JSON Schema");
check(Array.isArray(esquema.$defs && Object.keys(esquema.$defs)), "el esquema define tipos reutilizables");

const ids = new Set();
const nombres = new Set();
for (const e of datos.escenarios) {
  check(!ids.has(e.id), "id único: " + e.id, "id repetido");
  ids.add(e.id);
  check(!nombres.has(e.persona.nombre), "persona única: " + e.persona.nombre, "nombre repetido");
  nombres.add(e.persona.nombre);
  check(typeof e.orden === "number" && e.orden >= 1, "orden válido: " + e.id);
  check(e.entrada.consentimiento === true, "consentimiento en " + e.id);
  check(["bajo", "moderado", "elevado", "alerta"].includes(e.esperado.nivel), "nivel esperado válido: " + e.id);
  check(Array.isArray(e.esperado.rangoCentral) && e.esperado.rangoCentral.length === 2, "rango esperado: " + e.id);
  check(e.esperado.rangoCentral[0] <= e.esperado.rangoCentral[1], "rango esperado ordenado: " + e.id);
  check(e.puntosDemo.length >= 2, "puntos de demo: " + e.id);
}

const obligatorios = ["jornada-normal", "sobrecarga", "respuestas-cortas", "alerta-preventiva", "senales-mixtas", "recuperacion"];
for (const id of obligatorios) {
  check(ids.has(id), "incluye el escenario obligatorio: " + id);
}

/* ------------------------------------------------------------------ */
/* 3. Motor y contrato                                                 */
/* ------------------------------------------------------------------ */

grupo("motor");
const fuenteMotor = leer("agent-logic/motor.js");
check(fuenteMotor.includes("/* MOTOR-INICIO"), "el motor tiene marcador MOTOR-INICIO");
check(fuenteMotor.includes("/* MOTOR-FIN */"), "el motor tiene marcador MOTOR-FIN");
check(fuenteMotor.includes("globalThis.AstraMotor"), "el motor se expone como AstraMotor");
check(fuenteMotor.includes("function crearMotorAstra()"), "el motor define crearMotorAstra");
check(sinAcentos(fuenteMotor).includes("no es un diagnostico"), "el motor declara que no es diagnóstico");

const camposObligatorios = ["probabilidad", "factores", "factoresClave", "calidadSenal", "auditoriaSesgos", "recomendacion", "aviso", "trazabilidad"];
const resultados = new Map();

for (const escenario of datos.escenarios) {
  const entrada = JSON.parse(JSON.stringify(escenario.entrada));
  const salida = motor.evaluar(entrada);
  resultados.set(escenario.id, salida);

  check(salida.bloqueado === false, "no bloqueado: " + escenario.id);
  for (const campo of camposObligatorios) {
    check(salida[campo] !== undefined, "campo " + campo + " en " + escenario.id);
  }
  check(salida.probabilidad.nivel === escenario.esperado.nivel, "nivel de " + escenario.id, salida.probabilidad.nivel + " ≠ " + escenario.esperado.nivel);
  check(salida.probabilidad.central >= escenario.esperado.rangoCentral[0] && salida.probabilidad.central <= escenario.esperado.rangoCentral[1], "central de " + escenario.id + " en rango", String(salida.probabilidad.central));
  check(salida.probabilidad.rango[0] <= salida.probabilidad.central && salida.probabilidad.central <= salida.probabilidad.rango[1], "el rango contiene al central: " + escenario.id);
  check(salida.probabilidad.rango[0] >= 0 && salida.probabilidad.rango[1] <= 100, "rango dentro de 0–100: " + escenario.id);
  check(salida.factores.length === 4, "cuatro factores: " + escenario.id);
  check(Array.isArray(salida.recomendacion.acciones) && salida.recomendacion.acciones.length >= 3, "al menos tres acciones: " + escenario.id);
  check(salida.recomendacion.senalRiesgoInmediato.length > 20, "protocolo de riesgo: " + escenario.id);
  check(salida.auditoriaSesgos.controles.length >= 6, "seis controles de auditoría: " + escenario.id);
  check(sinAcentos(salida.aviso).includes("no es un diagnostico"), "aviso no clínico: " + escenario.id);
  check(sinAcentos(salida.aviso).includes("decision final es humana"), "aviso de decisión humana: " + escenario.id);
  check(!JSON.stringify(salida).includes(escenario.persona.nombre), "sin nombre original: " + escenario.id);
  check(!JSON.stringify(salida).includes(escenario.entrada.interaccion.mensaje), "sin mensaje original: " + escenario.id);
  check(salida.calidadSenal.claridad === escenario.esperado.claridad, "claridad de " + escenario.id, salida.calidadSenal.claridad + " ≠ " + escenario.esperado.claridad);
  check(salida.auditoriaSesgos.nivel === escenario.esperado.auditoria, "auditoría de " + escenario.id, salida.auditoriaSesgos.nivel + " ≠ " + escenario.esperado.auditoria);
  check(salida.trazabilidad.subagentes.includes("emocional") && salida.trazabilidad.subagentes.includes("sesgos") && salida.trazabilidad.subagentes.includes("contexto"), "trazabilidad de subagentes: " + escenario.id);
}

const primero = resultados.get("jornada-normal");
const segundo = motor.evaluar(JSON.parse(JSON.stringify(datos.escenarios[0].entrada)));
check(primero.probabilidad.central === segundo.probabilidad.central, "el motor es determinista");

const sinConsentimiento = JSON.parse(JSON.stringify(datos.escenarios[0].entrada));
sinConsentimiento.consentimiento = false;
const bloqueado = motor.evaluar(sinConsentimiento);
check(bloqueado.bloqueado === true, "sin consentimiento se bloquea");
check(bloqueado.probabilidad === undefined, "sin consentimiento no hay probabilidad");
check(!JSON.stringify(bloqueado).includes(datos.escenarios[0].persona.nombre), "el bloqueo no filtra el nombre");

const corto = JSON.parse(JSON.stringify(datos.escenarios[2].entrada));
corto.interaccion.mensaje = "Ok.";
const baseCorto = motor.evaluar(JSON.parse(JSON.stringify(datos.escenarios[2].entrada)));
const conCorto = motor.evaluar(corto);
check(conCorto.probabilidad.central <= baseCorto.probabilidad.central, "acortar el texto no sube el central", conCorto.probabilidad.central + " > " + baseCorto.probabilidad.central);
check(conCorto.probabilidad.rango[1] - conCorto.probabilidad.rango[0] >= baseCorto.probabilidad.rango[1] - baseCorto.probabilidad.rango[0], "acortar el texto no reduce la incertidumbre");

const sinFuentes = JSON.parse(JSON.stringify(datos.escenarios[0].entrada));
sinFuentes.contexto.ghost.activo = false;
sinFuentes.contexto.kalif.activo = false;
const resultadoSinFuentes = motor.evaluar(sinFuentes);
check(resultadoSinFuentes.calidadSenal.fuentes.length < primero.calidadSenal.fuentes.length, "sin fuentes se reduce la cobertura");
check(resultadoSinFuentes.probabilidad.rango[1] - resultadoSinFuentes.probabilidad.rango[0] >= primero.probabilidad.rango[1] - primero.probabilidad.rango[0], "sin fuentes se amplía el rango");

/* ------------------------------------------------------------------ */
/* 4. UI                                                               */
/* ------------------------------------------------------------------ */

grupo("ui");
const html = leer("ui/index.html");
const app = leer("ui/app.js");
const idsHtml = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

check(html.includes("<!DOCTYPE html>"), "index.html tiene doctype");
check(html.includes('lang="es"'), "index.html está en español");
check(html.includes('name="viewport"'), "index.html es responsive");
check(html.includes('href="styles/base.css"'), "index.html enlaza los estilos");
check(html.includes('src="../agent-logic/motor.js"'), "index.html carga el motor compartido");
check(html.includes('src="app.js"'), "index.html carga la aplicación");
check(html.includes('src="escenarios.js"'), "index.html carga los escenarios");

for (const id of ["check-form", "f-nombre", "f-consentimiento", "submit-evaluation", "scenario-grid", "score-value", "factor-list", "audit-list", "action-list", "json-dialog", "processing", "toasts"]) {
  check(idsHtml.has(id), "la UI tiene #" + id);
}

const idsApp = new Set([...app.matchAll(/\$\("#([a-zA-Z0-9_-]+)"\)/g)].map((m) => m[1]));
for (const id of idsApp) {
  check(idsHtml.has(id), "el id usado por app.js existe en el HTML: #" + id);
}

const refsLocales = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((u) => !u.startsWith("#") && !u.startsWith("data:") && !u.startsWith("http") && !u.startsWith("mailto:"));
for (const ref of refsLocales) {
  const destino = resolve(join(root, "ui"), ref.split("#")[0]);
  check(existsSync(destino), "referencia local de la UI existe: " + ref, destino);
}

for (const hoja of readdirSync(join(root, "ui", "styles")).filter((f) => f.endsWith(".css"))) {
  const contenido = leer("ui/styles/" + hoja);
  check(contenido.trim().length > 0, "hoja de estilos no vacía: " + hoja);
}

const fuentesCss = leer("ui/assets/fonts.css");
const urlsFuente = [...fuentesCss.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
check(urlsFuente.length >= 4, "fonts.css declara las cuatro fuentes", String(urlsFuente.length));
for (const url of urlsFuente) {
  const destino = resolve(join(root, "ui", "assets"), url);
  check(existsSync(destino), "archivo de fuente existe: " + url, destino);
}

const escenariosUi = {};
vm.runInNewContext(leer("ui/escenarios.js"), { window: escenariosUi });
check(escenariosUi.ESCENARIOS !== undefined, "ui/escenarios.js expone window.ESCENARIOS");
check(JSON.stringify(escenariosUi.ESCENARIOS) === JSON.stringify(datos), "ui/escenarios.js coincide con data/escenarios.json", "ejecuta npm run build");
check(app.includes("location.protocol") && app.includes('"file:"'), "la UI contempla apertura local");
check(app.includes("n8n"), "la UI contempla la conexión con n8n");
check(app.includes("fallback") || app.includes("respaldo") || app.includes("local"), "la UI contempla el respaldo local");

/* ------------------------------------------------------------------ */
/* 5. Workflows n8n                                                    */
/* ------------------------------------------------------------------ */

grupo("n8n");
const demo = json("n8n/workflow-demo-local.json");
const blueprint = json("n8n/workflow-produccion-astra.json");

function validarWorkflow(wf, nombre) {
  check(Array.isArray(wf.nodes) && wf.nodes.length >= 10, nombre + " tiene nodos");
  check(wf.active === false, nombre + " se importa inactivo");
  check(typeof wf.versionId === "string" && wf.versionId.length >= 20, nombre + " tiene versionId");
  const nombresNodos = new Set();
  const idsNodos = new Set();
  for (const n of wf.nodes) {
    check(!nombresNodos.has(n.name), nombre + " nodo único: " + n.name);
    check(!idsNodos.has(n.id), nombre + " id único: " + n.name);
    nombresNodos.add(n.name);
    idsNodos.add(n.id);
  }
  for (const [origen, salidas] of Object.entries(wf.connections)) {
    check(nombresNodos.has(origen), nombre + " origen de conexión existe: " + origen);
    for (const [tipo, gruposSalida] of Object.entries(salidas)) {
      if (!Array.isArray(gruposSalida)) continue;
      for (const salida of gruposSalida) {
        for (const c of salida) {
          check(nombresNodos.has(c.node), nombre + " destino existe: " + origen + " → " + c.node);
          check(c.type === tipo, nombre + " tipo de conexión coherente: " + origen + " → " + c.node);
        }
      }
    }
  }
  for (const n of wf.nodes) {
    if (n.type === "n8n-nodes-base.code") {
      check(typeof n.parameters.jsCode === "string" && n.parameters.jsCode.length > 40, "código presente: " + n.name);
      let sintaxisOk = true;
      try {
        new Function(n.parameters.jsCode);
      } catch {
        sintaxisOk = false;
      }
      check(sintaxisOk, "sintaxis válida: " + n.name);
    }
  }
  const webhook = wf.nodes.find((n) => n.type === "n8n-nodes-base.webhook");
  check(Boolean(webhook), nombre + " tiene webhook");
  if (webhook) {
    check(webhook.parameters.httpMethod === "POST", nombre + " webhook acepta POST");
    check(webhook.parameters.path === "astra/evaluar", nombre + " webhook usa /astra/evaluar");
    check(webhook.parameters.options && webhook.parameters.options.allowedOrigins === "*", nombre + " webhook permite CORS");
    check(webhook.parameters.responseMode === "responseNode", nombre + " webhook responde con nodo");
  }
  return nombresNodos;
}

const nodosDemo = validarWorkflow(demo, "demo local");
for (const nombre of [
  "Webhook del chequeo", "Normalizar y anonimizar", "¿Hay consentimiento?",
  "Subagente emocional", "Subagente de sesgos", "Subagente de contexto",
  "Unir lecturas", "Orquestador Astra (motor local)", "Validar contrato", "Responder a la UI"
]) {
  check(nodosDemo.has(nombre), "demo local incluye: " + nombre);
}

const mergeDemo = demo.nodes.find((n) => n.name === "Unir lecturas");
check(mergeDemo && mergeDemo.parameters.numberInputs === 3, "el merge local espera tres subagentes");

const orquestadorDemo = demo.nodes.find((n) => n.name === "Orquestador Astra (motor local)");
const bloqueMotor = fuenteMotor.slice(fuenteMotor.indexOf("function crearMotorAstra()"), fuenteMotor.indexOf("/* MOTOR-FIN */")).trim();
check(orquestadorDemo && orquestadorDemo.parameters.jsCode.startsWith(bloqueMotor), "el orquestador embebe el bloque exacto del motor");
check(orquestadorDemo && orquestadorDemo.parameters.jsCode.includes("$('Normalizar y anonimizar')"), "el orquestador lee la entrada normalizada");

const ifDemo = demo.nodes.find((n) => n.name === "¿Hay consentimiento?");
check(ifDemo && ifDemo.type === "n8n-nodes-base.if", "el control de consentimiento es un IF");
check(demo.connections["¿Hay consentimiento?"].main.length === 2, "el IF tiene rama verdadera y falsa");

const nodosBlueprint = validarWorkflow(blueprint, "blueprint IA");
for (const nombre of ["Agente emocional", "Agente de sesgos", "Agente de contexto", "GPT-6.2 Astra (placeholder)", "Orquestador GPT-6.2 Astra", "Parsear y validar contrato"]) {
  check(nodosBlueprint.has(nombre), "blueprint incluye: " + nombre);
}
check(blueprint.nodes.some((n) => n.type === "@n8n/n8n-nodes-langchain.agent"), "blueprint usa AI Agents");
check(blueprint.nodes.some((n) => n.type === "@n8n/n8n-nodes-langchain.lmChatOpenAi"), "blueprint declara nodo de modelo");
check(blueprint.nodes.some((n) => JSON.stringify(n.parameters).includes("gpt-6.2-astra")), "blueprint usa el placeholder gpt-6.2-astra");
check(blueprint.nodes.some((n) => n.name === "Parsear y validar contrato" && n.parameters.jsCode.includes("JSON.parse")), "blueprint valida el JSON del modelo");

/* ------------------------------------------------------------------ */
/* 6. Prompts                                                          */
/* ------------------------------------------------------------------ */

grupo("prompts");
const prompts = {
  "prompts/orquestador-astra.md": ["probabilidad", "diagnóstico", "consentimiento", "JSON"],
  "prompts/subagente-emocional.md": ["diagnóstico", "brevedad", "atributos protegidos"],
  "prompts/subagente-sesgos.md": ["atributos protegidos", "consentimiento", "brevedad", "PII"],
  "prompts/subagente-contexto.md": ["Ghost", "Kalif", "desactivada", "sin dato"],
  "prompts/calibracion-ia.md": ["temperatura", "validación", "criterios de aceptación"],
  "prompts/contexto-agentes.md": ["consentimiento", "atributos protegidos", "riesgo inmediato"]
};

for (const [ruta, terminos] of Object.entries(prompts)) {
  const contenido = sinAcentos(leer(ruta));
  check(contenido.length > 500, "prompt con contenido: " + ruta);
  for (const termino of terminos) {
    check(contenido.includes(sinAcentos(termino)), "prompt " + ruta + " menciona: " + termino);
  }
}

const promptsReadme = leer("prompts/README.md");
for (const ruta of Object.keys(prompts)) {
  check(promptsReadme.includes(ruta.replace("prompts/", "")), "prompts/README.md enlaza " + ruta);
}

/* ------------------------------------------------------------------ */
/* 7. Documentación                                                    */
/* ------------------------------------------------------------------ */

grupo("documentacion");
const docs = {
  "docs/guia-cero-codigo.md": ["sin programar", "Importar", "webhook", "no hacer"],
  "docs/resumen-ejecutivo.md": ["problema", "propuesta", "límites", "siguientes pasos"],
  "docs/roles-y-flujo.md": ["Daniel Pabón", "Christian Suárez", "Santiago Manjarrez", "handoff"],
  "docs/sesgos-y-casos-de-prueba.md": ["falso positivo", "brevedad", "adversariales", "crisis"],
  "docs/etica-y-limites.md": ["consentimiento", "anonimización", "usos prohibidos", "revisión humana"],
  "docs/contrato-json.md": ["probabilidad.central", "consentimiento", "errores", "versionado"],
  "docs/pruebas-y-verificacion.md": ["npm run probar", "npm run verificar", "resultado"],
  "docs/conectar-n8n.md": ["webhook", "localhost:5678", "Probar", "consentimiento"]
};

for (const [ruta, terminos] of Object.entries(docs)) {
  const contenido = sinAcentos(leer(ruta));
  check(contenido.length > 500, "documento con contenido: " + ruta);
  for (const termino of terminos) {
    check(contenido.includes(sinAcentos(termino)), "documento " + ruta + " menciona: " + termino);
  }
}

const readme = leer("README.md");
for (const ruta of ["ui/index.html", "agent-logic/motor.js", "n8n/workflow-demo-local.json", "n8n/workflow-produccion-astra.json", "docs/guia-cero-codigo.md", "prompts/README.md"]) {
  check(readme.includes(ruta), "README.md referencia " + ruta);
}

function enlacesMarkdown(archivo) {
  const contenido = leer(archivo);
  return [...contenido.matchAll(/\]\(([^)]+)\)/g)]
    .map((m) => m[1])
    .filter((u) => !u.startsWith("http") && !u.startsWith("#") && !u.startsWith("mailto:"));
}

for (const archivo of ["README.md", ...Object.keys(prompts), ...Object.keys(docs)]) {
  for (const enlace of enlacesMarkdown(archivo)) {
    const limpio = enlace.split("#")[0].replace(/^</, "").replace(/>$/, "");
    if (!limpio) continue;
    const destino = resolve(join(root, dirname(archivo)), limpio);
    check(existsSync(destino), "enlace local existe en " + archivo + ": " + enlace, destino);
  }
}

/* ------------------------------------------------------------------ */
/* 8. Contrato entre UI, motor y n8n                                   */
/* ------------------------------------------------------------------ */

grupo("contrato");
const contrato = leer("docs/contrato-json.md");
for (const campo of ["probabilidad.central", "factoresClave", "calidadSenal", "auditoriaSesgos", "recomendacion", "aviso", "trazabilidad"]) {
  check(contrato.includes(campo), "el contrato documenta " + campo);
}
check(contrato.includes("allowedOrigins") || contrato.includes("CORS"), "el contrato menciona CORS");
check(contrato.includes("bloqueado"), "el contrato documenta el bloqueo sin consentimiento");

const salidaAlerta = resultados.get("alerta-preventiva");
check(salidaAlerta.auditoriaSesgos.requiereRevisionHumana === true, "alerta exige revisión humana");
const salidaBaja = resultados.get("jornada-normal");
check(salidaBaja.probabilidad.nivel === "bajo", "el caso base no genera alarma");

const menuDemo = demo.nodes.find((n) => n.name === "Responder a la UI");
check(menuDemo && menuDemo.type === "n8n-nodes-base.respondToWebhook", "el workflow responde al webhook");
check(menuDemo && JSON.stringify(menuDemo.parameters).includes("Access-Control-Allow-Origin"), "la respuesta incluye CORS");

/* ------------------------------------------------------------------ */
/* Resultado                                                           */
/* ------------------------------------------------------------------ */

const ancho = Math.max(...[...grupos.keys()].map((g) => g.length));
console.log("\nAstra · autoverificación de la entrega\n");
for (const [nombre, g] of grupos) {
  const bien = g.total - g.fallos;
  const marca = g.fallos === 0 ? "✓" : "✗";
  console.log(`  ${marca} ${nombre.padEnd(ancho)}  ${bien}/${g.total}`);
}
console.log("");

if (fallos.length) {
  console.error("Fallos:");
  for (const f of fallos) {
    console.error("  ✗ [" + f.grupo + "] " + f.mensaje + (f.detalle ? " — " + f.detalle : ""));
  }
  console.error("\nResultado: " + (total - fallos.length) + "/" + total + " comprobaciones correctas.\n");
  process.exit(1);
}

console.log("Resultado: " + total + "/" + total + " comprobaciones correctas.");
console.log("La entrega es coherente: datos, motor, UI, workflows, prompts y documentación.\n");
