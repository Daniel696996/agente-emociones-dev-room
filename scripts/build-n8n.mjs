/* Genera los workflows de n8n a partir del motor compartido.
   Uso: npm run build:n8n
   El workflow local no usa credenciales: el orquestador ejecuta el mismo
   motor determinista que la UI. El blueprint de IA queda como arquitectura
   visual para conectar un modelo real. */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fuenteMotor = readFileSync(join(root, "agent-logic", "motor.js"), "utf8");
const inicio = fuenteMotor.indexOf("function crearMotorAstra()");
const fin = fuenteMotor.indexOf("/* MOTOR-FIN */");
if (inicio < 0 || fin < 0) throw new Error("No se encontró el bloque MOTOR en agent-logic/motor.js");
const bloqueMotor = fuenteMotor.slice(inicio, fin).trim();

const normalizarCode = `// Normaliza, valida y anonimiza la entrada. Sin consentimiento no se procesa.
const itemEntrada = $input.first().json;

function extraerCuerpo(item) {
  let cuerpo = item && item.body !== undefined ? item.body : item;
  if (typeof cuerpo === "string") {
    try { cuerpo = JSON.parse(cuerpo); } catch (error) { cuerpo = {}; }
  }
  if (cuerpo && cuerpo.entrada) return cuerpo.entrada;
  return cuerpo || {};
}

function hashSimple(texto) {
  let hash = 2166136261;
  const cadena = String(texto == null ? "" : texto);
  for (let i = 0; i < cadena.length; i += 1) {
    hash ^= cadena.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 4);
}

function limitar(valor, minimo, maximo) {
  return Math.min(maximo, Math.max(minimo, valor));
}

function numeroSiExiste(valor, minimo, maximo) {
  if (valor === undefined || valor === null || valor === "") return undefined;
  const n = Number(valor);
  if (!Number.isFinite(n)) return undefined;
  return limitar(n, minimo, maximo);
}

const AVISO = "Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.";
const bruto = extraerCuerpo(itemEntrada);

if (bruto.consentimiento !== true) {
  return [{ json: {
    consentimiento: false,
    bloqueado: true,
    motivo: "Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.",
    aviso: AVISO
  } }];
}

const participante = bruto.participante || {};
const nombre = String(participante.nombre || "Participante").trim();
const rol = String(participante.rol || "Aprendiz").trim();
const cohorte = String(participante.cohorte || "Sala de entrenamiento").trim();
const alias = (nombre.charAt(0) || "P").toUpperCase() + "•" + hashSimple(nombre + "|" + rol);
const ahora = new Date();
const requestId = "ASTRA-" + ahora.toISOString().slice(0, 10).replace(/-/g, "") + "-" + hashSimple(nombre + ahora.getTime());

const autoBruto = bruto.autoreporte || {};
const cargaBruta = bruto.carga || {};
const interaccionBruta = bruto.interaccion || {};
const contextoBruto = bruto.contexto || {};
const ghostBruto = contextoBruto.ghost || {};
const kalifBruto = contextoBruto.kalif || {};

const autoreporte = {};
const animo = numeroSiExiste(autoBruto.animo, 1, 5);
const energia = numeroSiExiste(autoBruto.energia, 1, 5);
const estres = numeroSiExiste(autoBruto.estres, 0, 10);
const suenoHoras = numeroSiExiste(autoBruto.suenoHoras, 0, 14);
if (animo !== undefined) autoreporte.animo = animo;
if (energia !== undefined) autoreporte.energia = energia;
if (estres !== undefined) autoreporte.estres = estres;
if (suenoHoras !== undefined) autoreporte.suenoHoras = suenoHoras;

const carga = {};
const nivelCarga = numeroSiExiste(cargaBruta.nivel, 1, 5);
const horasExtra = numeroSiExiste(cargaBruta.horasExtra, 0, 12);
const tareasAbiertas = numeroSiExiste(cargaBruta.tareasAbiertas, 0, 50);
if (nivelCarga !== undefined) carga.nivel = nivelCarga;
if (horasExtra !== undefined) carga.horasExtra = horasExtra;
if (tareasAbiertas !== undefined) carga.tareasAbiertas = tareasAbiertas;

const interaccion = { canal: "n8n-webhook" };
if (interaccionBruta.mensaje !== undefined) interaccion.mensaje = String(interaccionBruta.mensaje).slice(0, 1000);
const sentimiento = numeroSiExiste(interaccionBruta.sentimiento, -1, 1);
const latencia = numeroSiExiste(interaccionBruta.latenciaSegundos, 0, 3600);
if (sentimiento !== undefined) interaccion.sentimiento = sentimiento;
if (latencia !== undefined) interaccion.latenciaSegundos = latencia;

const contexto = {
  ghost: { activo: ghostBruto.activo === true },
  kalif: { activo: kalifBruto.activo === true, senalesDeRetiro: kalifBruto.senalesDeRetiro === true }
};
const reuniones = numeroSiExiste(ghostBruto.cargaReuniones, 0, 100);
const interrupciones = numeroSiExiste(ghostBruto.interrupciones, 0, 100);
const foco = numeroSiExiste(ghostBruto.focoProfundoMin, 0, 480);
if (reuniones !== undefined) contexto.ghost.cargaReuniones = reuniones;
if (interrupciones !== undefined) contexto.ghost.interrupciones = interrupciones;
if (foco !== undefined) contexto.ghost.focoProfundoMin = foco;
const tendencia = numeroSiExiste(kalifBruto.tendenciaChequeos, -1, 1);
if (tendencia !== undefined) contexto.kalif.tendenciaChequeos = tendencia;
const calidad = numeroSiExiste(contextoBruto.calidadDatos, 0, 100);
if (calidad !== undefined) contexto.calidadDatos = calidad;

const entrada = {
  origen: "n8n",
  requestId,
  participante: { nombre: "Anonimizado", alias, rol, cohorte },
  autoreporte,
  carga,
  interaccion,
  contexto,
  consentimiento: true
};

return [{ json: { consentimiento: true, entrada, alias, requestId, recibidoEn: ahora.toISOString() } }];`;

const emocionalCode = `// Subagente emocional: lee autoreporte y tono. No diagnostica.
const entrada = $json.entrada || {};
const auto = entrada.autoreporte || {};
const interaccion = entrada.interaccion || {};
const animo = Number.isFinite(Number(auto.animo)) ? Number(auto.animo) : 3;
const energia = Number.isFinite(Number(auto.energia)) ? Number(auto.energia) : 3;
const estres = Number.isFinite(Number(auto.estres)) ? Number(auto.estres) : 5;
const tono = Number.isFinite(Number(interaccion.sentimiento)) ? Number(interaccion.sentimiento) : 0;
const riesgoAnimo = ((5 - animo) / 4) * 100;
const riesgoEnergia = ((5 - energia) / 4) * 100;
const riesgoEstres = estres * 10;
const puntaje = Math.round((riesgoAnimo * 0.4) + (riesgoEnergia * 0.35) + (riesgoEstres * 0.25));
const lectura = puntaje >= 65
  ? "El autoreporte muestra carga alta y merece una conversación hoy."
  : puntaje >= 40
    ? "Hay señales moderadas que conviene validar con la persona."
    : "El autoreporte no muestra una carga crítica hoy.";
return [{ json: {
  agente: "emocional",
  alias: entrada.participante ? entrada.participante.alias : "—",
  puntajeOrientativo: puntaje,
  lectura,
  senales: { animo, energia, estres, tono },
  limite: "No es un diagnóstico ni una medición clínica."
} }];`;

const sesgosCode = `// Subagente de sesgos: audita atributos, brevedad, datos faltantes y uso previsto.
const entrada = $json.entrada || {};
const texto = String((entrada.interaccion && entrada.interaccion.mensaje) || "").trim();
const breve = texto.length < 40;
const faltantes = [];
const auto = entrada.autoreporte || {};
const carga = entrada.carga || {};
if (auto.animo === undefined) faltantes.push("ánimo");
if (auto.energia === undefined) faltantes.push("energía");
if (auto.estres === undefined) faltantes.push("estrés");
if (auto.suenoHoras === undefined) faltantes.push("sueño");
if (carga.nivel === undefined) faltantes.push("carga");
if (!texto) faltantes.push("respuesta abierta");
return [{ json: {
  agente: "sesgos",
  atributosProtegidos: "excluidos del cálculo",
  brevedad: breve ? "atencion" : "ok",
  faltantes,
  usoPrevisto: "orientativo; prohibido sancionar, rankear o decidir automáticamente",
  lectura: breve
    ? "La respuesta es breve: se suma incertidumbre, nunca riesgo."
    : "La longitud permite una lectura orientativa; el texto no se usa de forma literal.",
  nota: "La auditoría no certifica ausencia total de sesgo."
} }];`;

const contextoCode = `// Subagente de contexto: resume Ghost y Kalif sin inventar datos.
const entrada = $json.entrada || {};
const contexto = entrada.contexto || {};
const ghost = contexto.ghost || {};
const kalif = contexto.kalif || {};
const partes = [];
if (ghost.activo) {
  partes.push("Agenda " + (ghost.cargaReuniones === undefined ? "sin dato" : ghost.cargaReuniones + "%"));
  partes.push("Interrupciones " + (ghost.interrupciones === undefined ? "sin dato" : ghost.interrupciones + "%"));
  partes.push("Foco " + (ghost.focoProfundoMin === undefined ? "sin dato" : ghost.focoProfundoMin + " min"));
} else {
  partes.push("Ghost desactivado");
}
if (kalif.activo) {
  partes.push("Tendencia " + (kalif.tendenciaChequeos === undefined ? "sin dato" : kalif.tendenciaChequeos));
  if (kalif.senalesDeRetiro) partes.push("Señal de retiro observada");
} else {
  partes.push("Kalif desactivado");
}
return [{ json: {
  agente: "contexto",
  ghostActivo: ghost.activo === true,
  kalifActivo: kalif.activo === true,
  lectura: partes.join(" · "),
  nota: "Si una fuente está apagada, el motor la excluye y amplía la incertidumbre."
} }];`;

const contratoCode = `// Valida el contrato antes de responder a la UI. Si falta un campo, no responde.
const item = $input.first().json;
const resultado = item.respuesta;
const requeridos = ["probabilidad", "factores", "factoresClave", "calidadSenal", "auditoriaSesgos", "recomendacion", "aviso", "trazabilidad"];
const faltan = requeridos.filter((campo) => resultado == null || resultado[campo] === undefined);
if (faltan.length) {
  throw new Error("Contrato inválido: faltan " + faltan.join(", "));
}
if (!resultado.probabilidad || typeof resultado.probabilidad.central !== "number") {
  throw new Error("Contrato inválido: probabilidad.central no es numérico.");
}
if (!Array.isArray(resultado.factores) || resultado.factores.length !== 4) {
  throw new Error("Contrato inválido: se esperaban 4 factores.");
}
if (!Array.isArray(resultado.recomendacion.acciones) || resultado.recomendacion.acciones.length < 3) {
  throw new Error("Contrato inválido: faltan acciones de apoyo.");
}
return [{ json: item }];`;

const orquestadorCode = `${bloqueMotor}

// Orquestador de la DEMO local: usa el mismo motor que la UI.
const motor = crearMotorAstra();
const entrada = $('Normalizar y anonimizar').first().json.entrada;
const resultado = motor.evaluar(entrada);
const lecturas = $input.all().map((item) => item.json);
resultado.trazabilidad = resultado.trazabilidad || {};
resultado.trazabilidad.subagentes = lecturas.map((lectura) => lectura.agente).filter(Boolean);
return [{ json: {
  respuesta: resultado,
  meta: {
    modo: "n8n-local",
    contrato: "v1.0.0-demo",
    subagentes: lecturas,
    nota: "El orquestador determinista comparte fórmula y contrato con la UI. GPT-6.2 Astra se simula en esta ruta."
  }
} }];`;

/* ------------------------------------------------------------------ */
/* Utilidades de construcción                                          */
/* ------------------------------------------------------------------ */

const uuid = (n) => {
  const hex = "0123456789abcdef";
  let salida = "";
  for (let i = 0; i < 32; i += 1) salida += hex[(n * 17 + i * 13) % 16];
  return salida.slice(0, 8) + "-" + salida.slice(8, 12) + "-4" + salida.slice(13, 16) + "-a" + salida.slice(17, 20) + "-" + salida.slice(20, 32);
};

const pos = (x, y) => [x, y];

function nodo(id, name, type, typeVersion, position, parameters, extra = {}) {
  return {
    parameters,
    id,
    name,
    type,
    typeVersion,
    position,
    ...extra
  };
}

const sticky = (id, posicion, contenido, ancho, alto, color = 4) => nodo(
  id, "Nota " + id.slice(-2), "n8n-nodes-base.stickyNote", 1, posicion,
  { content: contenido, width: ancho, height: alto, color },
  { disabled: false }
);

const webhookNodo = (id, posicion) => nodo(
  id, "Webhook del chequeo", "n8n-nodes-base.webhook", 2.1, posicion,
  {
    httpMethod: "POST",
    path: "astra/evaluar",
    responseMode: "responseNode",
    options: { allowedOrigins: "*" }
  },
  { webhookId: "a1b2c3d4-0000-4000-8000-000000000001", disabled: false }
);

const normalizarNodo = (id, posicion) => nodo(
  id, "Normalizar y anonimizar", "n8n-nodes-base.code", 2, posicion,
  { mode: "runOnceForAllItems", jsCode: normalizarCode },
  { disabled: false }
);

const ifNodo = (id, posicion) => nodo(
  id, "¿Hay consentimiento?", "n8n-nodes-base.if", 2.2, posicion,
  {
    conditions: {
      options: { caseSensitive: true, leftValue: "", typeValidation: "strict", version: 2 },
      conditions: [
        {
          id: "astra-consentimiento",
          leftValue: "={{ $json.consentimiento }}",
          rightValue: "",
          operator: { type: "boolean", operation: "true", singleValue: true }
        }
      ],
      combinator: "and"
    },
    options: {}
  },
  { disabled: false }
);

const responderNodo = (id, posicion) => nodo(
  id, "Responder a la UI", "n8n-nodes-base.respondToWebhook", 1.4, posicion,
  {
    respondWith: "json",
    responseBody: "={{ $json }}",
    options: {
      responseCode: 200,
      responseHeaders: {
        entries: [
          { name: "Access-Control-Allow-Origin", value: "*" },
          { name: "Cache-Control", value: "no-store" }
        ]
      }
    }
  },
  { disabled: false }
);

const conexion = (node, type = "main", index = 0) => ({ node, type, index });

/* ------------------------------------------------------------------ */
/* Workflow 1 · Demo local, sin credenciales                           */
/* ------------------------------------------------------------------ */

const nodosDemo = [
  sticky(
    "astra-nota-01",
    pos(-940, -260),
    "## Astra · Demo local (sin credenciales)\n\nEsta ruta **sí se ejecuta** al importarla.\n\n1. Activá el workflow.\n2. Enviá un POST a `/webhook/astra/evaluar` o usá el formulario de la UI.\n3. El webhook responde con el contrato JSON.\n\nEl nodo **Orquestador Astra** contiene el mismo motor determinista que `agent-logic/motor.js`. No llama a ningún modelo externo: GPT-6.2 Astra se simula.\n\nSin consentimiento, el flujo responde un bloqueo y no calcula nada.",
    620,
    330,
    5
  ),
  webhookNodo(uuid(1), pos(-300, 0)),
  normalizarNodo(uuid(2), pos(-60, 0)),
  ifNodo(uuid(3), pos(180, 0)),
  nodo(uuid(4), "Subagente emocional", "n8n-nodes-base.code", 2, pos(430, -220), { mode: "runOnceForAllItems", jsCode: emocionalCode }, { disabled: false }),
  nodo(uuid(5), "Subagente de sesgos", "n8n-nodes-base.code", 2, pos(430, 0), { mode: "runOnceForAllItems", jsCode: sesgosCode }, { disabled: false }),
  nodo(uuid(6), "Subagente de contexto", "n8n-nodes-base.code", 2, pos(430, 220), { mode: "runOnceForAllItems", jsCode: contextoCode }, { disabled: false }),
  nodo(uuid(7), "Unir lecturas", "n8n-nodes-base.merge", 3, pos(700, 0), { numberInputs: 3 }, { disabled: false }),
  nodo(uuid(8), "Orquestador Astra (motor local)", "n8n-nodes-base.code", 2, pos(940, 0), { mode: "runOnceForAllItems", jsCode: orquestadorCode }, { disabled: false }),
  nodo(uuid(9), "Validar contrato", "n8n-nodes-base.code", 2, pos(1200, 0), { mode: "runOnceForAllItems", jsCode: contratoCode }, { disabled: false }),
  responderNodo(uuid(10), pos(1450, 0)),
  sticky(
    "astra-nota-02",
    pos(390, 350),
    "### Guardrail\n\nLa rama **falsa** del IF responde `{ bloqueado: true }` sin pasar por subagentes ni por el motor. Así se demuestra que sin consentimiento no hay análisis.",
    470,
    170,
    3
  )
];

const conexionesDemo = {
  "Webhook del chequeo": { main: [[conexion("Normalizar y anonimizar")]] },
  "Normalizar y anonimizar": { main: [[conexion("¿Hay consentimiento?")]] },
  "¿Hay consentimiento?": {
    main: [
      [
        conexion("Subagente emocional"),
        conexion("Subagente de sesgos"),
        conexion("Subagente de contexto")
      ],
      [conexion("Responder a la UI")]
    ]
  },
  "Subagente emocional": { main: [[conexion("Unir lecturas", "main", 0)]] },
  "Subagente de sesgos": { main: [[conexion("Unir lecturas", "main", 1)]] },
  "Subagente de contexto": { main: [[conexion("Unir lecturas", "main", 2)]] },
  "Unir lecturas": { main: [[conexion("Orquestador Astra (motor local)")]] },
  "Orquestador Astra (motor local)": { main: [[conexion("Validar contrato")]] },
  "Validar contrato": { main: [[conexion("Responder a la UI")]] }
};

const workflowDemo = {
  name: "Astra · Demo local (sin credenciales)",
  nodes: nodosDemo,
  connections: conexionesDemo,
  active: false,
  settings: { executionOrder: "v1" },
  versionId: "3f8a1c2e-0000-4000-8000-000000000001",
  meta: { templateCredsSetupCompleted: false },
  tags: [],
  pinData: {}
};

/* ------------------------------------------------------------------ */
/* Workflow 2 · Blueprint IA                                           */
/* ------------------------------------------------------------------ */

const promptEmocional = [
  "Eres el subagente emocional de Astra, una DEMO ética de una sala de entrenamiento de desarrollo.",
  "Recibes un chequeo anonimizado en JSON. Analiza solo autoreporte y tono de interacción.",
  "No emitas diagnósticos, no infieras condiciones de salud y no uses atributos protegidos.",
  "Devuelve un párrafo breve en español con: lectura orientativa, señales observadas y límite explícito.",
  "La brevedad de la respuesta no es un síntoma: solo baja la confianza."
].join("\n");

const promptSesgos = [
  "Eres el subagente de sesgos y riesgos psicoemocionales de Astra.",
  "Audita el chequeo anonimizado antes de que se calcule cualquier probabilidad.",
  "Revisa: uso de atributos protegidos, brevedad, datos faltantes, coherencia entre fuentes y uso previsto.",
  "No calcules un diagnóstico. No propongas sanciones, ranking ni decisiones automáticas.",
  "Devuelve un párrafo breve en español con los controles en atención y una recomendación de cautela."
].join("\n");

const promptContexto = [
  "Eres el subagente de contexto operativo de Astra.",
  "Recibes señales autorizadas de Ghost (agenda, interrupciones, foco) y Kalif (tono y tendencia de chequeos).",
  "Resume solo lo que está presente. Si una fuente está desactivada o falta un dato, decláralo; nunca lo inventes.",
  "No interpretes productividad ni talento. Devuelve un párrafo breve en español."
].join("\n");

const promptOrquestador = [
  "Eres GPT-6.2 Astra, orquestador de una DEMO ética de disponibilidad en una sala de entrenamiento.",
  "Recibes la entrada anonimizada y tres lecturas de subagentes: emocional, sesgos y contexto.",
  "Consolida una estimación ORIENTATIVA de baja disponibilidad. Nunca emitas un diagnóstico clínico ni una sentencia.",
  "Devuelve SOLO un JSON válido, sin markdown, con este contrato:",
  "{",
  '  "probabilidad": { "central": 0-100, "rango": [min, max], "nivel": "bajo|moderado|elevado|alerta", "etiqueta": "...", "descripcion": "...", "semantica": "...", "calibracion": "..." },',
  '  "factores": [ { "id": "...", "nombre": "...", "puntaje": 0-100, "direccion": "protector|neutral|carga", "activo": true, "evidencia": "..." } ],',
  '  "factoresClave": ["..."], "calidadSenal": { "claridad": "alta|media|baja", "cobertura": "...", "fuentes": ["..."], "datosFaltantes": [], "nota": "..." },',
  '  "auditoriaSesgos": { "nivel": "bajo|medio|alto", "controles": [], "requiereRevisionHumana": true, "nota": "..." },',
  '  "recomendacion": { "titulo": "...", "resumen": "...", "acciones": ["..."], "evitar": ["..."], "senalRiesgoInmediato": "..." },',
  '  "aviso": "...", "trazabilidad": { "motor": "...", "subagentes": ["emocional","sesgos","contexto"] }',
  "}",
  "El aviso debe decir que es orientativo, no clínico y que la decisión final es humana.",
  "Si hay riesgo inmediato, recomienda el protocolo humano y los servicios de emergencia."
].join("\n");

const nodosBlueprint = [
  sticky(
    "astra-bp-nota-01",
    pos(-940, -260),
    "## Astra · Blueprint IA\n\n**No ejecutable sin configurar.**\n\nEste workflow documenta la arquitectura con GPT-6.2 Astra y subagentes IA. Para usarlo:\n\n1. Agregá credenciales de un proveedor de modelos en los nodos de modelo.\n2. Reemplazá el modelo placeholder `gpt-6.2-astra` por uno disponible.\n3. Revisá los prompts de `prompts/` y endurecé el parser de salida.\n\nPara la DEMO sin credenciales usá **Astra · Demo local**.",
    620,
    330,
    3
  ),
  webhookNodo(uuid(21), pos(-300, 0)),
  normalizarNodo(uuid(22), pos(-60, 0)),
  ifNodo(uuid(23), pos(180, 0)),
  nodo(uuid(24), "Agente emocional", "@n8n/n8n-nodes-langchain.agent", 3.1, pos(430, -220), {
    promptType: "define",
    text: "={{ JSON.stringify($json.entrada) }}",
    options: { systemMessage: promptEmocional }
  }, { disabled: false }),
  nodo(uuid(25), "Agente de sesgos", "@n8n/n8n-nodes-langchain.agent", 3.1, pos(430, 0), {
    promptType: "define",
    text: "={{ JSON.stringify($json.entrada) }}",
    options: { systemMessage: promptSesgos }
  }, { disabled: false }),
  nodo(uuid(26), "Agente de contexto", "@n8n/n8n-nodes-langchain.agent", 3.1, pos(430, 220), {
    promptType: "define",
    text: "={{ JSON.stringify($json.entrada) }}",
    options: { systemMessage: promptContexto }
  }, { disabled: false }),
  nodo(uuid(27), "GPT-6.2 Astra (placeholder)", "@n8n/n8n-nodes-langchain.lmChatOpenAi", 1.2, pos(430, 470), {
    model: "gpt-6.2-astra",
    options: { temperature: 0.2 }
  }, { disabled: false }),
  nodo(uuid(28), "Unir lecturas IA", "n8n-nodes-base.merge", 3, pos(700, 0), { numberInputs: 3 }, { disabled: false }),
  nodo(uuid(29), "Orquestador GPT-6.2 Astra", "@n8n/n8n-nodes-langchain.agent", 3.1, pos(940, 0), {
    promptType: "define",
    text: "={{ JSON.stringify($input.all().map(item => item.json)) }}",
    options: { systemMessage: promptOrquestador }
  }, { disabled: false }),
  nodo(uuid(30), "Parsear y validar contrato", "n8n-nodes-base.code", 2, pos(1200, 0), {
    mode: "runOnceForAllItems",
    jsCode: `// El agente debe devolver SOLO JSON. Se limpian cercas de markdown y se valida.
const item = $input.first().json;
const texto = String(item.output || item.text || item.response || item.content || "").trim();
const limpio = texto.replace(/^\`\`\`(?:json)?/i, "").replace(/\`\`\`$/, "").trim();
let resultado;
try {
  resultado = JSON.parse(limpio);
} catch (error) {
  throw new Error("El orquestador no devolvió JSON válido: " + error.message);
}
const requeridos = ["probabilidad", "factores", "calidadSenal", "auditoriaSesgos", "recomendacion", "aviso"];
const faltan = requeridos.filter((campo) => resultado[campo] === undefined);
if (faltan.length) throw new Error("Contrato IA incompleto: faltan " + faltan.join(", "));
return [{ json: { respuesta: resultado, meta: { modo: "n8n-blueprint-ia", contrato: "v1.0.0-demo" } } }];`
  }, { disabled: false }),
  responderNodo(uuid(31), pos(1450, 0)),
  sticky(
    "astra-bp-nota-02",
    pos(380, 620),
    "### Credenciales\n\nEl nodo de modelo no trae credenciales a propósito. El blueprint se importa para inspección y se activa solo después de configurar un proveedor real. No se usa en la DEMO local.",
    520,
    170,
    3
  )
];

const conexionesBlueprint = {
  "Webhook del chequeo": { main: [[conexion("Normalizar y anonimizar")]] },
  "Normalizar y anonimizar": { main: [[conexion("¿Hay consentimiento?")]] },
  "¿Hay consentimiento?": {
    main: [
      [
        conexion("Agente emocional"),
        conexion("Agente de sesgos"),
        conexion("Agente de contexto")
      ],
      [conexion("Responder a la UI")]
    ]
  },
  "Agente emocional": { main: [[conexion("Unir lecturas IA", "main", 0)]] },
  "Agente de sesgos": { main: [[conexion("Unir lecturas IA", "main", 1)]] },
  "Agente de contexto": { main: [[conexion("Unir lecturas IA", "main", 2)]] },
  "GPT-6.2 Astra (placeholder)": {
    ai_languageModel: [[
      conexion("Agente emocional", "ai_languageModel", 0),
      conexion("Agente de sesgos", "ai_languageModel", 0),
      conexion("Agente de contexto", "ai_languageModel", 0),
      conexion("Orquestador GPT-6.2 Astra", "ai_languageModel", 0)
    ]]
  },
  "Unir lecturas IA": { main: [[conexion("Orquestador GPT-6.2 Astra")]] },
  "Orquestador GPT-6.2 Astra": { main: [[conexion("Parsear y validar contrato")]] },
  "Parsear y validar contrato": { main: [[conexion("Responder a la UI")]] }
};

const workflowBlueprint = {
  name: "Astra · Blueprint IA (GPT-6.2 Astra)",
  nodes: nodosBlueprint,
  connections: conexionesBlueprint,
  active: false,
  settings: { executionOrder: "v1" },
  versionId: "7b2d4e6f-0000-4000-8000-000000000002",
  meta: { templateCredsSetupCompleted: false },
  tags: [],
  pinData: {}
};

writeFileSync(join(root, "n8n", "workflow-demo-local.json"), JSON.stringify(workflowDemo, null, 2) + "\n", "utf8");
writeFileSync(join(root, "n8n", "workflow-produccion-astra.json"), JSON.stringify(workflowBlueprint, null, 2) + "\n", "utf8");
console.log("Generados n8n/workflow-demo-local.json (" + nodosDemo.length + " nodos) y n8n/workflow-produccion-astra.json (" + nodosBlueprint.length + " nodos).");
