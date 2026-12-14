/* Prueba la lógica del workflow local de n8n sin levantar n8n.
   Simula $input, $json y $() para ejecutar los nodos Code en orden.
   Uso: npm run probar:n8n */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import "../agent-logic/motor.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const motor = globalThis.AstraMotor;
const data = JSON.parse(readFileSync(join(root, "data", "escenarios.json"), "utf8"));
const workflow = JSON.parse(readFileSync(join(root, "n8n", "workflow-demo-local.json"), "utf8"));

let fallos = 0;
let pruebas = 0;

function comprobar(condicion, mensaje) {
  pruebas += 1;
  if (!condicion) {
    fallos += 1;
    console.error("  ✗ " + mensaje);
  } else {
    console.log("  ✓ " + mensaje);
  }
}

function nodo(nombre) {
  const encontrado = workflow.nodes.find((n) => n.name === nombre);
  if (!encontrado) throw new Error("No existe el nodo: " + nombre);
  return encontrado;
}

function ejecutarCodigo(nombre, items, contexto = {}) {
  const codigo = nodo(nombre).parameters.jsCode;
  const fn = new Function("$input", "$", "$json", codigo);
  const $input = {
    first: () => items[0],
    all: () => items,
    last: () => items[items.length - 1]
  };
  const $ = (nombreNodo) => {
    if (!(nombreNodo in contexto)) throw new Error("Nodo no disponible en el arnés: " + nombreNodo);
    const salida = contexto[nombreNodo];
    return {
      first: () => salida[0],
      all: () => salida,
      last: () => salida[salida.length - 1]
    };
  };
  const salida = fn($input, $, items[0] && items[0].json);
  if (!Array.isArray(salida)) throw new Error("El nodo " + nombre + " no devolvió un arreglo.");
  return salida;
}

function probarEscenario(escenario) {
  console.log("\n[" + escenario.orden + "] " + escenario.nombre);
  const entradaOriginal = JSON.parse(JSON.stringify(escenario.entrada));

  const normalizado = ejecutarCodigo("Normalizar y anonimizar", [{ json: { body: entradaOriginal } }]);
  comprobar(normalizado.length === 1, "normalización devuelve un item");
  const n = normalizado[0].json;
  comprobar(n.consentimiento === true, "conserva el consentimiento");
  comprobar(!JSON.stringify(n).includes(escenario.persona.nombre), "no conserva el nombre original");
  comprobar(Boolean(n.entrada.participante.alias), "genera alias");

  const emocional = ejecutarCodigo("Subagente emocional", [normalizado[0]]);
  const sesgos = ejecutarCodigo("Subagente de sesgos", [normalizado[0]]);
  const contexto = ejecutarCodigo("Subagente de contexto", [normalizado[0]]);
  comprobar(emocional[0].json.agente === "emocional", "subagente emocional responde");
  comprobar(sesgos[0].json.agente === "sesgos", "subagente de sesgos responde");
  comprobar(contexto[0].json.agente === "contexto", "subagente de contexto responde");

  const unidos = [...emocional, ...sesgos, ...contexto];
  const orquestado = ejecutarCodigo("Orquestador Astra (motor local)", unidos, {
    "Normalizar y anonimizar": normalizado
  });
  const salida = orquestado[0].json;
  comprobar(Boolean(salida.respuesta), "el orquestador devuelve respuesta");
  comprobar(salida.respuesta.probabilidad.nivel === escenario.esperado.nivel, "nivel " + salida.respuesta.probabilidad.nivel);
  comprobar(
    salida.respuesta.probabilidad.central === motor.evaluar(n.entrada).probabilidad.central,
    "el central coincide con el motor compartido"
  );
  comprobar(
    salida.respuesta.probabilidad.central >= escenario.esperado.rangoCentral[0] &&
    salida.respuesta.probabilidad.central <= escenario.esperado.rangoCentral[1],
    "central dentro del rango esperado"
  );
  comprobar(Array.isArray(salida.meta.subagentes) && salida.meta.subagentes.length === 3, "adjunta las tres lecturas");

  const validado = ejecutarCodigo("Validar contrato", orquestado);
  comprobar(validado.length === 1 && validado[0].json.respuesta, "el contrato pasa la validación");
  comprobar(!JSON.stringify(validado).includes(entradaOriginal.interaccion.mensaje), "la respuesta no filtra el mensaje original");
}

console.log("\nAstra · prueba del workflow local de n8n\n");

comprobar(workflow.nodes.length >= 10, "el workflow tiene los nodos esperados");
for (const nombre of [
  "Webhook del chequeo", "Normalizar y anonimizar", "¿Hay consentimiento?",
  "Subagente emocional", "Subagente de sesgos", "Subagente de contexto",
  "Unir lecturas", "Orquestador Astra (motor local)", "Validar contrato", "Responder a la UI"
]) {
  comprobar(workflow.nodes.some((n) => n.name === nombre), "incluye el nodo: " + nombre);
}

const webhook = nodo("Webhook del chequeo");
comprobar(webhook.parameters.path === "astra/evaluar", "el webhook usa /astra/evaluar");
comprobar(webhook.parameters.httpMethod === "POST", "el webhook acepta POST");
comprobar(webhook.parameters.options.allowedOrigins === "*", "el webhook permite CORS para la UI");
comprobar(webhook.parameters.responseMode === "responseNode", "el webhook responde con un nodo dedicado");
comprobar(nodo("Unir lecturas").parameters.numberInputs === 3, "el merge espera 3 subagentes");

for (const escenario of data.escenarios) {
  probarEscenario(escenario);
}

console.log("\n[guardrail] Sin consentimiento");
const sinConsentimiento = JSON.parse(JSON.stringify(data.escenarios[0].entrada));
sinConsentimiento.consentimiento = false;
const bloqueado = ejecutarCodigo("Normalizar y anonimizar", [{ json: { body: sinConsentimiento } }]);
comprobar(bloqueado[0].json.consentimiento === false, "la rama falsa se activa");
comprobar(bloqueado[0].json.bloqueado === true, "responde bloqueado");
comprobar(!JSON.stringify(bloqueado).includes(sinConsentimiento.participante.nombre), "el bloqueo no filtra el nombre");
comprobar(bloqueado[0].json.probabilidad === undefined, "no calcula probabilidad sin consentimiento");

console.log("\nResultado: " + (pruebas - fallos) + "/" + pruebas + " comprobaciones correctas.");
if (fallos > 0) {
  console.error("Fallaron " + fallos + " comprobaciones.\n");
  process.exit(1);
}
console.log("Workflow local coherente con el motor y los seis escenarios.\n");
