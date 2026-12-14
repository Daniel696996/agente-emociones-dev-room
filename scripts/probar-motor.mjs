/* Pruebas del motor compartido. Uso: npm run probar */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import "../agent-logic/motor.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const motor = globalThis.AstraMotor;
const data = JSON.parse(readFileSync(join(root, "data", "escenarios.json"), "utf8"));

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

function clonar(valor) {
  return JSON.parse(JSON.stringify(valor));
}

function sinAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

console.log("\nAstra · pruebas del motor\n");

comprobar(Boolean(motor), "el motor expone AstraMotor");
comprobar(typeof motor.evaluar === "function", "evaluar() está disponible");

const sumaPesos = Object.values(motor.PESOS).reduce((total, peso) => total + peso, 0);
comprobar(Math.abs(sumaPesos - 1) < 1e-9, "los pesos suman 100% exacto");

comprobar(data.escenarios.length >= 6, "hay al menos 6 escenarios cargados");
const ids = new Set(data.escenarios.map((escenario) => escenario.id));
comprobar(ids.size === data.escenarios.length, "los identificadores de escenario son únicos");

const requeridos = [
  "version", "requestId", "generadoEn", "probabilidad", "factores",
  "factoresClave", "calidadSenal", "auditoriaSesgos", "recomendacion", "aviso", "trazabilidad"
];

for (const escenario of data.escenarios) {
  console.log("\n[" + escenario.orden + "] " + escenario.nombre);
  const resultado = motor.evaluar(clonar(escenario.entrada));
  const p = resultado.probabilidad;
  const esperado = escenario.esperado;

  comprobar(!resultado.bloqueado, "la evaluación no está bloqueada");
  for (const campo of requeridos) {
    comprobar(Boolean(resultado[campo]), "incluye el campo " + campo);
  }
  comprobar(p.nivel === esperado.nivel, "nivel " + p.nivel + " coincide con " + esperado.nivel);
  comprobar(
    p.central >= esperado.rangoCentral[0] && p.central <= esperado.rangoCentral[1],
    "central " + p.central + "% dentro de " + esperado.rangoCentral.join("–") + "%"
  );
  comprobar(resultado.calidadSenal.claridad === esperado.claridad, "claridad " + resultado.calidadSenal.claridad);
  comprobar(resultado.auditoriaSesgos.nivel === esperado.auditoria, "auditoría " + resultado.auditoriaSesgos.nivel);
  comprobar(p.rango[0] < p.central && p.central < p.rango[1], "el central está dentro del rango " + p.rango.join("–"));
  comprobar(p.rango[0] >= 0 && p.rango[1] <= 100, "el rango se mantiene entre 0 y 100");
  comprobar(resultado.factores.length === 4, "expone las 4 dimensiones");
  comprobar(resultado.recomendacion.acciones.length >= 3, "incluye al menos 3 acciones de apoyo");
  comprobar(Boolean(resultado.recomendacion.senalRiesgoInmediato), "incluye el aviso de riesgo inmediato");
  comprobar(!resultado.participante.nombre, "no devuelve el nombre original");
  comprobar(!JSON.stringify(resultado).includes(escenario.entrada.interaccion.mensaje), "no devuelve el mensaje original");
  comprobar(!sinAcentos(JSON.stringify(resultado)).toLowerCase().includes("diagnostico clinico positivo"), "no emite un diagnóstico");
}

console.log("\n[extra] Consentimiento, determinismo y sesgos");
const base = clonar(data.escenarios[0].entrada);

const sinConsentimiento = clonar(base);
sinConsentimiento.consentimiento = false;
const bloqueado = motor.evaluar(sinConsentimiento);
comprobar(bloqueado.bloqueado === true, "sin consentimiento la evaluación se bloquea");
comprobar(!bloqueado.probabilidad, "sin consentimiento no se calcula probabilidad");
comprobar(!JSON.stringify(bloqueado).includes("Pepito"), "el bloqueo no filtra el nombre");

const primera = motor.evaluar(clonar(base));
const segunda = motor.evaluar(clonar(base));
comprobar(primera.probabilidad.central === segunda.probabilidad.central, "el mismo dato produce el mismo central");
comprobar(primera.probabilidad.rango.join("-") === segunda.probabilidad.rango.join("-"), "el mismo dato produce el mismo rango");

const breve = clonar(base);
breve.interaccion.mensaje = "Ok.";
breve.interaccion.sentimiento = base.interaccion.sentimiento;
const resultadoBreve = motor.evaluar(breve);
comprobar(
  resultadoBreve.probabilidad.central === primera.probabilidad.central,
  "acortar el texto no aumenta la probabilidad"
);
comprobar(
  resultadoBreve.calidadSenal.ancho >= primera.calidadSenal.ancho,
  "acortar el texto amplía (o mantiene) la incertidumbre"
);
comprobar(
  resultadoBreve.auditoriaSesgos.controles.some((control) => control.id === "brevedad" && control.estado === "atencion"),
  "la brevedad se audita como atención, no como riesgo"
);

const sinFuentes = clonar(base);
sinFuentes.contexto.ghost.activo = false;
sinFuentes.contexto.kalif.activo = false;
const resultadoSinFuentes = motor.evaluar(sinFuentes);
comprobar(resultadoSinFuentes.calidadSenal.fuentes.length === 1, "sin Ghost ni Kalif solo queda el autoreporte");
comprobar(resultadoSinFuentes.factores.filter((factor) => factor.activo).length === 2, "se excluyen las dimensiones inactivas");

const protector = motor.evaluar(clonar(base));
comprobar(protector.probabilidad.central < 30, "el caso base se mantiene en banda baja");

const alias = motor.crearAlias("Pepito", "Aprendiz full-stack");
comprobar(!alias.includes("Pepito"), "el alias no contiene el nombre");

const atributos = sinAcentos(JSON.stringify(protector.auditoriaSesgos)).toLowerCase();
for (const termino of ["genero", "edad", "etnia", "discapacidad", "orientacion", "apariencia"]) {
  comprobar(atributos.includes(termino), "la auditoría declara el atributo protegido: " + termino);
}

console.log("\nResultado: " + (pruebas - fallos) + "/" + pruebas + " comprobaciones correctas.");
if (fallos > 0) {
  console.error("Fallaron " + fallos + " comprobaciones.\n");
  process.exit(1);
}
console.log("Motor coherente con los seis escenarios.\n");
