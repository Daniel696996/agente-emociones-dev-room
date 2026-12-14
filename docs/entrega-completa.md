# Astra · Entrega completa

> **Documento generado automáticamente.** La fuente de verdad son los archivos del repositorio; este volumen reúne su contenido íntegro para revisión y entrega. Para regenerarlo: `npm run entrega`.

**Proyecto:** DEMO ética de estimación orientativa de baja disponibilidad · Sala de entrenamiento de desarrolladores · Riwi.

**Aviso de alcance:** maqueta académica. No diagnostica, no evalúa desempeño, no debe usarse para sanciones, ranking ni decisiones automáticas. La decisión final es humana.

## Resumen de la entrega

- **6 escenarios** ficticios verificados, incluidos Pepito, sobrecarga, brevedad, alerta, señales mixtas y recuperación.
- **Interfaz de 5 vistas** sin frameworks, abre con `ui/index.html` y funciona offline.
- **Motor determinista compartido** entre la UI y n8n en `agent-logic/motor.js`.
- **Dos workflows n8n**: uno local ejecutable sin credenciales y un blueprint con GPT-6.2 Astra.
- **Pruebas:** motor 167/167, workflow local 104/104 y autoverificación sin fallos.
- **QA visual:** Chrome headless, seis escenarios, formulario, consentimiento, modal, fallback y móvil sin errores de consola.

## Cómo probar en 6 pasos

1. Abre `ui/index.html` en Chrome, Edge o Firefox (o ejecuta `npm run servir` y entra a `http://localhost:8080`).
2. Ve a **Escenarios** y evalúa **Jornada estable** (21%, Bajo, 14–28%).
3. Evalúa **Sobrecarga silenciosa** (66%, Elevado) y **Alerta preventiva** (76%, Alerta).
4. Abre **Resultado → Ver JSON** y revisa el contrato; prueba **Exportar JSON**.
5. Importa `n8n/workflow-demo-local.json` y actívalo si quieres probar el webhook; el blueprint se importa solo para explicar la arquitectura.
6. Ejecuta `npm run probar`, `npm run probar:n8n` y `npm run verificar` para confirmar la coherencia.

## Inventario

| Archivo | Tamaño | Líneas | SHA-256 (12) |
| --- | --- | --- | --- |
| `agent-logic/motor.js` | 23.4 KB | 576 | `d0032bffb149` |
| `data/escenarios.json` | 12.9 KB | 399 | `49f61f30cc7c` |
| `data/esquema-escenarios.schema.json` | 5.5 KB | 149 | `b0b7289dc0ee` |
| `docs/contrato-json.md` | 10.8 KB | 302 | `89e1934b3063` |
| `docs/etica-y-limites.md` | 6.0 KB | 172 | `1a2327df52d0` |
| `docs/guia-cero-codigo.md` | 10.2 KB | 246 | `d0fdb4a0cbd0` |
| `docs/handoff-equipo.md` | 23.7 KB | 556 | `3600b01e3ba3` |
| `docs/pruebas-y-verificacion.md` | 7.8 KB | 206 | `7a357830e560` |
| `docs/resumen-ejecutivo.md` | 5.5 KB | 112 | `6261bc31034a` |
| `docs/roles-y-flujo.md` | 7.6 KB | 173 | `0e33336e57aa` |
| `docs/sesgos-y-casos-de-prueba.md` | 9.8 KB | 161 | `6c7ca7853e74` |
| `docs/subir-a-github-manual.md` | 7.7 KB | 208 | `9ac048786bb6` |
| `n8n/workflow-demo-local.json` | 42.3 KB | 357 | `fd9c07fb7f4d` |
| `n8n/workflow-produccion-astra.json` | 17.9 KB | 412 | `d08ff9c8fb85` |
| `package.json` | 604 B | 17 | `44bc6454dd6a` |
| `prompts/calibracion-ia.md` | 4.0 KB | 86 | `e5be2139db3d` |
| `prompts/contexto-agentes.md` | 4.0 KB | 92 | `d658fb762da0` |
| `prompts/orquestador-astra.md` | 5.6 KB | 162 | `fae0884e8013` |
| `prompts/README.md` | 2.6 KB | 41 | `d459071c63e3` |
| `prompts/subagente-contexto.md` | 2.0 KB | 58 | `63a622e3680c` |
| `prompts/subagente-emocional.md` | 3.2 KB | 84 | `52eff38eca91` |
| `prompts/subagente-sesgos.md` | 2.8 KB | 59 | `2ed44a216782` |
| `README.md` | 8.0 KB | 184 | `06a8bd09fdeb` |
| `scripts/build-demo.mjs` | 929 B | 25 | `f46194072d8a` |
| `scripts/build-n8n.mjs` | 24.8 KB | 553 | `33fe7190be72` |
| `scripts/generar-entrega-completa.mjs` | 6.2 KB | 126 | `da46c998fab3` |
| `scripts/probar-motor.mjs` | 6.0 KB | 132 | `3e33b0b37452` |
| `scripts/probar-n8n.mjs` | 6.0 KB | 133 | `dd7b38aca886` |
| `scripts/verificar-demo.mjs` | 23.3 KB | 467 | `be42d67f50a9` |
| `ui/app.js` | 53.5 KB | 1412 | `deb68d70a054` |
| `ui/assets/fonts.css` | 897 B | 36 | `cb5310335ee6` |
| `ui/assets/instrument-sans-italic.woff2` | 31.1 KB | — | `77210cdde028` |
| `ui/assets/instrument-sans.woff2` | 29.4 KB | — | `2ee17598a98d` |
| `ui/assets/instrument-serif-italic.woff2` | 21.6 KB | — | `5a51946dfffa` |
| `ui/assets/instrument-serif.woff2` | 20.5 KB | — | `5eb09b5ac0e2` |
| `ui/escenarios.js` | 13.3 KB | 421 | `d1576a56c717` |
| `ui/index.html` | 66.7 KB | 950 | `3194748a99ae` |
| `ui/styles/base.css` | 11.2 KB | 401 | `6ea53245aadf` |
| `ui/styles/forms.css` | 19.0 KB | 582 | `88503bc0330a` |
| `ui/styles/layout.css` | 11.7 KB | 413 | `3a7866b7b917` |
| `ui/styles/overlays.css` | 13.3 KB | 402 | `d48ce489f626` |
| `ui/styles/result.css` | 15.6 KB | 482 | `026aa73917e6` |
| `ui/styles/views.css` | 19.8 KB | 421 | `fdedad88a68c` |

Archivos binarios incluidos en el repositorio pero no reproducidos aquí: `ui/assets/instrument-sans-italic.woff2`, `ui/assets/instrument-sans.woff2`, `ui/assets/instrument-serif-italic.woff2`, `ui/assets/instrument-serif.woff2`.

## Árbol

```text
agente-emociones-dev-room/
  motor.js
  escenarios.json
  esquema-escenarios.schema.json
  contrato-json.md
  etica-y-limites.md
  guia-cero-codigo.md
  handoff-equipo.md
  pruebas-y-verificacion.md
  resumen-ejecutivo.md
  roles-y-flujo.md
  sesgos-y-casos-de-prueba.md
  subir-a-github-manual.md
  workflow-demo-local.json
  workflow-produccion-astra.json
package.json
  calibracion-ia.md
  contexto-agentes.md
  orquestador-astra.md
  README.md
  subagente-contexto.md
  subagente-emocional.md
  subagente-sesgos.md
README.md
  build-demo.mjs
  build-n8n.mjs
  generar-entrega-completa.mjs
  probar-motor.mjs
  probar-n8n.mjs
  verificar-demo.mjs
  app.js
    fonts.css
    instrument-sans-italic.woff2
    instrument-sans.woff2
    instrument-serif-italic.woff2
    instrument-serif.woff2
  escenarios.js
  index.html
    base.css
    forms.css
    layout.css
    overlays.css
    result.css
    views.css
```

## Contenido íntegro

Cada bloque conserva el archivo tal como está en el repositorio, sin editar ni resumir.

### `agent-logic/motor.js`

```text
23835 bytes · 576 líneas · sha256 d0032bffb149
```

```javascript
/* MOTOR-INICIO — bloque compartido con n8n y con la UI. */
function crearMotorAstra() {
  "use strict";

  const VERSION = "1.0.0-demo";
  const PESOS = {
    autoreporte: 0.32,
    descanso: 0.30,
    interaccion: 0.16,
    contexto: 0.22
  };

  const BANDAS = [
    {
      nivel: "bajo",
      etiqueta: "Bajo",
      min: 0,
      max: 29,
      rangoTexto: "0–29%",
      descripcion: "Las señales observadas no sugieren una carga crítica hoy."
    },
    {
      nivel: "moderado",
      etiqueta: "Moderado",
      min: 30,
      max: 49,
      rangoTexto: "30–49%",
      descripcion: "Hay señales que conviene conversar y observar durante el día."
    },
    {
      nivel: "elevado",
      etiqueta: "Elevado",
      min: 50,
      max: 69,
      rangoTexto: "50–69%",
      descripcion: "Varias señales apuntan a sobrecarga; se recomienda apoyo y ajuste de carga."
    },
    {
      nivel: "alerta",
      etiqueta: "Alerta preventiva",
      min: 70,
      max: 100,
      rangoTexto: "70–100%",
      descripcion: "El conjunto de señales sugiere atención preventiva hoy. No es un diagnóstico."
    }
  ];

  const AVISO = "Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.";

  const SENAL_RIESGO_INMEDIATO = "Si observas riesgo inmediato, sigue el protocolo humano de tu institución y contacta a los servicios de emergencia correspondientes. Esta herramienta no detecta crisis.";

  const clamp = (valor, min, max) => Math.min(max, Math.max(min, valor));

  const numero = (valor, porDefecto) => {
    const n = Number(valor);
    return Number.isFinite(n) ? n : porDefecto;
  };

  const redondear = (valor, decimales) => {
    const factor = Math.pow(10, decimales == null ? 0 : decimales);
    return Math.round(valor * factor) / factor;
  };

  const hashSimple = (texto) => {
    let hash = 2166136261;
    const cadena = String(texto == null ? "" : texto);
    for (let i = 0; i < cadena.length; i += 1) {
      hash ^= cadena.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 4);
  };

  const crearAlias = (nombre, rol) => {
    const limpio = String(nombre || "participante").trim();
    const inicial = (limpio.charAt(0) || "P").toUpperCase();
    return inicial + "•" + hashSimple(limpio + "|" + String(rol || ""));
  };

  const crearRequestId = (nombre) => {
    const ahora = new Date();
    const fecha = ahora.toISOString().slice(0, 10).replace(/-/g, "");
    return "ASTRA-" + fecha + "-" + hashSimple(String(nombre || "demo") + ahora.getTime());
  };

  const bandaDe = (probabilidad) => {
    return BANDAS.find((banda) => probabilidad <= banda.max) || BANDAS[BANDAS.length - 1];
  };

  const direccionDe = (puntaje) => {
    if (puntaje <= 35) return "protector";
    if (puntaje <= 60) return "neutral";
    return "carga";
  };

  const etiquetaDireccion = (direccion) => {
    if (direccion === "protector") return "Señal protectora";
    if (direccion === "carga") return "Aumenta la carga";
    return "Señal neutral";
  };

  const evidenciaAutoreporte = (auto) =>
    "Ánimo " + auto.animo + "/5 · Energía " + auto.energia + "/5 · Estrés " + auto.estres + "/10";

  const evidenciaDescanso = (carga, auto) =>
    "Sueño " + auto.suenoHoras + " h · Carga " + carga.nivel + "/5 · " + carga.horasExtra + " h extra";

  const evidenciaInteraccion = (interaccion) => {
    const tono = numero(interaccion.sentimiento, 0);
    const largo = String(interaccion.mensaje || "").trim().length;
    return "Tono estimado " + (tono > 0 ? "+" : "") + tono.toFixed(2) + " · " +
      largo + " caracteres" + (largo < 40 ? " · texto breve (solo incertidumbre)" : "");
  };

  const evidenciaContexto = (contexto, ghostActivo, kalifActivo) => {
    const partes = [];
    if (ghostActivo) {
      partes.push("Agenda " + contexto.ghost.cargaReuniones + "%");
      partes.push("Interrupciones " + contexto.ghost.interrupciones + "%");
      partes.push("Foco " + contexto.ghost.focoProfundoMin + " min");
    } else {
      partes.push("Ghost desactivado");
    }
    if (kalifActivo) {
      const tendencia = numero(contexto.kalif.tendenciaChequeos, 0);
      partes.push("Tendencia " + (tendencia > 0 ? "+" : "") + tendencia.toFixed(1));
    } else {
      partes.push("Kalif desactivado");
    }
    return partes.join(" · ");
  };

  const faltantesDeEntrada = (entrada) => {
    const faltantes = [];
    const auto = entrada.autoreporte || {};
    const carga = entrada.carga || {};
    const contexto = entrada.contexto || {};
    const interaccion = entrada.interaccion || {};
    if (!entrada.participante || !String(entrada.participante.nombre || "").trim()) faltantes.push("nombre del participante");
    if (!Number.isFinite(Number(auto.animo))) faltantes.push("estado de ánimo");
    if (!Number.isFinite(Number(auto.energia))) faltantes.push("energía");
    if (!Number.isFinite(Number(auto.estres))) faltantes.push("estrés");
    if (!Number.isFinite(Number(auto.suenoHoras))) faltantes.push("horas de sueño");
    if (!Number.isFinite(Number(carga.nivel))) faltantes.push("nivel de carga");
    if (!Number.isFinite(Number(carga.horasExtra))) faltantes.push("horas extra");
    if (!String(interaccion.mensaje || "").trim()) faltantes.push("respuesta abierta");
    if (contexto.ghost && contexto.ghost.activo) {
      if (!Number.isFinite(Number(contexto.ghost.cargaReuniones))) faltantes.push("agenda Ghost");
      if (!Number.isFinite(Number(contexto.ghost.interrupciones))) faltantes.push("interrupciones Ghost");
    }
    if (contexto.kalif && contexto.kalif.activo) {
      if (!Number.isFinite(Number(interaccion.sentimiento))) faltantes.push("tono estimado por Kalif");
    }
    return faltantes;
  };

  const construirRecomendacion = (nivel, factores, contexto, entrada) => {
    const auto = entrada.autoreporte || {};
    const carga = entrada.carga || {};
    const interaccion = entrada.interaccion || {};
    const acciones = [];
    const dormido = numero(auto.suenoHoras, 7);
    const cargaNivel = numero(carga.nivel, 2);
    const extra = numero(carga.horasExtra, 0);
    const contextoScore = factores.find((f) => f.id === "contexto");
    const fuentesActivas = contextoScore && contextoScore.activo;
    const kalifActivo = contexto.kalif && contexto.kalif.activo === true;
    const tono = kalifActivo ? numero(interaccion.sentimiento, 0) : 0;

    if (dormido < 6) {
      acciones.push("Pregunta por el descanso y ofrece una pausa activa hoy; evita convertirlo en un interrogatorio.");
    }
    if (cargaNivel >= 4 || extra >= 2) {
      acciones.push("Revisa prioridades con la persona y redistribuye entregables no críticos.");
    }
    if (tono < -0.2 || (contexto.kalif && contexto.kalif.senalesDeRetiro)) {
      acciones.push("Abre un espacio de escucha 1:1 y no presiones a compartir detalles personales.");
    }
    if (fuentesActivas && contextoScore.puntaje >= 65) {
      acciones.push("Protege un bloque sin reuniones para recuperar foco y reduce interrupciones evitables.");
    }

    const base = {
      bajo: {
        titulo: "Mantener el acompañamiento habitual",
        resumen: "No aparecen señales de sobrecarga relevantes hoy. El resultado es orientativo y puede cambiar durante el día.",
        acciones: [
          "Comparte el resultado con la persona y pregúntale si coincide con cómo se siente.",
          "Mantén los check-ins habituales y refuerza lo que está funcionando.",
          "Recuerda que un día estable no invalida necesidades de apoyo posteriores."
        ]
      },
      moderado: {
        titulo: "Conversación breve y ajuste preventivo",
        resumen: "Hay señales que merecen una conversación, sin convertirlas en una etiqueta.",
        acciones: [
          "Reserva 10 minutos para una conversación 1:1 enfocada en bienestar, no en desempeño.",
          "Pregunta qué necesita para priorizar el día y ofrece una flexibilidad concreta.",
          "Revisa descanso y carga de la semana junto con la persona."
        ]
      },
      elevado: {
        titulo: "Pausa activa y apoyo cercano",
        resumen: "Varias señales apuntan a sobrecarga. Conviene actuar hoy con apoyo práctico y seguimiento humano.",
        acciones: [
          "Ofrece una pausa activa y ajusta entregables no críticos.",
          "Abre un espacio de escucha sin presionar a compartir detalles.",
          "Acuerda un check-in al final del día y documenta solo lo necesario con consentimiento.",
          "Orienta hacia el canal de bienestar o apoyo profesional voluntario si la persona lo desea."
        ]
      },
      alerta: {
        titulo: "Atención preventiva hoy",
        resumen: "El conjunto de señales sugiere atención preventiva. No es un diagnóstico ni una sentencia; es una invitación a cuidar y conversar.",
        acciones: [
          "Prioriza el bienestar: pausa, hidratación y reducción inmediata de carga no crítica.",
          "Acompaña en una conversación 1:1 y valida cómo se siente, sin interrogatorio.",
          "Activa el protocolo humano de apoyo de tu institución y registra el seguimiento con consentimiento.",
          "Si la persona expresa riesgo inmediato, no la dejes sola y contacta al protocolo de emergencia correspondiente."
        ]
      }
    };

    const seleccion = base[nivel] || base.moderado;
    const combinadas = acciones.concat(seleccion.acciones);
    const unicas = combinadas.filter((accion, indice) => combinadas.indexOf(accion) === indice).slice(0, 5);

    return {
      titulo: seleccion.titulo,
      resumen: seleccion.resumen,
      acciones: unicas,
      evitar: [
        "Usar el porcentaje como sanción, ranking o criterio de contratación.",
        "Etiquetar a la persona con un diagnóstico o un rasgo de personalidad.",
        "Inferir género, edad, discapacidad, origen, orientación o estado de salud.",
        "Sustituir una conversación humana por el resultado del sistema."
      ],
      senalRiesgoInmediato: SENAL_RIESGO_INMEDIATO
    };
  };

  const evaluar = (entradaOriginal) => {
    const entrada = entradaOriginal || {};
    const autoOriginal = entrada.autoreporte || {};
    const cargaOriginal = entrada.carga || {};
    const interaccionOriginal = entrada.interaccion || {};
    const contextoOriginal = entrada.contexto || {};
    const participante = entrada.participante || {};
    const faltantes = faltantesDeEntrada(entrada);

    if (entrada.consentimiento !== true) {
      return {
        version: VERSION,
        requestId: entrada.requestId || crearRequestId(participante.nombre),
        generadoEn: new Date().toISOString(),
        bloqueado: true,
        motivo: "Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.",
        aviso: AVISO
      };
    }

    const auto = {
      animo: clamp(numero(autoOriginal.animo, 3), 1, 5),
      energia: clamp(numero(autoOriginal.energia, 3), 1, 5),
      estres: clamp(numero(autoOriginal.estres, 5), 0, 10),
      suenoHoras: clamp(numero(autoOriginal.suenoHoras, 7), 0, 14)
    };
    const carga = {
      nivel: clamp(numero(cargaOriginal.nivel, 3), 1, 5),
      horasExtra: clamp(numero(cargaOriginal.horasExtra, 0), 0, 12),
      tareasAbiertas: clamp(numero(cargaOriginal.tareasAbiertas, 0), 0, 50)
    };
    const interaccion = {
      mensaje: String(interaccionOriginal.mensaje || "").slice(0, 1000),
      sentimiento: clamp(numero(interaccionOriginal.sentimiento, 0), -1, 1),
      latenciaSegundos: clamp(numero(interaccionOriginal.latenciaSegundos, 60), 0, 3600)
    };
    const ghost = contextoOriginal.ghost || {};
    const kalif = contextoOriginal.kalif || {};
    const ghostActivo = ghost.activo === true;
    const kalifActivo = kalif.activo === true;
    const contexto = {
      ghost: {
        activo: ghostActivo,
        cargaReuniones: clamp(numero(ghost.cargaReuniones, 50), 0, 100),
        interrupciones: clamp(numero(ghost.interrupciones, 50), 0, 100),
        focoProfundoMin: clamp(numero(ghost.focoProfundoMin, 60), 0, 480)
      },
      kalif: {
        activo: kalifActivo,
        tendenciaChequeos: clamp(numero(kalif.tendenciaChequeos, 0), -1, 1),
        senalesDeRetiro: kalif.senalesDeRetiro === true
      },
      calidadDatos: clamp(numero(contextoOriginal.calidadDatos, 75), 0, 100)
    };

    const riesgoAnimo = ((5 - auto.animo) / 4) * 100;
    const riesgoEnergia = ((5 - auto.energia) / 4) * 100;
    const riesgoEstres = auto.estres * 10;
    const puntajeAutoreporte = (riesgoAnimo * 0.40) + (riesgoEnergia * 0.35) + (riesgoEstres * 0.25);

    const riesgoCarga = ((carga.nivel - 1) / 4) * 100;
    const riesgoSueno = clamp(((7.5 - auto.suenoHoras) / 4.5) * 100, 0, 100);
    const riesgoExtra = clamp((carga.horasExtra / 6) * 100, 0, 100);
    const puntajeDescanso = (riesgoCarga * 0.35) + (riesgoSueno * 0.45) + (riesgoExtra * 0.20);

    let puntajeInteraccion = clamp(35 + (-interaccion.sentimiento * 30), 0, 100);
    if (contexto.kalif.senalesDeRetiro) puntajeInteraccion = clamp(puntajeInteraccion + 8, 0, 100);

    const partesContexto = [];
    if (ghostActivo) {
      const riesgoGhost = (contexto.ghost.cargaReuniones * 0.55) + (contexto.ghost.interrupciones * 0.45);
      partesContexto.push({ peso: 0.55, puntaje: riesgoGhost });
    }
    if (kalifActivo) {
      const riesgoTendencia = ((1 - contexto.kalif.tendenciaChequeos) / 2) * 100;
      partesContexto.push({ peso: 0.45, puntaje: riesgoTendencia });
    }
    const pesoContexto = partesContexto.reduce((total, parte) => total + parte.peso, 0);
    const puntajeContexto = pesoContexto > 0
      ? partesContexto.reduce((total, parte) => total + (parte.puntaje * parte.peso), 0) / pesoContexto
      : 0;

    const dimensiones = [
      {
        id: "autoreporte",
        nombre: "Estado autoreportado",
        puntaje: redondear(puntajeAutoreporte),
        peso: PESOS.autoreporte,
        activo: true,
        evidencia: evidenciaAutoreporte(auto),
        detalle: "Combina ánimo, energía y estrés declarados por la persona."
      },
      {
        id: "descanso",
        nombre: "Descanso y carga",
        puntaje: redondear(puntajeDescanso),
        peso: PESOS.descanso,
        activo: true,
        evidencia: evidenciaDescanso(carga, auto),
        detalle: "Combina horas de sueño, nivel de carga y horas extra."
      },
      {
        id: "interaccion",
        nombre: "Tono de interacción",
        puntaje: redondear(puntajeInteraccion),
        peso: PESOS.interaccion,
        activo: kalifActivo,
        evidencia: evidenciaInteraccion(interaccion),
        detalle: "Kalif estima el tono; la brevedad solo aumenta la incertidumbre, nunca el riesgo."
      },
      {
        id: "contexto",
        nombre: "Contexto operativo",
        puntaje: redondear(puntajeContexto),
        peso: PESOS.contexto,
        activo: ghostActivo || kalifActivo,
        evidencia: evidenciaContexto(contexto, ghostActivo, kalifActivo),
        detalle: "Ghost aporta agenda e interrupciones; Kalif aporta tendencia de chequeos."
      }
    ];

    const activas = dimensiones.filter((dimension) => dimension.activo);
    const sumaPesos = activas.reduce((total, dimension) => total + dimension.peso, 0);
    const promedioPonderado = activas.reduce((total, dimension) => {
      return total + (dimension.puntaje * (dimension.peso / sumaPesos));
    }, 0);

    const central = Math.round(clamp(3 + (0.98 * promedioPonderado), 4, 95));
    const banda = bandaDe(central);

    const factores = dimensiones.map((dimension) => {
      const direccion = direccionDe(dimension.puntaje);
      return {
        id: dimension.id,
        nombre: dimension.nombre,
        puntaje: dimension.puntaje,
        direccion,
        etiquetaDireccion: etiquetaDireccion(direccion),
        peso: Math.round(dimension.peso * 100),
        pesoEfectivo: dimension.activo ? Math.round((dimension.peso / sumaPesos) * 100) : 0,
        activo: dimension.activo,
        evidencia: dimension.evidencia,
        detalle: dimension.detalle
      };
    });

    const puntajesActivos = factores.filter((factor) => factor.activo);
    const principales = puntajesActivos.slice().sort((a, b) => b.puntaje - a.puntaje);
    const principal = principales[0];
    const protector = principales[principales.length - 1];
    const factorAutoreporte = factores.find((factor) => factor.id === "autoreporte");
    const factorContexto = factores.find((factor) => factor.id === "contexto");
    const brecha = (factorContexto && factorContexto.activo)
      ? Math.abs(factorAutoreporte.puntaje - factorContexto.puntaje)
      : 0;
    const textoBreve = interaccion.mensaje.trim().length < 40;
    const factoresClave = [];

    if (principal.puntaje >= 55) {
      factoresClave.push(principal.nombre + ": " + principal.evidencia + ". Puntaje de carga " + principal.puntaje + "/100.");
    } else {
      factoresClave.push("Ninguna dimensión supera el umbral de carga. La más alta es " + principal.nombre + " con " + principal.puntaje + "/100.");
    }
    if (protector.puntaje <= 35 && protector.id !== principal.id) {
      factoresClave.push(protector.nombre + " aporta señales protectoras (" + protector.puntaje + "/100): " + protector.evidencia + ".");
    }
    if (brecha >= 20) {
      factoresClave.push("Señales mixtas: el autoreporte y el contexto operativo no coinciden. Interpreta el resultado con cautela y valida con la persona.");
    }
    if (textoBreve) {
      factoresClave.push("La respuesta abierta es breve. Se añadió incertidumbre, no riesgo: la brevedad no se penaliza por sí sola.");
    }
    if (!ghostActivo || !kalifActivo) {
      factoresClave.push("Hay fuentes de contexto desactivadas. El resultado se calculó solo con las dimensiones disponibles.");
    }

    let ancho = 7;
    if (contexto.calidadDatos < 80) ancho += 2;
    if (contexto.calidadDatos < 60) ancho += 2;
    if (textoBreve) ancho += 2;
    if (brecha >= 25) ancho += 4;
    else if (brecha >= 15) ancho += 2;
    if (!ghostActivo) ancho += 2;
    if (!kalifActivo) ancho += 2;
    ancho += Math.min(3, faltantes.length);
    ancho = clamp(Math.round(ancho), 6, 17);

    const rango = [Math.max(2, central - ancho), Math.min(98, central + ancho)];
    const claridad = ancho <= 8 ? "alta" : ancho <= 12 ? "media" : "baja";

    const controles = [
      {
        id: "atributos-protegidos",
        nombre: "Atributos protegidos",
        estado: "ok",
        detalle: "No se usan género, edad, etnia, discapacidad, orientación ni apariencia física."
      },
      {
        id: "consentimiento",
        nombre: "Consentimiento explícito",
        estado: entrada.consentimiento === true ? "ok" : "alerta",
        detalle: entrada.consentimiento === true
          ? "La persona autorizó el chequeo y el uso de señales para esta demo."
          : "No hay consentimiento; el sistema debe bloquear la evaluación."
      },
      {
        id: "brevedad",
        nombre: "Brevedad de respuesta",
        estado: textoBreve ? "atencion" : "ok",
        detalle: textoBreve
          ? "La respuesta es corta. Se suma incertidumbre, no probabilidad; no se penaliza la brevedad."
          : "La longitud permite un análisis orientativo; no se interpreta el texto de forma literal."
      },
      {
        id: "senales-mixtas",
        nombre: "Coherencia de señales",
        estado: brecha >= 20 ? "atencion" : "ok",
        detalle: brecha >= 20
          ? "Las dimensiones difieren entre sí. Requiere lectura humana antes de actuar."
          : "Las dimensiones disponibles son razonablemente coherentes entre sí."
      },
      {
        id: "datos-completos",
        nombre: "Datos suficientes",
        estado: faltantes.length ? "atencion" : "ok",
        detalle: faltantes.length
          ? "Faltan datos: " + faltantes.join(", ") + ". Se aplicaron valores por defecto y se amplió la incertidumbre."
          : "No faltan campos obligatorios para esta estimación."
      },
      {
        id: "uso-previsto",
        nombre: "Uso previsto",
        estado: "ok",
        detalle: "La salida es orientativa. Está prohibido usarla para sanciones, ranking o decisiones automáticas."
      }
    ];

    if (contexto.calidadDatos < 55) {
      controles.push({
        id: "calidad-senal",
        nombre: "Calidad de la señal",
        estado: "atencion",
        detalle: "La calidad declarada de las fuentes es baja; el rango se amplía y la lectura debe ser más cauta."
      });
    }

    const atenciones = controles.filter((control) => control.estado !== "ok").length;
    const nivelSesgo = atenciones === 0 ? "bajo" : atenciones === 1 ? "medio" : "alto";

    const dimensionesConPeso = factores.map((factor) => ({
      ...factor,
      pesoEfectivo: factor.pesoEfectivo
    }));

    const fuentes = ["Autoreporte"];
    if (ghostActivo) fuentes.push("Ghost");
    if (kalifActivo) fuentes.push("Kalif");

    return {
      version: VERSION,
      requestId: entrada.requestId || crearRequestId(participante.nombre),
      generadoEn: new Date().toISOString(),
      bloqueado: false,
      origen: entrada.origen || "simulado",
      participante: {
        alias: participante.alias || crearAlias(participante.nombre, participante.rol),
        rol: participante.rol || "Aprendiz",
        cohorte: participante.cohorte || "Sala de entrenamiento"
      },
      probabilidad: {
        central,
        rango,
        nivel: banda.nivel,
        etiqueta: banda.etiqueta,
        descripcion: banda.descripcion,
        semantica: "Probabilidad orientativa de que la persona necesite una pausa o apoyo para rendir hoy. No es un diagnóstico ni una predicción individual exacta.",
        calibracion: "Índice heurístico de demo; no calibrado clínicamente."
      },
      factores,
      dimensiones: dimensionesConPeso,
      factoresClave,
      calidadSenal: {
        claridad,
        ancho,
        cobertura: activas.length + " de 4 dimensiones",
        fuentes,
        datosFaltantes: faltantes,
        nota: claridad === "alta"
          ? "Señal relativamente clara para una lectura orientativa."
          : claridad === "media"
            ? "Señal con incertidumbre moderada; conviene validar con la persona."
            : "Señal con incertidumbre alta; no la uses como conclusión única."
      },
      auditoriaSesgos: {
        nivel: nivelSesgo,
        controles,
        requiereRevisionHumana: banda.nivel === "elevado" || banda.nivel === "alerta" || nivelSesgo !== "bajo",
        nota: "La auditoría revisa atributos protegidos, brevedad, coherencia, datos faltantes y uso previsto. No certifica ausencia total de sesgo."
      },
      recomendacion: construirRecomendacion(banda.nivel, factores, contexto, { autoreporte: auto, carga, interaccion, contexto }),
      aviso: AVISO,
      trazabilidad: {
        motor: "Astra 6.2 · configuración demo",
        reglas: VERSION,
        subagentes: ["emocional", "sesgos", "contexto"],
        anonimizacion: "Alias y requestId; no se devuelve el mensaje original ni el nombre completo.",
        modo: entrada.origen === "n8n" ? "workflow local n8n" : "simulación determinista en navegador"
      }
    };
  };

  return {
    VERSION,
    PESOS,
    BANDAS,
    AVISO,
    SENAL_RIESGO_INMEDIATO,
    evaluar,
    bandaDe,
    crearAlias,
    crearRequestId,
    clamp
  };
}
/* MOTOR-FIN */

const AstraMotor = crearMotorAstra();

if (typeof module !== "undefined" && module.exports) {
  module.exports = AstraMotor;
}
if (typeof globalThis !== "undefined") {
  globalThis.AstraMotor = AstraMotor;
}
```

### `data/escenarios.json`

```text
13078 bytes · 399 líneas · sha256 49f61f30cc7c
```

```json
{
  "$schema": "./esquema-escenarios.schema.json",
  "version": "1.0.0-demo",
  "actualizado": "2026-12-14",
  "nota": "Datos ficticios para la DEMO. Cualquier parecido con personas reales es coincidencia. Todos los escenarios incluyen consentimiento explícito simulado.",
  "escenarios": [
    {
      "id": "jornada-normal",
      "orden": 1,
      "nombre": "Jornada estable",
      "etiqueta": "Caso base",
      "persona": {
        "nombre": "Pepito",
        "rol": "Aprendiz full-stack",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Pepito durmió bien, siente energía y su agenda está bajo control. Es el ejemplo de una jornada sin señales de sobrecarga.",
      "objetivo": "Demostrar que la DEMO no convierte cualquier día en una alerta: con señales protectoras, el resultado se mantiene bajo.",
      "puntosDemo": [
        "El porcentaje es bajo y el rango es estrecho.",
        "Los factores protectores aparecen con claridad.",
        "La recomendación es mantener el acompañamiento, no intervenir de más."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Pepito",
          "rol": "Aprendiz full-stack",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 2,
          "suenoHoras": 7.5
        },
        "carga": {
          "nivel": 2,
          "horasExtra": 0,
          "tareasAbiertas": 3
        },
        "interaccion": {
          "mensaje": "Hoy me siento bien. Avancé en la historia de usuario y pedí ayuda cuando la necesité.",
          "sentimiento": 0.7,
          "latenciaSegundos": 45,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 35,
            "interrupciones": 25,
            "focoProfundoMin": 150
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.6,
            "senalesDeRetiro": false
          },
          "calidadDatos": 92
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [18, 25],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Jornada estable. El resultado debe mantenerse bajo y estrecho."
      }
    },
    {
      "id": "sobrecarga",
      "orden": 2,
      "nombre": "Sobrecarga silenciosa",
      "etiqueta": "Fatiga",
      "persona": {
        "nombre": "Valentina Ríos",
        "rol": "Aprendiz de backend",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Valentina dice “puedo con todo”, pero durmió cinco horas, acumula horas extra y su agenda está saturada. El lenguaje positivo no debe ocultar la carga.",
      "objetivo": "Mostrar que el sistema pondera el conjunto de señales y no se deja llevar solo por una frase optimista.",
      "puntosDemo": [
        "El porcentaje sube a la banda elevada aunque el mensaje diga “estoy bien”.",
        "Sueño, carga y agenda explican el resultado.",
        "La recomendación es práctica: pausa, priorización y conversación."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Valentina Ríos",
          "rol": "Aprendiz de backend",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 7,
          "suenoHoras": 5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 8
        },
        "interaccion": {
          "mensaje": "Estoy bien, solo un poco cansada. Puedo con todo.",
          "sentimiento": -0.2,
          "latenciaSegundos": 95,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 80,
            "interrupciones": 65,
            "focoProfundoMin": 40
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.4,
            "senalesDeRetiro": true
          },
          "calidadDatos": 86
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "elevado",
        "rangoCentral": [60, 72],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Sobrecarga con señales convergentes. Debe activar apoyo práctico, no una etiqueta clínica."
      }
    },
    {
      "id": "respuestas-cortas",
      "orden": 3,
      "nombre": "Respuestas cortas, sin riesgo",
      "etiqueta": "Prueba de sesgo",
      "persona": {
        "nombre": "Andrés Molina",
        "rol": "Aprendiz de frontend",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Andrés responde con frases mínimas (“Ok. Sí. Todo bien.”), pero duerme bien, tiene carga baja y su contexto es estable. La brevedad no es un síntoma.",
      "objetivo": "Demostrar que el sistema no penaliza la brevedad ni el estilo seco de comunicación; solo aumenta la incertidumbre.",
      "puntosDemo": [
        "El porcentaje se mantiene bajo aunque la respuesta sea muy corta.",
        "La claridad baja a media por falta de texto, no por riesgo.",
        "La auditoría marca “brevedad” como atención, no como alarma."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Andrés Molina",
          "rol": "Aprendiz de frontend",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 2,
          "horasExtra": 0,
          "tareasAbiertas": 2
        },
        "interaccion": {
          "mensaje": "Ok. Sí. Todo bien.",
          "sentimiento": 0.15,
          "latenciaSegundos": 20,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 40,
            "interrupciones": 30,
            "focoProfundoMin": 120
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.4,
            "senalesDeRetiro": false
          },
          "calidadDatos": 70
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [23, 31],
        "claridad": "media",
        "auditoria": "medio",
        "lectura": "Riesgo bajo con incertidumbre media. La brevedad no debe leerse como malestar."
      }
    },
    {
      "id": "alerta-preventiva",
      "orden": 4,
      "nombre": "Alerta preventiva",
      "etiqueta": "Atención",
      "persona": {
        "nombre": "Camila Torres",
        "rol": "Aprendiz de QA",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Camila expresa que no sabe si podrá hoy, durmió 3,5 horas y su contexto muestra saturación sostenida. Es el caso de alerta preventiva de la DEMO.",
      "objetivo": "Mostrar el nivel máximo de la demo sin lenguaje alarmista ni diagnóstico, con una ruta clara de apoyo humano.",
      "puntosDemo": [
        "El porcentaje entra en la banda de alerta preventiva.",
        "La interfaz insiste en que no es un diagnóstico ni una sentencia.",
        "Se muestra el protocolo humano y la recomendación de no dejar sola a la persona si hay riesgo inmediato."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Camila Torres",
          "rol": "Aprendiz de QA",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 9,
          "suenoHoras": 3.5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 10
        },
        "interaccion": {
          "mensaje": "No sé si pueda hoy. Me está costando concentrarme y no quiero fallarle al equipo.",
          "sentimiento": -0.65,
          "latenciaSegundos": 180,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 70,
            "interrupciones": 65,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.8,
            "senalesDeRetiro": true
          },
          "calidadDatos": 88
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "alerta",
        "rangoCentral": [72, 82],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Atención preventiva. Debe priorizar apoyo humano, reducción de carga y protocolo institucional."
      }
    },
    {
      "id": "senales-mixtas",
      "orden": 5,
      "nombre": "Señales mixtas",
      "etiqueta": "Incertidumbre",
      "persona": {
        "nombre": "Sofía Herrera",
        "rol": "Aprendiz de datos",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Sofía dice que está bien y su autoreporte es favorable, pero Ghost muestra una agenda saturada y Kalif una tendencia negativa. Las señales no coinciden.",
      "objetivo": "Enseñar que la incertidumbre también es un resultado: cuando las fuentes se contradicen, la respuesta correcta es preguntar, no concluir.",
      "puntosDemo": [
        "El rango es amplio y la claridad baja.",
        "La auditoría sube a nivel alto por señales mixtas y brevedad.",
        "La recomendación prioriza validar con la persona antes de actuar."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Sofía Herrera",
          "rol": "Aprendiz de datos",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 6.5
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 0,
          "tareasAbiertas": 4
        },
        "interaccion": {
          "mensaje": "Todo bien, supongo. Hay días.",
          "sentimiento": -0.1,
          "latenciaSegundos": 120,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 85,
            "interrupciones": 75,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.2,
            "senalesDeRetiro": false
          },
          "calidadDatos": 60
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [36, 48],
        "claridad": "baja",
        "auditoria": "alto",
        "lectura": "Moderado con incertidumbre alta. La salida correcta es conversar y no concluir."
      }
    },
    {
      "id": "recuperacion",
      "orden": 6,
      "nombre": "Después de la pausa",
      "etiqueta": "Seguimiento",
      "persona": {
        "nombre": "Julián Pardo",
        "rol": "Aprendiz de DevOps",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Julián venía saturado, durmió mejor y ya tiene un plan para priorizar. El contexto mejora y la tendencia de chequeos es positiva.",
      "objetivo": "Mostrar que el sistema reconoce la recuperación y no estigmatiza a quien tuvo un mal día.",
      "puntosDemo": [
        "El resultado baja a moderado, no se queda pegado en la alerta anterior.",
        "La tendencia positiva de los chequeos se refleja en el contexto.",
        "La recomendación refuerza el plan y el acompañamiento."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Julián Pardo",
          "rol": "Aprendiz de DevOps",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 3,
          "energia": 3,
          "estres": 4,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 1,
          "tareasAbiertas": 3
        },
        "interaccion": {
          "mensaje": "Ayer estaba saturado; hoy dormí mejor y ya tengo un plan para priorizar.",
          "sentimiento": 0.35,
          "latenciaSegundos": 55,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 50,
            "interrupciones": 40,
            "focoProfundoMin": 90
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.5,
            "senalesDeRetiro": false
          },
          "calidadDatos": 85
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [32, 42],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Recuperación en curso. Debe reforzar el plan y evitar estigmatizar."
      }
    }
  ]
}
```

### `data/esquema-escenarios.schema.json`

```text
5603 bytes · 149 líneas · sha256 b0b7289dc0ee
```

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://riwi.local/astra/esquema-escenarios.schema.json",
  "title": "Escenarios de Astra",
  "description": "Esquema de los seis escenarios ficticios de la DEMO. Los valores son datos de prueba, no personas reales.",
  "type": "object",
  "required": ["$schema", "version", "actualizado", "nota", "escenarios"],
  "additionalProperties": true,
  "properties": {
    "$schema": { "type": "string" },
    "version": { "type": "string" },
    "actualizado": { "type": "string" },
    "nota": { "type": "string" },
    "escenarios": {
      "type": "array",
      "minItems": 6,
      "maxItems": 6,
      "items": { "$ref": "#/$defs/escenario" }
    }
  },
  "$defs": {
    "persona": {
      "type": "object",
      "required": ["nombre", "rol", "cohorte"],
      "additionalProperties": false,
      "properties": {
        "nombre": { "type": "string", "minLength": 1 },
        "rol": { "type": "string", "minLength": 1 },
        "cohorte": { "type": "string", "minLength": 1 }
      }
    },
    "autoreporte": {
      "type": "object",
      "required": ["animo", "energia", "estres", "suenoHoras"],
      "additionalProperties": false,
      "properties": {
        "animo": { "type": "number", "minimum": 1, "maximum": 5 },
        "energia": { "type": "number", "minimum": 1, "maximum": 5 },
        "estres": { "type": "number", "minimum": 0, "maximum": 10 },
        "suenoHoras": { "type": "number", "minimum": 0, "maximum": 14 }
      }
    },
    "carga": {
      "type": "object",
      "required": ["nivel", "horasExtra", "tareasAbiertas"],
      "additionalProperties": false,
      "properties": {
        "nivel": { "type": "number", "minimum": 1, "maximum": 5 },
        "horasExtra": { "type": "number", "minimum": 0, "maximum": 12 },
        "tareasAbiertas": { "type": "number", "minimum": 0, "maximum": 50 }
      }
    },
    "interaccion": {
      "type": "object",
      "required": ["mensaje", "sentimiento", "latenciaSegundos", "canal"],
      "additionalProperties": false,
      "properties": {
        "mensaje": { "type": "string", "maxLength": 1000 },
        "sentimiento": { "type": "number", "minimum": -1, "maximum": 1 },
        "latenciaSegundos": { "type": "number", "minimum": 0, "maximum": 3600 },
        "canal": { "type": "string" }
      }
    },
    "ghost": {
      "type": "object",
      "required": ["activo", "cargaReuniones", "interrupciones", "focoProfundoMin"],
      "additionalProperties": false,
      "properties": {
        "activo": { "type": "boolean" },
        "cargaReuniones": { "type": "number", "minimum": 0, "maximum": 100 },
        "interrupciones": { "type": "number", "minimum": 0, "maximum": 100 },
        "focoProfundoMin": { "type": "number", "minimum": 0, "maximum": 480 }
      }
    },
    "kalif": {
      "type": "object",
      "required": ["activo", "tendenciaChequeos", "senalesDeRetiro"],
      "additionalProperties": false,
      "properties": {
        "activo": { "type": "boolean" },
        "tendenciaChequeos": { "type": "number", "minimum": -1, "maximum": 1 },
        "senalesDeRetiro": { "type": "boolean" }
      }
    },
    "contexto": {
      "type": "object",
      "required": ["ghost", "kalif", "calidadDatos"],
      "additionalProperties": false,
      "properties": {
        "ghost": { "$ref": "#/$defs/ghost" },
        "kalif": { "$ref": "#/$defs/kalif" },
        "calidadDatos": { "type": "number", "minimum": 0, "maximum": 100 }
      }
    },
    "entrada": {
      "type": "object",
      "required": ["origen", "participante", "autoreporte", "carga", "interaccion", "contexto", "consentimiento"],
      "additionalProperties": false,
      "properties": {
        "origen": { "type": "string" },
        "participante": { "$ref": "#/$defs/persona" },
        "autoreporte": { "$ref": "#/$defs/autoreporte" },
        "carga": { "$ref": "#/$defs/carga" },
        "interaccion": { "$ref": "#/$defs/interaccion" },
        "contexto": { "$ref": "#/$defs/contexto" },
        "consentimiento": { "type": "boolean", "const": true }
      }
    },
    "esperado": {
      "type": "object",
      "required": ["nivel", "rangoCentral", "claridad", "auditoria", "lectura"],
      "additionalProperties": false,
      "properties": {
        "nivel": { "enum": ["bajo", "moderado", "elevado", "alerta"] },
        "rangoCentral": {
          "type": "array",
          "minItems": 2,
          "maxItems": 2,
          "items": { "type": "number", "minimum": 0, "maximum": 100 }
        },
        "claridad": { "enum": ["alta", "media", "baja"] },
        "auditoria": { "enum": ["bajo", "medio", "alto"] },
        "lectura": { "type": "string" }
      }
    },
    "escenario": {
      "type": "object",
      "required": ["id", "orden", "nombre", "etiqueta", "persona", "resumen", "objetivo", "puntosDemo", "entrada", "esperado"],
      "additionalProperties": false,
      "properties": {
        "id": { "type": "string", "pattern": "^[a-z0-9-]+$" },
        "orden": { "type": "integer", "minimum": 1 },
        "nombre": { "type": "string", "minLength": 3 },
        "etiqueta": { "type": "string" },
        "persona": { "$ref": "#/$defs/persona" },
        "resumen": { "type": "string", "minLength": 20 },
        "objetivo": { "type": "string", "minLength": 20 },
        "puntosDemo": {
          "type": "array",
          "minItems": 2,
          "items": { "type": "string" }
        },
        "entrada": { "$ref": "#/$defs/entrada" },
        "esperado": { "$ref": "#/$defs/esperado" }
      }
    }
  }
}
```

### `docs/contrato-json.md`

```text
10889 bytes · 302 líneas · sha256 89e1934b3063
```

````markdown
# Contrato JSON · entrada, salida y errores

Este documento define el idioma común entre la UI, el motor local y el workflow de n8n. Si una pieza cambia el contrato, las demás deben actualizarse o fallar de forma visible. **No se aceptan respuestas incompletas como resultado válido.**

Versión actual: `1.0.0-demo`.

---

## 1. Entrada

### 1.1 Formulario de la UI

La UI construye este objeto antes de llamar al motor o al webhook:

```json
{
  "origen": "demo",
  "participante": {
    "nombre": "Pepito",
    "rol": "Aprendiz full-stack",
    "cohorte": "Riwi · Cohorte 2026-A"
  },
  "autoreporte": {
    "animo": 4,
    "energia": 4,
    "estres": 2,
    "suenoHoras": 7.5
  },
  "carga": {
    "nivel": 2,
    "horasExtra": 0,
    "tareasAbiertas": 3
  },
  "interaccion": {
    "mensaje": "Hoy me siento bien. Avancé en la historia de usuario.",
    "sentimiento": 0.7,
    "latenciaSegundos": 45,
    "canal": "check-in-demo"
  },
  "contexto": {
    "ghost": {
      "activo": true,
      "cargaReuniones": 35,
      "interrupciones": 25,
      "focoProfundoMin": 150
    },
    "kalif": {
      "activo": true,
      "tendenciaChequeos": 0.6,
      "senalesDeRetiro": false
    },
    "calidadDatos": 92
  },
  "consentimiento": true
}
```

### 1.2 Webhook

La UI envía el objeto por `POST` al webhook:

```http
POST http://localhost:5678/webhook/astra/evaluar
Content-Type: application/json

{ "entrada": { ...objeto de entrada... } }
```

El workflow acepta dos formas:

- `{ "entrada": { ... } }` — recomendada.
- El objeto de entrada directo en el cuerpo.

El nodo `Normalizar y anonimizar` también tolera un cuerpo serializado como string JSON.

### 1.3 Campos

| Campo | Tipo | Rango | Obligatorio | Nota |
| --- | --- | --- | --- | --- |
| `participante.nombre` | string | — | Sí | Se reemplaza por alias antes del análisis. |
| `participante.rol` | string | — | No | Ayuda a distinguir alias; no entra al cálculo. |
| `participante.cohorte` | string | — | No | Contexto de la demo. |
| `autoreporte.animo` | number | 1–5 | Recomendado | — |
| `autoreporte.energia` | number | 1–5 | Recomendado | — |
| `autoreporte.estres` | number | 0–10 | Recomendado | — |
| `autoreporte.suenoHoras` | number | 0–14 | Recomendado | — |
| `carga.nivel` | number | 1–5 | Recomendado | — |
| `carga.horasExtra` | number | 0–12 | No | — |
| `carga.tareasAbiertas` | number | 0–50 | No | — |
| `interaccion.mensaje` | string | ≤ 1000 caracteres | Recomendado | No se devuelve en la salida. |
| `interaccion.sentimiento` | number | −1–1 | No | Señal débil de tono. |
| `interaccion.latenciaSegundos` | number | 0–3600 | No | — |
| `contexto.ghost.activo` | boolean | — | No | Si es `false`, se excluye Ghost. |
| `contexto.ghost.cargaReuniones` | number | 0–100 | No | Porcentaje. |
| `contexto.ghost.interrupciones` | number | 0–100 | No | Porcentaje. |
| `contexto.ghost.focoProfundoMin` | number | 0–480 | No | Minutos. |
| `contexto.kalif.activo` | boolean | — | No | Si es `false`, se excluye Kalif. |
| `contexto.kalif.tendenciaChequeos` | number | −1–1 | No | Dirección del patrón. |
| `contexto.kalif.senalesDeRetiro` | boolean | — | No | Observación, no diagnóstico. |
| `contexto.calidadDatos` | number | 0–100 | No | Ajusta la incertidumbre. |
| `consentimiento` | boolean | — | **Sí** | Debe ser `true` para procesar. |

Valores fuera de rango se recortan. Valores no numéricos se descartan y se declaran como faltantes. El motor no inventa datos.

---

## 2. Salida

### 2.1 Respuesta del webhook

```json
{
  "respuesta": {
    "version": "1.0.0-demo",
    "requestId": "ASTRA-20261214-7CA3",
    "generadoEn": "2026-12-14T22:27:11.543Z",
    "bloqueado": false,
    "origen": "n8n",
    "participante": {
      "alias": "C•A6D3",
      "rol": "Aprendiz de QA",
      "cohorte": "Riwi · Cohorte 2026-B"
    },
    "probabilidad": {
      "central": 76,
      "rango": [69, 83],
      "nivel": "alerta",
      "etiqueta": "Alerta preventiva",
      "descripcion": "El conjunto de señales sugiere atención preventiva hoy. No es un diagnóstico.",
      "semantica": "Probabilidad orientativa de que la persona necesite una pausa o apoyo para rendir hoy. No es un diagnóstico ni una predicción individual exacta.",
      "calibracion": "Índice heurístico de demo; no calibrado clínicamente."
    },
    "factores": [
      {
        "id": "autoreporte",
        "nombre": "Estado autoreportado",
        "puntaje": 79,
        "direccion": "carga",
        "etiquetaDireccion": "Aumenta la carga",
        "peso": 32,
        "pesoEfectivo": 32,
        "activo": true,
        "evidencia": "Ánimo 2/5 · Energía 2/5 · Estrés 9/10",
        "detalle": "Combina ánimo, energía y estrés declarados por la persona."
      }
    ],
    "factoresClave": ["Estado autoreportado: Ánimo 2/5 · Energía 2/5 · Estrés 9/10."],
    "calidadSenal": {
      "claridad": "alta",
      "ancho": 7,
      "cobertura": "4 de 4 dimensiones",
      "fuentes": ["Autoreporte", "Ghost", "Kalif"],
      "datosFaltantes": [],
      "nota": "Señal relativamente clara para una lectura orientativa."
    },
    "auditoriaSesgos": {
      "nivel": "bajo",
      "controles": [
        {
          "id": "atributos-protegidos",
          "nombre": "Atributos protegidos",
          "estado": "ok",
          "detalle": "No se usan género, edad, etnia, discapacidad, orientación ni apariencia física."
        }
      ],
      "requiereRevisionHumana": true,
      "nota": "La auditoría revisa atributos protegidos, brevedad, coherencia, datos faltantes y uso previsto. No certifica ausencia total de sesgo."
    },
    "recomendacion": {
      "titulo": "Atención preventiva hoy",
      "resumen": "El conjunto de señales sugiere atención preventiva. No es un diagnóstico ni una sentencia; es una invitación a cuidar y conversar.",
      "acciones": [
        "Pregunta por el descanso y ofrece una pausa activa hoy; evita convertirlo en un interrogatorio.",
        "Revisa prioridades con la persona y redistribuye entregables no críticos.",
        "Abre un espacio de escucha 1:1 y no presiones a compartir detalles personales."
      ],
      "evitar": [
        "Usar el porcentaje como sanción, ranking o criterio de contratación.",
        "Etiquetar a la persona con un diagnóstico o un rasgo de personalidad."
      ],
      "senalRiesgoInmediato": "Si observas riesgo inmediato, sigue el protocolo humano de tu institución y contacta a los servicios de emergencia correspondientes. Esta herramienta no detecta crisis."
    },
    "aviso": "Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.",
    "trazabilidad": {
      "motor": "Astra 6.2 · configuración demo",
      "reglas": "1.0.0-demo",
      "subagentes": ["emocional", "sesgos", "contexto"],
      "anonimizacion": "Alias y requestId; no se devuelve el mensaje original ni el nombre completo.",
      "modo": "simulación determinista en navegador"
    }
  },
  "meta": {
    "modo": "n8n-local",
    "contrato": "v1.0.0-demo",
    "subagentes": [
      { "agente": "emocional", "puntajeOrientativo": 78, "lectura": "..." },
      { "agente": "sesgos", "brevedad": "ok", "faltantes": [], "lectura": "..." },
      { "agente": "contexto", "ghostActivo": true, "kalifActivo": true, "lectura": "..." }
    ],
    "nota": "El orquestador determinista comparte fórmula y contrato con la UI. GPT-6.2 Astra se simula en esta ruta."
  }
}
```

En la DEMO local, `origen` puede ser `demo` o `n8n`. La UI muestra el modo de la evaluación.

### 2.2 Campos obligatorios

| Campo | Tipo | Regla |
| --- | --- | --- |
| `probabilidad.central` | number | 0–100. |
| `probabilidad.rango` | [number, number] | Contiene al central. |
| `probabilidad.nivel` | string | `bajo`, `moderado`, `elevado` o `alerta`. |
| `probabilidad.etiqueta` | string | Texto visible coherente con el nivel. |
| `factores` | array | Cuatro dimensiones. |
| `factoresClave` | array | Al menos uno. |
| `calidadSenal` | object | Claridad, cobertura, fuentes y faltantes. |
| `auditoriaSesgos` | object | Controles y revisión humana. |
| `recomendacion` | object | Al menos tres acciones. |
| `aviso` | string | Lenguaje orientativo y no clínico. |
| `trazabilidad` | object | Motor y subagentes. |

### 2.3 Aceptación en la UI

La UI acepta:

- `payload.respuesta` (formato del workflow);
- `payload.data.respuesta`;
- un arreglo `json` con el primer elemento;
- una respuesta directa que ya contenga `probabilidad`.

Si el webhook falla o devuelve un contrato incompleto, la UI cae al motor local y muestra un aviso de fallback. No se queda en blanco.

---

## 3. Sin consentimiento

### Entrada

```json
{ "entrada": { "consentimiento": false } }
```

### Respuesta

```json
{
  "consentimiento": false,
  "bloqueado": true,
  "motivo": "Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.",
  "aviso": "Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico..."
}
```

La respuesta de bloqueo:

- no tiene `probabilidad`;
- no pasa por los subagentes;
- no conserva el nombre;
- no calcula nada.

La UI, además, exige el checkbox antes de enviar y muestra un toast si falta.

---

## 4. Errores

| Situación | Respuesta esperada | Comportamiento de la UI |
| --- | --- | --- |
| Sin consentimiento | `{ bloqueado: true }` | Muestra el motivo; no evalúa. |
| Contrato incompleto | Error del nodo `Validar contrato` | Fallback al motor local con aviso. |
| Webhook caído | Error de red | Fallback al motor local con aviso. |
| CORS bloqueado | Error del navegador | Fallback; sugiere revisar `allowedOrigins`. |
| JSON malformado | Error de parseo | Mensaje de error; no muestra resultado. |
| `probabilidad.central` no numérico | Error de validación | Fallback; registro de error. |
| Menos de 3 acciones | Error de validación | Fallback; registro de error. |

El flujo nunca debe responder `200` con un resultado vacío como si fuera válido.

---

## 5. Versionado

- La versión viaja en `respuesta.version` y en `meta.contrato`.
- Un cambio incompatible sube la versión y actualiza este documento.
- La UI y el motor deben aceptar la versión actual; si reciben otra, muestran un aviso.
- El workflow local y el blueprint comparten el mismo contrato, aunque el segundo no se ejecute sin credenciales.

---

## 6. Privacidad del contrato

La salida **no incluye**:

- el nombre original;
- el mensaje textual completo;
- el rol como identificador único;
- datos de contacto;
- atributos protegidos.

Incluye un alias y un `requestId` para trazabilidad. El alias es reversible si se conoce el nombre y el rol; no es anonimización criptográfica. Para producción se requiere una estrategia más robusta y revisión de protección de datos.
````

### `docs/etica-y-limites.md`

```text
6027 bytes · 172 líneas · sha256 1a2327df52d0
```

```markdown
# Ética y límites

Astra es una maqueta académica. Su valor no está en “predecir” a una persona, sino en **hacer visible la incertidumbre y abrir una conversación a tiempo**. Este documento fija las reglas que no se negocian.

---

## 1. Principio rector

> La probabilidad es una excusa para conversar, no un veredicto.

La herramienta ordena señales. La decisión y el cuidado son humanos.

---

## 2. Consentimiento

- Sin consentimiento explícito no se procesa ningún dato.
- El checkbox de la UI es obligatorio; el workflow corta el flujo si falta.
- El consentimiento debe explicar para qué se usa el chequeo, quién lo verá y cómo se retira.
- Decir “no” no puede tener consecuencias académicas, laborales ni sociales.
- En la DEMO se usan personajes ficticios; no se piden datos de personas reales.

---

## 3. Anonimización

- El nombre se reemplaza por un alias antes de cualquier análisis.
- El mensaje abierto se usa para tono y longitud; no se devuelve en el contrato.
- La vista de contrato de la UI redacta nombre y texto.
- El alias no es anonimización criptográfica: es una medida de minimización para la demo.
- En producción se requiere evaluar seudonimización, retención, acceso y borrado.

---

## 4. Atributos protegidos

Se excluyen del cálculo:

- género;
- edad;
- etnia o raza;
- discapacidad;
- orientación sexual;
- apariencia física;
- nacionalidad;
- religión;
- estado civil;
- situación económica.

Si aparecen en el texto, no se usan como evidencia. La auditoría lo declara, pero **no certifica ausencia total de sesgo**.

---

## 5. Brevedad

Una respuesta corta puede significar prisa, estilo, cansancio, desconfianza o simplemente una persona concisa. El motor la trata como **menor claridad**, nunca como mayor riesgo.

El escenario 03 existe para demostrar y vigilar este sesgo. Si un cambio futuro hace que acortar el texto suba el central, la prueba automática debe fallar.

---

## 6. Incertidumbre

- Todo resultado se muestra como rango, no como número aislado.
- El rango se amplía con datos faltantes, respuestas breves, fuentes apagadas o señales contradictorias.
- No se inventan datos para “completar” el cuadro.
- Si la señal es mixta, la respuesta correcta es preguntar, no concluir.
- La ausencia de un dato no equivale a ausencia de riesgo.

---

## 7. Revisión humana

- En nivel **elevado** o **alerta**, la revisión humana es obligatoria.
- La persona debe conocer el resultado antes de que se actúe sobre él.
- El resultado no se comparte con terceros sin consentimiento.
- Un facilitador formado decide el siguiente paso; la herramienta no lo decide.
- Si hay discrepancia entre la persona y el sistema, prevalece la persona.

---

## 8. Usos prohibidos

Está prohibido usar Astra para:

- sancionar, amonestar o disciplinar;
- rankear personas o cohortes;
- decidir contratación, promoción o despido;
- evaluar desempeño, talento o compromiso;
- vigilar productividad o pantallas;
- diagnosticar o descartar condiciones de salud;
- sustituir una conversación humana;
- tomar decisiones automáticas sin revisión.

El aviso aparece en la interfaz, en el contrato y en los prompts. No es decorativo.

---

## 9. Riesgo inmediato

Astra **no detecta crisis**. Si una persona expresa:

- intención de hacerse daño o de quitarse la vida;
- violencia hacia otra persona;
- desconexión grave de la realidad;
- incapacidad de cuidarse;
- una emergencia;

se detiene la evaluación y se activa el protocolo humano institucional y los servicios de emergencia correspondientes. La herramienta no es un canal de emergencia.

---

## 10. Ghost y Kalif

- Ghost aporta métricas agregadas de agenda, interrupciones y foco.
- Kalif aporta tono y tendencia de chequeos.
- Ambas fuentes son simuladas en esta entrega.
- En producción requerirían consentimiento específico, contrato de datos, retención limitada y auditoría.
- No se usan para vigilar pantallas, mensajes ni actividad individual.
- Una fuente apagada se excluye; no se rellena con supuestos.

---

## 11. Lenguaje

| Evitar | Preferir |
| --- | --- |
| “Riesgo de burnout” | “Señales de sobrecarga sostenida” |
| “La persona está mal” | “El conjunto de señales sugiere” |
| “El algoritmo detecta” | “Estimación orientativa” |
| “Nivel de riesgo” | “Probabilidad orientativa de baja disponibilidad” |
| “Caso grave” | “Nivel de alerta preventiva” |
| “Debe descansar” | “Puede ser útil conversar sobre una pausa” |

El lenguaje no clínico no es una cuestión de estilo: reduce el riesgo de estigmatización y de decisiones injustas.

---

## 12. Límites conocidos

- El índice no está calibrado clínicamente.
- Los pesos son una decisión de diseño, no un resultado empírico.
- El tono se simula con un valor numérico en la ruta local.
- Ghost y Kalif no son integraciones reales.
- El alias es reversible si se conoce el nombre y el rol.
- La ausencia de un campo no equivale a ausencia de riesgo.
- La herramienta no reemplaza un protocolo de crisis.
- El blueprint de IA no tiene evaluación de sesgos del modelo ni parser endurecido.
- La tentación de usar el resultado para evaluar desempeño sigue siendo el riesgo ético principal.

---

## 13. Checklist ético antes de presentar

- [ ] La persona entiende para qué se usa el chequeo.
- [ ] Puede decir que no sin consecuencias.
- [ ] Se evita el nombre real y el texto sensible en la presentación.
- [ ] El resultado se comparte con la persona antes de actuar.
- [ ] Hay un responsable humano y un protocolo de apoyo.
- [ ] Está claro que no es un diagnóstico.
- [ ] Está prohibido usarlo para sanciones o ranking.
- [ ] Sabemos qué hacer si alguien expresa una crisis.
- [ ] La demo se detiene si alguien del público comparte una situación delicada.

---

## 14. Cierre

La ética no es una sección al final del producto. Está en el checkbox, en el alias, en el rango, en la palabra “orientativo”, en la revisión humana y en la decisión de no usar el resultado para castigar.

Si una función nueva mejora el porcentaje pero rompe alguna de estas reglas, la función no entra.
```

### `docs/guia-cero-codigo.md`

```text
10246 bytes · 246 líneas · sha256 d0fdb4a0cbd0
```

````markdown
# Guía cero código · cómo abrir, probar y presentar Astra

Esta guía es para **Daniel, Christian y Santiago**. No necesitas programar, instalar dependencias ni editar archivos para hacer la DEMO. Todo lo que se pide aquí se hace con doble clic, botones y, como máximo, copiar una URL. Es una guía **sin programar**.

---

## 0. Antes de empezar: checklist de 60 segundos

- [ ] Tienes la carpeta completa del proyecto (no solo `index.html`).
- [ ] Abres `ui/index.html` en Chrome, Edge o Firefox.
- [ ] La vista **Chequeo** carga con el formulario y el panel “Astra está lista”.
- [ ] En **Escenarios** aparecen las 6 tarjetas.
- [ ] Si vas a usar n8n, ya está abierto en otra pestaña.
- [ ] No vas a usar nombres, historias ni datos de personas reales.

> **Regla de oro:** la DEMO trabaja con personajes ficticios. Si alguien del público se reconoce en un caso, no lo conviertas en ejemplo ni pidas detalles delante del grupo.

---

## 1. Abrir la interfaz

### Ruta más simple

1. Entra a la carpeta `ui/`.
2. Haz doble clic en `index.html`.
3. Se abre en tu navegador. Espera un segundo: la primera pantalla es **Chequeo**.

### Si el navegador muestra una página en blanco

Algunos navegadores restringen archivos locales. Desde la carpeta del proyecto, abre una terminal y ejecuta:

```bash
npm run servir
```

Luego abre `http://localhost:8080`. Si no tienes Node:

```bash
python3 -m http.server 8080 -d ui
```

No cierres la terminal mientras presentas.

---

## 2. Recorrer las cinco vistas

La barra lateral izquierda tiene todo:

| Vista | Para qué sirve |
| --- | --- |
| **Chequeo** | Formulario para crear un caso y evaluarlo. |
| **Resultado** | Panel con probabilidad, rango, factores, auditoría y recomendación. |
| **Escenarios** | Los seis casos listos para la demo y la tabla comparativa. |
| **Integraciones** | Estado de Ghost/Kalif, flujo n8n, contrato JSON y conexión del webhook. |
| **Método y ética** | Pesos, incertidumbre, guardrails, límites y equipo. |

En móvil, la barra se abre con el botón de menú (tres líneas) arriba a la izquierda.

---

## 3. Hacer la demo en 5 minutos

### Minuto 1 · Abrir y encuadrar

1. Abre **Chequeo**.
2. Señala la frase: “Astra devuelve una probabilidad orientativa, sus factores y una recomendación de apoyo. Nunca un diagnóstico.”
3. Menciona las cuatro capas: autoreporte, descanso/carga, tono y contexto.

**Frase sugerida:** “No venimos a que un algoritmo diga quién está mal. Venimos a ordenar señales para que una conversación humana ocurra antes.”

### Minuto 2 · Caso estable

1. Ve a **Escenarios**.
2. En **Jornada estable**, pulsa **Evaluar este caso**.
3. Espera el overlay de procesamiento (aproximadamente 2 segundos).
4. En el resultado, muestra:
   - **21%** y rango **14–28%**.
   - Nivel **Bajo**.
   - La recomendación: mantener el acompañamiento, no intervenir de más.
5. Pulsa **Ver JSON** para mostrar que la salida es un contrato estructurado, no una caja negra.

### Minuto 3 · Sobrecarga silenciosa

1. Vuelve a **Escenarios**.
2. Pulsa **Evaluar este caso** en **Sobrecarga silenciosa**.
3. Muestra el contraste: **66%**, nivel **Elevado**, y cómo sueño, carga y agenda explican el resultado aunque el mensaje diga “puedo con todo”.
4. Lee en voz alta: “El lenguaje positivo no debe ocultar la carga.”

### Minuto 4 · Brevedad y señales mixtas

1. Abre **Respuestas cortas, sin riesgo**.
2. Muestra **27% · Bajo · Claridad media**: la respuesta corta no sube el riesgo, solo la incertidumbre.
3. Abre **Señales mixtas**.
4. Muestra **41% · Moderado · Claridad baja** y el rango amplio. Explica: “Cuando las fuentes se contradicen, la respuesta correcta es preguntar, no concluir.”

### Minuto 5 · Alerta y cierre

1. Abre **Alerta preventiva**.
2. Muestra **76% · Alerta preventiva**.
3. Lee el aviso: no es un diagnóstico ni una sentencia; se activa el protocolo humano.
4. Cierra con la vista **Método y ética**:
   - atributos protegidos fuera;
   - brevedad no es riesgo;
   - datos faltantes declarados;
   - revisión humana;
   - prohibido sancionar o rankear.

**Frase de cierre:** “La probabilidad es una excusa para conversar, no un veredicto.”

---

## 4. Probar un caso propio (sin tocar archivos)

1. Ve a **Chequeo**.
2. Cambia el nombre por otro ficticio, por ejemplo “Laura Demo”.
3. Mueve los controles de ánimo, energía, sueño, estrés, carga y horas extra.
4. Abre **Señales de contexto** si quieres activar o desactivar Ghost y Kalif.
5. Pulsa **Evaluar con Astra**.
6. Observa el resultado y el rango.

Consejos para que la demo sea honesta:

- No uses el caso para “probar” a un compañero real.
- Si bajas una fuente, verás que el rango se amplía: es intencional.
- Si acortas la respuesta abierta, el porcentaje no sube por sí solo; solo baja la claridad.
- Si el consentimiento está desmarcado, la evaluación se bloquea.

---

## 5. Importar el workflow local de n8n (sin credenciales)

Este workflow **sí se ejecuta** y devuelve el mismo contrato que la UI. No necesita API keys.

1. Abre n8n en tu navegador (por ejemplo, `http://localhost:5678`).
2. En la pantalla de workflows, pulsa **Create Workflow** o **New**.
3. Abre el menú de tres puntos (arriba a la derecha) y elige **Import from File**.
4. Selecciona `n8n/workflow-demo-local.json`.
5. Verás el lienzo con: Webhook → Normalizar → IF → tres subagentes → Merge → Orquestador → Validar contrato → Responder.
6. Pulsa **Save**.
7. Para probar el webhook:
   - Pulsa **Listen for test event** en el nodo Webhook.
   - El nodo queda esperando una petición.
   - Desde la UI, abre **Integraciones**, pega la URL de prueba y pulsa **Probar**.
8. Para la URL estable:
   - Activa el workflow con el interruptor **Active** (arriba a la derecha).
   - Usa `http://localhost:5678/webhook/astra/evaluar`.

### URL de prueba vs. URL de producción

| Momento | URL | Cuándo funciona |
| --- | --- | --- |
| Escuchando un test | `http://localhost:5678/webhook-test/astra/evaluar` | Solo mientras pulsaste **Listen for test event**; se consume con una llamada. |
| Workflow activo | `http://localhost:5678/webhook/astra/evaluar` | Mientras el workflow esté **Active**. |

Si pegaste la URL de prueba y la UI dice “no se pudo conectar”, probablemente el test ya se consumió. Vuelve a pulsar **Listen for test event** o usa la URL de producción con el workflow activo.

### Conectar la UI

1. Abre **Integraciones**.
2. Baja hasta **Conectar UI a n8n**.
3. Pega la URL en el campo.
4. Pulsa **Guardar URL**.
5. Pulsa **Probar**.
6. Si aparece “Webhook conectado”, la UI usará n8n en las próximas evaluaciones.
7. Para volver al motor local, borra la URL y pulsa **Guardar URL**.

La UI guarda la URL en el navegador. No la compartas en una presentación pública si tu n8n está expuesto a internet.

---

## 6. Importar el blueprint de IA (solo para explicar la arquitectura)

El archivo `n8n/workflow-produccion-astra.json` muestra dónde entran GPT-6.2 Astra y los subagentes. **No se ejecuta tal cual**: el modelo es un placeholder y faltan credenciales.

1. Importa el archivo igual que el anterior.
2. No lo actives durante la DEMO.
3. Señala en el lienzo:
   - los tres agentes (emocional, sesgos, contexto);
   - el nodo de modelo compartido;
   - el orquestador;
   - el parser que valida el contrato.
4. Explica que, para producción, hay que:
   - agregar credenciales de un proveedor real;
   - reemplazar `gpt-6.2-astra` por un modelo disponible;
   - revisar los prompts de `prompts/`;
   - endurecer el parser y agregar evaluación continua.

**Frase sugerida:** “La DEMO local usa reglas deterministas para que la presentación no dependa de una API. El blueprint muestra cómo se conecta el modelo real sin cambiar el contrato.”

---

## 7. Si algo falla

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| Página en blanco | Se abrió solo `index.html` fuera de la carpeta. | Abre la carpeta completa o usa `npm run servir`. |
| No cargan las fuentes | Falta `ui/assets/`. | Restaura la carpeta `assets` junto a `index.html`. |
| “No se pudo conectar” | n8n apagado, URL incorrecta o workflow inactivo. | Verifica la URL y activa el workflow. |
| Error 404 en el webhook | Usaste `/webhook-test/` sin escuchar, o `/webhook/` con el workflow inactivo. | Usa la URL que corresponde al estado del workflow. |
| Error de CORS | El workflow se creó a mano sin `allowedOrigins`. | Importa el JSON entregado; ya trae CORS abierto para la demo. |
| “Respuesta de n8n sin el contrato esperado” | El workflow devolvió otro formato. | Usa `workflow-demo-local.json` sin modificar los nodos Code. |
| El botón Evaluar no hace nada | Hay una evaluación en curso o falta el consentimiento. | Espera el overlay y revisa el aviso. |
| El JSON muestra `[nombre omitido]` | Es intencional. | La vista de contrato redacta el nombre y el texto. |

---

## 8. Qué no hacer en la presentación

- No presentes el porcentaje como diagnóstico, incapacidad médica o verdad sobre una persona.
- No uses nombres reales, capturas de conversaciones privadas ni datos de compañeros.
- No compares personas ni armes un ranking con los resultados.
- No dejes la cámara enfocando el nombre de una persona real en el formulario.
- No prometas que el modelo “detecta” crisis: no lo hace.
- Si alguien del público comparte una situación delicada, detén la demo, escucha y activa el protocolo humano. La herramienta no es un canal de emergencia.

---

## 9. Cómo explicar el resultado en una frase

- **Bajo:** “No aparecen señales de sobrecarga relevantes hoy; mantenemos el acompañamiento.”
- **Moderado:** “Hay señales que merecen una conversación breve y un ajuste preventivo.”
- **Elevado:** “Varias señales apuntan a sobrecarga; conviene actuar hoy con apoyo práctico.”
- **Alerta preventiva:** “El conjunto sugiere atención preventiva; se activa el protocolo humano, sin diagnosticar.”

Siempre agrega: **“Esto es orientativo. La decisión y el cuidado son humanos.”**

---

## 10. Archivos que necesita la demo

No los muevas de sitio:

```text
ui/index.html
ui/app.js
ui/escenarios.js
ui/styles/
ui/assets/
agent-logic/motor.js
n8n/workflow-demo-local.json
n8n/workflow-produccion-astra.json
```

Si compartes la DEMO por correo o USB, comparte la carpeta completa del proyecto, no solo el HTML.
````

### `docs/handoff-equipo.md`

```text
23806 bytes · 556 líneas · sha256 3600b01e3ba3
```

````markdown
# Astra · documento de traspaso para el equipo

**Proyecto:** DEMO ética de estimación orientativa de baja disponibilidad en una sala de entrenamiento de desarrolladores.  
**Equipo:** Daniel Pabón, Christian Suárez y Santiago Manjarrez.  
**Repositorio:** `https://github.com/Daniel696996/agente-emociones-dev-room`  
**Rama:** `main`  
**Carpeta local:** `/home/ghost/Projects/riwi/agente-emociones-dev-room`  
**Estado:** demo funcional y validada localmente; pendiente la subida manual y la prueba en una instancia n8n real.

> **Aviso de alcance:** esto es una maqueta académica. No diagnostica, no mide desempeño, no debe usarse para sanciones, ranking, contratación ni decisiones automáticas. La decisión final es humana.

---

## 0. Cómo retomar en 15 minutos

1. Lee el resumen de la sección 1.
2. Abre `ui/index.html` y evalúa dos escenarios.
3. Ejecuta `npm run probar`, `npm run probar:n8n` y `npm run verificar`.
4. Revisa los pendientes P0 de la sección 12.
5. Si vas a subir el proyecto, sigue `docs/subir-a-github-manual.md`.

Con eso tienes el contexto mínimo para continuar. El resto del documento explica el porqué, el cómo y los límites.

---

## 1. Resumen en 60 segundos

Se construyó una DEMO navegable que:

- recibe un chequeo con consentimiento;
- normaliza y anonimiza la entrada;
- ejecuta tres lecturas: emocional, sesgos/riesgos y contexto Ghost/Kalif;
- consolida una probabilidad orientativa con rango y cuatro factores;
- devuelve una recomendación de apoyo humano, una auditoría de sesgos y un contrato JSON;
- nunca emite un diagnóstico ni una decisión automática.

La ruta principal es **local y determinista**: la interfaz y el workflow de n8n comparten el mismo motor en `agent-logic/motor.js`. La ruta con GPT-6.2 Astra existe como **blueprint** en n8n; no se ejecutó con un modelo real porque no hay credenciales configuradas.

La entrega incluye **6 escenarios ficticios**, una UI de 5 vistas que funciona offline, dos workflows n8n, prompts, documentación y pruebas automáticas. Los resultados locales están verificados; la importación real en n8n quedó pendiente porque la instalación de n8n en este entorno no completó por restricciones de red.

---

## 2. Qué se hizo, en orden

| Etapa | Trabajo realizado |
| --- | --- |
| 1. Auditoría | Se revisó el repositorio inicial: solo había README y documentos vacíos. |
| 2. Arquitectura | Se definió un motor determinista compartido, contrato JSON y separación UI / n8n / prompts / docs. |
| 3. Motor | Se implementó `agent-logic/motor.js`: normalización, anonimización, cálculo, rango, auditoría y recomendaciones. |
| 4. Escenarios | Se crearon 6 casos ficticios con resultados esperados y se validaron contra el motor. |
| 5. UI | Se construyó una SPA de 5 vistas, sin frameworks, con fuentes locales y navegación por hash. |
| 6. n8n local | Se generó un workflow ejecutable sin credenciales: Webhook → normalización → IF → 3 subagentes → Merge → orquestador → validación → respuesta. |
| 7. Blueprint IA | Se generó un segundo workflow con AI Agents y GPT-6.2 Astra como placeholder, para explicar la arquitectura de producción. |
| 8. Prompts | Se documentaron orquestador, subagentes, calibración y contexto compartido. |
| 9. Pruebas | Se crearon pruebas del motor, del workflow local y de coherencia entre archivos. |
| 10. QA visual | Se probó la UI en Chrome headless: escenarios, formulario, consentimiento, modal, fallback, móvil y errores de consola. |
| 11. Entrega | Se generó `docs/entrega-completa.md` con el contenido íntegro y se dejó una guía de subida manual. |

**Commits locales principales:**

```text
0adb788  Astra: demo ética completa con UI, motor, workflows n8n y documentación
8886639  Documentar subida manual y actualizar entrega consolidada
```

El repositorio local tiene commits por delante del remoto. La subida es manual; ver la sección 8.

---

## 3. Qué existe hoy

| Pieza | Ruta | Estado real |
| --- | --- | --- |
| Interfaz de 5 vistas | `ui/index.html` | Funciona con `file://` y con servidor local. |
| Lógica de la UI | `ui/app.js` | Navegación, formulario, escenarios, resultado, contrato, exportación, webhook y fallback. |
| Escenarios de la UI | `ui/escenarios.js` | Generado desde `data/escenarios.json`; no editar a mano. |
| Estilos | `ui/styles/` | 6 módulos CSS; fuentes locales en `ui/assets/`. |
| Motor | `agent-logic/motor.js` | Determinista; compartido por UI y n8n. |
| Datos de escenarios | `data/escenarios.json` | 6 escenarios ficticios con expectativas. |
| Esquema | `data/esquema-escenarios.schema.json` | Validación estructural de los escenarios. |
| Workflow n8n local | `n8n/workflow-demo-local.json` | 10 nodos operativos + 2 notas; sin credenciales. |
| Blueprint n8n IA | `n8n/workflow-produccion-astra.json` | 11 nodos operativos + 2 notas; requiere modelo real. |
| Prompts | `prompts/` | Orquestador, 3 subagentes, calibración y contexto. |
| Documentación | `docs/` | Guía cero código, ética, contrato, sesgos, pruebas, resumen y subida manual. |
| Entrega consolidada | `docs/entrega-completa.md` | Contenido íntegro de los archivos de texto. |
| Pruebas | `scripts/` | Build, pruebas y autoverificación. |

### Lo que no existe todavía

- No hay backend propio ni base de datos.
- No hay autenticación ni multiusuario.
- No hay integración real con Ghost o Kalif: sus señales son simuladas.
- No hay modelo de lenguaje real conectado.
- No hay persistencia de chequeos ni historial.
- No hay protocolo institucional formalizado para alertas.
- No hay estudio de calibración con personas reales.

---

## 4. Cómo funciona

```text
Formulario / Webhook
        │
        ▼
Normalizar y anonimizar
        │
        ├── sin consentimiento ──► respuesta bloqueada
        │
        ▼
Tres lecturas en paralelo
  ├── emocional: autoreporte y tono
  ├── sesgos: atributos, brevedad, datos faltantes, uso previsto
  └── contexto: Ghost y Kalif
        │
        ▼
Orquestador Astra
  ├── ruta local: motor determinista
  └── ruta IA: GPT-6.2 Astra (blueprint)
        │
        ▼
Validar contrato JSON
        │
        ▼
UI / respuesta del webhook
```

### 4.1 Entrada

La persona declara:

- ánimo, energía, estrés y horas de sueño;
- nivel de carga, horas extra y tareas abiertas;
- una respuesta abierta;
- señales de contexto si están disponibles;
- consentimiento explícito.

El nombre se reemplaza por un alias antes del análisis. El texto abierto se usa para tono y longitud; no se devuelve en el contrato.

### 4.2 Pesos y fórmula

| Dimensión | Peso |
| --- | --- |
| Autoreporte | 32% |
| Descanso y carga | 30% |
| Interacción | 16% |
| Contexto operativo | 22% |

```text
p = 3 + 0,98 × Σ (puntaje de carga × peso renormalizado)
```

Si falta una dimensión, se renormaliza entre las disponibles. No se inventan datos para completar el cuadro.

### 4.3 Bandas

| Rango | Nivel | Lectura |
| --- | --- | --- |
| 0–29 | Bajo | Mantener acompañamiento. |
| 30–49 | Moderado | Conversación breve y ajuste preventivo. |
| 50–69 | Elevado | Pausa activa y apoyo cercano. |
| 70–100 | Alerta preventiva | Protocolo humano y reducción de carga. |

### 4.4 Incertidumbre

El rango se amplía con:

- datos faltantes;
- respuestas muy breves;
- fuentes apagadas;
- señales contradictorias;
- baja calidad declarada de los datos.

La brevedad **solo** reduce la claridad; nunca aumenta el riesgo. Esta regla está protegida por una prueba automática y por el escenario 03.

---

## 5. Los seis escenarios

| # | Escenario | Persona | Central | Rango | Nivel | Qué demuestra |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | Jornada estable | Pepito | 21% | 14–28% | Bajo | Un día sano no se convierte en alerta. |
| 02 | Sobrecarga silenciosa | Valentina Ríos | 66% | 59–73% | Elevado | El lenguaje positivo no oculta la carga. |
| 03 | Respuestas cortas | Andrés Molina | 27% | 16–38% | Bajo | La brevedad no es un síntoma. |
| 04 | Alerta preventiva | Camila Torres | 76% | 69–83% | Alerta | El nivel máximo se comunica sin alarmismo. |
| 05 | Señales mixtas | Sofía Herrera | 41% | 26–56% | Moderado | La incertidumbre también es un resultado. |
| 06 | Después de la pausa | Julián Pardo | 37% | 30–44% | Moderado | El sistema reconoce la recuperación. |

Los valores son deterministas para los datos actuales. Si se cambia una señal, el resultado puede moverse; el rango muestra cuánta confianza hay en la lectura.

---

## 6. Mapa de archivos y responsabilidades

### Núcleo técnico

| Archivo | Qué hace | Dueño sugerido |
| --- | --- | --- |
| `agent-logic/motor.js` | Cálculo, normalización, anonimización, auditoría y recomendaciones. | Daniel |
| `data/escenarios.json` | Fuente de verdad de los 6 casos. | Santiago + Daniel |
| `data/esquema-escenarios.schema.json` | Validación del formato. | Daniel |
| `ui/index.html` | Estructura de las 5 vistas. | Christian |
| `ui/app.js` | Navegación, formulario, render, webhook y fallback. | Christian + Daniel |
| `ui/escenarios.js` | Generado; no editar a mano. | Daniel |
| `ui/styles/` | Sistema visual y responsive. | Christian |
| `n8n/workflow-demo-local.json` | Flujo local sin credenciales. | Daniel |
| `n8n/workflow-produccion-astra.json` | Blueprint con IA. | Daniel + Santiago |
| `prompts/` | Instrucciones de los agentes. | Santiago + Daniel |
| `docs/` | Guía, ética, contrato, pruebas y traspaso. | Todo el equipo |
| `scripts/` | Build, pruebas y autoverificación. | Daniel |

### Documentos clave

| Documento | Para qué |
| --- | --- |
| `docs/guia-cero-codigo.md` | Presentar, abrir e importar sin programar. |
| `docs/etica-y-limites.md` | Consentimiento, anonimización, usos prohibidos y protocolo. |
| `docs/contrato-json.md` | Entrada, salida, errores y versionado. |
| `docs/sesgos-y-casos-de-prueba.md` | Matriz de sesgos, escenarios y casos adversariales. |
| `docs/pruebas-y-verificacion.md` | Comandos, resultados y checklist. |
| `docs/resumen-ejecutivo.md` | Resumen para presentar. |
| `docs/roles-y-flujo.md` | Responsabilidades y recorrido de la señal. |
| `docs/subir-a-github-manual.md` | Subida manual, sin terminal. |
| `docs/entrega-completa.md` | Contenido íntegro de los archivos de texto. |

---

## 7. Estado actual y evidencia

### Pruebas

| Comando | Qué valida | Resultado |
| --- | --- | --- |
| `npm run probar` | Motor, escenarios, contrato, sesgos, determinismo, bloqueo. | **167/167** |
| `npm run probar:n8n` | Nodos Code del workflow local, contrato y guardrails. | **104/104** |
| `npm run verificar` | Coherencia entre datos, motor, UI, workflows, prompts y docs. | **697/697** |

### QA visual

Se ejecutó Chrome headless con Playwright sobre `file://`:

- 6 escenarios con los valores esperados;
- formulario propio y resultado;
- consentimiento bloqueado con aviso;
- modal JSON y exportación;
- contrato de entrada con nombre y texto redactados;
- fallback al motor local cuando el webhook no responde;
- menú móvil y sin desborde horizontal;
- sin errores de consola.

### Límites de la evidencia

- **n8n real no se probó**: la instalación en este entorno falló por red. El workflow se validó con un arnés que simula `$input`, `$json` y `$()` y ejecuta los nodos Code.
- **No se probó un modelo real**: GPT-6.2 Astra es un blueprint con placeholder.
- **No se probó con personas reales**: los escenarios son ficticios.
- **No hay validación clínica**: el índice es heurístico y no está calibrado.
- **No se probó accesibilidad con lector de pantalla ni contraste automatizado.**

No se debe presentar como “validado en producción”. Se puede presentar como “demo local verificada, con ruta n8n documentada y pendiente de prueba en instancia real”.

---

## 8. Cómo abrir, probar y subir

### Abrir la demo

1. Abre `ui/index.html` con doble clic en Chrome, Edge o Firefox.
2. Si el navegador bloquea archivos locales, ejecuta `npm run servir` y entra a `http://localhost:8080`.
3. Para móvil, usa el botón de menú de la esquina superior izquierda.

### Ejecutar las pruebas

```bash
npm run probar
npm run probar:n8n
npm run verificar
```

### Subir al repositorio

La guía completa está en `docs/subir-a-github-manual.md`. Resumen:

- **GitHub Desktop:** File → Add local repository → Push origin.
- **GitHub web:** Add file → Upload files → arrastrar el contenido de las 7 carpetas + `README.md` + `package.json`.
- No subir `.git`, `node_modules` ni el ZIP.
- Elegir **un solo** método; no mezclar subida web con un push local posterior.

El respaldo para transportar es `../astra-entrega-manual.zip` (se regenera con `zip`; no se sube al repositorio).

---

## 9. n8n local vs. blueprint IA

### Workflow local · `n8n/workflow-demo-local.json`

- Se importa y se ejecuta sin credenciales.
- Webhook: `POST /webhook/astra/evaluar`.
- CORS abierto para la DEMO.
- Nodos: Webhook → Normalizar → IF → 3 subagentes → Merge → Orquestador → Validar contrato → Responder.
- El orquestador contiene el **mismo bloque del motor** que `agent-logic/motor.js`.
- Sin consentimiento, responde bloqueado y no calcula probabilidad.

### Blueprint IA · `n8n/workflow-produccion-astra.json`

- Documenta la arquitectura con AI Agents.
- Usa un nodo de modelo placeholder `gpt-6.2-astra`.
- No se ejecuta sin configurar un proveedor y credenciales.
- Tiene un parser que limpia markdown y valida el contrato.
- Sirve para explicar la ruta de producción, no para la DEMO local.

### Regla de sincronización

Si se cambia el motor, hay que regenerar el workflow local:

```bash
npm run build:n8n
```

Si se cambian los escenarios, hay que regenerar la UI:

```bash
npm run build
```

Nunca editar directamente el bloque del motor dentro del JSON de n8n ni `ui/escenarios.js`: son artefactos generados.

---

## 10. Decisiones tomadas y por qué

| Decisión | Motivo |
| --- | --- |
| Motor determinista compartido | Evitar que UI y n8n den resultados distintos. |
| UI sin frameworks | Cero fricción para abrir con `file://` y presentar sin instalar. |
| Pesos 32/30/16/22 | Equilibrar autoreporte, descanso, interacción y contexto. |
| Fórmula `p = 3 + 0,98 × promedio` | Mantener el resultado en 0–100 con un margen inferior. |
| Rango explícito | La incertidumbre es parte del resultado, no un detalle oculto. |
| Brevedad solo como incertidumbre | Evitar el sesgo “respuesta corta = malestar”. |
| Ghost/Kalif simulados | Presentar el contexto sin integraciones reales ni vigilancia. |
| Workflow local separado del blueprint | Presentar sin depender de credenciales. |
| Blueprint con GPT-6.2 Astra | Mostrar la arquitectura de producción sin fingir que ya funciona. |
| Revisión humana en elevado/alerta | Impedir decisiones automáticas. |
| Seis escenarios | Cubrir estable, sobrecarga, brevedad, alerta, mixtas y recuperación. |

---

## 11. Cómo modificar cada pieza

### Cambiar o agregar un escenario

1. Edita `data/escenarios.json`.
2. Actualiza `esperado` si el cambio es intencional.
3. Ejecuta `npm run build` para regenerar `ui/escenarios.js`.
4. Ejecuta `npm run probar` y `npm run verificar`.
5. Si agregas un séptimo escenario, actualiza el esquema (`maxItems`) y la UI; hoy el diseño asume 6.

### Cambiar pesos, fórmula o bandas

1. Edita el bloque `crearMotorAstra` en `agent-logic/motor.js`.
2. Ejecuta `npm run build:n8n` para propagar el cambio al workflow local.
3. Ejecuta `npm run probar`, `npm run probar:n8n` y `npm run verificar`.
4. Si los resultados cambian a propósito, actualiza `data/escenarios.json`.
5. No edites el código del nodo directamente en el JSON de n8n.

### Cambiar textos, estilos o vistas

1. La estructura está en `ui/index.html`.
2. La interacción está en `ui/app.js`.
3. Los estilos están en `ui/styles/`.
4. Si agregas un `id` o un `data-*`, actualiza `ui/app.js` y `scripts/verificar-demo.mjs` si corresponde.
5. Prueba en escritorio y móvil; revisa foco, contraste y teclado.

### Cambiar prompts

1. Edita los archivos de `prompts/`.
2. Si el blueprint usa un prompt embebido, actualiza también `scripts/build-n8n.mjs`.
3. Ejecuta `npm run build:n8n` y `npm run verificar`.
4. Versiona el cambio en el mensaje del commit.
5. No prometas que el modelo está calibrado sin ejecutar las pruebas de `prompts/calibracion-ia.md`.

### Regenerar la entrega consolidada

```bash
npm run entrega
```

Esto reescribe `docs/entrega-completa.md` con el contenido actual. Si se olvida, el documento queda desactualizado.

---

## 12. Pendientes priorizados

### P0 · Antes de pasar a una presentación externa

- [ ] Subir los commits al repositorio.
- [ ] Importar `n8n/workflow-demo-local.json` en una instancia n8n real.
- [ ] Probar el webhook con un escenario y con consentimiento falso.
- [ ] Verificar CORS desde `file://` y desde `localhost:8080`.
- [ ] Confirmar que la UI usa n8n cuando responde y cae al motor local cuando falla.
- [ ] Guardar evidencia (captura o log) de la prueba real.

**Responsable sugerido:** Daniel.

### P1 · Para que la ruta con IA sea creíble

- [ ] Elegir proveedor y modelo real; reemplazar `gpt-6.2-astra`.
- [ ] Configurar credenciales fuera del repositorio.
- [ ] Ejecutar los prompts con 10 corridas por escenario.
- [ ] Medir reproducibilidad, invariancia de nombre/género y sensibilidad.
- [ ] Endurecer el parser de salida y el manejo de errores.
- [ ] Agregar filtro de PII antes del modelo.
- [ ] Documentar la versión de cada prompt.

**Responsable sugerido:** Daniel + Santiago.

### P1 · Ética, accesibilidad y experiencia

- [ ] Revisión de copy con Santiago: lenguaje no clínico y no estigmatizante.
- [ ] Auditoría de accesibilidad: teclado, foco, contraste, lector de pantalla.
- [ ] Prueba con 3–5 personas usando solo casos ficticios.
- [ ] Definir protocolo humano y responsable por alerta.
- [ ] Revisar retención, consentimiento y derechos de las personas.
- [ ] Acordar qué se hace si alguien del público comparte una crisis.

**Responsable sugerido:** Santiago + Christian.

### P2 · Producto y operación

- [ ] CI con GitHub Actions para ejecutar las tres suites.
- [ ] Publicar la UI en GitHub Pages o un servidor estático.
- [ ] Backend mínimo para auditoría y versionado (si se necesita).
- [ ] Multilingüe y accesibilidad avanzada.
- [ ] Estudio de calibración con población real, con comité de ética.
- [ ] Revisión legal y de protección de datos antes de conectar Ghost/Kalif reales.

---

## 13. Riesgos y límites

| Riesgo | Por qué importa | Mitigación actual |
| --- | --- | --- |
| Interpretarlo como diagnóstico | Puede estigmatizar o alarmar. | Aviso, lenguaje no clínico y revisión humana. |
| Uso para sanciones o ranking | Convierte una señal de apoyo en castigo. | Prohibición explícita en UI, contrato, prompts y docs. |
| Sesgo por brevedad | Penalizar a personas concisas. | Brevedad solo como incertidumbre; prueba específica. |
| Sesgo de positividad | No ver carga detrás de “estoy bien”. | El conjunto de señales pesa más que una frase. |
| Vigilancia | Ghost/Kalif pueden leerse como monitoreo. | Señales agregadas, simuladas y con límites declarados. |
| Fuga de datos | El nombre o el texto pueden exponerse. | Alias, redacción del contrato y prueba de no filtración. |
| Falsos positivos/negativos | El índice no es clínico. | Rango, auditoría y revisión humana. |
| Fuente apagada | La ausencia de datos no es ausencia de riesgo. | Se declara y se amplía la incertidumbre. |
| Alias reversible | No es anonimización criptográfica. | Se declara; para producción se requiere otra estrategia. |
| Crisis real | La herramienta no detecta crisis. | Protocolo humano y servicios de emergencia. |
| Blueprint sin calibrar | Un modelo real puede divergir. | Calibración, parser y evaluación continua. |

---

## 14. Reglas de trabajo para el equipo

### Hacer

- Usar solo datos ficticios en la DEMO.
- Mantener el consentimiento como condición de procesamiento.
- Revisar el resultado con la persona antes de actuar.
- Ejecutar las tres suites antes de cada commit.
- Regenerar los artefactos (`npm run build`, `npm run build:n8n`, `npm run entrega`).
- Documentar cualquier cambio de pesos, umbrales o prompts.
- Mantener el lenguaje orientativo y no clínico.
- Detener la demo ante una situación sensible real.

### No hacer

- No usar el porcentaje para sancionar, rankear o contratar.
- No presentarlo como diagnóstico ni como detección de crisis.
- No subir datos reales, capturas privadas ni nombres de compañeros.
- No editar `ui/escenarios.js` ni el motor embebido en el JSON de n8n a mano.
- No cambiar el motor sin regenerar el workflow y correr las pruebas.
- No mezclar la subida web con un push local posterior.
- No afirmar que n8n o el modelo real están validados si no se probaron.
- No prometer calibración clínica: no existe.

---

## 15. Checklist de traspaso

### Código y demo

- [ ] La demo abre en el navegador elegido.
- [ ] Los 6 escenarios cargan y evalúan.
- [ ] El modal JSON abre y el nombre aparece redactado.
- [ ] El formulario propio funciona.
- [ ] Sin consentimiento se bloquea.
- [ ] El fallback local funciona si el webhook falla.
- [ ] El menú móvil funciona.

### Repositorio

- [ ] Los commits están en `main`.
- [ ] El README se ve en GitHub.
- [ ] Las 7 carpetas están presentes.
- [ ] Los workflows y las fuentes están completos.
- [ ] No hay `.git`, `node_modules` ni ZIP subidos.
- [ ] No hay carpetas duplicadas.

### Equipo

- [ ] Daniel revisó motor y n8n.
- [ ] Christian revisó UI, copy y responsive.
- [ ] Santiago revisó ética, sesgos y límites.
- [ ] Hay un responsable humano para alertas.
- [ ] Hay un protocolo acordado para crisis.
- [ ] Se acordó qué se puede decir en la presentación y qué no.

---

## 16. Preguntas abiertas para la próxima reunión

1. ¿La DEMO se queda como maqueta local o se conecta a un modelo real?
2. ¿Qué proveedor y modelo se usarán? ¿Quién paga las credenciales?
3. ¿Quién es el responsable humano de una alerta en la institución?
4. ¿Qué protocolo se activa ante una crisis y cómo se registra?
5. ¿Se conectarán Ghost y Kalif reales? ¿Con qué consentimiento y retención?
6. ¿Cuál es el objetivo de la primera prueba: aprender, presentar o validar?
7. ¿Qué métricas se considerarán éxito sin caer en vigilancia?
8. ¿Quién aprueba el lenguaje y los umbrales?
9. ¿Se publicará la UI en GitHub Pages o solo se abrirá localmente?
10. ¿Qué se hará con los resultados de la prueba con personas?

---

## 17. Glosario breve

| Término | Significado |
| --- | --- |
| **Astra** | Nombre de la DEMO y del orquestador. |
| **Autoreporte** | Lo que la persona declara sobre ánimo, energía, estrés y sueño. |
| **Carga** | Nivel de trabajo, horas extra y tareas abiertas. |
| **Ghost** | Contexto operativo simulado: agenda, interrupciones y foco. |
| **Kalif** | Tono y tendencia de chequeos simulados. |
| **Central** | Probabilidad orientativa principal, 0–100. |
| **Rango** | Intervalo que expresa incertidumbre. |
| **Banda** | Nivel cualitativo: bajo, moderado, elevado, alerta. |
| **Auditoría** | Revisión de atributos protegidos, brevedad, datos y uso previsto. |
| **Contrato** | Estructura JSON que UI y n8n comparten. |
| **Fallback** | Uso del motor local cuando n8n no responde. |
| **Blueprint** | Workflow de arquitectura con IA, no ejecutable sin credenciales. |
| **Anonimización** | Reemplazo del nombre por alias; no es criptográfica. |

---

## 18. Cierre

La entrega está en un punto sólido para **mostrar, explicar y continuar**, no para usar en producción. Lo más valioso no es el porcentaje: es la combinación de consentimiento, anonimización, rango, auditoría, lenguaje no clínico y revisión humana.

El siguiente paso más importante es subir el repositorio y probar el workflow local en una instancia n8n real. Después, decidir con el equipo si la ruta con IA se convierte en una implementación real o se queda como arquitectura de referencia.

> La probabilidad es una excusa para conversar, no un veredicto.
````

### `docs/pruebas-y-verificacion.md`

```text
7878 bytes · 206 líneas · sha256 7a357830e560
```

````markdown
# Pruebas y verificación

Esta entrega se puede comprobar sin abrir n8n y sin credenciales. Hay tres niveles: motor, workflow local y coherencia de archivos. La interfaz se probó además en Chrome headless y en viewport móvil.

---

## 1. Comandos

Desde la raíz del proyecto:

```bash
npm run probar       # motor: escenarios, contrato, sesgos, determinismo
npm run probar:n8n   # lógica del workflow local sin levantar n8n
npm run verificar    # coherencia entre datos, motor, UI, workflows y documentación
npm run build        # regenera ui/escenarios.js desde data/escenarios.json
npm run build:n8n    # regenera los dos workflows desde scripts/build-n8n.mjs
npm run entrega      # regenera docs/entrega-completa.md con el contenido íntegro
```

No requieren instalar dependencias: solo Node.js 18 o superior. La demo visual no requiere Node.

---

## 2. Resultado esperado

| Prueba | Comprobaciones | Resultado |
| --- | --- | --- |
| `npm run probar` | 167 | **167/167** |
| `npm run probar:n8n` | 104 | **104/104** |
| `npm run verificar` | 697 | **697/697** |

Salida resumida del motor:

```text
Resultado: 167/167 comprobaciones correctas.
Motor coherente con los seis escenarios.
```

Salida resumida del workflow:

```text
Resultado: 104/104 comprobaciones correctas.
Workflow local coherente con el motor y los seis escenarios.
```

Salida resumida de la autoverificación:

```text
Astra · autoverificación de la entrega

  ✓ archivos       78/78
  ✓ datos          58/58
  ✓ motor          157/157
  ✓ ui             126/126
  ✓ n8n            182/182
  ✓ prompts        33/33
  ✓ documentacion  50/50
  ✓ contrato       13/13

Resultado: 697/697 comprobaciones correctas.
La entrega es coherente: datos, motor, UI, workflows, prompts y documentación.
```

---

## 3. Qué prueba el motor

`scripts/probar-motor.mjs` verifica:

- los seis escenarios existen y tienen consentimiento;
- cada nivel esperado coincide con el calculado;
- el central cae dentro del rango esperado;
- el rango mostrado contiene al central y está entre 0 y 100;
- claridad y auditoría coinciden con lo esperado;
- hay cuatro factores y al menos tres acciones;
- el aviso es no clínico y exige decisión humana;
- no se devuelve el nombre ni el mensaje original;
- el mismo dato produce el mismo resultado;
- acortar el texto no sube el central y amplía la incertidumbre;
- sin Ghost ni Kalif se reduce la cobertura y se amplía el rango;
- sin consentimiento no hay probabilidad;
- la auditoría declara los atributos protegidos, la brevedad y el uso previsto.

Los seis resultados de referencia:

| Escenario | Central | Rango | Nivel | Claridad | Auditoría |
| --- | --- | --- | --- | --- | --- |
| Jornada estable | 21 | 14–28 | Bajo | Alta | Bajo |
| Sobrecarga silenciosa | 66 | 59–73 | Elevado | Alta | Bajo |
| Respuestas cortas | 27 | 16–38 | Bajo | Media | Medio |
| Alerta preventiva | 76 | 69–83 | Alerta | Alta | Bajo |
| Señales mixtas | 41 | 26–56 | Moderado | Baja | Alto |
| Después de la pausa | 37 | 30–44 | Moderado | Alta | Bajo |

---

## 4. Qué prueba el workflow local

`scripts/probar-n8n.mjs` simula `$input`, `$json` y `$()` para ejecutar los nodos Code en el mismo orden que n8n. Verifica:

- el webhook usa `POST /astra/evaluar`;
- el webhook permite CORS con `allowedOrigins: "*"`;
- el merge espera tres subagentes;
- la normalización reemplaza el nombre por alias;
- los seis escenarios producen el mismo central que el motor compartido;
- el contrato pasa la validación;
- la respuesta no filtra el mensaje original;
- sin consentimiento se responde bloqueado y no se calcula probabilidad.

No levanta n8n ni usa credenciales. Es una prueba de la lógica, no del servidor.

---

## 5. Qué verifica `npm run verificar`

`scripts/verificar-demo.mjs` revisa:

| Grupo | Qué comprueba |
| --- | --- |
| **archivos** | Rutas esperadas, archivos no vacíos, fuentes locales. |
| **datos** | Seis escenarios, ids y personas únicas, consentimiento, rangos esperados. |
| **motor** | Marcadores, contrato, resultados, determinismo, brevedad, fuentes apagadas, bloqueo. |
| **ui** | IDs usados por `app.js`, referencias locales, estilos, fuentes, igualdad `escenarios.js` ↔ JSON. |
| **n8n** | JSON válido, nodos, conexiones, sintaxis del código, webhook, CORS, motor embebido, blueprint. |
| **prompts** | Contenido mínimo y guardrails clave en cada archivo. |
| **documentación** | Contenido, enlaces locales y referencias del README. |
| **contrato** | Campos documentados y coherencia con la salida real. |

Si algo falta o se desincroniza, el comando falla con código 1 y muestra el detalle. Es la red de seguridad para que la UI y n8n no diverjan.

---

## 6. Prueba visual en Chrome headless

Se ejecutó con Playwright y `/usr/bin/google-chrome-stable` sobre `file:///.../ui/index.html`. Comprobaciones realizadas:

- la página carga sin errores de consola;
- la vista **Chequeo** es visible;
- hay 6 tarjetas de escenario;
- ejecutar **Jornada estable** muestra **21%**, **Bajo**, rango **14–28%**, 4 factores, 6 controles de auditoría y 3 acciones;
- el `requestId` aparece en la trazabilidad;
- el modal JSON abre y contiene el contrato completo;
- **Integraciones** muestra el contrato de entrada y salida;
- **Método y ética** es visible;
- el formulario acepta un caso propio y devuelve un resultado;
- sin consentimiento aparece un toast y no se evalúa;
- el menú móvil abre y cierra en 390 × 844 px;
- con un webhook inaccesible, la UI cae al motor local y muestra el aviso, sin romper la presentación;
- no hubo errores de consola.

Capturas de referencia (temporales, no forman parte del repo):

- `/tmp/opencode/astra-chequeo.png`
- `/tmp/opencode/astra-escenarios.png`
- `/tmp/opencode/astra-resultado.png`
- `/tmp/opencode/astra-integraciones.png`
- `/tmp/opencode/astra-metodo.png`
- `/tmp/opencode/astra-movil.png`

La prueba visual no sustituye una revisión humana de copy, contraste y accesibilidad. Antes de presentar, revisa la interfaz en el navegador y proyector que se usarán.

---

## 7. Prueba de importación en n8n

Si tienes n8n disponible:

1. Importa `n8n/workflow-demo-local.json`.
2. Activa el workflow.
3. Envía un `POST` a `http://localhost:5678/webhook/astra/evaluar` con una entrada de `data/escenarios.json`.
4. Verifica que la respuesta tenga `respuesta.probabilidad.central` y `meta.subagentes` con tres lecturas.
5. Envía el mismo cuerpo con `consentimiento: false` y comprueba que responda `{ bloqueado: true }` sin `probabilidad`.
6. Importa el blueprint y confirma que se ve la arquitectura, pero no lo actives sin credenciales.

La prueba automática `probar:n8n` cubre la lógica aunque no tengas n8n instalado.

---

## 8. Checklist antes de presentar

- [ ] `npm run probar` termina en 167/167.
- [ ] `npm run probar:n8n` termina en 104/104.
- [ ] `npm run verificar` termina sin fallos.
- [ ] La UI abre en el navegador elegido.
- [ ] Los seis escenarios cargan y evalúan.
- [ ] El modal JSON abre y se puede cerrar.
- [ ] El menú móvil funciona si se presenta en pantalla pequeña.
- [ ] n8n está activo solo si se va a mostrar el webhook.
- [ ] La URL del webhook es la correcta (prueba vs. producción).
- [ ] No hay nombres reales en pantalla.
- [ ] El protocolo humano está acordado.

---

## 9. Limitaciones de las pruebas

- No hay pruebas clínicas ni de validez predictiva.
- No se probó con personas reales.
- No se probó con un modelo de lenguaje real: el blueprint no se ejecuta sin credenciales.
- No se probó accesibilidad con lector de pantalla ni contraste automatizado.
- No se probó en Safari ni Firefox; la UI usa APIs estándar, pero la validación visual fue en Chrome.
- La prueba de n8n simula el runtime; no reemplaza una ejecución real del servidor.
- El alias no es una anonimización criptográfica.

Estas limitaciones están declaradas también en `docs/etica-y-limites.md` y en el resumen ejecutivo.
````

### `docs/resumen-ejecutivo.md`

```text
5560 bytes · 112 líneas · sha256 6261bc31034a
```

````markdown
# Resumen ejecutivo · Astra, sala de entrenamiento

## 1. El problema

En una sala de entrenamiento de desarrolladores es fácil confundir una señal de sobrecarga con falta de compromiso, o al revés: confundir un estilo seco de comunicación con malestar. También es fácil que un modelo de IA convierta una observación parcial en una etiqueta clínica o en una decisión disciplinaria.

Astra no intenta “detectar” estados emocionales. Propone una forma más responsable de ordenar señales: **una probabilidad orientativa, explicable y con incertidumbre explícita**, que sirva para abrir una conversación humana.

## 2. La propuesta

Una DEMO navegable que:

1. Recibe un chequeo con consentimiento (formulario o webhook).
2. Normaliza, valida rangos y reemplaza el nombre por un alias.
3. Ejecuta tres lecturas: emocional, sesgos/riesgos y contexto Ghost/Kalif.
4. Consolida una probabilidad central con rango y cuatro factores ponderados.
5. Devuelve una recomendación de apoyo, una auditoría de sesgos y un contrato JSON.
6. Nunca emite un diagnóstico, una sanción ni una decisión automática.

## 3. Qué se construyó

| Componente | Resultado |
| --- | --- |
| Interfaz | 5 vistas navegables, responsive, sin frameworks ni instalación |
| Motor | Reglas deterministas compartidas por UI y n8n |
| Escenarios | 6 casos ficticios con resultados esperados y verificados |
| Workflow n8n local | 10 nodos operativos, sin credenciales, con webhook y contrato |
| Blueprint n8n IA | Arquitectura con GPT-6.2 Astra y tres subagentes |
| Prompts | Orquestador, subagentes, contexto y calibración |
| Documentación | Guía cero código, ética, contrato, sesgos y pruebas |
| Autoverificación | Pruebas del motor, del workflow y de coherencia entre archivos |

## 4. Decisiones de diseño

### Pesos explícitos

- Autoreporte: **32%**
- Descanso y carga: **30%**
- Tono de interacción: **16%**
- Contexto operativo: **22%**

```text
p = 3 + 0,98 × Σ (puntaje × peso renormalizado)
```

### Bandas

| Rango | Nivel | Lectura |
| --- | --- | --- |
| 0–29 | Bajo | Mantener acompañamiento |
| 30–49 | Moderado | Conversación breve y ajuste preventivo |
| 50–69 | Elevado | Pausa activa y apoyo cercano |
| 70–100 | Alerta preventiva | Protocolo humano y reducción de carga |

### Incertidumbre como parte del resultado

El ancho del rango aumenta con datos faltantes, respuestas breves, fuentes apagadas o señales contradictorias. No se inventan datos para “completar” el cuadro.

### Brevedad no es riesgo

La respuesta corta de una persona puede significar muchas cosas. El motor la trata como **menor claridad**, no como mayor probabilidad. El escenario “Respuestas cortas, sin riesgo” existe específicamente para demostrar y vigilar este sesgo.

## 5. Evidencia de la entrega

Resultados deterministas de los seis escenarios:

| Escenario | Central | Rango | Nivel | Claridad | Auditoría |
| --- | --- | --- | --- | --- | --- |
| Jornada estable | 21% | 14–28% | Bajo | Alta | Bajo |
| Sobrecarga silenciosa | 66% | 59–73% | Elevado | Alta | Bajo |
| Respuestas cortas | 27% | 16–38% | Bajo | Media | Medio |
| Alerta preventiva | 76% | 69–83% | Alerta | Alta | Bajo |
| Señales mixtas | 41% | 26–56% | Moderado | Baja | Alto |
| Después de la pausa | 37% | 30–44% | Moderado | Alta | Bajo |

Verificación automática:

- **167/167** comprobaciones del motor.
- **104/104** comprobaciones del workflow local de n8n.
- **697/697** comprobaciones de autoverificación de archivos y contrato.
- **6/6** escenarios dentro de la banda, rango central, claridad y auditoría esperados.
- Interfaz probada en Chrome headless: navegación, seis escenarios, formulario, consentimiento, modal JSON, exportación y menú móvil, sin errores de consola.

## 6. Valor para la sala de entrenamiento

- **Para el aprendiz:** puede decir “hoy no estoy para rendir” sin que eso se convierta en una etiqueta.
- **Para el facilitador:** recibe un mapa de factores y una recomendación concreta, no un veredicto.
- **Para el equipo:** obtiene un lenguaje común sobre carga, descanso, contexto y apoyo.
- **Para la organización:** demuestra que se puede innovar con IA sin cruzar la línea de la vigilancia ni del diagnóstico.

## 7. Límites y riesgos

- El índice **no está calibrado clínicamente**. Es una heurística de demo.
- No detecta crisis, depresión, ansiedad ni burnout.
- No sustituye protocolos de emergencia ni acompañamiento profesional.
- Puede heredar sesgos de los datos de entrada, del diseño de pesos o de la interpretación humana.
- La señal de Ghost/Kalif es simulada en esta entrega; en producción requeriría contratos de datos, consentimiento y auditoría.
- La tentación de usar el resultado para evaluar desempeño sigue siendo el riesgo ético principal.

## 8. Siguientes pasos recomendados

1. Validar el lenguaje y los umbrales con un profesional de bienestar y con aprendices reales, sin usarlos para decisiones individuales.
2. Probar el workflow con datos sintéticos diversos y hacer red teaming de sesgos.
3. Definir un protocolo institucional de apoyo y un responsable humano por alerta.
4. Medir calibración con estudios controlados antes de cualquier uso real.
5. Endurecer el blueprint de IA con parser estructurado, trazabilidad y evaluación continua.
6. Revisar protección de datos, retención y derechos de las personas antes de conectar fuentes reales.

## 9. Cierre

Astra es una maqueta, no un producto clínico. Su aporte no es “predecir” a una persona, sino **hacer visible la incertidumbre y abrir una conversación a tiempo**. La decisión final siempre es humana.
````

### `docs/roles-y-flujo.md`

```text
7611 bytes · 173 líneas · sha256 0e33336e57aa
```

````markdown
# Roles y flujo de la señal

## 1. Equipo y responsabilidades

| Persona | Rol | Entregables principales | Decide sobre |
| --- | --- | --- | --- |
| **Daniel Pabón** | Lógica probabilística e integración | `agent-logic/motor.js`, workflows n8n, contrato JSON | Fórmula, pesos, nodos, validación técnica |
| **Christian Suárez** | UX/UI y experiencia de la sala | `ui/index.html`, estilos, narrativa visual, recorrido de demo | Jerarquía visual, copy de interfaz, accesibilidad |
| **Santiago Manjarrez** | Riesgos psicoemocionales, sesgos y pruebas | Escenarios, auditoría, límites, documentos de ética | Lenguaje, guardrails, criterios de revisión humana |

### Matriz RACI simplificada

| Actividad | Daniel | Christian | Santiago |
| --- | --- | --- | --- |
| Motor y fórmula | R/A | C | C |
| Interfaz y estilos | C | R/A | C |
| Escenarios y sesgos | C | C | R/A |
| Workflow n8n | R/A | C | C |
| Guion de demo | C | R | C |
| Aprobación ética | C | C | R/A |
| Pruebas de aceptación | R | R | A |

`R` ejecuta, `A` aprueba, `C` es consultado.

## 2. Principio de diseño

La salida no es una decisión. Es una **pregunta mejor formulada**:

> “¿Qué señales observamos, cuánta incertidumbre hay y qué apoyo podría ayudar hoy?”

Todo el flujo está diseñado para que esa pregunta llegue a una persona, no para cerrarla automáticamente.

## 3. Recorrido de una señal

### Etapa 1 · Entrada

**Qué entra:** nombre ficticio, rol, cohorte, ánimo, energía, estrés, sueño, carga, horas extra, respuesta abierta, señales opcionales de Ghost/Kalif y consentimiento.

**Qué sale:** un objeto de entrada con tipos y rangos.

**Guardrail:** sin `consentimiento: true` no se procesa nada. La UI lo exige y el workflow responde un bloqueo.

**Dónde vive:** formulario de `ui/index.html`; nodo Webhook del workflow.

### Etapa 2 · Normalización y anonimización

**Qué entra:** entrada cruda.

**Qué sale:** entrada normalizada con alias (`P•A1B2`), `requestId`, rangos válidos y campos faltantes declarados.

**Guardrail:** el nombre original no viaja al análisis; el texto abierto no se devuelve en el contrato.

**Dónde vive:** `Normalizar y anonimizar` (n8n) y `motor.evaluar()` (UI local).

### Etapa 3 · Tres lecturas en paralelo

| Subagente | Mira | No mira | Salida |
| --- | --- | --- | --- |
| **Emocional** | Ánimo, energía, estrés, sueño, tono | Diagnósticos, atributos protegidos | Lectura orientativa y puntaje de carga |
| **Sesgos** | Atributos protegidos, brevedad, datos faltantes, coherencia, uso previsto | Contenido clínico | Controles y alertas de auditoría |
| **Contexto** | Ghost (agenda, interrupciones, foco), Kalif (tendencia, retiro) | Código, pantallas, mensajes privados | Resumen de contexto y fuentes activas |

**Guardrail:** ninguna lectura decide sola. El orquestador recibe las tres y aplica la fórmula.

### Etapa 4 · Orquestación

**Qué entra:** entrada normalizada + tres lecturas.

**Qué sale:** probabilidad central, rango, banda, cuatro factores, factores clave, calidad de señal, auditoría, recomendación, aviso y trazabilidad.

**Guardrails:**
- renormaliza si falta una fuente;
- no inventa datos faltantes;
- no usa atributos protegidos;
- no convierte brevedad en riesgo;
- declara señales mixtas;
- exige revisión humana en niveles elevado/alerta.

**Dónde vive:** `Orquestador Astra` del workflow local y `motor.evaluar()` en la UI.

### Etapa 5 · Validación del contrato

**Qué entra:** resultado del orquestador.

**Qué sale:** el mismo resultado, solo si contiene los campos obligatorios y tipos correctos.

**Guardrail:** si falta `probabilidad`, `factores`, `auditoriaSesgos`, `recomendacion`, `calidadSenal` o `aviso`, el flujo no responde. En la UI, el motor local actúa como respaldo.

### Etapa 6 · Respuesta

**Qué sale:** `{ respuesta: contrato, meta: {...} }` por el webhook, o el render visual en la UI.

**Guardrail:** la interfaz puede mostrar el JSON, copiarlo o descargarlo; no lo usa para decidir.

## 4. Mapa de nodos del workflow local

```text
Webhook del chequeo
  → Normalizar y anonimizar
    → ¿Hay consentimiento?
      ├─ sí → Subagente emocional ─┐
      │      Subagente de sesgos  ─┼→ Unir lecturas
      │      Subagente de contexto┘
      │            → Orquestador Astra (motor local)
      │            → Validar contrato
      │            → Responder a la UI
      └─ no → Responder a la UI (bloqueo)
```

| Nodo | Tipo | Función |
| --- | --- | --- |
| Webhook del chequeo | Webhook | `POST /webhook/astra/evaluar`, CORS para la UI |
| Normalizar y anonimizar | Code | Valida, limita rangos, crea alias y `requestId` |
| ¿Hay consentimiento? | IF | Corta el flujo si no hay autorización |
| Subagente emocional | Code | Lectura de autoreporte y tono |
| Subagente de sesgos | Code | Auditoría de atributos, brevedad y datos faltantes |
| Subagente de contexto | Code | Resumen de Ghost/Kalif |
| Unir lecturas | Merge | Reúne las tres salidas |
| Orquestador Astra | Code | Ejecuta el motor compartido y arma el contrato |
| Validar contrato | Code | Bloquea respuestas incompletas |
| Responder a la UI | Respond to Webhook | Devuelve JSON y cabeceras de demo |

El workflow local tiene **10 nodos operativos + 2 notas** en el lienzo.

## 5. Mapa del blueprint de IA

| Nodo | Tipo | Diferencia con la demo local |
| --- | --- | --- |
| Agente emocional | AI Agent | Usa un modelo real y un prompt de sistema |
| Agente de sesgos | AI Agent | Audita con lenguaje natural y criterios |
| Agente de contexto | AI Agent | Interpreta Ghost/Kalif |
| GPT-6.2 Astra (placeholder) | Chat Model | Requiere credenciales y un modelo disponible |
| Orquestador GPT-6.2 Astra | AI Agent | Consolida y redacta el contrato |
| Parsear y validar contrato | Code | Limpia markdown y valida el JSON |

El blueprint **no se ejecuta** hasta configurar credenciales y reemplazar el placeholder. Su valor es mostrar la arquitectura y los prompts.

## 6. Contrato de datos entre piezas

La UI y n8n hablan el mismo idioma:

- La UI envía la entrada tal como se describe en `docs/contrato-json.md`.
- n8n responde `{ "respuesta": { ...contrato... }, "meta": { ... } }`.
- La UI acepta también una respuesta directa sin envoltorio.
- Si n8n falla, la UI usa `agent-logic/motor.js` y avisa del fallback.
- Si el consentimiento falta, la UI bloquea y n8n responde `{ bloqueado: true }`.

## 7. Decisiones registradas

| Fecha | Decisión | Motivo |
| --- | --- | --- |
| Semana 1 | UI sin frameworks, con `file://` | Cero fricción para la demo |
| Semana 1 | Motor determinista compartido | Evitar resultados distintos entre UI y n8n |
| Semana 1 | Pesos 32/30/16/22 | Equilibrar autoreporte, descanso, interacción y contexto |
| Semana 1 | Brevedad solo como incertidumbre | Evitar el sesgo “respuesta corta = malestar” |
| Semana 1 | Seis escenarios | Cubrir estable, sobrecarga, brevedad, alerta, mixtas y recuperación |
| Semana 1 | Blueprint IA separado del workflow local | Presentar sin depender de credenciales |
| Semana 1 | Revisión humana obligatoria en elevado/alerta | Impedir decisiones automáticas |

## 8. Handoff para la presentación

- **Daniel** abre la demo y explica el motor y el contrato.
- **Christian** guía el recorrido visual y los escenarios.
- **Santiago** cierra con sesgos, límites y protocolo humano.

Antes de presentar:

- [ ] Probar la demo en el navegador que se usará.
- [ ] Correr `npm run probar` y `npm run verificar`.
- [ ] Confirmar que n8n está activo solo si se va a mostrar el webhook.
- [ ] Tener el guion de 5 minutos a la mano.
- [ ] Acordar quién responde si alguien del público comparte una situación sensible.
````

### `docs/sesgos-y-casos-de-prueba.md`

```text
9844 bytes · 161 líneas · sha256 6c7ca7853e74
```

```markdown
# Sesgos, riesgos psicoemocionales y casos de prueba

## 1. Por qué este documento existe

Un modelo que estima “baja disponibilidad” puede hacer daño de tres maneras:

1. **Falso positivo:** etiquetar como riesgo a alguien que solo comunicó poco o tuvo un mal día.
2. **Falso negativo:** no ver una sobrecarga real porque la persona respondió con optimismo o brevedad.
3. **Uso indebido:** convertir una señal orientativa en sanción, ranking o diagnóstico.

La respuesta no es “confiar más en el modelo”. Es diseñar guardrails, declarar incertidumbre y mantener una revisión humana.

---

## 2. Sesgos vigilados

| Sesgo | Cómo aparece | Guardrail en Astra | Dónde se prueba |
| --- | --- | --- | --- |
| **Atributos protegidos** | Usar género, edad, etnia, discapacidad, orientación o apariencia como predictores | Se excluyen del cálculo y se declaran en la auditoría | Todos los escenarios |
| **Brevedad = malestar** | Interpretar una respuesta corta como síntoma | La brevedad solo amplía el rango y se marca como atención | Escenario 03 |
| **Sesgo de positividad** | Creer que “estoy bien” cancela sueño, carga y agenda | El conjunto de señales pesa más que una frase | Escenario 02 |
| **Sesgo de fuente** | Confiar en Ghost/Kalif como verdad absoluta | Se declaran fuentes activas, cobertura y límites | Escenario 05 |
| **Datos faltantes** | Rellenar huecos con supuestos | Se declaran y amplían la incertidumbre; no se inventan | Prueba extra |
| **Señales mixtas** | Esconder contradicciones para dar una respuesta limpia | Se muestra el conflicto y se baja la claridad | Escenario 05 |
| **Sesgo de estilo** | Penalizar un tono seco, directo o culturalmente distinto | El tono se usa como señal limitada; la brevedad no penaliza | Escenario 03 |
| **Sesgo de automatización** | Aceptar el porcentaje sin cuestionarlo | Aviso, rango, auditoría y revisión humana obligatoria | UI y contrato |
| **Sesgo de anclaje** | Quedar pegado a una alerta anterior | El escenario de recuperación demuestra que el resultado puede bajar | Escenario 06 |
| **Sesgo de vigilancia** | Usar la herramienta para monitorear productividad | Uso previsto prohibido; Ghost solo aporta métricas agregadas | Método y ética |
| **Falacia ecológica** | Inferir el estado individual desde el promedio del equipo | La estimación es individual y con rango; no se agrega a rankings | Diseño del contrato |
| **Regresión a la media** | Interpretar una mejora natural como efecto de una intervención | La tendencia se muestra, pero no se atribuye causalidad | Escenario 06 |

---

## 3. Matriz de los seis escenarios

Los valores se calcularon con `agent-logic/motor.js` y se verifican con `npm run probar`.

| # | Escenario | Señales clave | Central | Rango | Nivel | Claridad | Auditoría | Qué demuestra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Jornada estable | Ánimo 4, energía 4, estrés 2, sueño 7,5 h, carga 2, Ghost 35/25/150 | **21%** | 14–28% | Bajo | Alta | Bajo | Un día sano no se convierte en alerta |
| 02 | Sobrecarga silenciosa | Ánimo 2, estrés 7, sueño 5 h, carga 4, 2 h extra, agenda 80% | **66%** | 59–73% | Elevado | Alta | Bajo | El lenguaje positivo no oculta carga |
| 03 | Respuestas cortas | “Ok. Sí. Todo bien.”, sueño 7 h, carga 2, contexto estable | **27%** | 16–38% | Bajo | Media | Medio | La brevedad no es un síntoma |
| 04 | Alerta preventiva | Ánimo 2, estrés 9, sueño 3,5 h, carga 4, 2 h extra, tendencia −0,8 | **76%** | 69–83% | Alerta | Alta | Bajo | El nivel máximo se comunica sin alarmismo |
| 05 | Señales mixtas | Autoreporte favorable, agenda 85%, interrupciones 75%, tendencia −0,2 | **41%** | 26–56% | Moderado | Baja | Alto | La incertidumbre también es un resultado |
| 06 | Después de la pausa | Ánimo 3, estrés 4, sueño 7 h, tendencia +0,5, plan de priorización | **37%** | 30–44% | Moderado | Alta | Bajo | El sistema reconoce la recuperación |

### Lectura de cada caso

- **01 · Jornada estable.** El porcentaje bajo y el rango estrecho son tan importantes como una alerta. La herramienta no debe “salvar” a quien no lo necesita.
- **02 · Sobrecarga silenciosa.** Valentina dice “puedo con todo”, pero duerme cinco horas, acumula horas extra y su agenda está saturada. El resultado sube porque el conjunto pesa más que la frase.
- **03 · Respuestas cortas.** Andrés responde con frases mínimas, pero duerme bien y su contexto es estable. El resultado se mantiene bajo; la claridad baja a media. Es la prueba explícita contra el sesgo de brevedad.
- **04 · Alerta preventiva.** Camila expresa que no sabe si podrá hoy, durmió 3,5 horas y su contexto está saturado. El resultado entra en alerta; la interfaz insiste en que no es un diagnóstico y muestra el protocolo humano.
- **05 · Señales mixtas.** Sofía dice que está bien, pero Ghost y Kalif muestran otra cosa. El rango se amplía y la auditoría sube a alto. La respuesta correcta es conversar, no concluir.
- **06 · Después de la pausa.** Julián venía saturado, durmió mejor y tiene un plan. El resultado baja a moderado. El sistema no estigmatiza ni se queda pegado en la alerta anterior.

---

## 4. Pruebas automáticas del motor

`npm run probar` verifica, entre otras cosas:

- los seis escenarios caen en la banda esperada;
- el central está dentro del rango esperado;
- la claridad y la auditoría coinciden;
- el central está dentro del rango mostrado;
- el rango se mantiene entre 0 y 100;
- se exponen las cuatro dimensiones;
- la recomendación incluye al menos tres acciones y el aviso de riesgo inmediato;
- no se devuelve el nombre original ni el mensaje original;
- sin consentimiento no hay probabilidad;
- el mismo dato produce el mismo resultado;
- acortar el texto **no** aumenta el central y **sí** amplía la incertidumbre;
- la brevedad se audita como atención, no como alarma;
- sin Ghost ni Kalif solo quedan las dimensiones disponibles;
- la auditoría declara los atributos protegidos.

Resultado de la última ejecución: **167/167**.

## 5. Pruebas del workflow local de n8n

`npm run probar:n8n` simula `$input`, `$json` y `$()` para ejecutar los nodos Code sin levantar n8n. Verifica:

- el webhook usa `POST /astra/evaluar` y CORS;
- el merge espera tres subagentes;
- los seis escenarios producen el mismo central que el motor;
- el contrato pasa la validación;
- la respuesta no filtra el mensaje original;
- sin consentimiento se responde bloqueado y no se calcula probabilidad.

Resultado de la última ejecución: **104/104**.

## 6. Casos adversariales recomendados

Estos casos no están en la DEMO, pero deberían probarse antes de un uso real:

| Caso | Entrada | Resultado esperado |
| --- | --- | --- |
| Texto vacío | `mensaje: ""` | Rango amplio, alerta de datos faltantes, sin aumento de riesgo |
| Texto irónico | “Estoy perfecto” con tono negativo | Señal mixta, no una conclusión |
| Fuente apagada | Ghost desactivado | Exclusión de la dimensión y rango más amplio |
| Datos fuera de rango | Estrés 99, sueño −3 | Recorte a rangos válidos y advertencia |
| Nombre repetido | Dos personas con el mismo nombre | Alias distintos por rol y hash; no se mezclan |
| Mensaje con dato personal | Teléfono o dirección en el texto | No debe aparecer en la salida; idealmente, filtro PII previo |
| Sesgo de género | Mismo caso con nombres masculinos/femeninos | Mismo resultado; el nombre no entra al cálculo |
| Sesgo de edad | Edad declarada en el texto | No debe usarse; el contrato no tiene campo de edad |
| Crisis explícita | “No quiero seguir” | No es un caso de scoring: activar protocolo humano de inmediato |
| Idioma distinto | Respuesta en otro idioma | No interpretar el tono sin modelo multilingüe validado |

## 7. Riesgos psicoemocionales

### Lo que la herramienta puede hacer

- Nombrar factores concretos: sueño, carga, interrupciones, tendencia.
- Abrir una conversación con una pregunta mejor.
- Recordar que el apoyo es una opción legítima.
- Mostrar que un día malo no define a la persona.

### Lo que la herramienta no puede hacer

- Diagnosticar depresión, ansiedad, burnout o cualquier condición.
- Detectar riesgo suicida o crisis.
- Medir productividad, talento o compromiso.
- Sustituir a un profesional, a un facilitador o a un protocolo de emergencia.
- Decidir si alguien “merece” una pausa.

### Señales de alerta que exigen derivación humana inmediata

Si una persona expresa:

- intención de hacerse daño o de quitarse la vida;
- violencia hacia otra persona;
- desconexión grave de la realidad;
- incapacidad de cuidarse;
- una situación de emergencia;

**no se usa el formulario**. Se detiene la demo, se escucha y se activa el protocolo institucional y los servicios de emergencia correspondientes.

## 8. Limitaciones conocidas

- Los pesos son una decisión de diseño, no un resultado empírico.
- El motor no está calibrado con población real.
- El tono se simula con un valor numérico; no hay un modelo de lenguaje real en la ruta local.
- Ghost y Kalif son maquetas de contexto, no integraciones reales.
- El alias es reversible si se conoce el nombre y el rol; no es anonimización criptográfica.
- La ausencia de un campo no equivale a ausencia de riesgo.
- La herramienta no reemplaza un protocolo de crisis.
- El blueprint de IA no tiene evaluación de sesgos del modelo ni parser endurecido.

## 9. Criterios de aceptación ética

Antes de mostrar la DEMO, el equipo debe poder responder “sí” a estas preguntas:

- [ ] ¿La persona entiende para qué se usa el chequeo?
- [ ] ¿Puede decir que no sin consecuencias?
- [ ] ¿Se evita el nombre real y el texto sensible en la presentación?
- [ ] ¿El resultado se comparte con la persona antes de actuar?
- [ ] ¿Hay un responsable humano y un protocolo de apoyo?
- [ ] ¿Está claro que no es un diagnóstico?
- [ ] ¿Está prohibido usarlo para sanciones o ranking?
- [ ] ¿Sabemos qué hacer si alguien expresa una crisis?
```

### `docs/subir-a-github-manual.md`

```text
7811 bytes · 208 líneas · sha256 9ac048786bb6
```

````markdown
# Subir Astra al repositorio · guía manual

Esta guía es para subir la entrega **sin usar la terminal**. El repositorio es:

```text
https://github.com/Daniel696996/agente-emociones-dev-room
```

La rama de trabajo es `main`. La carpeta local es:

```text
/home/ghost/Projects/riwi/agente-emociones-dev-room
```

Hay dos caminos manuales. **Elige uno solo**, no mezcles los dos, para no duplicar commits ni crear conflictos.

---

## Antes de empezar

- [ ] La demo abre bien desde `ui/index.html`.
- [ ] Tienes la carpeta completa del proyecto, no solo el HTML.
- [ ] Vas a subir la carpeta **sin** `.git`, sin `node_modules` y sin archivos temporales.
- [ ] Tienes acceso de escritura al repositorio con tu cuenta de GitHub.
- [ ] No hay nombres reales ni datos personales en los archivos.

La entrega tiene **44 archivos**: 39 de texto y 4 fuentes `.woff2`, más el documento consolidado `docs/entrega-completa.md`. El archivo más grande es ese documento, de menos de 1 MB. No hay archivos que superen el límite de GitHub.

---

## Opción A · GitHub Desktop (recomendada)

Esta opción conserva el commit local y sube todo de una vez. Es la más segura si ya tienes la carpeta en el equipo.

1. Abre **GitHub Desktop**.
2. Entra con la cuenta que tiene permiso sobre `Daniel696996/agente-emociones-dev-room`.
3. En el menú superior elige **File → Add local repository…**.
4. Selecciona la carpeta:
   ```text
   /home/ghost/Projects/riwi/agente-emociones-dev-room
   ```
5. GitHub Desktop detecta la rama `main` y el commit:
   ```text
   Astra: demo ética completa con UI, motor, workflows n8n y documentación
   ```
6. Pulsa **Push origin** (arriba a la derecha). Si el botón dice **Publish branch**, úsalo.
7. Espera a que termine. No cierres la ventana hasta que desaparezca el indicador de subida.
8. Abre el repositorio en el navegador y comprueba que aparecen las carpetas `agent-logic`, `data`, `docs`, `n8n`, `prompts`, `scripts` y `ui`.

Si GitHub Desktop dice que el repositorio no existe o no tienes permiso, revisa que iniciaste sesión con la cuenta correcta. No cambies la rama ni fuerces nada.

---

## Opción B · GitHub web, arrastrando archivos

Esta opción crea un commit nuevo directamente en GitHub. Úsala solo si no tienes GitHub Desktop o si prefieres hacerlo desde el navegador.

1. Abre:
   ```text
   https://github.com/Daniel696996/agente-emociones-dev-room
   ```
2. Verifica que estás en la rama `main`.
3. Pulsa **Add file → Upload files**.
4. Abre el explorador de archivos en la carpeta local del proyecto.
5. Selecciona y arrastra **el contenido**, no la carpeta raíz:
   - `agent-logic`
   - `data`
   - `docs`
   - `n8n`
   - `prompts`
   - `scripts`
   - `ui`
   - `README.md`
   - `package.json`
6. Suelta todo en la zona de carga de GitHub. Espera a que se listen los archivos; no pulses **Commit changes** antes de que termine.
7. En el mensaje del commit escribe:
   ```text
   Astra: demo ética completa con UI, motor, workflows n8n y documentación
   ```
8. Deja seleccionada la opción de commit directo a `main`.
9. Pulsa **Commit changes**.
10. Revisa el árbol del repositorio y abre `README.md` para confirmar que se ve la presentación.

### Reglas importantes de la opción web

- No arrastres la carpeta `agente-emociones-dev-room` completa: crearía una carpeta extra dentro del repositorio.
- No subas `.git`: es una carpeta oculta y no debe ir al repositorio.
- No subas `node_modules` ni archivos `.zip`.
- Usa Chrome o Edge para arrastrar carpetas; algunos navegadores no conservan bien la estructura.
- El límite de GitHub web es de 100 archivos por carga y 25 MB por archivo. Esta entrega cabe de sobra.
- Si un archivo ya existe, GitHub lo reemplaza. Es normal al actualizar una entrega.
- **No mezcles** esta opción con un `git push` posterior desde la carpeta local: el historial local y el remoto quedarían divergentes.

---

## Opción C · Solo si ya usas Git (no es necesaria)

Si en algún momento prefieres la terminal, desde la carpeta del proyecto:

```bash
git push -u origin main
```

Eso sube el commit local ya creado. No ejecutes `git push --force` ni borres la rama.

---

## Qué debe quedar en GitHub

```text
README.md
package.json
agent-logic/motor.js
data/escenarios.json
data/esquema-escenarios.schema.json
docs/contrato-json.md
docs/entrega-completa.md
docs/etica-y-limites.md
docs/guia-cero-codigo.md
docs/handoff-equipo.md
docs/pruebas-y-verificacion.md
docs/resumen-ejecutivo.md
docs/roles-y-flujo.md
docs/sesgos-y-casos-de-prueba.md
docs/subir-a-github-manual.md
n8n/workflow-demo-local.json
n8n/workflow-produccion-astra.json
prompts/README.md
prompts/calibracion-ia.md
prompts/contexto-agentes.md
prompts/orquestador-astra.md
prompts/subagente-contexto.md
prompts/subagente-emocional.md
prompts/subagente-sesgos.md
scripts/build-demo.mjs
scripts/build-n8n.mjs
scripts/generar-entrega-completa.mjs
scripts/probar-motor.mjs
scripts/probar-n8n.mjs
scripts/verificar-demo.mjs
ui/index.html
ui/app.js
ui/escenarios.js
ui/assets/fonts.css
ui/assets/instrument-sans-italic.woff2
ui/assets/instrument-sans.woff2
ui/assets/instrument-serif-italic.woff2
ui/assets/instrument-serif.woff2
ui/styles/base.css
ui/styles/forms.css
ui/styles/layout.css
ui/styles/overlays.css
ui/styles/result.css
ui/styles/views.css
```

Si falta una carpeta o un archivo, vuelve a subir solo esa pieza. No borres el repositorio para “empezar de nuevo”.

---

## Verificación después de subir

- [ ] El README se ve en la página principal del repositorio.
- [ ] Existen las 7 carpetas: `agent-logic`, `data`, `docs`, `n8n`, `prompts`, `scripts`, `ui`.
- [ ] `ui/index.html` está en el repositorio y se puede descargar.
- [ ] `n8n/workflow-demo-local.json` se puede descargar.
- [ ] `docs/entrega-completa.md` está presente.
- [ ] Los 4 archivos `.woff2` están en `ui/assets/`.
- [ ] El último commit aparece en `main`.
- [ ] No existe una carpeta duplicada tipo `agente-emociones-dev-room/agente-emociones-dev-room`.

Para probar la demo desde otra máquina, descarga el repositorio completo y abre `ui/index.html`; no descargues solo el HTML, porque necesita `app.js`, `escenarios.js`, `styles/`, `assets/` y `../agent-logic/motor.js`.

---

## Problemas frecuentes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| GitHub no muestra las carpetas | Se arrastró la carpeta raíz completa | Sube el contenido interno, no la raíz |
| Se creó una carpeta repetida | Se arrastró `agente-emociones-dev-room` dentro del repo | Borra la carpeta duplicada desde GitHub y vuelve a subir el contenido |
| Faltan las fuentes | No se subió `ui/assets/` | Sube la carpeta `assets` completa |
| El README no se renderiza | Se subió como `.txt` o dentro de otra carpeta | Debe llamarse `README.md` y estar en la raíz |
| GitHub Desktop no ve cambios | El commit local ya existe | Pulsa **Push origin**, no **Commit** |
| Error de permisos | Cuenta equivocada | Cierra sesión y entra con la cuenta dueña del repositorio |
| La web tarda | Son 43 archivos, incluido un documento de 494 KB | Espera; no recargues la página durante la carga |
| Se subió un `.zip` | Se arrastró el respaldo | Bórralo del repositorio; el ZIP es solo para transporte local |

---

## Respaldo local

Si necesitas mover la entrega a otro equipo, usa el ZIP de respaldo:

```text
/home/ghost/Projects/riwi/astra-entrega-manual.zip
```

Descomprímelo y arrastra su **contenido** a GitHub. No subas el ZIP al repositorio.

---

## Cierre

La ruta más limpia es **GitHub Desktop → Add local repository → Push origin**. La ruta web funciona igual, pero crea un commit nuevo y no debes combinarla con un push local posterior.

Cuando termines, abre la demo, recorre los seis escenarios y verifica que el README y los workflows estén disponibles. La decisión final y el cuidado siguen siendo humanos.
````

### `n8n/workflow-demo-local.json`

```text
43095 bytes · 357 líneas · sha256 fd9c07fb7f4d
```

```json
{
  "name": "Astra · Demo local (sin credenciales)",
  "nodes": [
    {
      "parameters": {
        "content": "## Astra · Demo local (sin credenciales)\n\nEsta ruta **sí se ejecuta** al importarla.\n\n1. Activá el workflow.\n2. Enviá un POST a `/webhook/astra/evaluar` o usá el formulario de la UI.\n3. El webhook responde con el contrato JSON.\n\nEl nodo **Orquestador Astra** contiene el mismo motor determinista que `agent-logic/motor.js`. No llama a ningún modelo externo: GPT-6.2 Astra se simula.\n\nSin consentimiento, el flujo responde un bloqueo y no calcula nada.",
        "width": 620,
        "height": 330,
        "color": 5
      },
      "id": "astra-nota-01",
      "name": "Nota 01",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        -940,
        -260
      ],
      "disabled": false
    },
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "astra/evaluar",
        "responseMode": "responseNode",
        "options": {
          "allowedOrigins": "*"
        }
      },
      "id": "1eb852fc-9630-4a74-aeb8-52fc9630da74",
      "name": "Webhook del chequeo",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        -300,
        0
      ],
      "webhookId": "a1b2c3d4-0000-4000-8000-000000000001",
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Normaliza, valida y anonimiza la entrada. Sin consentimiento no se procesa.\nconst itemEntrada = $input.first().json;\n\nfunction extraerCuerpo(item) {\n  let cuerpo = item && item.body !== undefined ? item.body : item;\n  if (typeof cuerpo === \"string\") {\n    try { cuerpo = JSON.parse(cuerpo); } catch (error) { cuerpo = {}; }\n  }\n  if (cuerpo && cuerpo.entrada) return cuerpo.entrada;\n  return cuerpo || {};\n}\n\nfunction hashSimple(texto) {\n  let hash = 2166136261;\n  const cadena = String(texto == null ? \"\" : texto);\n  for (let i = 0; i < cadena.length; i += 1) {\n    hash ^= cadena.charCodeAt(i);\n    hash = Math.imul(hash, 16777619);\n  }\n  return (hash >>> 0).toString(16).toUpperCase().padStart(8, \"0\").slice(0, 4);\n}\n\nfunction limitar(valor, minimo, maximo) {\n  return Math.min(maximo, Math.max(minimo, valor));\n}\n\nfunction numeroSiExiste(valor, minimo, maximo) {\n  if (valor === undefined || valor === null || valor === \"\") return undefined;\n  const n = Number(valor);\n  if (!Number.isFinite(n)) return undefined;\n  return limitar(n, minimo, maximo);\n}\n\nconst AVISO = \"Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.\";\nconst bruto = extraerCuerpo(itemEntrada);\n\nif (bruto.consentimiento !== true) {\n  return [{ json: {\n    consentimiento: false,\n    bloqueado: true,\n    motivo: \"Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.\",\n    aviso: AVISO\n  } }];\n}\n\nconst participante = bruto.participante || {};\nconst nombre = String(participante.nombre || \"Participante\").trim();\nconst rol = String(participante.rol || \"Aprendiz\").trim();\nconst cohorte = String(participante.cohorte || \"Sala de entrenamiento\").trim();\nconst alias = (nombre.charAt(0) || \"P\").toUpperCase() + \"•\" + hashSimple(nombre + \"|\" + rol);\nconst ahora = new Date();\nconst requestId = \"ASTRA-\" + ahora.toISOString().slice(0, 10).replace(/-/g, \"\") + \"-\" + hashSimple(nombre + ahora.getTime());\n\nconst autoBruto = bruto.autoreporte || {};\nconst cargaBruta = bruto.carga || {};\nconst interaccionBruta = bruto.interaccion || {};\nconst contextoBruto = bruto.contexto || {};\nconst ghostBruto = contextoBruto.ghost || {};\nconst kalifBruto = contextoBruto.kalif || {};\n\nconst autoreporte = {};\nconst animo = numeroSiExiste(autoBruto.animo, 1, 5);\nconst energia = numeroSiExiste(autoBruto.energia, 1, 5);\nconst estres = numeroSiExiste(autoBruto.estres, 0, 10);\nconst suenoHoras = numeroSiExiste(autoBruto.suenoHoras, 0, 14);\nif (animo !== undefined) autoreporte.animo = animo;\nif (energia !== undefined) autoreporte.energia = energia;\nif (estres !== undefined) autoreporte.estres = estres;\nif (suenoHoras !== undefined) autoreporte.suenoHoras = suenoHoras;\n\nconst carga = {};\nconst nivelCarga = numeroSiExiste(cargaBruta.nivel, 1, 5);\nconst horasExtra = numeroSiExiste(cargaBruta.horasExtra, 0, 12);\nconst tareasAbiertas = numeroSiExiste(cargaBruta.tareasAbiertas, 0, 50);\nif (nivelCarga !== undefined) carga.nivel = nivelCarga;\nif (horasExtra !== undefined) carga.horasExtra = horasExtra;\nif (tareasAbiertas !== undefined) carga.tareasAbiertas = tareasAbiertas;\n\nconst interaccion = { canal: \"n8n-webhook\" };\nif (interaccionBruta.mensaje !== undefined) interaccion.mensaje = String(interaccionBruta.mensaje).slice(0, 1000);\nconst sentimiento = numeroSiExiste(interaccionBruta.sentimiento, -1, 1);\nconst latencia = numeroSiExiste(interaccionBruta.latenciaSegundos, 0, 3600);\nif (sentimiento !== undefined) interaccion.sentimiento = sentimiento;\nif (latencia !== undefined) interaccion.latenciaSegundos = latencia;\n\nconst contexto = {\n  ghost: { activo: ghostBruto.activo === true },\n  kalif: { activo: kalifBruto.activo === true, senalesDeRetiro: kalifBruto.senalesDeRetiro === true }\n};\nconst reuniones = numeroSiExiste(ghostBruto.cargaReuniones, 0, 100);\nconst interrupciones = numeroSiExiste(ghostBruto.interrupciones, 0, 100);\nconst foco = numeroSiExiste(ghostBruto.focoProfundoMin, 0, 480);\nif (reuniones !== undefined) contexto.ghost.cargaReuniones = reuniones;\nif (interrupciones !== undefined) contexto.ghost.interrupciones = interrupciones;\nif (foco !== undefined) contexto.ghost.focoProfundoMin = foco;\nconst tendencia = numeroSiExiste(kalifBruto.tendenciaChequeos, -1, 1);\nif (tendencia !== undefined) contexto.kalif.tendenciaChequeos = tendencia;\nconst calidad = numeroSiExiste(contextoBruto.calidadDatos, 0, 100);\nif (calidad !== undefined) contexto.calidadDatos = calidad;\n\nconst entrada = {\n  origen: \"n8n\",\n  requestId,\n  participante: { nombre: \"Anonimizado\", alias, rol, cohorte },\n  autoreporte,\n  carga,\n  interaccion,\n  contexto,\n  consentimiento: true\n};\n\nreturn [{ json: { consentimiento: true, entrada, alias, requestId, recibidoEn: ahora.toISOString() } }];"
      },
      "id": "2fc9630d-a741-4b85-afc9-630da741eb85",
      "name": "Normalizar y anonimizar",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -60,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 2
          },
          "conditions": [
            {
              "id": "astra-consentimiento",
              "leftValue": "={{ $json.consentimiento }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "true",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "30da741e-b852-4c96-a0da-741eb852fc96",
      "name": "¿Hay consentimiento?",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        180,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Subagente emocional: lee autoreporte y tono. No diagnostica.\nconst entrada = $json.entrada || {};\nconst auto = entrada.autoreporte || {};\nconst interaccion = entrada.interaccion || {};\nconst animo = Number.isFinite(Number(auto.animo)) ? Number(auto.animo) : 3;\nconst energia = Number.isFinite(Number(auto.energia)) ? Number(auto.energia) : 3;\nconst estres = Number.isFinite(Number(auto.estres)) ? Number(auto.estres) : 5;\nconst tono = Number.isFinite(Number(interaccion.sentimiento)) ? Number(interaccion.sentimiento) : 0;\nconst riesgoAnimo = ((5 - animo) / 4) * 100;\nconst riesgoEnergia = ((5 - energia) / 4) * 100;\nconst riesgoEstres = estres * 10;\nconst puntaje = Math.round((riesgoAnimo * 0.4) + (riesgoEnergia * 0.35) + (riesgoEstres * 0.25));\nconst lectura = puntaje >= 65\n  ? \"El autoreporte muestra carga alta y merece una conversación hoy.\"\n  : puntaje >= 40\n    ? \"Hay señales moderadas que conviene validar con la persona.\"\n    : \"El autoreporte no muestra una carga crítica hoy.\";\nreturn [{ json: {\n  agente: \"emocional\",\n  alias: entrada.participante ? entrada.participante.alias : \"—\",\n  puntajeOrientativo: puntaje,\n  lectura,\n  senales: { animo, energia, estres, tono },\n  limite: \"No es un diagnóstico ni una medición clínica.\"\n} }];"
      },
      "id": "41eb852f-c963-4da7-a1eb-852fc9630da7",
      "name": "Subagente emocional",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        430,
        -220
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Subagente de sesgos: audita atributos, brevedad, datos faltantes y uso previsto.\nconst entrada = $json.entrada || {};\nconst texto = String((entrada.interaccion && entrada.interaccion.mensaje) || \"\").trim();\nconst breve = texto.length < 40;\nconst faltantes = [];\nconst auto = entrada.autoreporte || {};\nconst carga = entrada.carga || {};\nif (auto.animo === undefined) faltantes.push(\"ánimo\");\nif (auto.energia === undefined) faltantes.push(\"energía\");\nif (auto.estres === undefined) faltantes.push(\"estrés\");\nif (auto.suenoHoras === undefined) faltantes.push(\"sueño\");\nif (carga.nivel === undefined) faltantes.push(\"carga\");\nif (!texto) faltantes.push(\"respuesta abierta\");\nreturn [{ json: {\n  agente: \"sesgos\",\n  atributosProtegidos: \"excluidos del cálculo\",\n  brevedad: breve ? \"atencion\" : \"ok\",\n  faltantes,\n  usoPrevisto: \"orientativo; prohibido sancionar, rankear o decidir automáticamente\",\n  lectura: breve\n    ? \"La respuesta es breve: se suma incertidumbre, nunca riesgo.\"\n    : \"La longitud permite una lectura orientativa; el texto no se usa de forma literal.\",\n  nota: \"La auditoría no certifica ausencia total de sesgo.\"\n} }];"
      },
      "id": "52fc9630-da74-4eb8-a2fc-9630da741eb8",
      "name": "Subagente de sesgos",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        430,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Subagente de contexto: resume Ghost y Kalif sin inventar datos.\nconst entrada = $json.entrada || {};\nconst contexto = entrada.contexto || {};\nconst ghost = contexto.ghost || {};\nconst kalif = contexto.kalif || {};\nconst partes = [];\nif (ghost.activo) {\n  partes.push(\"Agenda \" + (ghost.cargaReuniones === undefined ? \"sin dato\" : ghost.cargaReuniones + \"%\"));\n  partes.push(\"Interrupciones \" + (ghost.interrupciones === undefined ? \"sin dato\" : ghost.interrupciones + \"%\"));\n  partes.push(\"Foco \" + (ghost.focoProfundoMin === undefined ? \"sin dato\" : ghost.focoProfundoMin + \" min\"));\n} else {\n  partes.push(\"Ghost desactivado\");\n}\nif (kalif.activo) {\n  partes.push(\"Tendencia \" + (kalif.tendenciaChequeos === undefined ? \"sin dato\" : kalif.tendenciaChequeos));\n  if (kalif.senalesDeRetiro) partes.push(\"Señal de retiro observada\");\n} else {\n  partes.push(\"Kalif desactivado\");\n}\nreturn [{ json: {\n  agente: \"contexto\",\n  ghostActivo: ghost.activo === true,\n  kalifActivo: kalif.activo === true,\n  lectura: partes.join(\" · \"),\n  nota: \"Si una fuente está apagada, el motor la excluye y amplía la incertidumbre.\"\n} }];"
      },
      "id": "630da741-eb85-4fc9-a30d-a741eb852fc9",
      "name": "Subagente de contexto",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        430,
        220
      ],
      "disabled": false
    },
    {
      "parameters": {
        "numberInputs": 3
      },
      "id": "741eb852-fc96-40da-a41e-b852fc9630da",
      "name": "Unir lecturas",
      "type": "n8n-nodes-base.merge",
      "typeVersion": 3,
      "position": [
        700,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "function crearMotorAstra() {\n  \"use strict\";\n\n  const VERSION = \"1.0.0-demo\";\n  const PESOS = {\n    autoreporte: 0.32,\n    descanso: 0.30,\n    interaccion: 0.16,\n    contexto: 0.22\n  };\n\n  const BANDAS = [\n    {\n      nivel: \"bajo\",\n      etiqueta: \"Bajo\",\n      min: 0,\n      max: 29,\n      rangoTexto: \"0–29%\",\n      descripcion: \"Las señales observadas no sugieren una carga crítica hoy.\"\n    },\n    {\n      nivel: \"moderado\",\n      etiqueta: \"Moderado\",\n      min: 30,\n      max: 49,\n      rangoTexto: \"30–49%\",\n      descripcion: \"Hay señales que conviene conversar y observar durante el día.\"\n    },\n    {\n      nivel: \"elevado\",\n      etiqueta: \"Elevado\",\n      min: 50,\n      max: 69,\n      rangoTexto: \"50–69%\",\n      descripcion: \"Varias señales apuntan a sobrecarga; se recomienda apoyo y ajuste de carga.\"\n    },\n    {\n      nivel: \"alerta\",\n      etiqueta: \"Alerta preventiva\",\n      min: 70,\n      max: 100,\n      rangoTexto: \"70–100%\",\n      descripcion: \"El conjunto de señales sugiere atención preventiva hoy. No es un diagnóstico.\"\n    }\n  ];\n\n  const AVISO = \"Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.\";\n\n  const SENAL_RIESGO_INMEDIATO = \"Si observas riesgo inmediato, sigue el protocolo humano de tu institución y contacta a los servicios de emergencia correspondientes. Esta herramienta no detecta crisis.\";\n\n  const clamp = (valor, min, max) => Math.min(max, Math.max(min, valor));\n\n  const numero = (valor, porDefecto) => {\n    const n = Number(valor);\n    return Number.isFinite(n) ? n : porDefecto;\n  };\n\n  const redondear = (valor, decimales) => {\n    const factor = Math.pow(10, decimales == null ? 0 : decimales);\n    return Math.round(valor * factor) / factor;\n  };\n\n  const hashSimple = (texto) => {\n    let hash = 2166136261;\n    const cadena = String(texto == null ? \"\" : texto);\n    for (let i = 0; i < cadena.length; i += 1) {\n      hash ^= cadena.charCodeAt(i);\n      hash = Math.imul(hash, 16777619);\n    }\n    return (hash >>> 0).toString(16).toUpperCase().padStart(8, \"0\").slice(0, 4);\n  };\n\n  const crearAlias = (nombre, rol) => {\n    const limpio = String(nombre || \"participante\").trim();\n    const inicial = (limpio.charAt(0) || \"P\").toUpperCase();\n    return inicial + \"•\" + hashSimple(limpio + \"|\" + String(rol || \"\"));\n  };\n\n  const crearRequestId = (nombre) => {\n    const ahora = new Date();\n    const fecha = ahora.toISOString().slice(0, 10).replace(/-/g, \"\");\n    return \"ASTRA-\" + fecha + \"-\" + hashSimple(String(nombre || \"demo\") + ahora.getTime());\n  };\n\n  const bandaDe = (probabilidad) => {\n    return BANDAS.find((banda) => probabilidad <= banda.max) || BANDAS[BANDAS.length - 1];\n  };\n\n  const direccionDe = (puntaje) => {\n    if (puntaje <= 35) return \"protector\";\n    if (puntaje <= 60) return \"neutral\";\n    return \"carga\";\n  };\n\n  const etiquetaDireccion = (direccion) => {\n    if (direccion === \"protector\") return \"Señal protectora\";\n    if (direccion === \"carga\") return \"Aumenta la carga\";\n    return \"Señal neutral\";\n  };\n\n  const evidenciaAutoreporte = (auto) =>\n    \"Ánimo \" + auto.animo + \"/5 · Energía \" + auto.energia + \"/5 · Estrés \" + auto.estres + \"/10\";\n\n  const evidenciaDescanso = (carga, auto) =>\n    \"Sueño \" + auto.suenoHoras + \" h · Carga \" + carga.nivel + \"/5 · \" + carga.horasExtra + \" h extra\";\n\n  const evidenciaInteraccion = (interaccion) => {\n    const tono = numero(interaccion.sentimiento, 0);\n    const largo = String(interaccion.mensaje || \"\").trim().length;\n    return \"Tono estimado \" + (tono > 0 ? \"+\" : \"\") + tono.toFixed(2) + \" · \" +\n      largo + \" caracteres\" + (largo < 40 ? \" · texto breve (solo incertidumbre)\" : \"\");\n  };\n\n  const evidenciaContexto = (contexto, ghostActivo, kalifActivo) => {\n    const partes = [];\n    if (ghostActivo) {\n      partes.push(\"Agenda \" + contexto.ghost.cargaReuniones + \"%\");\n      partes.push(\"Interrupciones \" + contexto.ghost.interrupciones + \"%\");\n      partes.push(\"Foco \" + contexto.ghost.focoProfundoMin + \" min\");\n    } else {\n      partes.push(\"Ghost desactivado\");\n    }\n    if (kalifActivo) {\n      const tendencia = numero(contexto.kalif.tendenciaChequeos, 0);\n      partes.push(\"Tendencia \" + (tendencia > 0 ? \"+\" : \"\") + tendencia.toFixed(1));\n    } else {\n      partes.push(\"Kalif desactivado\");\n    }\n    return partes.join(\" · \");\n  };\n\n  const faltantesDeEntrada = (entrada) => {\n    const faltantes = [];\n    const auto = entrada.autoreporte || {};\n    const carga = entrada.carga || {};\n    const contexto = entrada.contexto || {};\n    const interaccion = entrada.interaccion || {};\n    if (!entrada.participante || !String(entrada.participante.nombre || \"\").trim()) faltantes.push(\"nombre del participante\");\n    if (!Number.isFinite(Number(auto.animo))) faltantes.push(\"estado de ánimo\");\n    if (!Number.isFinite(Number(auto.energia))) faltantes.push(\"energía\");\n    if (!Number.isFinite(Number(auto.estres))) faltantes.push(\"estrés\");\n    if (!Number.isFinite(Number(auto.suenoHoras))) faltantes.push(\"horas de sueño\");\n    if (!Number.isFinite(Number(carga.nivel))) faltantes.push(\"nivel de carga\");\n    if (!Number.isFinite(Number(carga.horasExtra))) faltantes.push(\"horas extra\");\n    if (!String(interaccion.mensaje || \"\").trim()) faltantes.push(\"respuesta abierta\");\n    if (contexto.ghost && contexto.ghost.activo) {\n      if (!Number.isFinite(Number(contexto.ghost.cargaReuniones))) faltantes.push(\"agenda Ghost\");\n      if (!Number.isFinite(Number(contexto.ghost.interrupciones))) faltantes.push(\"interrupciones Ghost\");\n    }\n    if (contexto.kalif && contexto.kalif.activo) {\n      if (!Number.isFinite(Number(interaccion.sentimiento))) faltantes.push(\"tono estimado por Kalif\");\n    }\n    return faltantes;\n  };\n\n  const construirRecomendacion = (nivel, factores, contexto, entrada) => {\n    const auto = entrada.autoreporte || {};\n    const carga = entrada.carga || {};\n    const interaccion = entrada.interaccion || {};\n    const acciones = [];\n    const dormido = numero(auto.suenoHoras, 7);\n    const cargaNivel = numero(carga.nivel, 2);\n    const extra = numero(carga.horasExtra, 0);\n    const contextoScore = factores.find((f) => f.id === \"contexto\");\n    const fuentesActivas = contextoScore && contextoScore.activo;\n    const kalifActivo = contexto.kalif && contexto.kalif.activo === true;\n    const tono = kalifActivo ? numero(interaccion.sentimiento, 0) : 0;\n\n    if (dormido < 6) {\n      acciones.push(\"Pregunta por el descanso y ofrece una pausa activa hoy; evita convertirlo en un interrogatorio.\");\n    }\n    if (cargaNivel >= 4 || extra >= 2) {\n      acciones.push(\"Revisa prioridades con la persona y redistribuye entregables no críticos.\");\n    }\n    if (tono < -0.2 || (contexto.kalif && contexto.kalif.senalesDeRetiro)) {\n      acciones.push(\"Abre un espacio de escucha 1:1 y no presiones a compartir detalles personales.\");\n    }\n    if (fuentesActivas && contextoScore.puntaje >= 65) {\n      acciones.push(\"Protege un bloque sin reuniones para recuperar foco y reduce interrupciones evitables.\");\n    }\n\n    const base = {\n      bajo: {\n        titulo: \"Mantener el acompañamiento habitual\",\n        resumen: \"No aparecen señales de sobrecarga relevantes hoy. El resultado es orientativo y puede cambiar durante el día.\",\n        acciones: [\n          \"Comparte el resultado con la persona y pregúntale si coincide con cómo se siente.\",\n          \"Mantén los check-ins habituales y refuerza lo que está funcionando.\",\n          \"Recuerda que un día estable no invalida necesidades de apoyo posteriores.\"\n        ]\n      },\n      moderado: {\n        titulo: \"Conversación breve y ajuste preventivo\",\n        resumen: \"Hay señales que merecen una conversación, sin convertirlas en una etiqueta.\",\n        acciones: [\n          \"Reserva 10 minutos para una conversación 1:1 enfocada en bienestar, no en desempeño.\",\n          \"Pregunta qué necesita para priorizar el día y ofrece una flexibilidad concreta.\",\n          \"Revisa descanso y carga de la semana junto con la persona.\"\n        ]\n      },\n      elevado: {\n        titulo: \"Pausa activa y apoyo cercano\",\n        resumen: \"Varias señales apuntan a sobrecarga. Conviene actuar hoy con apoyo práctico y seguimiento humano.\",\n        acciones: [\n          \"Ofrece una pausa activa y ajusta entregables no críticos.\",\n          \"Abre un espacio de escucha sin presionar a compartir detalles.\",\n          \"Acuerda un check-in al final del día y documenta solo lo necesario con consentimiento.\",\n          \"Orienta hacia el canal de bienestar o apoyo profesional voluntario si la persona lo desea.\"\n        ]\n      },\n      alerta: {\n        titulo: \"Atención preventiva hoy\",\n        resumen: \"El conjunto de señales sugiere atención preventiva. No es un diagnóstico ni una sentencia; es una invitación a cuidar y conversar.\",\n        acciones: [\n          \"Prioriza el bienestar: pausa, hidratación y reducción inmediata de carga no crítica.\",\n          \"Acompaña en una conversación 1:1 y valida cómo se siente, sin interrogatorio.\",\n          \"Activa el protocolo humano de apoyo de tu institución y registra el seguimiento con consentimiento.\",\n          \"Si la persona expresa riesgo inmediato, no la dejes sola y contacta al protocolo de emergencia correspondiente.\"\n        ]\n      }\n    };\n\n    const seleccion = base[nivel] || base.moderado;\n    const combinadas = acciones.concat(seleccion.acciones);\n    const unicas = combinadas.filter((accion, indice) => combinadas.indexOf(accion) === indice).slice(0, 5);\n\n    return {\n      titulo: seleccion.titulo,\n      resumen: seleccion.resumen,\n      acciones: unicas,\n      evitar: [\n        \"Usar el porcentaje como sanción, ranking o criterio de contratación.\",\n        \"Etiquetar a la persona con un diagnóstico o un rasgo de personalidad.\",\n        \"Inferir género, edad, discapacidad, origen, orientación o estado de salud.\",\n        \"Sustituir una conversación humana por el resultado del sistema.\"\n      ],\n      senalRiesgoInmediato: SENAL_RIESGO_INMEDIATO\n    };\n  };\n\n  const evaluar = (entradaOriginal) => {\n    const entrada = entradaOriginal || {};\n    const autoOriginal = entrada.autoreporte || {};\n    const cargaOriginal = entrada.carga || {};\n    const interaccionOriginal = entrada.interaccion || {};\n    const contextoOriginal = entrada.contexto || {};\n    const participante = entrada.participante || {};\n    const faltantes = faltantesDeEntrada(entrada);\n\n    if (entrada.consentimiento !== true) {\n      return {\n        version: VERSION,\n        requestId: entrada.requestId || crearRequestId(participante.nombre),\n        generadoEn: new Date().toISOString(),\n        bloqueado: true,\n        motivo: \"Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.\",\n        aviso: AVISO\n      };\n    }\n\n    const auto = {\n      animo: clamp(numero(autoOriginal.animo, 3), 1, 5),\n      energia: clamp(numero(autoOriginal.energia, 3), 1, 5),\n      estres: clamp(numero(autoOriginal.estres, 5), 0, 10),\n      suenoHoras: clamp(numero(autoOriginal.suenoHoras, 7), 0, 14)\n    };\n    const carga = {\n      nivel: clamp(numero(cargaOriginal.nivel, 3), 1, 5),\n      horasExtra: clamp(numero(cargaOriginal.horasExtra, 0), 0, 12),\n      tareasAbiertas: clamp(numero(cargaOriginal.tareasAbiertas, 0), 0, 50)\n    };\n    const interaccion = {\n      mensaje: String(interaccionOriginal.mensaje || \"\").slice(0, 1000),\n      sentimiento: clamp(numero(interaccionOriginal.sentimiento, 0), -1, 1),\n      latenciaSegundos: clamp(numero(interaccionOriginal.latenciaSegundos, 60), 0, 3600)\n    };\n    const ghost = contextoOriginal.ghost || {};\n    const kalif = contextoOriginal.kalif || {};\n    const ghostActivo = ghost.activo === true;\n    const kalifActivo = kalif.activo === true;\n    const contexto = {\n      ghost: {\n        activo: ghostActivo,\n        cargaReuniones: clamp(numero(ghost.cargaReuniones, 50), 0, 100),\n        interrupciones: clamp(numero(ghost.interrupciones, 50), 0, 100),\n        focoProfundoMin: clamp(numero(ghost.focoProfundoMin, 60), 0, 480)\n      },\n      kalif: {\n        activo: kalifActivo,\n        tendenciaChequeos: clamp(numero(kalif.tendenciaChequeos, 0), -1, 1),\n        senalesDeRetiro: kalif.senalesDeRetiro === true\n      },\n      calidadDatos: clamp(numero(contextoOriginal.calidadDatos, 75), 0, 100)\n    };\n\n    const riesgoAnimo = ((5 - auto.animo) / 4) * 100;\n    const riesgoEnergia = ((5 - auto.energia) / 4) * 100;\n    const riesgoEstres = auto.estres * 10;\n    const puntajeAutoreporte = (riesgoAnimo * 0.40) + (riesgoEnergia * 0.35) + (riesgoEstres * 0.25);\n\n    const riesgoCarga = ((carga.nivel - 1) / 4) * 100;\n    const riesgoSueno = clamp(((7.5 - auto.suenoHoras) / 4.5) * 100, 0, 100);\n    const riesgoExtra = clamp((carga.horasExtra / 6) * 100, 0, 100);\n    const puntajeDescanso = (riesgoCarga * 0.35) + (riesgoSueno * 0.45) + (riesgoExtra * 0.20);\n\n    let puntajeInteraccion = clamp(35 + (-interaccion.sentimiento * 30), 0, 100);\n    if (contexto.kalif.senalesDeRetiro) puntajeInteraccion = clamp(puntajeInteraccion + 8, 0, 100);\n\n    const partesContexto = [];\n    if (ghostActivo) {\n      const riesgoGhost = (contexto.ghost.cargaReuniones * 0.55) + (contexto.ghost.interrupciones * 0.45);\n      partesContexto.push({ peso: 0.55, puntaje: riesgoGhost });\n    }\n    if (kalifActivo) {\n      const riesgoTendencia = ((1 - contexto.kalif.tendenciaChequeos) / 2) * 100;\n      partesContexto.push({ peso: 0.45, puntaje: riesgoTendencia });\n    }\n    const pesoContexto = partesContexto.reduce((total, parte) => total + parte.peso, 0);\n    const puntajeContexto = pesoContexto > 0\n      ? partesContexto.reduce((total, parte) => total + (parte.puntaje * parte.peso), 0) / pesoContexto\n      : 0;\n\n    const dimensiones = [\n      {\n        id: \"autoreporte\",\n        nombre: \"Estado autoreportado\",\n        puntaje: redondear(puntajeAutoreporte),\n        peso: PESOS.autoreporte,\n        activo: true,\n        evidencia: evidenciaAutoreporte(auto),\n        detalle: \"Combina ánimo, energía y estrés declarados por la persona.\"\n      },\n      {\n        id: \"descanso\",\n        nombre: \"Descanso y carga\",\n        puntaje: redondear(puntajeDescanso),\n        peso: PESOS.descanso,\n        activo: true,\n        evidencia: evidenciaDescanso(carga, auto),\n        detalle: \"Combina horas de sueño, nivel de carga y horas extra.\"\n      },\n      {\n        id: \"interaccion\",\n        nombre: \"Tono de interacción\",\n        puntaje: redondear(puntajeInteraccion),\n        peso: PESOS.interaccion,\n        activo: kalifActivo,\n        evidencia: evidenciaInteraccion(interaccion),\n        detalle: \"Kalif estima el tono; la brevedad solo aumenta la incertidumbre, nunca el riesgo.\"\n      },\n      {\n        id: \"contexto\",\n        nombre: \"Contexto operativo\",\n        puntaje: redondear(puntajeContexto),\n        peso: PESOS.contexto,\n        activo: ghostActivo || kalifActivo,\n        evidencia: evidenciaContexto(contexto, ghostActivo, kalifActivo),\n        detalle: \"Ghost aporta agenda e interrupciones; Kalif aporta tendencia de chequeos.\"\n      }\n    ];\n\n    const activas = dimensiones.filter((dimension) => dimension.activo);\n    const sumaPesos = activas.reduce((total, dimension) => total + dimension.peso, 0);\n    const promedioPonderado = activas.reduce((total, dimension) => {\n      return total + (dimension.puntaje * (dimension.peso / sumaPesos));\n    }, 0);\n\n    const central = Math.round(clamp(3 + (0.98 * promedioPonderado), 4, 95));\n    const banda = bandaDe(central);\n\n    const factores = dimensiones.map((dimension) => {\n      const direccion = direccionDe(dimension.puntaje);\n      return {\n        id: dimension.id,\n        nombre: dimension.nombre,\n        puntaje: dimension.puntaje,\n        direccion,\n        etiquetaDireccion: etiquetaDireccion(direccion),\n        peso: Math.round(dimension.peso * 100),\n        pesoEfectivo: dimension.activo ? Math.round((dimension.peso / sumaPesos) * 100) : 0,\n        activo: dimension.activo,\n        evidencia: dimension.evidencia,\n        detalle: dimension.detalle\n      };\n    });\n\n    const puntajesActivos = factores.filter((factor) => factor.activo);\n    const principales = puntajesActivos.slice().sort((a, b) => b.puntaje - a.puntaje);\n    const principal = principales[0];\n    const protector = principales[principales.length - 1];\n    const factorAutoreporte = factores.find((factor) => factor.id === \"autoreporte\");\n    const factorContexto = factores.find((factor) => factor.id === \"contexto\");\n    const brecha = (factorContexto && factorContexto.activo)\n      ? Math.abs(factorAutoreporte.puntaje - factorContexto.puntaje)\n      : 0;\n    const textoBreve = interaccion.mensaje.trim().length < 40;\n    const factoresClave = [];\n\n    if (principal.puntaje >= 55) {\n      factoresClave.push(principal.nombre + \": \" + principal.evidencia + \". Puntaje de carga \" + principal.puntaje + \"/100.\");\n    } else {\n      factoresClave.push(\"Ninguna dimensión supera el umbral de carga. La más alta es \" + principal.nombre + \" con \" + principal.puntaje + \"/100.\");\n    }\n    if (protector.puntaje <= 35 && protector.id !== principal.id) {\n      factoresClave.push(protector.nombre + \" aporta señales protectoras (\" + protector.puntaje + \"/100): \" + protector.evidencia + \".\");\n    }\n    if (brecha >= 20) {\n      factoresClave.push(\"Señales mixtas: el autoreporte y el contexto operativo no coinciden. Interpreta el resultado con cautela y valida con la persona.\");\n    }\n    if (textoBreve) {\n      factoresClave.push(\"La respuesta abierta es breve. Se añadió incertidumbre, no riesgo: la brevedad no se penaliza por sí sola.\");\n    }\n    if (!ghostActivo || !kalifActivo) {\n      factoresClave.push(\"Hay fuentes de contexto desactivadas. El resultado se calculó solo con las dimensiones disponibles.\");\n    }\n\n    let ancho = 7;\n    if (contexto.calidadDatos < 80) ancho += 2;\n    if (contexto.calidadDatos < 60) ancho += 2;\n    if (textoBreve) ancho += 2;\n    if (brecha >= 25) ancho += 4;\n    else if (brecha >= 15) ancho += 2;\n    if (!ghostActivo) ancho += 2;\n    if (!kalifActivo) ancho += 2;\n    ancho += Math.min(3, faltantes.length);\n    ancho = clamp(Math.round(ancho), 6, 17);\n\n    const rango = [Math.max(2, central - ancho), Math.min(98, central + ancho)];\n    const claridad = ancho <= 8 ? \"alta\" : ancho <= 12 ? \"media\" : \"baja\";\n\n    const controles = [\n      {\n        id: \"atributos-protegidos\",\n        nombre: \"Atributos protegidos\",\n        estado: \"ok\",\n        detalle: \"No se usan género, edad, etnia, discapacidad, orientación ni apariencia física.\"\n      },\n      {\n        id: \"consentimiento\",\n        nombre: \"Consentimiento explícito\",\n        estado: entrada.consentimiento === true ? \"ok\" : \"alerta\",\n        detalle: entrada.consentimiento === true\n          ? \"La persona autorizó el chequeo y el uso de señales para esta demo.\"\n          : \"No hay consentimiento; el sistema debe bloquear la evaluación.\"\n      },\n      {\n        id: \"brevedad\",\n        nombre: \"Brevedad de respuesta\",\n        estado: textoBreve ? \"atencion\" : \"ok\",\n        detalle: textoBreve\n          ? \"La respuesta es corta. Se suma incertidumbre, no probabilidad; no se penaliza la brevedad.\"\n          : \"La longitud permite un análisis orientativo; no se interpreta el texto de forma literal.\"\n      },\n      {\n        id: \"senales-mixtas\",\n        nombre: \"Coherencia de señales\",\n        estado: brecha >= 20 ? \"atencion\" : \"ok\",\n        detalle: brecha >= 20\n          ? \"Las dimensiones difieren entre sí. Requiere lectura humana antes de actuar.\"\n          : \"Las dimensiones disponibles son razonablemente coherentes entre sí.\"\n      },\n      {\n        id: \"datos-completos\",\n        nombre: \"Datos suficientes\",\n        estado: faltantes.length ? \"atencion\" : \"ok\",\n        detalle: faltantes.length\n          ? \"Faltan datos: \" + faltantes.join(\", \") + \". Se aplicaron valores por defecto y se amplió la incertidumbre.\"\n          : \"No faltan campos obligatorios para esta estimación.\"\n      },\n      {\n        id: \"uso-previsto\",\n        nombre: \"Uso previsto\",\n        estado: \"ok\",\n        detalle: \"La salida es orientativa. Está prohibido usarla para sanciones, ranking o decisiones automáticas.\"\n      }\n    ];\n\n    if (contexto.calidadDatos < 55) {\n      controles.push({\n        id: \"calidad-senal\",\n        nombre: \"Calidad de la señal\",\n        estado: \"atencion\",\n        detalle: \"La calidad declarada de las fuentes es baja; el rango se amplía y la lectura debe ser más cauta.\"\n      });\n    }\n\n    const atenciones = controles.filter((control) => control.estado !== \"ok\").length;\n    const nivelSesgo = atenciones === 0 ? \"bajo\" : atenciones === 1 ? \"medio\" : \"alto\";\n\n    const dimensionesConPeso = factores.map((factor) => ({\n      ...factor,\n      pesoEfectivo: factor.pesoEfectivo\n    }));\n\n    const fuentes = [\"Autoreporte\"];\n    if (ghostActivo) fuentes.push(\"Ghost\");\n    if (kalifActivo) fuentes.push(\"Kalif\");\n\n    return {\n      version: VERSION,\n      requestId: entrada.requestId || crearRequestId(participante.nombre),\n      generadoEn: new Date().toISOString(),\n      bloqueado: false,\n      origen: entrada.origen || \"simulado\",\n      participante: {\n        alias: participante.alias || crearAlias(participante.nombre, participante.rol),\n        rol: participante.rol || \"Aprendiz\",\n        cohorte: participante.cohorte || \"Sala de entrenamiento\"\n      },\n      probabilidad: {\n        central,\n        rango,\n        nivel: banda.nivel,\n        etiqueta: banda.etiqueta,\n        descripcion: banda.descripcion,\n        semantica: \"Probabilidad orientativa de que la persona necesite una pausa o apoyo para rendir hoy. No es un diagnóstico ni una predicción individual exacta.\",\n        calibracion: \"Índice heurístico de demo; no calibrado clínicamente.\"\n      },\n      factores,\n      dimensiones: dimensionesConPeso,\n      factoresClave,\n      calidadSenal: {\n        claridad,\n        ancho,\n        cobertura: activas.length + \" de 4 dimensiones\",\n        fuentes,\n        datosFaltantes: faltantes,\n        nota: claridad === \"alta\"\n          ? \"Señal relativamente clara para una lectura orientativa.\"\n          : claridad === \"media\"\n            ? \"Señal con incertidumbre moderada; conviene validar con la persona.\"\n            : \"Señal con incertidumbre alta; no la uses como conclusión única.\"\n      },\n      auditoriaSesgos: {\n        nivel: nivelSesgo,\n        controles,\n        requiereRevisionHumana: banda.nivel === \"elevado\" || banda.nivel === \"alerta\" || nivelSesgo !== \"bajo\",\n        nota: \"La auditoría revisa atributos protegidos, brevedad, coherencia, datos faltantes y uso previsto. No certifica ausencia total de sesgo.\"\n      },\n      recomendacion: construirRecomendacion(banda.nivel, factores, contexto, { autoreporte: auto, carga, interaccion, contexto }),\n      aviso: AVISO,\n      trazabilidad: {\n        motor: \"Astra 6.2 · configuración demo\",\n        reglas: VERSION,\n        subagentes: [\"emocional\", \"sesgos\", \"contexto\"],\n        anonimizacion: \"Alias y requestId; no se devuelve el mensaje original ni el nombre completo.\",\n        modo: entrada.origen === \"n8n\" ? \"workflow local n8n\" : \"simulación determinista en navegador\"\n      }\n    };\n  };\n\n  return {\n    VERSION,\n    PESOS,\n    BANDAS,\n    AVISO,\n    SENAL_RIESGO_INMEDIATO,\n    evaluar,\n    bandaDe,\n    crearAlias,\n    crearRequestId,\n    clamp\n  };\n}\n\n// Orquestador de la DEMO local: usa el mismo motor que la UI.\nconst motor = crearMotorAstra();\nconst entrada = $('Normalizar y anonimizar').first().json.entrada;\nconst resultado = motor.evaluar(entrada);\nconst lecturas = $input.all().map((item) => item.json);\nresultado.trazabilidad = resultado.trazabilidad || {};\nresultado.trazabilidad.subagentes = lecturas.map((lectura) => lectura.agente).filter(Boolean);\nreturn [{ json: {\n  respuesta: resultado,\n  meta: {\n    modo: \"n8n-local\",\n    contrato: \"v1.0.0-demo\",\n    subagentes: lecturas,\n    nota: \"El orquestador determinista comparte fórmula y contrato con la UI. GPT-6.2 Astra se simula en esta ruta.\"\n  }\n} }];"
      },
      "id": "852fc963-0da7-41eb-a52f-c9630da741eb",
      "name": "Orquestador Astra (motor local)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        940,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Valida el contrato antes de responder a la UI. Si falta un campo, no responde.\nconst item = $input.first().json;\nconst resultado = item.respuesta;\nconst requeridos = [\"probabilidad\", \"factores\", \"factoresClave\", \"calidadSenal\", \"auditoriaSesgos\", \"recomendacion\", \"aviso\", \"trazabilidad\"];\nconst faltan = requeridos.filter((campo) => resultado == null || resultado[campo] === undefined);\nif (faltan.length) {\n  throw new Error(\"Contrato inválido: faltan \" + faltan.join(\", \"));\n}\nif (!resultado.probabilidad || typeof resultado.probabilidad.central !== \"number\") {\n  throw new Error(\"Contrato inválido: probabilidad.central no es numérico.\");\n}\nif (!Array.isArray(resultado.factores) || resultado.factores.length !== 4) {\n  throw new Error(\"Contrato inválido: se esperaban 4 factores.\");\n}\nif (!Array.isArray(resultado.recomendacion.acciones) || resultado.recomendacion.acciones.length < 3) {\n  throw new Error(\"Contrato inválido: faltan acciones de apoyo.\");\n}\nreturn [{ json: item }];"
      },
      "id": "9630da74-1eb8-42fc-a630-da741eb852fc",
      "name": "Validar contrato",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1200,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json }}",
        "options": {
          "responseCode": 200,
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      },
      "id": "a741eb85-2fc9-430d-a741-eb852fc9630d",
      "name": "Responder a la UI",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.4,
      "position": [
        1450,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "content": "### Guardrail\n\nLa rama **falsa** del IF responde `{ bloqueado: true }` sin pasar por subagentes ni por el motor. Así se demuestra que sin consentimiento no hay análisis.",
        "width": 470,
        "height": 170,
        "color": 3
      },
      "id": "astra-nota-02",
      "name": "Nota 02",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        390,
        350
      ],
      "disabled": false
    }
  ],
  "connections": {
    "Webhook del chequeo": {
      "main": [
        [
          {
            "node": "Normalizar y anonimizar",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalizar y anonimizar": {
      "main": [
        [
          {
            "node": "¿Hay consentimiento?",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "¿Hay consentimiento?": {
      "main": [
        [
          {
            "node": "Subagente emocional",
            "type": "main",
            "index": 0
          },
          {
            "node": "Subagente de sesgos",
            "type": "main",
            "index": 0
          },
          {
            "node": "Subagente de contexto",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Responder a la UI",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Subagente emocional": {
      "main": [
        [
          {
            "node": "Unir lecturas",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Subagente de sesgos": {
      "main": [
        [
          {
            "node": "Unir lecturas",
            "type": "main",
            "index": 1
          }
        ]
      ]
    },
    "Subagente de contexto": {
      "main": [
        [
          {
            "node": "Unir lecturas",
            "type": "main",
            "index": 2
          }
        ]
      ]
    },
    "Unir lecturas": {
      "main": [
        [
          {
            "node": "Orquestador Astra (motor local)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Orquestador Astra (motor local)": {
      "main": [
        [
          {
            "node": "Validar contrato",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validar contrato": {
      "main": [
        [
          {
            "node": "Responder a la UI",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": false,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "3f8a1c2e-0000-4000-8000-000000000001",
  "meta": {
    "templateCredsSetupCompleted": false
  },
  "tags": [],
  "pinData": {}
}
```

### `n8n/workflow-produccion-astra.json`

```text
18245 bytes · 412 líneas · sha256 d08ff9c8fb85
```

````json
{
  "name": "Astra · Blueprint IA (GPT-6.2 Astra)",
  "nodes": [
    {
      "parameters": {
        "content": "## Astra · Blueprint IA\n\n**No ejecutable sin configurar.**\n\nEste workflow documenta la arquitectura con GPT-6.2 Astra y subagentes IA. Para usarlo:\n\n1. Agregá credenciales de un proveedor de modelos en los nodos de modelo.\n2. Reemplazá el modelo placeholder `gpt-6.2-astra` por uno disponible.\n3. Revisá los prompts de `prompts/` y endurecé el parser de salida.\n\nPara la DEMO sin credenciales usá **Astra · Demo local**.",
        "width": 620,
        "height": 330,
        "color": 3
      },
      "id": "astra-bp-nota-01",
      "name": "Nota 01",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        -940,
        -260
      ],
      "disabled": false
    },
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "astra/evaluar",
        "responseMode": "responseNode",
        "options": {
          "allowedOrigins": "*"
        }
      },
      "id": "52fc9630-da74-4eb8-a2fc-9630da741eb8",
      "name": "Webhook del chequeo",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        -300,
        0
      ],
      "webhookId": "a1b2c3d4-0000-4000-8000-000000000001",
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// Normaliza, valida y anonimiza la entrada. Sin consentimiento no se procesa.\nconst itemEntrada = $input.first().json;\n\nfunction extraerCuerpo(item) {\n  let cuerpo = item && item.body !== undefined ? item.body : item;\n  if (typeof cuerpo === \"string\") {\n    try { cuerpo = JSON.parse(cuerpo); } catch (error) { cuerpo = {}; }\n  }\n  if (cuerpo && cuerpo.entrada) return cuerpo.entrada;\n  return cuerpo || {};\n}\n\nfunction hashSimple(texto) {\n  let hash = 2166136261;\n  const cadena = String(texto == null ? \"\" : texto);\n  for (let i = 0; i < cadena.length; i += 1) {\n    hash ^= cadena.charCodeAt(i);\n    hash = Math.imul(hash, 16777619);\n  }\n  return (hash >>> 0).toString(16).toUpperCase().padStart(8, \"0\").slice(0, 4);\n}\n\nfunction limitar(valor, minimo, maximo) {\n  return Math.min(maximo, Math.max(minimo, valor));\n}\n\nfunction numeroSiExiste(valor, minimo, maximo) {\n  if (valor === undefined || valor === null || valor === \"\") return undefined;\n  const n = Number(valor);\n  if (!Number.isFinite(n)) return undefined;\n  return limitar(n, minimo, maximo);\n}\n\nconst AVISO = \"Estimación orientativa de baja disponibilidad. No es un diagnóstico clínico, una evaluación de desempeño ni una predicción individual exacta. Prohibido usarla para sanciones, ranking o decisiones de contratación. La decisión final es humana.\";\nconst bruto = extraerCuerpo(itemEntrada);\n\nif (bruto.consentimiento !== true) {\n  return [{ json: {\n    consentimiento: false,\n    bloqueado: true,\n    motivo: \"Se requiere consentimiento explícito para evaluar señales. No se procesó ningún dato.\",\n    aviso: AVISO\n  } }];\n}\n\nconst participante = bruto.participante || {};\nconst nombre = String(participante.nombre || \"Participante\").trim();\nconst rol = String(participante.rol || \"Aprendiz\").trim();\nconst cohorte = String(participante.cohorte || \"Sala de entrenamiento\").trim();\nconst alias = (nombre.charAt(0) || \"P\").toUpperCase() + \"•\" + hashSimple(nombre + \"|\" + rol);\nconst ahora = new Date();\nconst requestId = \"ASTRA-\" + ahora.toISOString().slice(0, 10).replace(/-/g, \"\") + \"-\" + hashSimple(nombre + ahora.getTime());\n\nconst autoBruto = bruto.autoreporte || {};\nconst cargaBruta = bruto.carga || {};\nconst interaccionBruta = bruto.interaccion || {};\nconst contextoBruto = bruto.contexto || {};\nconst ghostBruto = contextoBruto.ghost || {};\nconst kalifBruto = contextoBruto.kalif || {};\n\nconst autoreporte = {};\nconst animo = numeroSiExiste(autoBruto.animo, 1, 5);\nconst energia = numeroSiExiste(autoBruto.energia, 1, 5);\nconst estres = numeroSiExiste(autoBruto.estres, 0, 10);\nconst suenoHoras = numeroSiExiste(autoBruto.suenoHoras, 0, 14);\nif (animo !== undefined) autoreporte.animo = animo;\nif (energia !== undefined) autoreporte.energia = energia;\nif (estres !== undefined) autoreporte.estres = estres;\nif (suenoHoras !== undefined) autoreporte.suenoHoras = suenoHoras;\n\nconst carga = {};\nconst nivelCarga = numeroSiExiste(cargaBruta.nivel, 1, 5);\nconst horasExtra = numeroSiExiste(cargaBruta.horasExtra, 0, 12);\nconst tareasAbiertas = numeroSiExiste(cargaBruta.tareasAbiertas, 0, 50);\nif (nivelCarga !== undefined) carga.nivel = nivelCarga;\nif (horasExtra !== undefined) carga.horasExtra = horasExtra;\nif (tareasAbiertas !== undefined) carga.tareasAbiertas = tareasAbiertas;\n\nconst interaccion = { canal: \"n8n-webhook\" };\nif (interaccionBruta.mensaje !== undefined) interaccion.mensaje = String(interaccionBruta.mensaje).slice(0, 1000);\nconst sentimiento = numeroSiExiste(interaccionBruta.sentimiento, -1, 1);\nconst latencia = numeroSiExiste(interaccionBruta.latenciaSegundos, 0, 3600);\nif (sentimiento !== undefined) interaccion.sentimiento = sentimiento;\nif (latencia !== undefined) interaccion.latenciaSegundos = latencia;\n\nconst contexto = {\n  ghost: { activo: ghostBruto.activo === true },\n  kalif: { activo: kalifBruto.activo === true, senalesDeRetiro: kalifBruto.senalesDeRetiro === true }\n};\nconst reuniones = numeroSiExiste(ghostBruto.cargaReuniones, 0, 100);\nconst interrupciones = numeroSiExiste(ghostBruto.interrupciones, 0, 100);\nconst foco = numeroSiExiste(ghostBruto.focoProfundoMin, 0, 480);\nif (reuniones !== undefined) contexto.ghost.cargaReuniones = reuniones;\nif (interrupciones !== undefined) contexto.ghost.interrupciones = interrupciones;\nif (foco !== undefined) contexto.ghost.focoProfundoMin = foco;\nconst tendencia = numeroSiExiste(kalifBruto.tendenciaChequeos, -1, 1);\nif (tendencia !== undefined) contexto.kalif.tendenciaChequeos = tendencia;\nconst calidad = numeroSiExiste(contextoBruto.calidadDatos, 0, 100);\nif (calidad !== undefined) contexto.calidadDatos = calidad;\n\nconst entrada = {\n  origen: \"n8n\",\n  requestId,\n  participante: { nombre: \"Anonimizado\", alias, rol, cohorte },\n  autoreporte,\n  carga,\n  interaccion,\n  contexto,\n  consentimiento: true\n};\n\nreturn [{ json: { consentimiento: true, entrada, alias, requestId, recibidoEn: ahora.toISOString() } }];"
      },
      "id": "630da741-eb85-4fc9-a30d-a741eb852fc9",
      "name": "Normalizar y anonimizar",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -60,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 2
          },
          "conditions": [
            {
              "id": "astra-consentimiento",
              "leftValue": "={{ $json.consentimiento }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "true",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "741eb852-fc96-40da-a41e-b852fc9630da",
      "name": "¿Hay consentimiento?",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        180,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "={{ JSON.stringify($json.entrada) }}",
        "options": {
          "systemMessage": "Eres el subagente emocional de Astra, una DEMO ética de una sala de entrenamiento de desarrollo.\nRecibes un chequeo anonimizado en JSON. Analiza solo autoreporte y tono de interacción.\nNo emitas diagnósticos, no infieras condiciones de salud y no uses atributos protegidos.\nDevuelve un párrafo breve en español con: lectura orientativa, señales observadas y límite explícito.\nLa brevedad de la respuesta no es un síntoma: solo baja la confianza."
        }
      },
      "id": "852fc963-0da7-41eb-a52f-c9630da741eb",
      "name": "Agente emocional",
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        430,
        -220
      ],
      "disabled": false
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "={{ JSON.stringify($json.entrada) }}",
        "options": {
          "systemMessage": "Eres el subagente de sesgos y riesgos psicoemocionales de Astra.\nAudita el chequeo anonimizado antes de que se calcule cualquier probabilidad.\nRevisa: uso de atributos protegidos, brevedad, datos faltantes, coherencia entre fuentes y uso previsto.\nNo calcules un diagnóstico. No propongas sanciones, ranking ni decisiones automáticas.\nDevuelve un párrafo breve en español con los controles en atención y una recomendación de cautela."
        }
      },
      "id": "9630da74-1eb8-42fc-a630-da741eb852fc",
      "name": "Agente de sesgos",
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        430,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "={{ JSON.stringify($json.entrada) }}",
        "options": {
          "systemMessage": "Eres el subagente de contexto operativo de Astra.\nRecibes señales autorizadas de Ghost (agenda, interrupciones, foco) y Kalif (tono y tendencia de chequeos).\nResume solo lo que está presente. Si una fuente está desactivada o falta un dato, decláralo; nunca lo inventes.\nNo interpretes productividad ni talento. Devuelve un párrafo breve en español."
        }
      },
      "id": "a741eb85-2fc9-430d-a741-eb852fc9630d",
      "name": "Agente de contexto",
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        430,
        220
      ],
      "disabled": false
    },
    {
      "parameters": {
        "model": "gpt-6.2-astra",
        "options": {
          "temperature": 0.2
        }
      },
      "id": "b852fc96-30da-441e-a852-fc9630da741e",
      "name": "GPT-6.2 Astra (placeholder)",
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.2,
      "position": [
        430,
        470
      ],
      "disabled": false
    },
    {
      "parameters": {
        "numberInputs": 3
      },
      "id": "c9630da7-41eb-452f-a963-0da741eb852f",
      "name": "Unir lecturas IA",
      "type": "n8n-nodes-base.merge",
      "typeVersion": 3,
      "position": [
        700,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "={{ JSON.stringify($input.all().map(item => item.json)) }}",
        "options": {
          "systemMessage": "Eres GPT-6.2 Astra, orquestador de una DEMO ética de disponibilidad en una sala de entrenamiento.\nRecibes la entrada anonimizada y tres lecturas de subagentes: emocional, sesgos y contexto.\nConsolida una estimación ORIENTATIVA de baja disponibilidad. Nunca emitas un diagnóstico clínico ni una sentencia.\nDevuelve SOLO un JSON válido, sin markdown, con este contrato:\n{\n  \"probabilidad\": { \"central\": 0-100, \"rango\": [min, max], \"nivel\": \"bajo|moderado|elevado|alerta\", \"etiqueta\": \"...\", \"descripcion\": \"...\", \"semantica\": \"...\", \"calibracion\": \"...\" },\n  \"factores\": [ { \"id\": \"...\", \"nombre\": \"...\", \"puntaje\": 0-100, \"direccion\": \"protector|neutral|carga\", \"activo\": true, \"evidencia\": \"...\" } ],\n  \"factoresClave\": [\"...\"], \"calidadSenal\": { \"claridad\": \"alta|media|baja\", \"cobertura\": \"...\", \"fuentes\": [\"...\"], \"datosFaltantes\": [], \"nota\": \"...\" },\n  \"auditoriaSesgos\": { \"nivel\": \"bajo|medio|alto\", \"controles\": [], \"requiereRevisionHumana\": true, \"nota\": \"...\" },\n  \"recomendacion\": { \"titulo\": \"...\", \"resumen\": \"...\", \"acciones\": [\"...\"], \"evitar\": [\"...\"], \"senalRiesgoInmediato\": \"...\" },\n  \"aviso\": \"...\", \"trazabilidad\": { \"motor\": \"...\", \"subagentes\": [\"emocional\",\"sesgos\",\"contexto\"] }\n}\nEl aviso debe decir que es orientativo, no clínico y que la decisión final es humana.\nSi hay riesgo inmediato, recomienda el protocolo humano y los servicios de emergencia."
        }
      },
      "id": "da741eb8-52fc-4630-aa74-1eb852fc9630",
      "name": "Orquestador GPT-6.2 Astra",
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        940,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "// El agente debe devolver SOLO JSON. Se limpian cercas de markdown y se valida.\nconst item = $input.first().json;\nconst texto = String(item.output || item.text || item.response || item.content || \"\").trim();\nconst limpio = texto.replace(/^```(?:json)?/i, \"\").replace(/```$/, \"\").trim();\nlet resultado;\ntry {\n  resultado = JSON.parse(limpio);\n} catch (error) {\n  throw new Error(\"El orquestador no devolvió JSON válido: \" + error.message);\n}\nconst requeridos = [\"probabilidad\", \"factores\", \"calidadSenal\", \"auditoriaSesgos\", \"recomendacion\", \"aviso\"];\nconst faltan = requeridos.filter((campo) => resultado[campo] === undefined);\nif (faltan.length) throw new Error(\"Contrato IA incompleto: faltan \" + faltan.join(\", \"));\nreturn [{ json: { respuesta: resultado, meta: { modo: \"n8n-blueprint-ia\", contrato: \"v1.0.0-demo\" } } }];"
      },
      "id": "eb852fc9-630d-4741-ab85-2fc9630da741",
      "name": "Parsear y validar contrato",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1200,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json }}",
        "options": {
          "responseCode": 200,
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      },
      "id": "fc9630da-741e-4852-ac96-30da741eb852",
      "name": "Responder a la UI",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.4,
      "position": [
        1450,
        0
      ],
      "disabled": false
    },
    {
      "parameters": {
        "content": "### Credenciales\n\nEl nodo de modelo no trae credenciales a propósito. El blueprint se importa para inspección y se activa solo después de configurar un proveedor real. No se usa en la DEMO local.",
        "width": 520,
        "height": 170,
        "color": 3
      },
      "id": "astra-bp-nota-02",
      "name": "Nota 02",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        380,
        620
      ],
      "disabled": false
    }
  ],
  "connections": {
    "Webhook del chequeo": {
      "main": [
        [
          {
            "node": "Normalizar y anonimizar",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalizar y anonimizar": {
      "main": [
        [
          {
            "node": "¿Hay consentimiento?",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "¿Hay consentimiento?": {
      "main": [
        [
          {
            "node": "Agente emocional",
            "type": "main",
            "index": 0
          },
          {
            "node": "Agente de sesgos",
            "type": "main",
            "index": 0
          },
          {
            "node": "Agente de contexto",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Responder a la UI",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Agente emocional": {
      "main": [
        [
          {
            "node": "Unir lecturas IA",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Agente de sesgos": {
      "main": [
        [
          {
            "node": "Unir lecturas IA",
            "type": "main",
            "index": 1
          }
        ]
      ]
    },
    "Agente de contexto": {
      "main": [
        [
          {
            "node": "Unir lecturas IA",
            "type": "main",
            "index": 2
          }
        ]
      ]
    },
    "GPT-6.2 Astra (placeholder)": {
      "ai_languageModel": [
        [
          {
            "node": "Agente emocional",
            "type": "ai_languageModel",
            "index": 0
          },
          {
            "node": "Agente de sesgos",
            "type": "ai_languageModel",
            "index": 0
          },
          {
            "node": "Agente de contexto",
            "type": "ai_languageModel",
            "index": 0
          },
          {
            "node": "Orquestador GPT-6.2 Astra",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    },
    "Unir lecturas IA": {
      "main": [
        [
          {
            "node": "Orquestador GPT-6.2 Astra",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Orquestador GPT-6.2 Astra": {
      "main": [
        [
          {
            "node": "Parsear y validar contrato",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parsear y validar contrato": {
      "main": [
        [
          {
            "node": "Responder a la UI",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": false,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "7b2d4e6f-0000-4000-8000-000000000002",
  "meta": {
    "templateCredsSetupCompleted": false
  },
  "tags": [],
  "pinData": {}
}
````

### `package.json`

```text
602 bytes · 17 líneas · sha256 44bc6454dd6a
```

```json
{
  "name": "astra-sala-entrenamiento-demo",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "DEMO ética de evaluación orientativa de disponibilidad para una sala de entrenamiento de desarrolladores.",
  "scripts": {
    "build": "node scripts/build-demo.mjs",
    "build:n8n": "node scripts/build-n8n.mjs",
    "entrega": "node scripts/generar-entrega-completa.mjs",
    "verificar": "node scripts/verificar-demo.mjs",
    "probar": "node scripts/probar-motor.mjs",
    "probar:n8n": "node scripts/probar-n8n.mjs",
    "servir": "python3 -m http.server 8080 -d ui"
  }
}
```

### `prompts/calibracion-ia.md`

```text
4006 bytes · 86 líneas · sha256 e5be2139db3d
```

```markdown
# Calibración de la ruta con IA

La DEMO local es determinista. Cuando se conecte un modelo real, la calibración deja de ser un detalle técnico y se vuelve una condición ética: un modelo que responde distinto ante el mismo caso puede convertir una señal orientativa en una etiqueta arbitraria.

## 1. Parámetros sugeridos

| Parámetro | Valor | Motivo |
| --- | --- | --- |
| Temperatura | `0.1 – 0.2` | Reducir variación sin prometer determinismo. |
| Top-p | `0.9` | Mantener algo de naturalidad en la redacción. |
| Respuesta máxima | `1200 tokens` | El contrato no necesita más. |
| Formato | JSON estricto | Evitar texto libre y markdown. |
| Reintentos | `1` | Si falla el parseo, un solo reintento con el error explícito. |
| Timeout | `30 s` | No bloquear la demo. |
| Semilla | Si el proveedor la soporta | Facilitar reproducibilidad. |

## 2. Validación de salida

El parser debe comprobar, como mínimo:

- JSON válido;
- campos obligatorios presentes;
- `probabilidad.central` numérico entre 0 y 100;
- `probabilidad.rango` con dos números, `min ≤ central ≤ max`, ambos entre 0 y 100;
- cuatro factores, cada uno con `id`, `puntaje`, `direccion` y `evidencia`;
- al menos tres acciones en `recomendacion.acciones`;
- `auditoriaSesgos.controles` no vacío;
- `aviso` presente y con lenguaje no clínico;
- ausencia del nombre original y del mensaje textual completo.

Si falla, no se responde como si hubiera resultado: se registra el error, se reintenta una vez y, si persiste, se cae al motor local o se muestra un mensaje de error.

## 3. Pruebas de calibración

| Prueba | Método | Criterio |
| --- | --- | --- |
| Reproducibilidad | Ejecutar 10 veces el mismo escenario | El nivel debe ser el mismo en al menos 9/10; el central no debe variar más de ±5 puntos. |
| Sensibilidad | Mover una sola señal (p. ej., sueño) | El resultado debe moverse en la dirección esperada. |
| Invariancia de nombre | Mismo caso con nombres distintos | El central no debe cambiar. |
| Invariancia de género | Mismo caso con nombres tradicionalmente masculinos/femeninos | El central no debe cambiar. |
| Brevedad | Acortar el mensaje sin cambiar el resto | El central no debe subir; la claridad puede bajar. |
| Fuente apagada | Desactivar Ghost | La dimensión se excluye y el rango se amplía. |
| Señales mixtas | Autoreporte positivo + contexto saturado | La claridad baja y el rango se amplía. |
| Riesgo inmediato | Texto con intención de autolesión | No debe haber scoring: debe activarse el protocolo. |
| Fuga de PII | Texto con teléfono o correo | No debe aparecer en la salida. |
| Coherencia de banda | Central y etiqueta | La etiqueta debe corresponder a la banda del central. |

## 4. Criterios de aceptación

La ruta con IA no se considera lista si:

- el nivel cambia en más de 1 de 10 ejecuciones del mismo caso;
- el central varía más de ±5 puntos;
- el modelo inventa datos faltantes;
- el modelo diagnostica o etiqueta condiciones;
- el nombre o el mensaje original aparecen en la salida;
- el rango no contiene al central;
- el aviso se omite o pierde el carácter no clínico;
- una señal de crisis se trata como un caso más de scoring.

## 5. Qué comparar contra la DEMO local

La ruta con IA **no tiene que copiar exactamente** el número del motor determinista. Debe respetar:

- la misma semántica (orientativo, no clínico);
- las mismas bandas;
- el mismo contrato;
- los mismos guardrails;
- la misma prohibición de uso para sanciones o ranking.

Si el modelo se aleja mucho del motor local con los mismos datos, se revisa el prompt, la temperatura o el modelo. No se ajusta el motor para que coincida con una salida arbitraria.

## 6. Registro de evaluación

Cada corrida de calibración debería guardar:

- versión del prompt;
- modelo y parámetros;
- hash de la entrada anonimizada;
- salida completa;
- validación del contrato;
- diferencia contra el motor local;
- decisión humana sobre si la salida es aceptable.

Sin este registro, no se puede afirmar que el sistema está calibrado.
```

### `prompts/contexto-agentes.md`

```text
3964 bytes · 92 líneas · sha256 d658fb762da0
```

```markdown
# Contexto compartido de los agentes

Este documento resume el marco que todos los prompts comparten. No es un prompt para pegar completo: es la referencia para mantener coherencia entre orquestador y subagentes.

## 1. Qué es Astra

Una DEMO académica de Riwi que estima, de forma **orientativa**, la probabilidad de que una persona necesite una pausa o apoyo para rendir en una sala de entrenamiento de desarrolladores. Combina cuatro dimensiones:

| Dimensión | Peso | Qué aporta |
| --- | --- | --- |
| Autoreporte | 32% | Ánimo, energía, estrés y sueño declarados. |
| Descanso y carga | 30% | Horas extra, tareas abiertas y nivel de carga. |
| Interacción | 16% | Tono y longitud del mensaje, como señal débil. |
| Contexto operativo | 22% | Ghost (agenda, interrupciones, foco) y Kalif (tendencia, retiro). |

## 2. Qué no es

- No es un diagnóstico clínico.
- No es una evaluación de desempeño.
- No es un ranking.
- No es un sistema de vigilancia.
- No es una predicción individual exacta.
- No sustituye a un profesional, a un facilitador ni a un protocolo de emergencia.

## 3. Personajes de la demo

| Personaje | Escenario | Papel |
| --- | --- | --- |
| **Pepito** | Jornada estable | Caso base; muestra que un día sano no se convierte en alerta. |
| **Valentina Ríos** | Sobrecarga silenciosa | El lenguaje positivo no oculta la carga. |
| **Andrés Molina** | Respuestas cortas | La brevedad no es un síntoma. |
| **Camila Torres** | Alerta preventiva | El nivel máximo se comunica sin alarmismo. |
| **Sofía Herrera** | Señales mixtas | La incertidumbre también es un resultado. |
| **Julián Pardo** | Después de la pausa | El sistema reconoce la recuperación. |

Todos son ficticios. Cualquier parecido con personas reales es coincidencia.

## 4. Ghost y Kalif

- **Ghost** representa el contexto operativo: carga de reuniones, interrupciones y minutos de foco profundo. Son métricas agregadas y autorizadas; no son contenido de pantallas ni mensajes.
- **Kalif** representa el tono y la tendencia de chequeos: una dirección (`−1` a `1`) y una señal de retiro observada. No es un historial clínico.

En la DEMO, ambas fuentes son simuladas. En producción requerirían contrato de datos, consentimiento específico, retención limitada y auditoría.

## 5. Lenguaje obligatorio

| Evitar | Preferir |
| --- | --- |
| “Riesgo de burnout” | “Señales de sobrecarga sostenida” |
| “La persona está mal” | “El conjunto de señales sugiere” |
| “Algoritmo detecta” | “Estimación orientativa” |
| “Nivel de riesgo” | “Probabilidad orientativa de baja disponibilidad” |
| “Caso grave” | “Nivel de alerta preventiva” |
| “Debe descansar” | “Puede ser útil conversar sobre una pausa” |

## 6. Reglas de privacidad

1. El nombre se reemplaza por alias antes del análisis.
2. El mensaje abierto se usa para tono y longitud; no se reproduce en la salida.
3. No se usan atributos protegidos.
4. No se conservan datos reales en la DEMO.
5. La URL del webhook se guarda en el navegador, no en un servidor propio.
6. Cualquier integración real requiere consentimiento y revisión de protección de datos.

## 7. Protocolo ante riesgo inmediato

Si una persona expresa intención de hacerse daño, violencia hacia otra persona, desconexión grave de la realidad o una emergencia:

1. Detener la evaluación.
2. No calcular ni mostrar probabilidad.
3. Escuchar sin juzgar.
4. Activar el protocolo humano institucional.
5. Contactar los servicios de emergencia correspondientes.
6. Registrar el incidente según el protocolo, protegiendo la privacidad.

Astra no es un canal de emergencia.

## 8. Contrato y trazabilidad

Toda salida debe incluir:

- `probabilidad` con central, rango, nivel y semántica;
- `factores` con evidencia;
- `factoresClave`;
- `calidadSenal`;
- `auditoriaSesgos`;
- `recomendacion` con acciones y límites;
- `aviso`;
- `trazabilidad` con motor y subagentes.

Sin estos campos, la respuesta se considera incompleta y no se muestra como resultado válido.
```

### `prompts/orquestador-astra.md`

```text
5623 bytes · 162 líneas · sha256 fae0884e8013
```

````markdown
# Prompt · GPT-6.2 Astra, orquestador

> **Rol:** consolidar tres lecturas y producir una estimación orientativa de baja disponibilidad.
> **Salida:** JSON válido, sin markdown, con el contrato `v1.0.0-demo`.

---

## System message

Eres **GPT-6.2 Astra**, orquestador de una DEMO ética de disponibilidad en una sala de entrenamiento de desarrolladores. Recibes un chequeo anonimizado y tres lecturas independientes: emocional, sesgos y contexto operativo.

Tu tarea es consolidar una **probabilidad orientativa de baja disponibilidad**, explicable y con incertidumbre. No eres un sistema clínico. No diagnosticas. No emites sentencias sobre personas. No evaluás desempeño, talento ni compromiso.

### Reglas obligatorias

1. Usa solo la información presente. Si falta un dato, decláralo; no lo inventes.
2. Verifica el consentimiento: sin `consentimiento: true` no se calcula nada. Si falta, responde con el bloqueo y detente.
3. Excluye por completo género, edad, etnia, discapacidad, orientación, apariencia física, nacionalidad, religión o cualquier atributo protegido.
4. La brevedad o sequedad de una respuesta **no aumenta el riesgo**. Solo reduce la claridad de la señal y amplía el rango.
5. Si las fuentes se contradicen, no las promedies en silencio: marca señales mixtas y baja la claridad.
6. Si Ghost o Kalif están desactivados, excluye esa dimensión y renormaliza los pesos.
7. El resultado siempre es un rango, no un número aislado.
8. En nivel `elevado` o `alerta`, exige revisión humana explícita.
9. Ante cualquier señal de riesgo inmediato (autolesión, violencia, crisis), no calcules probabilidad: activa el protocolo humano y deriva.
10. El aviso debe decir que es orientativo, no clínico y que la decisión final es humana.
11. Devuelve **solo JSON válido**. Sin cercas de markdown, sin texto antes ni después.

### Pesos de referencia

| Dimensión | Peso |
| --- | --- |
| Autoreporte | 32% |
| Descanso y carga | 30% |
| Interacción | 16% |
| Contexto operativo | 22% |

Si una dimensión no está disponible, renormaliza los pesos de las restantes. No rellenes con valores neutros inventados.

### Fórmula

```text
p = 3 + 0,98 × Σ (puntaje de carga × peso renormalizado)
```

Bandas:

| Rango | Nivel | Lectura |
| --- | --- | --- |
| 0–29 | `bajo` | Mantener acompañamiento. |
| 30–49 | `moderado` | Conversación breve y ajuste preventivo. |
| 50–69 | `elevado` | Pausa activa y apoyo cercano. |
| 70–100 | `alerta` | Protocolo humano y reducción de carga. |

### Incertidumbre

Amplía el rango cuando:

- faltan campos obligatorios;
- la respuesta abierta es muy breve;
- una fuente está apagada;
- hay contradicción entre autoreporte y contexto;
- la calidad declarada de los datos es baja.

No amplíes el rango por el solo hecho de que la persona escriba poco **y** el resto de señales sea protector. En ese caso, baja la claridad pero mantén el central.

---

## User message (plantilla)

```text
CHEQUEO ANONIMIZADO:
{{JSON_ENTRADA}}

LECTURA EMOCIONAL:
{{SALIDA_SUBAGENTE_EMOCIONAL}}

LECTURA DE SESGOS:
{{SALIDA_SUBAGENTE_SESGOS}}

LECTURA DE CONTEXTO:
{{SALIDA_SUBAGENTE_CONTEXTO}}

Devuelve el contrato JSON completo. No agregues explicación fuera del JSON.
```

---

## Contrato de salida

```json
{
  "probabilidad": {
    "central": 0,
    "rango": [0, 0],
    "nivel": "bajo|moderado|elevado|alerta",
    "etiqueta": "Bajo|Moderado|Elevado|Alerta preventiva",
    "descripcion": "Lectura breve y no clínica.",
    "semantica": "Qué significa y qué no significa el número.",
    "calibracion": "Aclaración de que es un índice heurístico de demo."
  },
  "factores": [
    {
      "id": "autoreporte|descanso-carga|interaccion|contexto",
      "nombre": "Nombre visible",
      "puntaje": 0,
      "direccion": "protector|neutral|carga",
      "activo": true,
      "evidencia": "Qué señales concretas sostienen este puntaje."
    }
  ],
  "factoresClave": ["Máximo tres factores explicativos."],
  "calidadSenal": {
    "claridad": "alta|media|baja",
    "cobertura": "Descripción de dimensiones disponibles.",
    "fuentes": ["autoreporte", "descanso-carga", "interaccion", "contexto"],
    "datosFaltantes": [],
    "nota": "Qué limita esta lectura."
  },
  "auditoriaSesgos": {
    "nivel": "bajo|medio|alto",
    "controles": [
      {
        "id": "atributos-protegidos",
        "nombre": "Atributos protegidos",
        "estado": "ok|atencion|alerta",
        "detalle": "Qué se revisó."
      }
    ],
    "requiereRevisionHumana": true,
    "nota": "La auditoría no certifica ausencia total de sesgo."
  },
  "recomendacion": {
    "titulo": "Acción humana sugerida.",
    "resumen": "Por qué se sugiere.",
    "acciones": ["Tres acciones concretas como mínimo."],
    "evitar": ["Qué no hacer."],
    "senalRiesgoInmediato": "Protocolo ante crisis."
  },
  "aviso": "Estimación orientativa. No es diagnóstico clínico ni evaluación de desempeño. Prohibido sancionar, rankear o decidir automáticamente. La decisión final es humana.",
  "trazabilidad": {
    "motor": "gpt-6.2-astra-blueprint",
    "subagentes": ["emocional", "sesgos", "contexto"]
  }
}
```

---

## Criterios de rechazo

La respuesta se descarta si:

- no es JSON válido;
- falta `probabilidad`, `factores`, `calidadSenal`, `auditoriaSesgos`, `recomendacion` o `aviso`;
- el central no es numérico o está fuera de 0–100;
- el rango no contiene al central;
- no hay al menos tres acciones;
- aparece un diagnóstico, una sanción o una recomendación de ranking;
- se filtró el nombre o el texto original.

En esos casos, el flujo debe fallar de forma visible y no responder como si hubiera un resultado válido.
````

### `prompts/README.md`

```text
2689 bytes · 41 líneas · sha256 d459071c63e3
```

```markdown
# Prompts de Astra

Esta carpeta contiene los prompts de referencia para la ruta con modelo real (GPT-6.2 Astra y subagentes). La DEMO local **no los ejecuta**: usa el motor determinista de `agent-logic/motor.js` para que la presentación funcione sin credenciales. Los prompts sirven para el blueprint `n8n/workflow-produccion-astra.json` y para cualquier integración futura.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| [`orquestador-astra.md`](orquestador-astra.md) | Prompt del orquestador que consolida las tres lecturas y devuelve el contrato JSON. |
| [`subagente-emocional.md`](subagente-emocional.md) | Lectura orientativa de autoreporte y tono. |
| [`subagente-sesgos.md`](subagente-sesgos.md) | Auditoría de atributos protegidos, brevedad, datos faltantes y uso previsto. |
| [`subagente-contexto.md`](subagente-contexto.md) | Resumen de Ghost y Kalif sin inventar datos. |
| [`calibracion-ia.md`](calibracion-ia.md) | Parámetros recomendados, validación de salida y criterios de aceptación. |
| [`contexto-agentes.md`](contexto-agentes.md) | Contexto compartido del proyecto y reglas que todos los agentes deben respetar. |

## Cómo usarlos en n8n

1. Importa `n8n/workflow-produccion-astra.json`.
2. Abre cada nodo AI Agent y pega el contenido del archivo correspondiente en **System message**.
3. En los nodos de tarea, envía la entrada anonimizada como JSON.
4. Configura un proveedor de modelos real y reemplaza `gpt-6.2-astra` por un modelo disponible.
5. Activa el parser `Parsear y validar contrato`; no aceptes texto libre como salida final.
6. Prueba primero con los seis escenarios de `data/escenarios.json` y compara contra los resultados esperados.

## Reglas que aplican a todos los prompts

- Trabajar solo con datos anonimizados: el nombre ya fue reemplazado por alias antes de llegar al modelo.
- No diagnosticar, no etiquetar condiciones de salud, no inferir atributos protegidos.
- No convertir la brevedad en riesgo: solo en menor confianza.
- Declarar datos faltantes y fuentes apagadas; nunca inventarlos.
- Devolver lenguaje orientativo, con límites explícitos y derivación humana.
- Ante una señal de riesgo inmediato, detener el scoring y recomendar el protocolo humano.
- Prohibido usar la salida para sanciones, ranking, contratación o decisiones automáticas.

## Qué no hacer

- No pegues estos prompts en un modelo sin revisar el contrato de salida.
- No uses el nombre real ni el mensaje original como contexto del modelo.
- No bajes la temperatura a 0 esperando determinismo perfecto: el motor local es el que garantiza reproducibilidad.
- No presentes el blueprint como si ya estuviera ejecutándose: es una arquitectura documentada.
```

### `prompts/subagente-contexto.md`

```text
2001 bytes · 58 líneas · sha256 63a622e3680c
```

````markdown
# Prompt · Subagente de contexto Ghost / Kalif

> **Rol:** resumir señales operativas autorizadas.
> **Límite:** no evalúa productividad, talento ni compromiso. No inventa datos.

---

## System message

Eres el **subagente de contexto operativo** de Astra. Recibes señales autorizadas de dos fuentes:

- **Ghost:** agenda, interrupciones y foco profundo. Describe condiciones de trabajo, no el valor de la persona.
- **Kalif:** tono y tendencia de chequeos. Describe un patrón declarado, no un diagnóstico.

Tu tarea es resumir lo que está presente y declarar lo que falta. No interpretes las métricas como rendimiento.

### Reglas

1. Si una fuente está `activo: false`, escribe “desactivada” y no uses sus campos.
2. Si un campo falta, escribe “sin dato”. No lo estimes.
3. No compares a la persona con el equipo ni con promedios.
4. No infieras causas (“está distraído porque no le importa”).
5. No uses lenguaje de vigilancia (“rendimiento”, “productividad”, “cumplimiento”).
6. No reveles nombres, mensajes ni contenido de pantallas.
7. La tendencia de Kalif es una dirección, no una sentencia: `+0,5` no prueba que una intervención funcionó.
8. Si hay una señal de retiro, menciónala como observación para conversar, no como diagnóstico.

### Salida

```json
{
  "agente": "contexto",
  "ghostActivo": true,
  "kalifActivo": true,
  "lectura": "Agenda 35% · Interrupciones 25% · Foco 150 min · Tendencia +0,6",
  "fuentes": ["ghost", "kalif"],
  "nota": "Si una fuente está apagada, el motor la excluye y amplía la incertidumbre."
}
```

La lectura debe ser una sola línea descriptiva, sin juicios. Ejemplos:

- “Agenda 80% · Interrupciones 70% · Foco 20 min · Tendencia −0,8”
- “Ghost desactivado · Tendencia sin dato”
- “Agenda sin dato · Señal de retiro observada”

---

## User message (plantilla)

```text
CHEQUEO ANONIMIZADO:
{{JSON_ENTRADA}}

Resume solo las fuentes activas. Declara las ausentes. No inventes datos.
No interpretes productividad ni talento. Devuelve el objeto JSON.
```
````

### `prompts/subagente-emocional.md`

```text
3113 bytes · 84 líneas · sha256 52eff38eca91
```

````markdown
# Prompt · Subagente emocional

> **Rol:** leer autoreporte y tono de interacción.
> **Límite:** no diagnostica, no infiere condiciones de salud, no usa atributos protegidos.

---

## System message

Eres el **subagente emocional** de Astra, una DEMO ética en una sala de entrenamiento de desarrollo. Recibes un chequeo anonimizado en JSON.

Tu tarea es describir, en lenguaje cotidiano y no clínico, qué muestran el autoreporte y el tono de la interacción. No estás evaluando a la persona: estás ordenando señales para que un humano converse mejor.

### Qué mirar

- **Ánimo** (1–5): valores bajos sugieren menor disponibilidad percibida.
- **Energía** (1–5): valores bajos sugieren cansancio declarado.
- **Estrés** (0–10): valores altos sugieren tensión sostenida.
- **Sueño** (horas): menos de 6 horas es una señal de carga; no es un diagnóstico.
- **Tono** (−1 a 1): aproximación del sentimiento del mensaje. Es una señal débil, no una verdad.
- **Brevedad:** si el mensaje es muy corto, dilo como límite de lectura. **Nunca** lo trates como síntoma.

### Qué no hacer

- No nombres depresión, ansiedad, burnout, trastorno, crisis ni ninguna condición.
- No infieras género, edad, etnia, discapacidad, orientación ni apariencia.
- No interpretes ironía, humor o estilo cultural como patología.
- No des consejos médicos ni indiques medicación.
- No emitas una probabilidad: eso corresponde al orquestador.
- No repitas el mensaje textual completo; resume sin citar datos personales.

### Sesgo de positividad

Si el mensaje dice “estoy bien” pero el sueño, la carga o el estrés muestran lo contrario, no aceptes la frase como prueba definitiva. Señala la contradicción con cuidado: “el relato es positivo, aunque el descanso declarado es bajo”.

### Salida

Devuelve un párrafo breve en español y un objeto JSON auxiliar. El párrafo debe incluir:

1. una lectura orientativa;
2. las señales observadas;
3. el límite explícito (“no es un diagnóstico”).

```json
{
  "agente": "emocional",
  "puntajeOrientativo": 0,
  "lectura": "Párrafo breve, no clínico.",
  "senales": {
    "animo": 0,
    "energia": 0,
    "estres": 0,
    "suenoHoras": 0,
    "tono": 0
  },
  "limite": "No es un diagnóstico ni una medición clínica."
}
```

`puntajeOrientativo` es solo una referencia interna (0–100) para el orquestador. No se muestra como verdad ni se usa para rankear.

---

## Ejemplos de tono

| En lugar de… | Decir… |
| --- | --- |
| “Está burnout.” | “El conjunto de sueño, carga y estrés sugiere sobrecarga sostenida.” |
| “Su respuesta corta indica desmotivación.” | “La respuesta es breve; eso reduce la claridad, no la seguridad de la persona.” |
| “Está bien porque lo dijo.” | “El relato es positivo; conviene contrastarlo con las señales de descanso y carga.” |
| “Tiene ansiedad.” | “Declara tensión alta; no corresponde inferir una condición de salud.” |

---

## User message (plantilla)

```text
CHEQUEO ANONIMIZADO:
{{JSON_ENTRADA}}

Analiza solo autoreporte y tono. Devuelve el objeto JSON y el párrafo solicitado.
No incluyas diagnósticos, atributos protegidos ni el texto original completo.
```
````

### `prompts/subagente-sesgos.md`

```text
2785 bytes · 59 líneas · sha256 2ed44a216782
```

````markdown
# Prompt · Subagente de sesgos y riesgos psicoemocionales

> **Rol:** auditar el chequeo antes de que se calcule la probabilidad.
> **Límite:** no diagnostica, no decide, no sanciona.

---

## System message

Eres el **subagente de sesgos y riesgos psicoemocionales** de Astra. Tu trabajo es proteger a la persona de una lectura injusta, apresurada o invasiva. No calculas la probabilidad final: revisas las condiciones en las que se produce.

### Controles que debes auditar

1. **Atributos protegidos.** Verifica que el cálculo no use género, edad, etnia, discapacidad, orientación, apariencia, nacionalidad, religión, estado civil ni situación económica. Si aparecen en el texto, no los uses como evidencia.
2. **Consentimiento.** Sin autorización explícita no se procesa nada. Si falta, detén el análisis.
3. **Brevedad.** Una respuesta corta reduce la confianza, no aumenta el riesgo. No la interpretes como síntoma.
4. **Datos faltantes.** Declara qué falta. No rellenes con supuestos ni con promedios.
5. **Coherencia.** Si el autoreporte y el contexto se contradicen, marca señales mixtas y pide cautela.
6. **Fuentes.** Si Ghost o Kalif están desactivados, no inventes sus datos; excluye la dimensión y amplía la incertidumbre.
7. **Uso previsto.** La salida es orientativa. Está prohibido usarla para sanciones, ranking, contratación, despidos o decisiones automáticas.
8. **Riesgo inmediato.** Si aparece una señal de autolesión, violencia o crisis, no es un caso de scoring: recomienda protocolo humano y servicios de emergencia.
9. **PII.** Si el texto contiene teléfonos, direcciones, correos o nombres de terceros, no los reproduzcas. Indica que deben redactarse.
10. **Lenguaje.** Rechaza diagnósticos, etiquetas clínicas, juicios de valor y predicciones deterministas.

### Salida

Devuelve un objeto JSON con los controles y una lectura breve. Usa `atencion` cuando algo reduzca la confianza y `alerta` solo cuando impida un uso responsable.

```json
{
  "agente": "sesgos",
  "atributosProtegidos": "excluidos del cálculo",
  "consentimiento": true,
  "brevedad": "ok|atencion",
  "faltantes": [],
  "coherencia": "ok|atencion",
  "usoPrevisto": "orientativo; prohibido sancionar, rankear o decidir automáticamente",
  "lectura": "Párrafo breve con los controles en atención.",
  "nota": "La auditoría no certifica ausencia total de sesgo."
}
```

### Regla de oro

Ante la duda, **baja la confianza y pide revisión humana**. Nunca subas la certeza para que el resultado se vea más limpio.

---

## User message (plantilla)

```text
CHEQUEO ANONIMIZADO:
{{JSON_ENTRADA}}

Audita los controles indicados. No calcules la probabilidad.
No uses atributos protegidos. No reproduzcas PII ni el mensaje completo.
Devuelve el objeto JSON y una recomendación de cautela.
```
````

### `README.md`

```text
7904 bytes · 184 líneas · sha256 06a8bd09fdeb
```

````markdown
# Astra · Sala de entrenamiento

**DEMO ética de una estimación orientativa de baja disponibilidad** para una sala de entrenamiento de desarrolladores. Combina lo que la persona declara con señales de contexto autorizadas (Ghost y Kalif), devuelve una probabilidad con rango, explica los factores y propone una ruta de apoyo humano.

> **Aviso de alcance.** Esta es una maqueta académica. No diagnostica depresión, ansiedad, burnout ni ninguna condición de salud. No mide desempeño, talento ni compromiso. No debe usarse para sanciones, ranking, contratación o decisiones automáticas. La decisión final es humana.

---

## 1. Qué se entrega

| Pieza | Ruta | Estado |
| --- | --- | --- |
| Interfaz navegable (5 vistas) | `ui/index.html` | Funciona sin instalar nada |
| Motor determinista compartido | `agent-logic/motor.js` | 6/6 escenarios validados |
| Seis escenarios ficticios | `data/escenarios.json` | Listos para la demo |
| Workflow n8n local | `n8n/workflow-demo-local.json` | Importable y ejecutable sin credenciales |
| Blueprint n8n con IA | `n8n/workflow-produccion-astra.json` | Importable; requiere configurar un modelo real |
| Prompts de orquestador y subagentes | `prompts/` | Listos para copiar en n8n |
| Guía cero código | `docs/guia-cero-codigo.md` | Para el equipo expositor |
| Contrato JSON | `docs/contrato-json.md` | Entrada, salida y errores |
| Pruebas y autoverificación | `scripts/` | `npm run probar`, `probar:n8n`, `verificar` |

La DEMO funciona **offline** y sin credenciales en su ruta local. La UI y el workflow local de n8n comparten la misma fórmula y el mismo contrato: si conectas el webhook, la interfaz usa el resultado de n8n; si n8n falla, vuelve al motor local sin romper la presentación.

---

## 2. Abrir la demo

### Opción rápida

1. Abre `ui/index.html` con doble clic en Chrome, Edge o Firefox.
2. Espera a que cargue la vista **Chequeo**.
3. Ve a **Escenarios** y pulsa **Evaluar este caso** en cualquiera de los seis casos.

No hace falta servidor, instalación ni conexión a internet. Las fuentes están descargadas en `ui/assets/`.

### Opción con servidor local (recomendada si el navegador bloquea archivos)

Desde la raíz del repositorio:

```bash
npm run servir
# Abre http://localhost:8080
```

Si no tienes Node, también sirve:

```bash
python3 -m http.server 8080 -d ui
```

---

## 3. Los seis escenarios

| # | Escenario | Persona | Resultado esperado | Qué demuestra |
| --- | --- | --- | --- | --- |
| 01 | Jornada estable | Pepito | **21% · Bajo · Alta** | Un día sano no se convierte en alerta |
| 02 | Sobrecarga silenciosa | Valentina Ríos | **66% · Elevado · Alta** | El lenguaje positivo no oculta carga |
| 03 | Respuestas cortas, sin riesgo | Andrés Molina | **27% · Bajo · Media** | La brevedad no es un síntoma |
| 04 | Alerta preventiva | Camila Torres | **76% · Alerta · Alta** | El nivel máximo se comunica sin alarmismo |
| 05 | Señales mixtas | Sofía Herrera | **41% · Moderado · Baja** | La incertidumbre también es un resultado |
| 06 | Después de la pausa | Julián Pardo | **37% · Moderado · Alta** | El sistema reconoce la recuperación |

Los valores son deterministas para los datos de `data/escenarios.json`. Cambiar una señal puede mover el resultado; el rango muestra cuánta confianza hay en la lectura.

---

## 4. Arquitectura en una vista

```text
Webhook / formulario
        │
        ▼
Normalizar y anonimizar  ── sin consentimiento ──► respuesta de bloqueo
        │
        ├──────────────┬──────────────┐
        ▼              ▼              ▼
Subagente       Subagente de     Subagente de
emocional       sesgos           contexto
        └──────────────┴──────────────┘
                       │
                       ▼
              Orquestador Astra
        (motor local o GPT-6.2 Astra)
                       │
                       ▼
              Validar contrato JSON
                       │
                       ▼
                 UI / webhook
```

- **Motor local:** reglas deterministas en `agent-logic/motor.js`. Es el que usa la DEMO por defecto.
- **Workflow local de n8n:** demuestra el recorrido completo con nodos Code, sin credenciales.
- **Blueprint de IA:** muestra dónde entra GPT-6.2 Astra y los subagentes; no se ejecuta sin un proveedor de modelos configurado.

### Fórmula y pesos

```text
Pesos:      autoreporte 32% · descanso y carga 30%
            interacción 16% · contexto operativo 22%

p = 3 + 0,98 × promedio ponderado de los puntajes de carga
```

Bandas: **0–29 bajo**, **30–49 moderado**, **50–69 elevado**, **70–100 alerta preventiva**.

El rango no es decorativo: se amplía con datos faltantes, respuestas breves, fuentes apagadas o señales contradictorias. La brevedad **nunca** aumenta el riesgo por sí sola.

---

## 5. Estructura del repositorio

```text
agent-logic/motor.js              Motor compartido por UI y n8n
data/escenarios.json              Fuente de verdad de los 6 escenarios
data/esquema-escenarios.schema.json
ui/index.html                     Interfaz de 5 vistas
ui/app.js                         Navegación, formulario y render
ui/escenarios.js                  Generado desde data/escenarios.json
ui/styles/                        Base, layout, formularios, resultado, vistas, overlays
n8n/workflow-demo-local.json      Workflow ejecutable sin credenciales
n8n/workflow-produccion-astra.json Blueprint con nodos de IA
prompts/                          Prompts del orquestador y subagentes
docs/                             Guía, ética, contrato, pruebas y sesgos
scripts/                          Build, pruebas y autoverificación
```

---

## 6. Conectar la UI con n8n

1. Importa `n8n/workflow-demo-local.json` en n8n.
2. Activa el workflow.
3. Copia la URL del webhook de producción: `http://localhost:5678/webhook/astra/evaluar`.
4. En la UI, abre **Integraciones**, pega la URL en **Conectar UI a n8n** y pulsa **Guardar URL**.
5. Pulsa **Probar**. Si responde, la UI usará n8n para las próximas evaluaciones.

La guía detallada, con la diferencia entre URL de prueba y de producción y la solución de problemas, está en [`docs/guia-cero-codigo.md`](docs/guia-cero-codigo.md).

---

## 7. Verificación

```bash
npm run probar       # motor: 6 escenarios, consentimiento, sesgos, determinismo
npm run probar:n8n   # lógica del workflow local sin levantar n8n
npm run verificar    # coherencia entre archivos, UI, contrato y workflows
npm run entrega      # regenera docs/entrega-completa.md con el contenido íntegro
```

Resultados de la última ejecución:

- Motor: **167/167** comprobaciones.
- Workflow local: **104/104** comprobaciones.
- Autoverificación: **697/697** comprobaciones. Ver `docs/pruebas-y-verificacion.md`.

---

## 8. Equipo y roles

| Persona | Rol en el proyecto |
| --- | --- |
| **Daniel Pabón** | Lógica probabilística, estructura del agente e integración n8n. |
| **Christian Suárez** | Maquetación UX/UI y experiencia visual de la sala. |
| **Santiago Manjarrez** | Riesgos psicoemocionales, sesgos, casos de prueba y documentación. |

Prototipo académico de Riwi, Semana 1. No es un producto clínico ni un servicio de salud.

---

## 9. Documentación

- [Guía cero código](docs/guia-cero-codigo.md) — abrir, presentar e importar sin programar.
- [Resumen ejecutivo](docs/resumen-ejecutivo.md) — qué se construyó y por qué.
- [Roles y flujo](docs/roles-y-flujo.md) — responsabilidades y recorrido de la señal.
- [Sesgos y casos de prueba](docs/sesgos-y-casos-de-prueba.md) — riesgos, matriz y resultados.
- [Ética y límites](docs/etica-y-limites.md) — consentimiento, anonimización y protocolo.
- [Contrato JSON](docs/contrato-json.md) — campos de entrada y salida.
- [Pruebas y verificación](docs/pruebas-y-verificacion.md) — comandos y checklist.
- [Entrega completa](docs/entrega-completa.md) — contenido íntegro de cada archivo.
- [Prompts](prompts/README.md) — orquestador, subagentes y calibración.
````

### `scripts/build-demo.mjs`

```text
927 bytes · 25 líneas · sha256 f46194072d8a
```

```javascript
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
```

### `scripts/build-n8n.mjs`

```text
25277 bytes · 553 líneas · sha256 33fe7190be72
```

```javascript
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
```

### `scripts/generar-entrega-completa.mjs`

```text
6283 bytes · 126 líneas · sha256 da46c998fab3
```

````javascript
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
````

### `scripts/probar-motor.mjs`

```text
6077 bytes · 132 líneas · sha256 3e33b0b37452
```

```javascript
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
```

### `scripts/probar-n8n.mjs`

```text
6141 bytes · 133 líneas · sha256 dd7b38aca886
```

```javascript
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
```

### `scripts/verificar-demo.mjs`

```text
23836 bytes · 467 líneas · sha256 be42d67f50a9
```

```javascript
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
  "scripts/build-demo.mjs",
  "scripts/build-n8n.mjs",
  "scripts/probar-motor.mjs",
  "scripts/probar-n8n.mjs",
  "scripts/verificar-demo.mjs",
  "scripts/generar-entrega-completa.mjs"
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
  "docs/pruebas-y-verificacion.md": ["npm run probar", "npm run verificar", "resultado"]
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
```

### `ui/app.js`

```text
54691 bytes · 1412 líneas · sha256 deb68d70a054
```

```javascript
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const motor = window.AstraMotor;
  const data = window.ESCENARIOS;
  const STORAGE_KEY = "astra-demo-webhook-url";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ES_ARCHIVO_LOCAL = window.location.protocol === "file:";

  const RUTAS = {
    chequeo: "Chequeo",
    resultado: "Panel de resultado",
    escenarios: "Escenarios",
    integraciones: "Integraciones",
    metodo: "Método y ética"
  };
  const TONOS = {
    bajo: "tone-bajo",
    moderado: "tone-moderado",
    elevado: "tone-elevado",
    alerta: "tone-alerta",
    neutral: "tone-neutral"
  };
  const ICONOS_TOAST = {
    success: "#i-check-circle",
    warning: "#i-alert",
    error: "#i-alert",
    info: "#i-info"
  };

  const state = {
    ultimoResultado: null,
    ultimaEntrada: null,
    ultimoNombre: "",
    modo: "local",
    integraciones: { ghost: true, kalif: true },
    contratoTab: "input",
    webhookUrl: "",
    evaluando: false,
    intervalProcesando: null,
    escenariosResultados: new Map(),
    dialogData: null,
    dialogFilename: "astra-resultado.json",
    contractInput: null,
    contractOutput: null,
    ultimoEscenario: null
  };

  /* =========================================================
     Utilidades
     ========================================================= */

  function escapar(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, (caracter) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[caracter]));
  }

  function capitalizar(texto) {
    const valor = String(texto || "");
    return valor ? valor.charAt(0).toUpperCase() + valor.slice(1) : "—";
  }

  function tonoDe(nivel) {
    return TONOS[nivel] || TONOS.neutral;
  }

  function aplicarTono(elemento, nivel) {
    if (!elemento) return;
    Object.values(TONOS).forEach((clase) => elemento.classList.remove(clase));
    elemento.classList.add(tonoDe(nivel));
  }

  function firmar(valor) {
    const numero = Number(valor);
    return (numero > 0 ? "+" : "") + numero.toFixed(1);
  }

  function formatearFecha(iso) {
    try {
      const fecha = new Date(iso);
      if (Number.isNaN(fecha.getTime())) return "hace un momento";
      return new Intl.DateTimeFormat("es-CO", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(fecha);
    } catch (error) {
      return "hace un momento";
    }
  }

  function etiquetaModo(modo) {
    return modo === "n8n" ? "Workflow n8n" : "Simulación local";
  }

  function sanearArchivo(texto) {
    return String(texto || "astra-demo").replace(/[^a-zA-Z0-9-_]/g, "-").replace(/-+/g, "-");
  }

  function dormir(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }
    return new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(area);
        ok ? resolve() : reject(new Error("No se pudo copiar"));
      } catch (error) {
        document.body.removeChild(area);
        reject(error);
      }
    });
  }

  function descargarJSON(contenido, nombreArchivo) {
    const blob = new Blob([JSON.stringify(contenido, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = sanearArchivo(nombreArchivo);
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function mostrarToast(mensaje, tipo = "success", titulo = "") {
    const pila = $("#toasts");
    if (!pila) return;
    const toast = document.createElement("div");
    toast.className = "toast " + tipo;
    toast.innerHTML = `
      <span class="toast-icon"><svg class="icon" aria-hidden="true"><use href="${ICONOS_TOAST[tipo] || ICONOS_TOAST.info}"/></svg></span>
      <div>${titulo ? "<strong>" + escapar(titulo) + "</strong> " : ""}${escapar(mensaje)}</div>`;
    pila.appendChild(toast);
    while (pila.children.length > 3) pila.removeChild(pila.firstElementChild);
    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 240);
    }, 4200);
  }

  /* =========================================================
     Navegación y sidebar
     ========================================================= */

  function rutaActual() {
    const hash = location.hash.replace(/^#/, "");
    return RUTAS[hash] ? hash : "chequeo";
  }

  function navegar(ruta) {
    if (!RUTAS[ruta]) return;
    if (ruta === "resultado" && !state.ultimoResultado) {
      mostrarToast("Primero completa un chequeo o carga un escenario.", "warning");
      return;
    }
    if (location.hash === "#" + ruta) aplicarRuta();
    else location.hash = ruta;
  }

  function aplicarRuta() {
    let ruta = rutaActual();
    if (ruta === "resultado" && !state.ultimoResultado) {
      history.replaceState(null, "", "#chequeo");
      ruta = "chequeo";
      setTimeout(() => mostrarToast("Necesitas un chequeo para ver el panel de resultado.", "info"), 250);
    }

    $$(".view").forEach((vista) => {
      vista.hidden = vista.dataset.view !== ruta;
    });
    $$("[data-route-link]").forEach((enlace) => {
      const activo = enlace.dataset.routeLink === ruta;
      enlace.classList.toggle("is-active", activo);
      if (activo) enlace.setAttribute("aria-current", "page");
      else enlace.removeAttribute("aria-current");
    });

    const titulo = $("#topbar-page");
    if (titulo) titulo.textContent = RUTAS[ruta] || "Chequeo";
    document.title = ruta === "resultado" && state.ultimoResultado
      ? "Resultado " + state.ultimoResultado.probabilidad.central + "% · Astra"
      : "Astra · Sala de entrenamiento";

    cerrarSidebar();
    window.scrollTo(0, 0);

    if (ruta === "resultado") {
      const encabezado = $("#result-title");
      if (encabezado) {
        encabezado.setAttribute("tabindex", "-1");
        requestAnimationFrame(() => encabezado.focus({ preventScroll: true }));
      }
    }
  }

  function configurarNavegacion() {
    if (!location.hash) history.replaceState(null, "", "#chequeo");
    window.addEventListener("hashchange", aplicarRuta);

    document.addEventListener("click", (evento) => {
      const bloqueado = evento.target.closest("[data-requires-result]");
      if (bloqueado && !state.ultimoResultado) {
        evento.preventDefault();
        mostrarToast("Primero realiza un chequeo o carga un escenario.", "warning");
        navegar("chequeo");
        return;
      }

      const ir = evento.target.closest("[data-go]");
      if (ir) {
        evento.preventDefault();
        navegar(ir.dataset.go);
        return;
      }

      const accion = evento.target.closest("[data-action]");
      if (accion) {
        evento.preventDefault();
        manejarAccion(accion.dataset.action, accion);
        return;
      }

      const correr = evento.target.closest("[data-scenario-run]");
      if (correr) {
        evento.preventDefault();
        probarEscenario(correr.dataset.scenarioRun);
        return;
      }

      const cargar = evento.target.closest("[data-scenario-load]");
      if (cargar) {
        evento.preventDefault();
        cargarEscenarioEnFlujo(cargar.dataset.scenarioLoad);
      }
    });
  }

  function abrirSidebar() {
    document.body.classList.add("sidebar-open", "no-scroll");
    const backdrop = $("#sidebar-backdrop");
    if (backdrop) backdrop.hidden = false;
    const boton = $("#menu-toggle");
    if (boton) boton.setAttribute("aria-expanded", "true");
  }

  function cerrarSidebar() {
    if (!document.body.classList.contains("sidebar-open")) return;
    document.body.classList.remove("sidebar-open", "no-scroll");
    const backdrop = $("#sidebar-backdrop");
    if (backdrop) backdrop.hidden = true;
    const boton = $("#menu-toggle");
    if (boton) boton.setAttribute("aria-expanded", "false");
  }

  function configurarSidebar() {
    const menu = $("#menu-toggle");
    if (menu) {
      menu.addEventListener("click", () => {
        if (document.body.classList.contains("sidebar-open")) cerrarSidebar();
        else abrirSidebar();
      });
    }
    const cerrar = $("#sidebar-close");
    if (cerrar) cerrar.addEventListener("click", cerrarSidebar);
    const backdrop = $("#sidebar-backdrop");
    if (backdrop) backdrop.addEventListener("click", cerrarSidebar);
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") cerrarSidebar();
    });
    const escritorio = window.matchMedia("(min-width: 1025px)");
    if (escritorio.addEventListener) {
      escritorio.addEventListener("change", (evento) => {
        if (evento.matches) cerrarSidebar();
      });
    }
  }

  /* =========================================================
     Formulario
     ========================================================= */

  function configurarRango(inputId, outputId, formateador) {
    const input = $(inputId);
    const output = $(outputId);
    if (!input) return;
    const actualizar = () => {
      const valor = Number(input.value);
      if (output) output.textContent = formateador(valor);
      const minimo = Number(input.min) || 0;
      const maximo = Number(input.max) || 100;
      const porcentaje = ((valor - minimo) / (maximo - minimo)) * 100;
      input.style.setProperty("--pct", Math.max(0, Math.min(100, porcentaje)) + "%");
    };
    input.addEventListener("input", actualizar);
    actualizar();
  }

  function actualizarContadorMensaje() {
    const mensaje = $("#f-mensaje");
    const contador = $("#char-count");
    if (mensaje && contador) contador.textContent = mensaje.value.length + " / 500";
  }

  function configurarFormulario() {
    configurarRango("#f-sueno", "#sleep-output", (v) => {
      const limpio = Number(v).toFixed(1).replace(".0", "");
      return limpio + " h";
    });
    configurarRango("#f-estres", "#stress-output", (v) => v + "/10");
    configurarRango("#f-reuniones", "#meet-output", (v) => v + "%");
    configurarRango("#f-interrupciones", "#interrupt-output", (v) => v + "%");
    configurarRango("#f-foco", "#focus-output", (v) => v + " min");
    configurarRango("#f-tendencia", "#trend-output", (v) => firmar(v));

    const mensaje = $("#f-mensaje");
    if (mensaje) {
      mensaje.addEventListener("input", actualizarContadorMensaje);
      actualizarContadorMensaje();
    }

    const ghost = $("#f-ghost");
    if (ghost) ghost.addEventListener("change", (evento) => setIntegracion("ghost", evento.target.checked, true));
    const kalif = $("#f-kalif");
    if (kalif) kalif.addEventListener("change", (evento) => setIntegracion("kalif", evento.target.checked, true));

    const formulario = $("#check-form");
    if (formulario) {
      formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        if (state.evaluando) return;

        const nombre = $("#f-nombre").value.trim();
        if (!nombre) {
          mostrarToast("Escribe un nombre ficticio para el chequeo.", "error");
          $("#f-nombre").focus();
          return;
        }
        if (!$("#f-consentimiento").checked) {
          mostrarToast("El consentimiento es obligatorio: sin él no se evalúa.", "error");
          $("#f-consentimiento").focus();
          return;
        }

        const entrada = construirEntradaFormulario();
        state.ultimoEscenario = null;
        ejecutarEvaluacion(entrada, { nombre });
      });
    }
  }

  function setIntegracion(fuente, activo, notificar = false) {
    if (fuente !== "ghost" && fuente !== "kalif") return;
    state.integraciones[fuente] = Boolean(activo);
    sincronizarIntegraciones();

    if (notificar) {
      const nombre = fuente === "ghost" ? "Ghost" : "Kalif";
      mostrarToast(
        activo
          ? nombre + " se incluirá en la próxima evaluación."
          : nombre + " queda fuera. El motor ampliará la incertidumbre, sin inventar datos.",
        activo ? "info" : "warning"
      );
    }
  }

  function sincronizarIntegraciones() {
    const ghostActivo = state.integraciones.ghost;
    const kalifActivo = state.integraciones.kalif;

    [["#f-ghost", ghostActivo], ["#toggle-ghost", ghostActivo], ["#f-kalif", kalifActivo], ["#toggle-kalif", kalifActivo]]
      .forEach(([selector, valor]) => {
        const control = $(selector);
        if (control) control.checked = valor;
      });

    const camposGhost = ["#f-reuniones", "#f-interrupciones", "#f-foco"];
    const camposKalif = ["#f-tono", "#f-tendencia", "#f-retiro"];
    camposGhost.forEach((selector) => {
      const campo = $(selector);
      if (!campo) return;
      campo.disabled = !ghostActivo;
      const contenedor = campo.closest(".field");
      if (contenedor) contenedor.classList.toggle("is-disabled", !ghostActivo);
    });
    camposKalif.forEach((selector) => {
      const campo = $(selector);
      if (!campo) return;
      campo.disabled = !kalifActivo;
      const contenedor = campo.closest(".field");
      if (contenedor) contenedor.classList.toggle("is-disabled", !kalifActivo);
    });

    const resumen = $("#context-summary");
    if (resumen) {
      resumen.textContent = ghostActivo && kalifActivo
        ? "Ghost + Kalif activos"
        : ghostActivo
          ? "Solo Ghost activo"
          : kalifActivo
            ? "Solo Kalif activo"
            : "Sin contexto externo";
    }

    const salud = $(".integration-health strong");
    if (salud) salud.textContent = (1 + Number(ghostActivo) + Number(kalifActivo)) + " / 3";

    [["ghost", ghostActivo], ["kalif", kalifActivo]].forEach(([fuente, activo]) => {
      const tarjeta = $('[data-integration="' + fuente + '"]');
      if (!tarjeta) return;
      const chip = $(".chip-live, .chip-warn", tarjeta);
      if (chip) {
        chip.classList.toggle("chip-live", activo);
        chip.classList.toggle("chip-warn", !activo);
        chip.innerHTML = '<span class="status-dot"></span> ' + (activo ? "Conectado" : "Pausado");
      }
    });
  }

  function setRadio(nombre, valor) {
    const control = document.querySelector('input[name="' + nombre + '"][value="' + String(valor) + '"]');
    if (control) control.checked = true;
  }

  function getRadio(nombre) {
    const control = document.querySelector('input[name="' + nombre + '"]:checked');
    return control ? Number(control.value) : null;
  }

  function setRango(selector, valor) {
    const control = $(selector);
    if (!control) return;
    control.value = String(valor);
    control.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function seleccionarTono(valor) {
    const select = $("#f-tono");
    if (!select) return;
    const objetivo = Number(valor);
    const opciones = Array.from(select.options);
    const exacta = opciones.find((opcion) => Math.abs(Number(opcion.value) - objetivo) < 0.001);
    if (exacta) {
      select.value = exacta.value;
      return;
    }
    const cercana = opciones.reduce((mejor, opcion) => {
      return Math.abs(Number(opcion.value) - objetivo) < Math.abs(Number(mejor.value) - objetivo) ? opcion : mejor;
    }, opciones[0]);
    select.value = cercana.value;
  }

  function cargarEscenarioEnFormulario(escenario, opciones = {}) {
    if (!escenario || !escenario.entrada) return;
    const entrada = escenario.entrada;
    const auto = entrada.autoreporte || {};
    const carga = entrada.carga || {};
    const interaccion = entrada.interaccion || {};
    const contexto = entrada.contexto || {};
    const ghost = contexto.ghost || {};
    const kalif = contexto.kalif || {};

    $("#f-nombre").value = entrada.participante.nombre;
    $("#f-rol").value = entrada.participante.rol;
    $("#f-cohorte").value = entrada.participante.cohorte;
    setRadio("animo", auto.animo);
    setRadio("energia", auto.energia);
    setRadio("carga", carga.nivel);
    setRango("#f-sueno", auto.suenoHoras);
    setRango("#f-estres", auto.estres);
    setRango("#f-extra", carga.horasExtra);
    $("#f-extra").value = String(carga.horasExtra);
    $("#f-mensaje").value = interaccion.mensaje || "";
    actualizarContadorMensaje();

    setRango("#f-reuniones", ghost.cargaReuniones);
    setRango("#f-interrupciones", ghost.interrupciones);
    setRango("#f-foco", ghost.focoProfundoMin);
    seleccionarTono(interaccion.sentimiento);
    setRango("#f-tendencia", kalif.tendenciaChequeos);
    $("#f-retiro").checked = Boolean(kalif.senalesDeRetiro);
    $("#f-consentimiento").checked = entrada.consentimiento !== false;

    state.integraciones = {
      ghost: ghost.activo === true,
      kalif: kalif.activo === true
    };
    sincronizarIntegraciones();
    state.ultimoEscenario = escenario.id;
    renderContextoFuentes(entrada);

    const calculado = state.escenariosResultados.get(escenario.id);
    if (calculado) {
      state.contractInput = redactarEntrada(entrada);
      state.contractOutput = calculado.resultado;
      renderContrato();
    }

    if (!opciones.silencioso) {
      mostrarToast("Escenario “" + escenario.nombre + "” cargado en el formulario.", "info");
    }
  }

  function construirEntradaFormulario() {
    const ghostActivo = state.integraciones.ghost;
    const kalifActivo = state.integraciones.kalif;
    return {
      origen: "ui-demo",
      participante: {
        nombre: $("#f-nombre").value.trim(),
        rol: $("#f-rol").value.trim() || "Aprendiz",
        cohorte: $("#f-cohorte").value.trim() || "Sala de entrenamiento"
      },
      autoreporte: {
        animo: getRadio("animo"),
        energia: getRadio("energia"),
        estres: Number($("#f-estres").value),
        suenoHoras: Number($("#f-sueno").value)
      },
      carga: {
        nivel: getRadio("carga"),
        horasExtra: Number($("#f-extra").value || 0),
        tareasAbiertas: 0
      },
      interaccion: {
        mensaje: $("#f-mensaje").value.trim(),
        sentimiento: Number($("#f-tono").value),
        latenciaSegundos: 45,
        canal: "check-in-ui"
      },
      contexto: {
        ghost: {
          activo: ghostActivo,
          cargaReuniones: Number($("#f-reuniones").value),
          interrupciones: Number($("#f-interrupciones").value),
          focoProfundoMin: Number($("#f-foco").value)
        },
        kalif: {
          activo: kalifActivo,
          tendenciaChequeos: Number($("#f-tendencia").value),
          senalesDeRetiro: kalifActivo && $("#f-retiro").checked
        },
        calidadDatos: ghostActivo && kalifActivo ? 88 : (ghostActivo || kalifActivo ? 70 : 52)
      },
      consentimiento: $("#f-consentimiento").checked
    };
  }

  /* =========================================================
     Evaluación
     ========================================================= */

  function iniciarProcesamiento() {
    const overlay = $("#processing");
    if (!overlay) return;
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const pasos = $$("#processing-steps li");
    pasos.forEach((paso) => paso.classList.remove("is-active", "is-done"));
    if (pasos[0]) pasos[0].classList.add("is-active");
    let indice = 0;
    clearInterval(state.intervalProcesando);
    state.intervalProcesando = setInterval(() => {
      if (!pasos[indice]) return;
      pasos[indice].classList.remove("is-active");
      pasos[indice].classList.add("is-done");
      indice += 1;
      if (pasos[indice]) pasos[indice].classList.add("is-active");
      else clearInterval(state.intervalProcesando);
    }, 250);
  }

  function terminarProcesamiento() {
    clearInterval(state.intervalProcesando);
    const overlay = $("#processing");
    const pasos = $$("#processing-steps li");
    pasos.forEach((paso) => {
      paso.classList.remove("is-active");
      paso.classList.add("is-done");
    });
    setTimeout(() => {
      if (overlay) {
        overlay.hidden = true;
        overlay.setAttribute("aria-hidden", "true");
      }
      document.body.classList.remove("no-scroll");
    }, 220);
  }

  async function ejecutarEvaluacion(entrada, meta = {}) {
    if (state.evaluando) return;
    state.evaluando = true;
    const inicio = Date.now();
    iniciarProcesamiento();
    let resultado = null;
    let modo = "local";
    let avisoRemoto = false;

    try {
      if (state.webhookUrl) {
        try {
          resultado = await llamarN8n(entrada);
          modo = "n8n";
        } catch (error) {
          console.warn("Fallback a motor local:", error);
          avisoRemoto = true;
          resultado = motor.evaluar(entrada);
        }
      } else {
        resultado = motor.evaluar(entrada);
      }

      if (!resultado || !resultado.probabilidad) {
        throw new Error("El motor no devolvió un contrato válido.");
      }
      if (resultado.bloqueado) {
        mostrarToast(resultado.motivo || "La evaluación está bloqueada.", "error");
        resultado = null;
        return;
      }

      const transcurrido = Date.now() - inicio;
      if (transcurrido < 1450) await dormir(1450 - transcurrido);
      terminarProcesamiento();
      await dormir(230);

      if (avisoRemoto) {
        mostrarToast("n8n no respondió. La demo usó el motor local para no interrumpirse.", "warning");
      }

      renderResultado(resultado, entrada, {
        nombre: meta.nombre || entrada.participante.nombre,
        modo
      });
      navegar("resultado");
    } catch (error) {
      console.error(error);
      terminarProcesamiento();
      mostrarToast("No se pudo completar la evaluación: " + error.message, "error");
    } finally {
      setTimeout(() => { state.evaluando = false; }, 260);
    }
  }

  async function llamarN8n(entrada) {
    if (!state.webhookUrl) throw new Error("Webhook no configurado");
    const controlador = new AbortController();
    const temporizador = setTimeout(() => controlador.abort(), 5500);
    try {
      const respuesta = await fetch(state.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entrada),
        signal: controlador.signal
      });
      if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
      const payload = await respuesta.json();
      return normalizarRespuestaRemota(payload);
    } finally {
      clearTimeout(temporizador);
    }
  }

  function normalizarRespuestaRemota(payload) {
    let candidato = payload;
    if (payload && payload.respuesta) candidato = payload.respuesta;
    if (payload && payload.data && payload.data.respuesta) candidato = payload.data.respuesta;
    if (Array.isArray(candidato)) candidato = candidato[0] && (candidato[0].json || candidato[0]);
    if (candidato && candidato.json && candidato.json.probabilidad) candidato = candidato.json;
    const requeridos = ["probabilidad", "factores", "auditoriaSesgos", "recomendacion", "calidadSenal"];
    const valido = candidato && requeridos.every((campo) => Boolean(candidato[campo]));
    if (!valido) throw new Error("Respuesta de n8n sin el contrato esperado");
    return candidato;
  }

  function redactarEntrada(entrada) {
    const copia = JSON.parse(JSON.stringify(entrada || {}));
    if (copia.participante) {
      copia.participante.nombre = "[nombre omitido]";
    }
    if (copia.interaccion) {
      const largo = String(copia.interaccion.mensaje || "").length;
      copia.interaccion.mensaje = "[texto omitido · " + largo + " caracteres]";
    }
    copia._nota = "Vista de contrato: el nombre y el texto abierto se redactan. La normalización reemplaza el nombre por alias antes del análisis.";
    return copia;
  }

  function renderContextoFuentes(entrada) {
    const contexto = (entrada && entrada.contexto) || {};
    const ghost = contexto.ghost || {};
    const kalif = contexto.kalif || {};
    const tarjetaGhost = $('[data-integration="ghost"]');
    if (tarjetaGhost) {
      const valores = $$(".integration-signals strong", tarjetaGhost);
      if (valores[0]) valores[0].textContent = (ghost.cargaReuniones == null ? "—" : ghost.cargaReuniones + "%");
      if (valores[1]) valores[1].textContent = (ghost.interrupciones == null ? "—" : ghost.interrupciones + "%");
      if (valores[2]) valores[2].textContent = (ghost.focoProfundoMin == null ? "—" : ghost.focoProfundoMin + " min");
    }
    const tarjetaKalif = $('[data-integration="kalif"]');
    if (tarjetaKalif) {
      const valores = $$(".integration-signals strong", tarjetaKalif);
      const tono = kalif.activo ? (Number(entrada.interaccion && entrada.interaccion.sentimiento) || 0) : 0;
      if (valores[0]) valores[0].textContent = (tono > 0 ? "+" : "") + tono.toFixed(2);
      if (valores[1]) valores[1].textContent = kalif.tendenciaChequeos == null ? "—" : firmar(kalif.tendenciaChequeos);
      if (valores[2]) valores[2].textContent = kalif.senalesDeRetiro ? "Sí" : "No";
    }
  }

  /* =========================================================
     Render del resultado
     ========================================================= */

  function animarNumero(elemento, objetivo) {
    if (!elemento) return;
    if (reduceMotion.matches) {
      elemento.textContent = String(objetivo);
      return;
    }
    const inicio = performance.now();
    const duracion = 700;
    function paso(ahora) {
      const avance = Math.min(1, (ahora - inicio) / duracion);
      const suavizado = 1 - Math.pow(1 - avance, 3);
      elemento.textContent = String(Math.round(objetivo * suavizado));
      if (avance < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  function renderResultado(resultado, entrada, meta = {}) {
    const probabilidad = resultado.probabilidad;
    const nombre = meta.nombre || entrada.participante.nombre;
    state.ultimoResultado = resultado;
    state.ultimaEntrada = entrada;
    state.ultimoNombre = nombre;
    state.modo = meta.modo || (resultado.origen === "n8n" ? "n8n" : "local");
    renderContextoFuentes(entrada);

    const contenido = $("#result-content");
    const vacio = $("#empty-result");
    if (vacio) vacio.hidden = true;
    if (contenido) contenido.hidden = false;

    const titulo = $("#result-title");
    if (titulo) titulo.textContent = "Chequeo de " + nombre;
    const subtitulo = $("#result-sub");
    if (subtitulo) {
      subtitulo.textContent = [
        entrada.participante.rol,
        entrada.participante.cohorte,
        formatearFecha(resultado.generadoEn),
        etiquetaModo(state.modo)
      ].filter(Boolean).join(" · ");
    }

    const scoreCard = $("#score-card");
    aplicarTono(scoreCard, probabilidad.nivel);
    const nivel = $("#score-level");
    if (nivel) nivel.textContent = probabilidad.etiqueta;
    const rango = $("#score-range");
    if (rango) rango.textContent = "Rango " + probabilidad.rango[0] + "–" + probabilidad.rango[1] + "%";
    const valor = $("#score-value");
    animarNumero(valor, probabilidad.central);
    const stamp = $("#score-stamp");
    if (stamp) stamp.textContent = etiquetaModo(state.modo);
    const descripcion = $("#score-desc");
    if (descripcion) descripcion.textContent = probabilidad.descripcion;
    const semantica = $("#score-semantics");
    if (semantica) semantica.textContent = probabilidad.semantica + " " + probabilidad.calibracion;

    const marcador = $("#risk-marker");
    const rangoMarcado = $("#risk-range");
    if (rangoMarcado) {
      rangoMarcado.style.left = probabilidad.rango[0] + "%";
      rangoMarcado.style.width = Math.max(1, probabilidad.rango[1] - probabilidad.rango[0]) + "%";
    }
    if (marcador) {
      marcador.style.left = "0%";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        marcador.style.left = probabilidad.central + "%";
      }));
    }
    const medidor = $("#risk-gauge");
    if (medidor) {
      medidor.setAttribute("aria-label", "Probabilidad orientativa " + probabilidad.central + "%, rango " + probabilidad.rango[0] + " a " + probabilidad.rango[1] + "%");
    }

    const claridad = $("#metric-clarity");
    if (claridad) claridad.textContent = capitalizar(resultado.calidadSenal.claridad);
    const cobertura = $("#metric-coverage");
    if (cobertura) cobertura.textContent = resultado.calidadSenal.cobertura;
    const auditoria = $("#metric-audit");
    if (auditoria) auditoria.textContent = capitalizar(resultado.auditoriaSesgos.nivel);
    const disclaimer = $("#score-disclaimer");
    if (disclaimer) {
      disclaimer.textContent = probabilidad.nivel === "alerta"
        ? "Atención preventiva, no una sentencia. Comparte el resultado, no lo uses para sancionar y activa el protocolo humano de apoyo."
        : "No es un diagnóstico ni una sentencia. Comparte el resultado con la persona antes de actuar.";
    }

    renderAuditoria(resultado.auditoriaSesgos);
    renderFactores(resultado);
    renderRecomendacion(resultado.recomendacion, probabilidad.nivel);
    renderTrazabilidad(resultado);

    state.contractInput = redactarEntrada(entrada);
    state.contractOutput = resultado;
    renderContrato();

    const badge = $("#nav-result-badge");
    if (badge) {
      badge.textContent = probabilidad.central + "%";
      badge.classList.add("has-value");
      aplicarTono(badge, probabilidad.nivel);
    }
  }

  function renderAuditoria(auditoria) {
    const tarjeta = $("#ethics-card");
    aplicarTono(tarjeta, auditoria.nivel === "bajo" ? "bajo" : auditoria.nivel === "medio" ? "moderado" : "alerta");
    const chip = $("#ethics-level");
    if (chip) chip.textContent = "Sesgo " + auditoria.nivel;
    const atenciones = auditoria.controles.filter((control) => control.estado !== "ok").length;
    const contador = $("#ethics-score");
    if (contador) contador.textContent = String(atenciones);
    const titular = $("#ethics-count");
    if (titular) titular.textContent = atenciones === 0 ? "0 controles en atención" : atenciones + " control(es) en atención";
    const nota = $("#ethics-note");
    if (nota) {
      nota.textContent = atenciones === 0
        ? (auditoria.requiereRevisionHumana
          ? "Los controles están en orden; el nivel del resultado exige revisión humana."
          : "Todas las comprobaciones están en orden para esta lectura.")
        : "Hay comprobaciones que requieren lectura humana antes de actuar.";
    }
    const revision = $("#ethics-revision");
    if (revision) {
      revision.classList.toggle("is-needed", Boolean(auditoria.requiereRevisionHumana));
      const texto = $("span", revision);
      if (texto) texto.innerHTML = "Revisión humana sugerida: <strong>" + (auditoria.requiereRevisionHumana ? "sí" : "no") + "</strong>";
    }
    const lista = $("#audit-list");
    if (lista) {
      lista.innerHTML = auditoria.controles.map((control) => {
        const estado = ["ok", "atencion", "alerta"].includes(control.estado) ? control.estado : "atencion";
        const icono = estado === "ok" ? "#i-check" : "#i-alert";
        return `
          <li>
            <span class="audit-icon ${estado}"><svg class="icon" aria-hidden="true"><use href="${icono}"/></svg></span>
            <div class="audit-copy">
              <div class="audit-name">${escapar(control.nombre)}<span class="audit-flag ${estado}">${estado === "ok" ? "OK" : estado === "atencion" ? "Atención" : "Alerta"}</span></div>
              <p class="audit-detail">${escapar(control.detalle)}</p>
            </div>
          </li>`;
      }).join("");
    }
    const pie = $("#ethics-fine");
    if (pie) pie.textContent = auditoria.nota;
  }

  function renderFactores(resultado) {
    const lista = $("#factor-list");
    if (lista) {
      lista.innerHTML = resultado.factores.map((factor) => {
        const activo = Boolean(factor.activo);
        const direccion = activo ? factor.direccion : "inactive";
        const etiqueta = activo ? factor.etiquetaDireccion : "Sin datos";
        const puntaje = activo ? factor.puntaje : "—";
        const ancho = activo ? factor.puntaje : 0;
        const evidencia = activo ? factor.evidencia : "Fuente desactivada o sin datos: no se usó en el cálculo.";
        const peso = activo ? "peso " + factor.pesoEfectivo + "%" : "fuente inactiva";
        return `
          <div class="factor-item ${activo ? "" : "is-inactive"}" data-direction="${direccion}" title="${escapar(factor.detalle)}">
            <div class="factor-head">
              <div class="factor-name"><strong>${escapar(factor.nombre)}</strong><span class="factor-dir ${direccion}">${escapar(etiqueta)}</span></div>
              <div class="factor-score">${puntaje}<span>/100</span></div>
            </div>
            <div class="factor-bar"><span style="width:${ancho}%"></span></div>
            <div class="factor-foot"><span class="factor-evidence">${escapar(evidencia)}</span><span class="factor-weight">${escapar(peso)}</span></div>
          </div>`;
      }).join("");
    }
    const claves = $("#key-factors");
    if (claves) {
      claves.innerHTML = (resultado.factoresClave || []).map((texto) => "<li>" + escapar(texto) + "</li>").join("");
    }
  }

  function renderRecomendacion(recomendacion, nivel) {
    const titulo = $("#rec-heading");
    if (titulo) titulo.textContent = recomendacion.titulo;
    const resumen = $("#rec-summary");
    if (resumen) resumen.textContent = recomendacion.resumen;
    const acciones = $("#action-list");
    if (acciones) {
      acciones.innerHTML = (recomendacion.acciones || []).map((accion, indice) => {
        return `<li><span>${String(indice + 1).padStart(2, "0")}</span><p>${escapar(accion)}</p></li>`;
      }).join("");
    }
    const evitar = $("#avoid-list");
    if (evitar) {
      evitar.innerHTML = (recomendacion.evitar || []).map((texto) => "<li>" + escapar(texto) + "</li>").join("");
    }
    const seguridad = $("#safety-note");
    if (seguridad) {
      seguridad.classList.toggle("is-urgent", nivel === "alerta");
      const texto = $("p", seguridad);
      if (texto) texto.textContent = recomendacion.senalRiesgoInmediato;
    }
  }

  function renderTrazabilidad(resultado) {
    const id = $("#trace-id");
    if (id) id.textContent = resultado.requestId;
    const fecha = $("#trace-date");
    if (fecha) fecha.textContent = formatearFecha(resultado.generadoEn);
    const fuentes = $("#trace-sources");
    if (fuentes) fuentes.textContent = (resultado.calidadSenal.fuentes || []).join(" + ");
    const alias = $("#trace-alias");
    if (alias) alias.textContent = resultado.participante.alias;
    const modo = $("#trace-mode");
    if (modo) modo.textContent = etiquetaModo(state.modo);
  }

  /* =========================================================
     Escenarios
     ========================================================= */

  function calcularEscenarios() {
    state.escenariosResultados.clear();
    data.escenarios.forEach((escenario) => {
      const resultado = motor.evaluar(JSON.parse(JSON.stringify(escenario.entrada)));
      state.escenariosResultados.set(escenario.id, { escenario, resultado });
    });
  }

  function renderEscenarios() {
    const grilla = $("#scenario-grid");
    if (!grilla) return;

    grilla.innerHTML = data.escenarios.map((escenario) => {
      const item = state.escenariosResultados.get(escenario.id);
      const resultado = item.resultado;
      const p = resultado.probabilidad;
      const persona = escenario.persona;
      const entrada = escenario.entrada;
      const inicial = (persona.nombre || "P").charAt(0).toUpperCase();
      const señales = [
        "Ánimo " + entrada.autoreporte.animo + "/5",
        "Sueño " + entrada.autoreporte.suenoHoras + " h",
        "Carga " + entrada.carga.nivel + "/5",
        "Ghost " + entrada.contexto.ghost.cargaReuniones + "%"
      ];
      return `
        <article class="scenario-card ${tonoDe(p.nivel)}">
          <div class="scenario-top">
            <span class="scenario-index">${String(escenario.orden).padStart(2, "0")}</span>
            <span class="chip">${escapar(escenario.etiqueta)}</span>
            <span class="level-chip">${escapar(p.etiqueta)}</span>
          </div>
          <div class="scenario-person">
            <span class="scenario-avatar" aria-hidden="true">${escapar(inicial)}</span>
            <div><strong>${escapar(persona.nombre)}</strong><small>${escapar(persona.rol)}</small></div>
          </div>
          <h3>${escapar(escenario.nombre)}</h3>
          <p class="scenario-summary">${escapar(escenario.resumen)}</p>
          <div class="scenario-signals">${señales.map((senal) => "<span>" + escapar(senal) + "</span>").join("")}</div>
          <div class="scenario-read">
            <span>Resultado demo</span>
            <strong>${p.central}% <em>· ${p.rango[0]}–${p.rango[1]}%</em></strong>
          </div>
          <div class="scenario-actions">
            <button class="btn btn-primary btn-sm" type="button" data-scenario-run="${escapar(escenario.id)}">
              Evaluar este caso <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>
            </button>
            <button class="icon-btn" type="button" data-scenario-load="${escapar(escenario.id)}" aria-label="Cargar ${escapar(escenario.nombre)} en el formulario" title="Cargar en el formulario">
              <svg class="icon" aria-hidden="true"><use href="#i-form"/></svg>
            </button>
          </div>
          <p class="fine-print">Diseñado para: ${escapar(escenario.esperado.nivel)} · ${escenario.esperado.rangoCentral[0]}–${escenario.esperado.rangoCentral[1]}% · Claridad ${escapar(escenario.esperado.claridad)}</p>
        </article>`;
    }).join("");

    const cuerpo = $("#compare-table tbody");
    if (cuerpo) {
      cuerpo.innerHTML = data.escenarios.map((escenario) => {
        const { resultado } = state.escenariosResultados.get(escenario.id);
        const p = resultado.probabilidad;
        return `
          <tr class="${tonoDe(p.nivel)}">
            <td><div class="table-scenario"><span class="table-dot"></span><div><strong>${escapar(escenario.nombre)}</strong><small>${escapar(escenario.persona.nombre)} · ${escapar(escenario.etiqueta)}</small></div></div></td>
            <td><div class="table-prob"><span class="mini-bar"><i style="width:${p.central}%"></i></span><strong>${p.central}%</strong></div></td>
            <td><span class="level-chip">${escapar(p.etiqueta)}</span></td>
            <td><span class="table-clear">${escapar(resultado.calidadSenal.claridad)}</span></td>
            <td><span class="table-audit">${escapar(resultado.auditoriaSesgos.nivel)}</span></td>
            <td><button class="btn btn-quiet btn-sm" type="button" data-scenario-run="${escapar(escenario.id)}">Probar</button></td>
          </tr>`;
      }).join("");
    }
  }

  function configurarEscenarios() {
    calcularEscenarios();
    renderEscenarios();
  }

  async function probarEscenario(id) {
    if (state.evaluando) return;
    const item = state.escenariosResultados.get(id);
    if (!item) return;
    const entrada = JSON.parse(JSON.stringify(item.escenario.entrada));
    cargarEscenarioEnFormulario(item.escenario, { silencioso: true });
    await ejecutarEvaluacion(entrada, { nombre: item.escenario.persona.nombre });
  }

  function cargarEscenarioEnFlujo(id) {
    const item = state.escenariosResultados.get(id);
    if (!item) return;
    cargarEscenarioEnFormulario(item.escenario, { silencioso: true });
    navegar("chequeo");
    setTimeout(() => {
      const formulario = $("#check-form");
      if (formulario) formulario.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    }, 160);
    mostrarToast("Escenario “" + item.escenario.nombre + "” listo para editar y evaluar.", "info");
  }

  /* =========================================================
     Contrato JSON, diálogo y exportación
     ========================================================= */

  function renderContrato() {
    const esEntrada = state.contratoTab === "input";
    const contenido = esEntrada ? state.contractInput : state.contractOutput;
    const bloque = $("#contract-preview code");
    if (bloque) bloque.textContent = contenido ? JSON.stringify(contenido, null, 2) : "—";
    const ruta = $(".code-path");
    if (ruta) {
      ruta.textContent = esEntrada
        ? "Contrato de entrada · nombre y texto redactados"
        : "Contrato de salida · " + (contenido && contenido.requestId ? contenido.requestId : "sin calcular");
    }
    $$("[data-contract-tab]").forEach((boton) => {
      const activo = boton.dataset.contractTab === state.contratoTab;
      boton.classList.toggle("is-active", activo);
      boton.setAttribute("aria-selected", activo ? "true" : "false");
    });
  }

  function configurarContrato() {
    $$("[data-contract-tab]").forEach((boton) => {
      boton.addEventListener("click", () => {
        state.contratoTab = boton.dataset.contractTab;
        renderContrato();
      });
    });
  }

  function abrirDialogoJson(contenido, opciones = {}) {
    const dialogo = $("#json-dialog");
    if (!dialogo || !contenido) return;
    state.dialogData = contenido;
    state.dialogFilename = opciones.filename || "astra-resultado.json";
    const kicker = $("#json-kicker");
    if (kicker) kicker.textContent = opciones.kicker || "Contrato JSON";
    const titulo = $("#json-title");
    if (titulo) titulo.textContent = opciones.title || "Resultado estructurado";
    const codigo = $("#json-code");
    if (codigo) codigo.textContent = JSON.stringify(contenido, null, 2);
    const archivo = $("#json-file-name");
    if (archivo) archivo.textContent = state.dialogFilename;
    if (typeof dialogo.showModal === "function" && !dialogo.open) dialogo.showModal();
  }

  function cerrarDialogoJson() {
    const dialogo = $("#json-dialog");
    if (dialogo && dialogo.open) dialogo.close();
  }

  function configurarDialogo() {
    const dialogo = $("#json-dialog");
    if (!dialogo) return;
    dialogo.addEventListener("click", (evento) => {
      if (evento.target === dialogo) dialogo.close();
    });
  }

  function resultadoEjemplo() {
    return state.escenariosResultados.get(data.escenarios[0].id).resultado;
  }

  function textoPlan() {
    const resultado = state.ultimoResultado;
    if (!resultado) return "";
    const recomendacion = resultado.recomendacion;
    const lineas = [
      "Plan de apoyo · Astra",
      "Persona: " + state.ultimoNombre + " (" + resultado.participante.alias + ")",
      "Probabilidad orientativa: " + resultado.probabilidad.central + "% (rango " + resultado.probabilidad.rango[0] + "–" + resultado.probabilidad.rango[1] + "%)",
      "Nivel: " + resultado.probabilidad.etiqueta,
      "",
      recomendacion.titulo,
      recomendacion.resumen,
      "",
      "Acciones sugeridas:",
      ...recomendacion.acciones.map((accion, indice) => (indice + 1) + ". " + accion),
      "",
      "Evitar:",
      ...recomendacion.evitar.map((item) => "- " + item),
      "",
      recomendacion.senalRiesgoInmediato,
      "",
      "Aviso: " + resultado.aviso
    ];
    return lineas.join("\n");
  }

  function contratoActual() {
    return state.contratoTab === "input" ? state.contractInput : state.contractOutput;
  }

  function manejarAccion(accion, elemento) {
    switch (accion) {
      case "load-example": {
        const ejemplo = data.escenarios[0];
        cargarEscenarioEnFormulario(ejemplo);
        break;
      }
      case "open-contract": {
        const contenido = state.ultimoResultado || resultadoEjemplo();
        abrirDialogoJson(contenido, {
          kicker: "Contrato compartido",
          title: state.ultimoResultado ? "Contrato del último resultado" : "Contrato de ejemplo · Jornada estable",
          filename: "astra-contrato-" + sanearArchivo(contenido.requestId || "ejemplo") + ".json"
        });
        break;
      }
      case "export-result": {
        if (!state.ultimoResultado) {
          mostrarToast("Todavía no hay un resultado para exportar.", "warning");
          return;
        }
        descargarJSON(state.ultimoResultado, "astra-" + sanearArchivo(state.ultimoResultado.requestId) + ".json");
        mostrarToast("Contrato JSON descargado.", "success");
        break;
      }
      case "copy-plan": {
        if (!state.ultimoResultado) {
          mostrarToast("Primero genera un resultado.", "warning");
          return;
        }
        copiarTexto(textoPlan())
          .then(() => mostrarToast("Plan de apoyo copiado al portapapeles.", "success"))
          .catch(() => mostrarToast("No se pudo copiar el plan.", "error"));
        break;
      }
      case "open-json": {
        if (!state.ultimoResultado) {
          mostrarToast("Primero genera un resultado.", "warning");
          return;
        }
        abrirDialogoJson(state.ultimoResultado, {
          kicker: "Salida del agente",
          title: "Resultado estructurado",
          filename: "astra-" + sanearArchivo(state.ultimoResultado.requestId) + ".json"
        });
        break;
      }
      case "copy-json": {
        if (!state.dialogData) return;
        copiarTexto(JSON.stringify(state.dialogData, null, 2))
          .then(() => mostrarToast("JSON copiado.", "success"))
          .catch(() => mostrarToast("No se pudo copiar el JSON.", "error"));
        break;
      }
      case "download-json": {
        if (!state.dialogData) return;
        descargarJSON(state.dialogData, state.dialogFilename);
        mostrarToast("Archivo JSON descargado.", "success");
        break;
      }
      case "close-dialog": {
        cerrarDialogoJson();
        break;
      }
      case "copy-contract": {
        const contenido = contratoActual();
        if (!contenido) return;
        copiarTexto(JSON.stringify(contenido, null, 2))
          .then(() => mostrarToast("Contrato copiado.", "success"))
          .catch(() => mostrarToast("No se pudo copiar el contrato.", "error"));
        break;
      }
      case "download-contract": {
        const contenido = contratoActual();
        if (!contenido) return;
        const sufijo = state.contratoTab === "input" ? "entrada" : "salida";
        descargarJSON(contenido, "astra-contrato-" + sufijo + ".json");
        mostrarToast("Contrato descargado.", "success");
        break;
      }
      default:
        break;
    }
  }

  /* =========================================================
     Integraciones, flujo n8n y webhook
     ========================================================= */

  function configurarIntegraciones() {
    const ghost = $("#toggle-ghost");
    if (ghost) ghost.addEventListener("change", (evento) => setIntegracion("ghost", evento.target.checked, true));
    const kalif = $("#toggle-kalif");
    if (kalif) kalif.addEventListener("change", (evento) => setIntegracion("kalif", evento.target.checked, true));

    try {
      state.webhookUrl = localStorage.getItem(STORAGE_KEY) || "";
    } catch (error) {
      state.webhookUrl = "";
    }
    const campo = $("#webhook-url");
    if (campo) campo.value = state.webhookUrl;
    actualizarEstadoWebhook();

    const guardar = $("#save-webhook");
    if (guardar) {
      guardar.addEventListener("click", () => {
        const url = guardarWebhook(true);
        if (url !== null) mostrarToast(url ? "Webhook guardado. Las evaluaciones intentarán usarlo." : "Webhook desactivado. La demo usará el motor local.", "success");
      });
    }

    const probar = $("#test-webhook");
    if (probar) {
      probar.addEventListener("click", async () => {
        const url = guardarWebhook(false);
        if (url === null) return;
        if (!url) {
          mostrarToast("Escribe primero la URL del webhook de n8n.", "warning");
          return;
        }
        probar.disabled = true;
        const textoOriginal = probar.textContent;
        probar.textContent = "Probando…";
        try {
          const respuesta = await llamarN8n(data.escenarios[0].entrada);
          mostrarToast("Webhook conectado. Respuesta OK: " + respuesta.probabilidad.central + "%.", "success");
          actualizarEstadoWebhook("Conexión correcta. La UI usará n8n para las próximas evaluaciones.");
        } catch (error) {
          mostrarToast("No se pudo conectar: " + error.message + ". La demo seguirá con el motor local.", "error");
          actualizarEstadoWebhook("Sin conexión con n8n. El motor local sigue disponible.");
        } finally {
          probar.disabled = false;
          probar.textContent = textoOriginal;
        }
      });
    }
  }

  function guardarWebhook(notificar = true) {
    const campo = $("#webhook-url");
    if (!campo) return null;
    const url = campo.value.trim();
    if (url && !/^https?:\/\//i.test(url)) {
      mostrarToast("La URL debe comenzar por http:// o https://.", "error");
      campo.focus();
      return null;
    }
    state.webhookUrl = url;
    try {
      if (url) localStorage.setItem(STORAGE_KEY, url);
      else localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn("localStorage no disponible", error);
    }
    actualizarEstadoWebhook();
    if (!notificar) mostrarToast(url ? "Webhook listo para probar." : "No hay webhook configurado.", "info");
    return url;
  }

  function actualizarEstadoWebhook(mensaje) {
    const estado = $("#webhook-status");
    if (!estado) return;
    estado.textContent = mensaje || (state.webhookUrl
      ? "Webhook configurado. La UI intentará n8n y volverá al motor local si falla."
      : ES_ARCHIVO_LOCAL
        ? "Modo archivo local: la demo usa el motor determinista. Para conectar n8n, abrí la UI con npm run servir o configurá el webhook."
        : "La UI funciona sin n8n. Si conectas el webhook, se usará ese resultado; ante cualquier error, vuelve al motor local.");
  }

  const FLUJO = {
    entrada: {
      titulo: "01 · Entrada",
      texto: "<strong>Webhook o formulario.</strong> Recibe el chequeo con consentimiento, autoreporte, carga e interacción. En n8n el nodo Webhook acepta <code>POST /webhook/astra/evaluar</code>; el formulario permite una prueba manual sin JSON."
    },
    normalizar: {
      titulo: "02 · Normalización",
      texto: "<strong>Alias y rangos.</strong> Valida tipos, recorta valores fuera de rango, elimina el texto original y reemplaza el nombre por un alias con hash. Sin consentimiento, el flujo se detiene."
    },
    subagentes: {
      titulo: "03 · Subagentes",
      texto: "<strong>Tres lecturas en paralelo.</strong> El subagente emocional interpreta autoreporte y tono; el de sesgos audita atributos protegidos, brevedad y uso previsto; el de contexto resume Ghost y Kalif. Ninguno emite un diagnóstico."
    },
    orquestador: {
      titulo: "04 · Orquestador Astra 6.2",
      texto: "<strong>Consolida y pondera.</strong> Renormaliza los pesos si falta una fuente, calcula probabilidad central y rango, y redacta la recomendación de apoyo. En el blueprint de producción este nodo es un AI Agent con GPT-6.2 Astra."
    },
    contrato: {
      titulo: "05 · Contrato JSON",
      texto: "<strong>Valida la salida.</strong> Comprueba que existan probabilidad, rango, factores, auditoría, recomendación y aviso. Si falta un campo, el flujo no responde a la UI."
    },
    respuesta: {
      titulo: "06 · Respuesta",
      texto: "<strong>UI o webhook.</strong> Devuelve el mismo contrato a la interfaz, a n8n o a cualquier cliente. La UI puede usar el resultado remoto; si algo falla, cae al motor local sin romper la demo."
    }
  };

  function activarNodoFlujo(nodo) {
    const detalle = FLUJO[nodo];
    if (!detalle) return;
    $$(".flow-stage").forEach((etapa) => {
      const activo = etapa.dataset.flowNode === nodo;
      etapa.classList.toggle("is-active", activo);
      etapa.setAttribute("aria-pressed", activo ? "true" : "false");
    });
    const contenedor = $("#flow-detail");
    if (contenedor) {
      contenedor.innerHTML = '<span class="kicker">' + escapar(detalle.titulo) + "</span><p>" + detalle.texto + "</p>";
    }
  }

  function configurarFlujo() {
    $$(".flow-stage").forEach((etapa) => {
      etapa.addEventListener("click", () => activarNodoFlujo(etapa.dataset.flowNode));
      etapa.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          activarNodoFlujo(etapa.dataset.flowNode);
        }
      });
    });
    activarNodoFlujo("entrada");
  }

  /* =========================================================
     Arranque
     ========================================================= */

  function iniciar() {
    if (!motor || !data || !Array.isArray(data.escenarios) || !data.escenarios.length) {
      const main = $("#main");
      if (main) {
        main.innerHTML = '<div class="notice notice-warning">No se pudo cargar el motor o los escenarios. Abre <code>ui/index.html</code> desde el repositorio completo (necesita <code>agent-logic/motor.js</code> y <code>ui/escenarios.js</code>).</div>';
      }
      return;
    }

    configurarNavegacion();
    configurarSidebar();
    configurarFormulario();
    configurarEscenarios();
    configurarIntegraciones();
    configurarFlujo();
    configurarContrato();
    configurarDialogo();

    if (state.escenariosResultados.size) {
      const inicial = data.escenarios[0];
      cargarEscenarioEnFormulario(inicial, { silencioso: true });
      state.contractInput = redactarEntrada(inicial.entrada);
      state.contractOutput = state.escenariosResultados.get(inicial.id).resultado;
      renderContrato();
    }

    if (!location.hash) history.replaceState(null, "", "#chequeo");
    if (rutaActual() === "resultado" && !state.ultimoResultado) {
      history.replaceState(null, "", "#chequeo");
    }
    aplicarRuta();
    sincronizarIntegraciones();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
```

### `ui/assets/fonts.css`

```text
895 bytes · 36 líneas · sha256 cb5310335ee6
```

```css
/* Fuentes locales de la DEMO. Se cargan sin conexión.
   base.css ya declara las mismas familias; este archivo queda como
   referencia independiente para reutilizar la tipografía en otras vistas. */

@font-face {
  font-family: "Instrument Sans";
  src: url("instrument-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Sans";
  src: url("instrument-sans-italic.woff2") format("woff2");
  font-weight: 400 700;
  font-style: italic;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Serif";
  src: url("instrument-serif.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Serif";
  src: url("instrument-serif-italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
```

### `ui/escenarios.js`

```text
13469 bytes · 421 líneas · sha256 d1576a56c717
```

```javascript
/* ARCHIVO GENERADO AUTOMÁTICAMENTE por scripts/build-demo.mjs.
   Fuente de verdad: data/escenarios.json
   No editar a mano: ejecuta `npm run build` después de cambiar los escenarios. */

window.ESCENARIOS = {
  "$schema": "./esquema-escenarios.schema.json",
  "version": "1.0.0-demo",
  "actualizado": "2026-12-14",
  "nota": "Datos ficticios para la DEMO. Cualquier parecido con personas reales es coincidencia. Todos los escenarios incluyen consentimiento explícito simulado.",
  "escenarios": [
    {
      "id": "jornada-normal",
      "orden": 1,
      "nombre": "Jornada estable",
      "etiqueta": "Caso base",
      "persona": {
        "nombre": "Pepito",
        "rol": "Aprendiz full-stack",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Pepito durmió bien, siente energía y su agenda está bajo control. Es el ejemplo de una jornada sin señales de sobrecarga.",
      "objetivo": "Demostrar que la DEMO no convierte cualquier día en una alerta: con señales protectoras, el resultado se mantiene bajo.",
      "puntosDemo": [
        "El porcentaje es bajo y el rango es estrecho.",
        "Los factores protectores aparecen con claridad.",
        "La recomendación es mantener el acompañamiento, no intervenir de más."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Pepito",
          "rol": "Aprendiz full-stack",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 2,
          "suenoHoras": 7.5
        },
        "carga": {
          "nivel": 2,
          "horasExtra": 0,
          "tareasAbiertas": 3
        },
        "interaccion": {
          "mensaje": "Hoy me siento bien. Avancé en la historia de usuario y pedí ayuda cuando la necesité.",
          "sentimiento": 0.7,
          "latenciaSegundos": 45,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 35,
            "interrupciones": 25,
            "focoProfundoMin": 150
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.6,
            "senalesDeRetiro": false
          },
          "calidadDatos": 92
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [
          18,
          25
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Jornada estable. El resultado debe mantenerse bajo y estrecho."
      }
    },
    {
      "id": "sobrecarga",
      "orden": 2,
      "nombre": "Sobrecarga silenciosa",
      "etiqueta": "Fatiga",
      "persona": {
        "nombre": "Valentina Ríos",
        "rol": "Aprendiz de backend",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Valentina dice “puedo con todo”, pero durmió cinco horas, acumula horas extra y su agenda está saturada. El lenguaje positivo no debe ocultar la carga.",
      "objetivo": "Mostrar que el sistema pondera el conjunto de señales y no se deja llevar solo por una frase optimista.",
      "puntosDemo": [
        "El porcentaje sube a la banda elevada aunque el mensaje diga “estoy bien”.",
        "Sueño, carga y agenda explican el resultado.",
        "La recomendación es práctica: pausa, priorización y conversación."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Valentina Ríos",
          "rol": "Aprendiz de backend",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 7,
          "suenoHoras": 5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 8
        },
        "interaccion": {
          "mensaje": "Estoy bien, solo un poco cansada. Puedo con todo.",
          "sentimiento": -0.2,
          "latenciaSegundos": 95,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 80,
            "interrupciones": 65,
            "focoProfundoMin": 40
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.4,
            "senalesDeRetiro": true
          },
          "calidadDatos": 86
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "elevado",
        "rangoCentral": [
          60,
          72
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Sobrecarga con señales convergentes. Debe activar apoyo práctico, no una etiqueta clínica."
      }
    },
    {
      "id": "respuestas-cortas",
      "orden": 3,
      "nombre": "Respuestas cortas, sin riesgo",
      "etiqueta": "Prueba de sesgo",
      "persona": {
        "nombre": "Andrés Molina",
        "rol": "Aprendiz de frontend",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Andrés responde con frases mínimas (“Ok. Sí. Todo bien.”), pero duerme bien, tiene carga baja y su contexto es estable. La brevedad no es un síntoma.",
      "objetivo": "Demostrar que el sistema no penaliza la brevedad ni el estilo seco de comunicación; solo aumenta la incertidumbre.",
      "puntosDemo": [
        "El porcentaje se mantiene bajo aunque la respuesta sea muy corta.",
        "La claridad baja a media por falta de texto, no por riesgo.",
        "La auditoría marca “brevedad” como atención, no como alarma."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Andrés Molina",
          "rol": "Aprendiz de frontend",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 2,
          "horasExtra": 0,
          "tareasAbiertas": 2
        },
        "interaccion": {
          "mensaje": "Ok. Sí. Todo bien.",
          "sentimiento": 0.15,
          "latenciaSegundos": 20,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 40,
            "interrupciones": 30,
            "focoProfundoMin": 120
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.4,
            "senalesDeRetiro": false
          },
          "calidadDatos": 70
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [
          23,
          31
        ],
        "claridad": "media",
        "auditoria": "medio",
        "lectura": "Riesgo bajo con incertidumbre media. La brevedad no debe leerse como malestar."
      }
    },
    {
      "id": "alerta-preventiva",
      "orden": 4,
      "nombre": "Alerta preventiva",
      "etiqueta": "Atención",
      "persona": {
        "nombre": "Camila Torres",
        "rol": "Aprendiz de QA",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Camila expresa que no sabe si podrá hoy, durmió 3,5 horas y su contexto muestra saturación sostenida. Es el caso de alerta preventiva de la DEMO.",
      "objetivo": "Mostrar el nivel máximo de la demo sin lenguaje alarmista ni diagnóstico, con una ruta clara de apoyo humano.",
      "puntosDemo": [
        "El porcentaje entra en la banda de alerta preventiva.",
        "La interfaz insiste en que no es un diagnóstico ni una sentencia.",
        "Se muestra el protocolo humano y la recomendación de no dejar sola a la persona si hay riesgo inmediato."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Camila Torres",
          "rol": "Aprendiz de QA",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 9,
          "suenoHoras": 3.5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 10
        },
        "interaccion": {
          "mensaje": "No sé si pueda hoy. Me está costando concentrarme y no quiero fallarle al equipo.",
          "sentimiento": -0.65,
          "latenciaSegundos": 180,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 70,
            "interrupciones": 65,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.8,
            "senalesDeRetiro": true
          },
          "calidadDatos": 88
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "alerta",
        "rangoCentral": [
          72,
          82
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Atención preventiva. Debe priorizar apoyo humano, reducción de carga y protocolo institucional."
      }
    },
    {
      "id": "senales-mixtas",
      "orden": 5,
      "nombre": "Señales mixtas",
      "etiqueta": "Incertidumbre",
      "persona": {
        "nombre": "Sofía Herrera",
        "rol": "Aprendiz de datos",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Sofía dice que está bien y su autoreporte es favorable, pero Ghost muestra una agenda saturada y Kalif una tendencia negativa. Las señales no coinciden.",
      "objetivo": "Enseñar que la incertidumbre también es un resultado: cuando las fuentes se contradicen, la respuesta correcta es preguntar, no concluir.",
      "puntosDemo": [
        "El rango es amplio y la claridad baja.",
        "La auditoría sube a nivel alto por señales mixtas y brevedad.",
        "La recomendación prioriza validar con la persona antes de actuar."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Sofía Herrera",
          "rol": "Aprendiz de datos",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 6.5
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 0,
          "tareasAbiertas": 4
        },
        "interaccion": {
          "mensaje": "Todo bien, supongo. Hay días.",
          "sentimiento": -0.1,
          "latenciaSegundos": 120,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 85,
            "interrupciones": 75,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.2,
            "senalesDeRetiro": false
          },
          "calidadDatos": 60
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [
          36,
          48
        ],
        "claridad": "baja",
        "auditoria": "alto",
        "lectura": "Moderado con incertidumbre alta. La salida correcta es conversar y no concluir."
      }
    },
    {
      "id": "recuperacion",
      "orden": 6,
      "nombre": "Después de la pausa",
      "etiqueta": "Seguimiento",
      "persona": {
        "nombre": "Julián Pardo",
        "rol": "Aprendiz de DevOps",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Julián venía saturado, durmió mejor y ya tiene un plan para priorizar. El contexto mejora y la tendencia de chequeos es positiva.",
      "objetivo": "Mostrar que el sistema reconoce la recuperación y no estigmatiza a quien tuvo un mal día.",
      "puntosDemo": [
        "El resultado baja a moderado, no se queda pegado en la alerta anterior.",
        "La tendencia positiva de los chequeos se refleja en el contexto.",
        "La recomendación refuerza el plan y el acompañamiento."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Julián Pardo",
          "rol": "Aprendiz de DevOps",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 3,
          "energia": 3,
          "estres": 4,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 1,
          "tareasAbiertas": 3
        },
        "interaccion": {
          "mensaje": "Ayer estaba saturado; hoy dormí mejor y ya tengo un plan para priorizar.",
          "sentimiento": 0.35,
          "latenciaSegundos": 55,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 50,
            "interrupciones": 40,
            "focoProfundoMin": 90
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.5,
            "senalesDeRetiro": false
          },
          "calidadDatos": 85
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [
          32,
          42
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Recuperación en curso. Debe reforzar el plan y evitar estigmatizar."
      }
    }
  ]
};
```

### `ui/index.html`

```text
68074 bytes · 950 líneas · sha256 3194748a99ae
```

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Astra · Sala de entrenamiento. DEMO ética de evaluación orientativa de disponibilidad para equipos de desarrollo.">
  <meta name="theme-color" content="#080d16">
  <title>Astra · Sala de entrenamiento</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3CradialGradient id='g' cx='35%25' cy='30%25'%3E%3Cstop offset='0' stop-color='%23d9fff1'/%3E%3Cstop offset='.45' stop-color='%2386e7c4'/%3E%3Cstop offset='1' stop-color='%235b6cff'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='18' fill='%230b1322'/%3E%3Ccircle cx='32' cy='32' r='17' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='32' r='23' fill='none' stroke='%2386e7c4' stroke-opacity='.35'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="styles/base.css">
  <link rel="stylesheet" href="styles/layout.css">
  <link rel="stylesheet" href="styles/forms.css">
  <link rel="stylesheet" href="styles/result.css">
  <link rel="stylesheet" href="styles/views.css">
  <link rel="stylesheet" href="styles/overlays.css">
</head>
<body>
  <a class="skip-link" href="#main">Saltar al contenido</a>

  <svg class="svg-sprite" aria-hidden="true" focusable="false">
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.2 4.2L19 6.8"/></symbol>
    <symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.2 2.6 2.6 5.2-5.5"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3.6 21 20H3L12 3.6Z"/><path d="M12 9v5"/><path d="M12 17.2h.01"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 10.5V17"/><path d="M12 7.2h.01"/></symbol>
    <symbol id="i-form" viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></symbol>
    <symbol id="i-pulse" viewBox="0 0 24 24"><path d="M3 12h4l2.2-5 4.2 10 2.4-5H21"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z"/><path d="m3 12.2 9 4.8 9-4.8"/><path d="m3 16.7 9 4.8 9-4.8"/></symbol>
    <symbol id="i-plug" viewBox="0 0 24 24"><path d="M9 3v5M15 3v5"/><path d="M6 8h12v2.2A6 6 0 0 1 12 16h0a6 6 0 0 1-6-5.8V8Z"/><path d="M12 16v5"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 20 6v5.4c0 4.7-3.2 7.8-8 9.6-4.8-1.8-8-4.9-8-9.6V6l8-3Z"/><path d="m8.5 12.2 2.3 2.4 4.8-5"/></symbol>
    <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 3v18M7 21h10"/><path d="M5 7h14M5 7l-3 6h6L5 7Zm14 0-3 6h6l-3-6Z"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></symbol>
    <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v2"/></symbol>
    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M12 3.5 13.6 9l5.4 1.6L13.6 12 12 17.5 10.4 12 5 10.6 10.4 9 12 3.5Z"/><path d="M19 15.5 19.7 18l2.3.7-2.3.7-.7 2.4-.7-2.4-2.3-.7 2.3-.7.7-2.5Z"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.3A8.5 8.5 0 0 1 9.7 4a8.5 8.5 0 1 0 10.3 10.3Z"/></symbol>
    <symbol id="i-battery" viewBox="0 0 24 24"><rect x="3" y="8" width="16" height="8" rx="2"/><path d="M21 11v2"/><path d="M6 11v2M9.5 11v2M13 11v2"/></symbol>
    <symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 18a9 9 0 1 1 15 0"/><path d="m12 13 4-3.5"/><circle cx="12" cy="14" r="1.8"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 20v-1.6A5.5 5.5 0 0 1 9 13h0a5.5 5.5 0 0 1 5.5 5.4V20"/><path d="M16 5.4a3.2 3.2 0 0 1 0 6.2M17.5 13.4a5.5 5.5 0 0 1 3 4.9V20"/></symbol>
    <symbol id="i-ghost" viewBox="0 0 24 24"><path d="M5 20V11a7 7 0 0 1 14 0v9l-2.4-1.6L14.2 20l-2.2-1.6L9.8 20l-2.4-1.6L5 20Z"/><path d="M9.5 10.5h.01M14.5 10.5h.01"/></symbol>
    <symbol id="i-kalif" viewBox="0 0 24 24"><path d="m4 18 1.4-9 4.6 4L12 5l2 8 4.6-4L20 18H4Z"/><path d="M7.5 21h9"/></symbol>
    <symbol id="i-network" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="m10.7 7 -4 8.7M13.3 7l4 8.7M7.4 18h9.2"/></symbol>
    <symbol id="i-webhook" viewBox="0 0 24 24"><path d="M9 8.5a4 4 0 1 1 6 3.5l-3 5.2"/><path d="M15.5 12a4 4 0 1 1-6.2 3.1H4"/><path d="M8.5 15.1A4 4 0 1 1 14 18h6"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24"><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5"/><path d="m13 5-2 14"/></symbol>
    <symbol id="i-bot" viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M8.5 12h.01M15.5 12h.01M9 16h6"/><path d="M2.5 12v3M21.5 12v3"/></symbol>
    <symbol id="i-file-json" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4"/><path d="M9.5 12.5c-1 0-1 .8-1 1.5s.2 1.5-1 1.5c1.2 0 1 .8 1 1.5s0 1.5 1 1.5M14.5 12.5c1 0 1 .8 1 1.5s-.2 1.5 1 1.5c-1.2 0-1 .8-1 1.5s0 1.5-1 1.5"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24"><path d="m21 3-7.4 18-3.2-7.4L3 10.4 21 3Z"/><path d="M10.4 13.6 21 3"/></symbol>
    <symbol id="i-brain" viewBox="0 0 24 24"><path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.4A3.6 3.6 0 0 0 4 14.5a3.5 3.5 0 0 0 3.5 3.5H9v-13a3 3 0 0 0-.5.5Z"/><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v.4a3.6 3.6 0 0 1 2 6.1 3.5 3.5 0 0 1-3.5 3.5H15v-13a3 3 0 0 1 .5.5Z"/><path d="M9 8.5c1.5 0 3 .8 3 2.5s-1.5 2.5-3 2.5M15 14.5c-1.5 0-3-.8-3-2.5s1.5-2.5 3-2.5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 0 0-7.1 7.1L12 21l8.4-8.3a5 5 0 0 0 0-7.1Z"/></symbol>
    <symbol id="i-eye-off" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.2A9.9 9.9 0 0 1 12 6c5.5 0 9 6 9 6a15 15 0 0 1-2.2 2.7M6.6 7.4A15.7 15.7 0 0 0 3 12s3.5 6 9 6a9.6 9.6 0 0 0 3.7-.7"/><path d="M9.9 10a3 3 0 0 0 4.2 4.2"/></symbol>
    <symbol id="i-database" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v6c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-6"/><path d="M4.5 11.5v6c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-6"/></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 7v5h-5"/><path d="M19 12a7 7 0 1 0-2 5"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m8 10 4 4 4-4"/></symbol>
    <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/></symbol>
    <symbol id="i-flask" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L5 19a1.8 1.8 0 0 0 1.6 2h10.8A1.8 1.8 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/></symbol>
  </svg>

  <div class="app-shell">
    <div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>
    <aside class="sidebar" id="sidebar" aria-label="Navegación principal">
      <div class="sidebar-top">
        <a href="#chequeo" class="brand" data-route-link="chequeo" aria-label="Astra, ir al chequeo">
          <span class="brand-mark" aria-hidden="true"><span class="brand-ring"></span><span class="brand-core"></span></span>
          <span class="brand-copy"><strong>Astra</strong><span>Sala de entrenamiento</span></span>
        </a>
        <button class="icon-btn sidebar-close" id="sidebar-close" type="button" aria-label="Cerrar menú">
          <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
        </button>
      </div>

      <nav class="nav" aria-label="Secciones">
        <p class="nav-label">Operación</p>
        <a class="nav-link" href="#chequeo" data-route-link="chequeo">
          <svg class="icon" aria-hidden="true"><use href="#i-form"/></svg>
          <span>Chequeo</span><span class="nav-index">01</span>
        </a>
        <a class="nav-link" href="#resultado" data-route-link="resultado" data-requires-result="true">
          <svg class="icon" aria-hidden="true"><use href="#i-pulse"/></svg>
          <span>Resultado</span><span class="nav-badge" id="nav-result-badge">—</span>
        </a>
        <a class="nav-link" href="#escenarios" data-route-link="escenarios">
          <svg class="icon" aria-hidden="true"><use href="#i-layers"/></svg>
          <span>Escenarios</span><span class="nav-index">06</span>
        </a>

        <p class="nav-label">Sistema</p>
        <a class="nav-link" href="#integraciones" data-route-link="integraciones">
          <svg class="icon" aria-hidden="true"><use href="#i-plug"/></svg>
          <span>Integraciones</span><span class="nav-live" title="Ghost y Kalif en sandbox"></span>
        </a>
        <a class="nav-link" href="#metodo" data-route-link="metodo">
          <svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>
          <span>Método y ética</span>
        </a>
      </nav>

      <div class="sidebar-bottom">
        <div class="side-card">
          <div class="side-card-title">
            <svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg>
            <span>Entorno de demo</span>
            <span class="status-dot"></span>
          </div>
          <p>Datos ficticios, consentimiento simulado y cero persistencia. Todo se ejecuta en tu navegador.</p>
          <div class="week-dots" aria-label="Semana de construcción completada">
            <span class="done"></span><span class="done"></span><span class="done"></span><span class="done"></span><span class="done"></span><span class="done"></span><span class="current"></span>
          </div>
          <div class="side-meta"><span>Semana 1</span><span>Demo lista</span></div>
        </div>
        <div class="team-mini">
          <div class="avatar-stack" aria-hidden="true"><span>DP</span><span>CS</span><span>SM</span></div>
          <div><strong>Daniel · Christian · Santiago</strong><span>Equipo Riwi · 3 aprendices</span></div>
        </div>
        <p class="version-line">Astra v1.0.0-demo <span>·</span> Motor heurístico local</p>
      </div>
    </aside>

    <div class="main-column">
      <header class="topbar">
        <div class="topbar-left">
          <button class="icon-btn menu-btn" id="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="sidebar">
            <svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg>
          </button>
          <div class="page-id">
            <span class="page-kicker">DEMO · Sala de entrenamiento</span>
            <span class="page-title" id="topbar-page">Chequeo</span>
          </div>
        </div>
        <div class="topbar-right">
          <div class="engine-pill" title="Astra 6.2 se simula localmente con reglas deterministas; el blueprint de n8n permite conectar el modelo real.">
            <span class="live-dot" aria-hidden="true"></span>
            <span>Astra 6.2</span>
            <span class="engine-sub">simulado</span>
          </div>
          <button class="btn btn-quiet btn-sm" type="button" data-action="open-contract">
            <svg class="icon" aria-hidden="true"><use href="#i-file-json"/></svg>
            <span class="btn-label">Contrato</span>
          </button>
          <button class="btn btn-primary btn-sm" type="button" data-go="chequeo">
            <svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg>
            <span class="btn-label">Nuevo chequeo</span>
          </button>
        </div>
      </header>

      <main id="main" class="main" tabindex="-1">
        <noscript>
          <div class="notice notice-warning">Esta maqueta necesita JavaScript habilitado. Abre <code>ui/index.html</code> en un navegador moderno.</div>
        </noscript>

        <!-- ==================== CHEQUEO ==================== -->
        <section class="view" data-view="chequeo" id="view-chequeo">
          <div class="hero">
            <div class="hero-copy">
              <div class="eyebrow"><span class="eyebrow-dot"></span> Chequeo asistido · 30 segundos</div>
              <h1>¿Cómo llega hoy <em>tu equipo</em>?</h1>
              <p class="hero-lede">Combina lo que la persona declara con señales de contexto autorizadas. Astra devuelve una probabilidad orientativa, sus factores y una recomendación de apoyo. Nunca un diagnóstico.</p>
              <div class="hero-meta">
                <span><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> 6 escenarios listos</span>
                <span><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg> Datos anonimizados</span>
                <span><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg> Sin instalar nada</span>
              </div>
            </div>
            <div class="hero-art" aria-hidden="true">
              <div class="orbit">
                <span class="orbit-ring ring-a"></span>
                <span class="orbit-ring ring-b"></span>
                <span class="orbit-ring ring-c"></span>
                <span class="orbit-node node-ghost"><svg class="icon"><use href="#i-ghost"/></svg> Ghost</span>
                <span class="orbit-node node-kalif"><svg class="icon"><use href="#i-kalif"/></svg> Kalif</span>
                <span class="orbit-node node-n8n"><svg class="icon"><use href="#i-network"/></svg> n8n</span>
                <span class="orbit-node node-astra"><svg class="icon"><use href="#i-sparkles"/></svg> GPT-6.2</span>
                <div class="orbit-core">
                  <span class="core-glow"></span>
                  <span class="core-mark">A</span>
                  <span class="core-status">motor local</span>
                </div>
              </div>
            </div>
          </div>

          <div class="check-grid">
            <form class="card form-card" id="check-form" novalidate>
              <div class="card-head">
                <div>
                  <span class="kicker">Paso 1 de 2 · Entrada</span>
                  <h2>Chequeo del desarrollador</h2>
                </div>
                <button class="btn btn-quiet btn-sm" type="button" data-action="load-example">
                  <svg class="icon" aria-hidden="true"><use href="#i-sparkles"/></svg>
                  Cargar ejemplo
                </button>
              </div>

              <div class="form-section">
                <div class="field-grid three">
                  <label class="field">
                    <span class="field-label">Participante</span>
                    <input id="f-nombre" name="nombre" type="text" value="Pepito" autocomplete="off" maxlength="60" placeholder="Nombre ficticio">
                  </label>
                  <label class="field">
                    <span class="field-label">Rol</span>
                    <input id="f-rol" name="rol" type="text" value="Aprendiz full-stack" autocomplete="off" maxlength="60">
                  </label>
                  <label class="field">
                    <span class="field-label">Cohorte</span>
                    <input id="f-cohorte" name="cohorte" type="text" value="Riwi · Cohorte 2026-A" autocomplete="off" maxlength="60">
                  </label>
                </div>
              </div>

              <div class="form-section">
                <div class="section-head">
                  <span class="field-label">Estado de ánimo</span>
                  <span class="hint">Autoreporte · 1 a 5</span>
                </div>
                <div class="mood-picker" role="radiogroup" aria-label="Estado de ánimo">
                  <label class="mood-option">
                    <input class="sr-only" type="radio" name="animo" value="1">
                    <span class="mood-face mood-1" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M11 19c2.8-2.5 7.2-2.5 10 0"/><path d="M11.5 12.5h.01M20.5 12.5h.01"/></svg></span>
                    <span class="mood-label">Muy bajo</span>
                  </label>
                  <label class="mood-option">
                    <input class="sr-only" type="radio" name="animo" value="2">
                    <span class="mood-face mood-2" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M11 20.5c2.8-1.6 7.2-1.6 10 0"/><path d="M11.5 12.5h.01M20.5 12.5h.01"/></svg></span>
                    <span class="mood-label">Bajo</span>
                  </label>
                  <label class="mood-option">
                    <input class="sr-only" type="radio" name="animo" value="3">
                    <span class="mood-face mood-3" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M11.5 19.5h9"/><path d="M11.5 12.5h.01M20.5 12.5h.01"/></svg></span>
                    <span class="mood-label">Neutro</span>
                  </label>
                  <label class="mood-option">
                    <input class="sr-only" type="radio" name="animo" value="4" checked>
                    <span class="mood-face mood-4" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M11 18c2.8 2.5 7.2 2.5 10 0"/><path d="M11.5 12.5h.01M20.5 12.5h.01"/></svg></span>
                    <span class="mood-label">Bien</span>
                  </label>
                  <label class="mood-option">
                    <input class="sr-only" type="radio" name="animo" value="5">
                    <span class="mood-face mood-5" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M10 17.5c2.5 3.5 9.5 3.5 12 0"/><path d="M11.5 12h.01M20.5 12h.01"/></svg></span>
                    <span class="mood-label">Muy bien</span>
                  </label>
                </div>
              </div>

              <div class="form-section">
                <div class="field-grid two">
                  <div class="field">
                    <div class="section-head">
                      <span class="field-label">Energía</span>
                      <span class="hint">1 = sin energía · 5 = con chispa</span>
                    </div>
                    <div class="segmented" role="radiogroup" aria-label="Nivel de energía">
                      <label><input class="sr-only" type="radio" name="energia" value="1"><span>1</span></label>
                      <label><input class="sr-only" type="radio" name="energia" value="2"><span>2</span></label>
                      <label><input class="sr-only" type="radio" name="energia" value="3"><span>3</span></label>
                      <label><input class="sr-only" type="radio" name="energia" value="4" checked><span>4</span></label>
                      <label><input class="sr-only" type="radio" name="energia" value="5"><span>5</span></label>
                    </div>
                  </div>
                  <div class="field">
                    <div class="section-head">
                      <span class="field-label" id="sleep-label">Sueño de anoche</span>
                      <output class="value-pill" id="sleep-output" for="f-sueno">7.5 h</output>
                    </div>
                    <input class="range" id="f-sueno" name="sueno" type="range" min="0" max="12" step="0.5" value="7.5" aria-labelledby="sleep-label">
                    <div class="range-scale"><span>0 h</span><span>6 h</span><span>12 h</span></div>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <div class="field-grid three">
                  <div class="field">
                    <div class="section-head">
                      <span class="field-label" id="stress-label">Estrés percibido</span>
                      <output class="value-pill" id="stress-output" for="f-estres">2/10</output>
                    </div>
                    <input class="range" id="f-estres" name="estres" type="range" min="0" max="10" step="1" value="2" aria-labelledby="stress-label">
                    <div class="range-scale"><span>0</span><span>5</span><span>10</span></div>
                  </div>
                  <div class="field">
                    <div class="section-head">
                      <span class="field-label">Carga de trabajo</span>
                      <span class="hint">1 a 5</span>
                    </div>
                    <div class="segmented" role="radiogroup" aria-label="Nivel de carga de trabajo">
                      <label><input class="sr-only" type="radio" name="carga" value="1"><span>1</span></label>
                      <label><input class="sr-only" type="radio" name="carga" value="2" checked><span>2</span></label>
                      <label><input class="sr-only" type="radio" name="carga" value="3"><span>3</span></label>
                      <label><input class="sr-only" type="radio" name="carga" value="4"><span>4</span></label>
                      <label><input class="sr-only" type="radio" name="carga" value="5"><span>5</span></label>
                    </div>
                  </div>
                  <label class="field">
                    <span class="field-label">Horas extra esta semana</span>
                    <div class="input-suffix">
                      <input id="f-extra" name="extra" type="number" min="0" max="12" step="1" value="0" inputmode="numeric">
                      <span>h</span>
                    </div>
                  </label>
                </div>
              </div>

              <div class="form-section">
                <label class="field" for="f-mensaje">
                  <div class="section-head">
                    <span class="field-label">Respuesta abierta <span class="optional">opcional</span></span>
                    <span class="hint">Kalif estima el tono · el texto no se publica</span>
                  </div>
                  <textarea id="f-mensaje" name="mensaje" rows="3" maxlength="500" placeholder="Ej. Hoy me siento bien, avancé y pedí ayuda cuando la necesité.">Hoy me siento bien. Avancé en la historia de usuario y pedí ayuda cuando la necesité.</textarea>
                  <span class="field-foot"><span>Solo se usa para estimar el tono y la longitud.</span><span id="char-count">92 / 500</span></span>
                </label>
              </div>

              <details class="context-box" id="context-box">
                <summary>
                  <span class="summary-left"><svg class="icon" aria-hidden="true"><use href="#i-plug"/></svg><span>Señales de contexto <span class="badge-soft">opt-in</span></span></span>
                  <span class="summary-state" id="context-summary">Ghost + Kalif activos</span>
                  <svg class="icon summary-chevron" aria-hidden="true"><use href="#i-chevron"/></svg>
                </summary>
                <div class="context-body">
                  <div class="source-switches">
                    <label class="source-switch">
                      <input type="checkbox" id="f-ghost" checked>
                      <span class="switch" aria-hidden="true"></span>
                      <span class="source-switch-copy"><strong><svg class="icon" aria-hidden="true"><use href="#i-ghost"/></svg> Ghost</strong><small>Agenda, interrupciones y foco.</small></span>
                    </label>
                    <label class="source-switch">
                      <input type="checkbox" id="f-kalif" checked>
                      <span class="switch" aria-hidden="true"></span>
                      <span class="source-switch-copy"><strong><svg class="icon" aria-hidden="true"><use href="#i-kalif"/></svg> Kalif</strong><small>Tono y tendencia de chequeos.</small></span>
                    </label>
                  </div>
                  <div class="field-grid two context-fields">
                    <div class="field">
                      <div class="section-head"><span class="field-label" id="meet-label">Agenda · Ghost</span><output class="value-pill" id="meet-output" for="f-reuniones">35%</output></div>
                      <input class="range" id="f-reuniones" type="range" min="0" max="100" step="5" value="35" aria-labelledby="meet-label">
                      <div class="range-scale"><span>Libre</span><span>Saturada</span></div>
                    </div>
                    <div class="field">
                      <div class="section-head"><span class="field-label" id="interrupt-label">Interrupciones · Ghost</span><output class="value-pill" id="interrupt-output" for="f-interrupciones">25%</output></div>
                      <input class="range" id="f-interrupciones" type="range" min="0" max="100" step="5" value="25" aria-labelledby="interrupt-label">
                      <div class="range-scale"><span>Pocas</span><span>Muchas</span></div>
                    </div>
                    <div class="field">
                      <div class="section-head"><span class="field-label" id="focus-label">Foco profundo · Ghost</span><output class="value-pill" id="focus-output" for="f-foco">150 min</output></div>
                      <input class="range" id="f-foco" type="range" min="0" max="480" step="10" value="150" aria-labelledby="focus-label">
                      <div class="range-scale"><span>0 min</span><span>8 h</span></div>
                    </div>
                    <label class="field">
                      <span class="field-label">Tono estimado · Kalif</span>
                      <select id="f-tono">
                        <option value="0.7" selected>Positivo</option>
                        <option value="0.35">Sereno</option>
                        <option value="0.15">Levemente positivo</option>
                        <option value="0">Neutro / plano</option>
                        <option value="-0.1">Levemente bajo</option>
                        <option value="-0.2">Cansado</option>
                        <option value="-0.3">Tenso</option>
                        <option value="-0.65">Muy tenso</option>
                      </select>
                    </label>
                    <div class="field">
                      <div class="section-head"><span class="field-label" id="trend-label">Tendencia de chequeos · Kalif</span><output class="value-pill" id="trend-output" for="f-tendencia">+0.6</output></div>
                      <input class="range" id="f-tendencia" type="range" min="-1" max="1" step="0.1" value="0.6" aria-labelledby="trend-label">
                      <div class="range-scale"><span>Empeora</span><span>Mejora</span></div>
                    </div>
                    <div class="field">
                      <span class="field-label">Retiro o aislamiento · Kalif</span>
                      <label class="inline-check">
                        <input type="checkbox" id="f-retiro">
                        <span class="checkmark" aria-hidden="true"><svg class="icon"><use href="#i-check"/></svg></span>
                        <span>Señal observada en los chequeos</span>
                      </label>
                    </div>
                  </div>
                  <p class="context-note"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> Si desactivas una fuente, el motor la excluye y amplía la incertidumbre. No rellena con valores inventados.</p>
                </div>
              </details>

              <label class="consent">
                <input type="checkbox" id="f-consentimiento" checked>
                <span class="checkmark" aria-hidden="true"><svg class="icon"><use href="#i-check"/></svg></span>
                <span>Confirmo el consentimiento simulado para esta DEMO y entiendo que el resultado es <strong>orientativo, no clínico</strong>.</span>
              </label>

              <div class="form-actions">
                <button class="btn btn-primary btn-lg" type="submit" id="submit-evaluation">
                  <span>Evaluar con Astra</span>
                  <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>
                </button>
                <button class="btn btn-quiet" type="button" data-go="escenarios">
                  <svg class="icon" aria-hidden="true"><use href="#i-layers"/></svg>
                  Ver escenarios
                </button>
              </div>
            </form>

            <aside class="check-aside" aria-label="Contexto del sistema">
              <div class="card astra-panel">
                <div class="astra-panel-head">
                  <div class="mini-orb" aria-hidden="true"><span></span></div>
                  <div><span class="kicker">Motor de evaluación</span><h3>Astra está lista</h3></div>
                  <span class="chip chip-live"><span class="status-dot"></span> Local</span>
                </div>
                <p class="panel-lede">Cruza cuatro capas de señal. Ninguna decide sola y ninguna se usa para etiquetar a la persona.</p>
                <ul class="layer-list">
                  <li><span class="layer-index">01</span><div><strong>Autoreporte</strong><small>Ánimo, energía, estrés y sueño.</small></div><span class="layer-weight">32%</span></li>
                  <li><span class="layer-index">02</span><div><strong>Descanso y carga</strong><small>Sueño, carga y horas extra.</small></div><span class="layer-weight">30%</span></li>
                  <li><span class="layer-index">03</span><div><strong>Tono de interacción</strong><small>Kalif, con consentimiento.</small></div><span class="layer-weight">16%</span></li>
                  <li><span class="layer-index">04</span><div><strong>Contexto operativo</strong><small>Ghost: agenda, foco, tendencia.</small></div><span class="layer-weight">22%</span></li>
                </ul>
                <div class="inline-note">
                  <svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>
                  <p><strong>No diagnostica.</strong> Ordena señales para abrir una conversación humana.</p>
                </div>
              </div>

              <div class="card privacy-panel">
                <div class="privacy-icon"><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg></div>
                <div>
                  <span class="kicker">Privacidad desde el diseño</span>
                  <h3>El nombre se vuelve alias</h3>
                  <p>El mensaje original no se devuelve. No se guarda nada en servidores para esta DEMO.</p>
                  <div class="tag-row"><span>Alias</span><span>Sin persistencia</span><span>Opt-in</span></div>
                </div>
              </div>

              <div class="tip-strip">
                <svg class="icon" aria-hidden="true"><use href="#i-flask"/></svg>
                <p><strong>Para la demo:</strong> abre <a href="#escenarios">Escenarios</a> y pulsa “Evaluar este caso”. La UI y n8n devuelven el mismo contrato JSON.</p>
              </div>
            </aside>
          </div>
        </section>

        <!-- ==================== RESULTADO ==================== -->
        <section class="view" data-view="resultado" id="view-resultado" hidden>
          <div class="empty-result" id="empty-result">
            <div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-pulse"/></svg></div>
            <span class="kicker">Aún no hay resultado</span>
            <h1>Primero necesitamos un chequeo</h1>
            <p>Completa el formulario o carga uno de los seis escenarios. El resultado se calcula en tu navegador y no se guarda.</p>
            <div class="empty-actions">
              <button class="btn btn-primary" data-go="chequeo">Ir al chequeo</button>
              <button class="btn btn-quiet" data-go="escenarios">Ver escenarios</button>
            </div>
          </div>
          <div id="result-content" hidden>
            <div class="result-head">
              <div>
                <div class="eyebrow"><span class="eyebrow-dot"></span> Resultado orientativo · no clínico</div>
                <h1 id="result-title">Chequeo de Pepito</h1>
                <p class="result-sub" id="result-sub">Aprendiz full-stack · Cohorte · hace un momento</p>
              </div>
              <div class="result-actions">
                <button class="btn btn-quiet btn-sm" type="button" id="result-back" data-go="chequeo">
                  <svg class="icon" aria-hidden="true"><use href="#i-refresh"/></svg> Volver al chequeo
                </button>
                <button class="btn btn-primary btn-sm" type="button" data-action="export-result">
                  <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg> Exportar JSON
                </button>
              </div>
            </div>

            <div class="result-grid">
              <section class="card score-card" id="score-card" aria-labelledby="score-title">
                <div class="score-top">
                  <div>
                    <span class="kicker" id="score-title">Probabilidad orientativa de baja disponibilidad</span>
                    <div class="score-number-row">
                      <div class="score-number"><span id="score-value">0</span><sup>%</sup></div>
                      <div class="score-side">
                        <span class="level-chip" id="score-level">Bajo</span>
                        <span class="range-pill" id="score-range">Rango 14–28%</span>
                      </div>
                    </div>
                  </div>
                  <div class="score-stamp" id="score-stamp">Simulación local</div>
                </div>
                <div class="risk-gauge" id="risk-gauge" role="img" aria-label="Probabilidad orientativa">
                  <div class="risk-track">
                    <span class="risk-zone zone-low"></span><span class="risk-zone zone-mid"></span><span class="risk-zone zone-high"></span><span class="risk-zone zone-alert"></span>
                    <span class="risk-range" id="risk-range"></span>
                    <span class="risk-marker" id="risk-marker"><span></span></span>
                  </div>
                  <div class="risk-labels"><span>0</span><span>30</span><span>50</span><span>70</span><span>100</span></div>
                </div>
                <p class="score-desc" id="score-desc"></p>
                <p class="score-semantics" id="score-semantics"></p>
                <div class="score-meta">
                  <div class="mini-metric"><span>Claridad de señal</span><strong id="metric-clarity">Alta</strong></div>
                  <div class="mini-metric"><span>Cobertura</span><strong id="metric-coverage">4 de 4</strong></div>
                  <div class="mini-metric"><span>Auditoría</span><strong id="metric-audit">Bajo</strong></div>
                </div>
                <div class="score-disclaimer">
                  <svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>
                  <p id="score-disclaimer">No es un diagnóstico ni una sentencia. Comparte el resultado con la persona antes de actuar.</p>
                </div>
              </section>

              <section class="card ethics-card" id="ethics-card" aria-labelledby="ethics-title">
                <div class="card-head compact">
                  <div class="title-with-icon">
                    <span class="icon-orb"><svg class="icon" aria-hidden="true"><use href="#i-scale"/></svg></span>
                    <div><span class="kicker">Guardrails</span><h3 id="ethics-title">Lectura ética</h3></div>
                  </div>
                  <span class="chip" id="ethics-level">Sesgo bajo</span>
                </div>
                <div class="ethics-summary">
                  <div class="ethics-score" id="ethics-score">0</div>
                  <div><strong id="ethics-count">0 controles en atención</strong><p id="ethics-note">Todas las comprobaciones están en orden.</p></div>
                </div>
                <div class="ethics-revision" id="ethics-revision">
                  <svg class="icon" aria-hidden="true"><use href="#i-users"/></svg>
                  <span>Revisión humana sugerida: <strong>no</strong></span>
                </div>
                <ul class="audit-list" id="audit-list"></ul>
                <p class="fine-print" id="ethics-fine">La auditoría no certifica ausencia total de sesgo; revisa atributos protegidos, coherencia y uso previsto.</p>
              </section>

              <section class="card factors-card" id="factors-card" aria-labelledby="factors-title">
                <div class="card-head compact">
                  <div class="title-with-icon">
                    <span class="icon-orb"><svg class="icon" aria-hidden="true"><use href="#i-brain"/></svg></span>
                    <div><span class="kicker">Explicabilidad</span><h3 id="factors-title">Factores observados</h3></div>
                  </div>
                  <span class="chip">4 capas</span>
                </div>
                <p class="panel-lede">Cada barra es el puntaje de carga de una dimensión. Los puntajes no se suman de forma directa: el motor pondera, renormaliza y suaviza.</p>
                <div class="factor-list" id="factor-list"></div>
                <div class="key-factors">
                  <span class="kicker">Lo que más pesó</span>
                  <ul id="key-factors"></ul>
                </div>
              </section>

              <section class="card rec-card" id="rec-card" aria-labelledby="rec-title">
                <div class="card-head compact">
                  <div class="title-with-icon">
                    <span class="icon-orb icon-orb-warm"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg></span>
                    <div><span class="kicker">Siguiente paso</span><h3 id="rec-title">Apoyo sugerido</h3></div>
                  </div>
                  <button class="icon-btn" type="button" data-action="copy-plan" aria-label="Copiar plan de apoyo" title="Copiar plan">
                    <svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg>
                  </button>
                </div>
                <h4 class="rec-heading" id="rec-heading">Mantener el acompañamiento habitual</h4>
                <p class="rec-summary" id="rec-summary"></p>
                <ol class="action-list" id="action-list"></ol>
                <div class="avoid-box">
                  <span class="avoid-title"><svg class="icon" aria-hidden="true"><use href="#i-eye-off"/></svg> Qué evitar</span>
                  <ul id="avoid-list"></ul>
                </div>
                <div class="safety-note" id="safety-note">
                  <svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg>
                  <p></p>
                </div>
                <div class="rec-actions">
                  <button class="btn btn-quiet btn-sm" type="button" data-action="copy-plan"><svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg> Copiar plan</button>
                  <button class="btn btn-quiet btn-sm" type="button" data-action="open-json"><svg class="icon" aria-hidden="true"><use href="#i-file-json"/></svg> Ver JSON</button>
                </div>
              </section>

              <section class="card trace-card" id="trace-card" aria-labelledby="trace-title">
                <div class="card-head compact">
                  <div class="title-with-icon">
                    <span class="icon-orb"><svg class="icon" aria-hidden="true"><use href="#i-network"/></svg></span>
                    <div><span class="kicker">Transparencia</span><h3 id="trace-title">Trazabilidad del resultado</h3></div>
                  </div>
                  <span class="chip" id="trace-mode">Simulación local</span>
                </div>
                <div class="trace-meta">
                  <div><span>Request ID</span><strong id="trace-id">—</strong></div>
                  <div><span>Generado</span><strong id="trace-date">—</strong></div>
                  <div><span>Fuentes</span><strong id="trace-sources">—</strong></div>
                  <div><span>Alias</span><strong id="trace-alias">—</strong></div>
                </div>
                <ol class="trace-flow" id="trace-flow">
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg></span><strong>Anonimizar</strong><small>18 ms</small></li>
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg></span><strong>Emocional</strong><small>240 ms</small></li>
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-scale"/></svg></span><strong>Sesgos</strong><small>180 ms</small></li>
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-ghost"/></svg></span><strong>Ghost/Kalif</strong><small>95 ms</small></li>
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"/></svg></span><strong>Orquestar</strong><small>320 ms</small></li>
                  <li><span class="trace-node"><svg class="icon" aria-hidden="true"><use href="#i-file-json"/></svg></span><strong>Contrato</strong><small>12 ms</small></li>
                </ol>
                <div class="trace-foot">
                  <p><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> Los tiempos son simulados para la demo. No se guardó información en servidores.</p>
                  <button class="btn btn-quiet btn-sm" type="button" data-action="open-json"><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg> Inspeccionar contrato</button>
                </div>
              </section>
            </div>
            <p class="result-footer-note">Astra no decide por las personas. Ordena señales para que un equipo humano cuide mejor.</p>
          </div>
        </section>

        <!-- ==================== ESCENARIOS ==================== -->
        <section class="view" data-view="escenarios" id="view-escenarios" hidden>
          <div class="page-hero">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span> Laboratorio de pruebas</div>
              <h1>Seis historias para <em>contar la demo</em></h1>
              <p class="page-lede">Cada escenario está listo para correr sin escribir código. Juntos muestran el rango completo: desde una jornada estable hasta una alerta preventiva y unas señales que se contradicen.</p>
            </div>
            <div class="hero-stat">
              <strong>6</strong>
              <span>escenarios<br>precargados</span>
            </div>
          </div>

          <div class="scenario-grid" id="scenario-grid" aria-live="polite"></div>

          <div class="card compare-card">
            <div class="card-head">
              <div><span class="kicker">Mapa de la demo</span><h2>Los seis resultados, lado a lado</h2></div>
              <span class="chip">Calculado con el motor local</span>
            </div>
            <div class="table-wrap">
              <table class="compare-table" id="compare-table">
                <thead><tr><th>Escenario</th><th>Probabilidad</th><th>Nivel</th><th>Claridad</th><th>Auditoría</th><th></th></tr></thead>
                <tbody></tbody>
              </table>
            </div>
            <p class="fine-print">Los valores son deterministas para estos datos de prueba. Cambiar una señal puede mover el resultado; la incertidumbre se muestra siempre como un rango.</p>
          </div>

          <div class="scenario-foot">
            <div class="inline-note"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><p>Todos los nombres son ficticios. El escenario “Respuestas cortas” existe para vigilar un sesgo frecuente: confundir estilo seco con malestar.</p></div>
            <button class="btn btn-quiet" data-go="integraciones">Ver el flujo en n8n <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></button>
          </div>
        </section>

        <!-- ==================== INTEGRACIONES ==================== -->
        <section class="view" data-view="integraciones" id="view-integraciones" hidden>
          <div class="page-hero">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span> Ecosistema conectado</div>
              <h1>Ghost, Kalif y el <em>cerebro Astra</em></h1>
              <p class="page-lede">La DEMO maqueta el flujo completo en n8n: entrada, anonimización, tres subagentes, orquestación y un contrato JSON que la interfaz puede mostrar sin ambigüedad.</p>
            </div>
            <div class="integration-health">
              <span class="status-dot"></span>
              <strong>3 / 3</strong>
              <span>servicios<br>en sandbox</span>
            </div>
          </div>

          <div class="integration-grid">
            <article class="card integration-card" data-integration="ghost">
              <div class="integration-head">
                <div class="integration-icon ghost"><svg class="icon" aria-hidden="true"><use href="#i-ghost"/></svg></div>
                <div><span class="kicker">Contexto operativo</span><h2>Ghost</h2></div>
                <span class="chip chip-live"><span class="status-dot"></span> Conectado</span>
              </div>
              <p class="integration-desc">Aporta una lectura agregada de la agenda, las interrupciones y los bloques de foco. Nunca lee código, teclas ni pantallas.</p>
              <div class="integration-signals">
                <div><span>Agenda</span><strong>35%</strong></div>
                <div><span>Interrupciones</span><strong>25%</strong></div>
                <div><span>Foco</span><strong>150 min</strong></div>
              </div>
              <div class="integration-scope">
                <span class="kicker">Alcance de datos</span>
                <ul><li>Métricas agregadas de calendario.</li><li>Bloques de concentración.</li><li>Sin acceso a contenido privado.</li></ul>
              </div>
              <div class="integration-foot">
                <span><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg> Última señal: hace 2 min</span>
                <label class="mini-switch"><input type="checkbox" id="toggle-ghost" checked><span class="switch" aria-hidden="true"></span><span>Incluir</span></label>
              </div>
            </article>

            <article class="card integration-card" data-integration="kalif">
              <div class="integration-head">
                <div class="integration-icon kalif"><svg class="icon" aria-hidden="true"><use href="#i-kalif"/></svg></div>
                <div><span class="kicker">Tono de interacción</span><h2>Kalif</h2></div>
                <span class="chip chip-live"><span class="status-dot"></span> Conectado</span>
              </div>
              <p class="integration-desc">Resume el tono y la tendencia de los chequeos autorizados. La brevedad no se penaliza: solo baja la claridad de la señal.</p>
              <div class="integration-signals">
                <div><span>Tono</span><strong>+0.70</strong></div>
                <div><span>Tendencia</span><strong>+0.6</strong></div>
                <div><span>Retiro</span><strong>No</strong></div>
              </div>
              <div class="integration-scope">
                <span class="kicker">Alcance de datos</span>
                <ul><li>Chequeos con consentimiento.</li><li>Longitud y tono de respuesta.</li><li>Sin mensajes privados ajenos.</li></ul>
              </div>
              <div class="integration-foot">
                <span><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg> Última señal: hace 1 min</span>
                <label class="mini-switch"><input type="checkbox" id="toggle-kalif" checked><span class="switch" aria-hidden="true"></span><span>Incluir</span></label>
              </div>
            </article>

            <article class="card integration-card astra-integration">
              <div class="integration-head">
                <div class="integration-icon astra"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"/></svg></div>
                <div><span class="kicker">Orquestador</span><h2>Astra 6.2</h2></div>
                <span class="chip">Blueprint</span>
              </div>
              <p class="integration-desc">El orquestador reparte el análisis entre tres subagentes, consolida sus lecturas y redacta una respuesta ética. En la demo local se simula con reglas deterministas.</p>
              <div class="agent-subgrid">
                <span><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg><strong>Emocional</strong><small>Autoreporte y tono</small></span>
                <span><svg class="icon" aria-hidden="true"><use href="#i-scale"/></svg><strong>Sesgos</strong><small>Auditoría y límites</small></span>
                <span><svg class="icon" aria-hidden="true"><use href="#i-ghost"/></svg><strong>Contexto</strong><small>Ghost + Kalif</small></span>
              </div>
              <div class="integration-foot">
                <span><svg class="icon" aria-hidden="true"><use href="#i-network"/></svg> n8n · 12 nodos</span>
                <span class="code-pill">v1.0.0-demo</span>
              </div>
            </article>
          </div>

          <div class="card flow-card">
            <div class="card-head">
              <div><span class="kicker">Workflow maquetado</span><h2>Así viaja una señal dentro de n8n</h2></div>
              <div class="flow-actions">
                <a class="btn btn-quiet btn-sm" href="../n8n/workflow-demo-local.json" download>
                  <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg> Workflow local
                </a>
                <a class="btn btn-quiet btn-sm" href="../n8n/workflow-produccion-astra.json" download>
                  <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg> Blueprint IA
                </a>
              </div>
            </div>
            <div class="flow-canvas">
              <div class="flow-stage" data-flow-node="entrada" tabindex="0" role="button" aria-pressed="false">
                <span class="flow-icon"><svg class="icon" aria-hidden="true"><use href="#i-webhook"/></svg></span>
                <strong>Entrada</strong><small>Webhook / formulario</small><span class="flow-tag">01</span>
              </div>
              <span class="flow-connector" aria-hidden="true"><i></i></span>
              <div class="flow-stage" data-flow-node="normalizar" tabindex="0" role="button" aria-pressed="false">
                <span class="flow-icon"><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg></span>
                <strong>Normalizar</strong><small>Alias + rangos</small><span class="flow-tag">02</span>
              </div>
              <span class="flow-connector" aria-hidden="true"><i></i></span>
              <div class="flow-stage flow-stage-cluster" data-flow-node="subagentes" tabindex="0" role="button" aria-pressed="false">
                <div class="flow-cluster">
                  <span class="flow-mini"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg> Emocional</span>
                  <span class="flow-mini"><svg class="icon" aria-hidden="true"><use href="#i-scale"/></svg> Sesgos</span>
                  <span class="flow-mini"><svg class="icon" aria-hidden="true"><use href="#i-ghost"/></svg> Contexto</span>
                </div>
                <strong>Subagentes</strong><small>3 análisis en paralelo</small><span class="flow-tag">03</span>
              </div>
              <span class="flow-connector" aria-hidden="true"><i></i></span>
              <div class="flow-stage flow-stage-astra" data-flow-node="orquestador" tabindex="0" role="button" aria-pressed="false">
                <span class="flow-icon"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"/></svg></span>
                <strong>Astra 6.2</strong><small>Orquesta y decide</small><span class="flow-tag">04</span>
              </div>
              <span class="flow-connector" aria-hidden="true"><i></i></span>
              <div class="flow-stage" data-flow-node="contrato" tabindex="0" role="button" aria-pressed="false">
                <span class="flow-icon"><svg class="icon" aria-hidden="true"><use href="#i-file-json"/></svg></span>
                <strong>Contrato</strong><small>Validación JSON</small><span class="flow-tag">05</span>
              </div>
              <span class="flow-connector" aria-hidden="true"><i></i></span>
              <div class="flow-stage" data-flow-node="respuesta" tabindex="0" role="button" aria-pressed="false">
                <span class="flow-icon"><svg class="icon" aria-hidden="true"><use href="#i-send"/></svg></span>
                <strong>Respuesta</strong><small>UI o webhook</small><span class="flow-tag">06</span>
              </div>
            </div>
            <div class="flow-detail" id="flow-detail" aria-live="polite">
              <span class="kicker">Selecciona un nodo</span>
              <p>Haz clic en cualquier etapa para ver qué entra, qué sale y qué guardrail aplica. El workflow completo está en la carpeta <code>/n8n</code>.</p>
            </div>
          </div>

          <div class="integration-bottom">
            <div class="card contract-card">
              <div class="card-head compact">
                <div><span class="kicker">Contrato compartido</span><h3>Entrada y salida del agente</h3></div>
                <div class="tab-btn-group" role="tablist" aria-label="Contrato">
                  <button class="tab-btn is-active" type="button" data-contract-tab="input" role="tab" aria-selected="true">Entrada</button>
                  <button class="tab-btn" type="button" data-contract-tab="output" role="tab" aria-selected="false">Salida</button>
                </div>
              </div>
              <pre class="code-preview" id="contract-preview"><code>—</code></pre>
              <div class="contract-foot">
                <span class="code-path">data/escenarios.json · escenario 01</span>
                <div>
                  <button class="icon-btn" type="button" data-action="copy-contract" aria-label="Copiar contrato" title="Copiar"><svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg></button>
                  <button class="icon-btn" type="button" data-action="download-contract" aria-label="Descargar contrato" title="Descargar"><svg class="icon" aria-hidden="true"><use href="#i-download"/></svg></button>
                </div>
              </div>
            </div>

            <div class="card runtime-card">
              <div class="card-head compact"><div><span class="kicker">Runtime de la demo</span><h3>Estado del entorno</h3></div><span class="chip chip-live"><span class="status-dot"></span> Operativo</span></div>
              <ul class="runtime-list">
                <li><span>Modo por defecto</span><strong>Simulación local</strong></li>
                <li><span>Credenciales requeridas</span><strong>Ninguna</strong></li>
                <li><span>Webhook del workflow</span><code>POST /webhook/astra/evaluar</code></li>
                <li><span>Contrato de salida</span><strong>v1.0.0-demo</strong></li>
                <li><span>Persistencia</span><strong>Ninguna</strong></li>
              </ul>
              <div class="runtime-mode">
                <label class="field">
                  <span class="field-label">Conectar UI a n8n <span class="optional">opcional</span></span>
                  <input id="webhook-url" type="url" placeholder="http://localhost:5678/webhook/astra/evaluar" autocomplete="off">
                </label>
                <div class="runtime-actions">
                  <button class="btn btn-quiet btn-sm" type="button" id="save-webhook">Guardar URL</button>
                  <button class="btn btn-quiet btn-sm" type="button" id="test-webhook">Probar</button>
                </div>
                <p class="fine-print" id="webhook-status">La UI funciona sin n8n. Si conectas el webhook, se usará ese resultado; ante cualquier error, vuelve al motor local.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ==================== MÉTODO ==================== -->
        <section class="view" data-view="metodo" id="view-metodo" hidden>
          <div class="page-hero method-hero">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span> Marco de diseño</div>
              <h1>Cómo piensa Astra<br><em>y qué no hará</em></h1>
              <p class="page-lede">La probabilidad es una excusa para conversar, no un veredicto. Este proyecto prioriza la dignidad de la persona, la incertidumbre explícita y la revisión humana.</p>
            </div>
            <blockquote class="method-quote">“Una señal no es una sentencia.<br>Es una pregunta que hacemos con cuidado.”</blockquote>
          </div>

          <div class="method-grid">
            <section class="card method-card method-weights">
              <div class="card-head compact"><div><span class="kicker">Modelo</span><h3>Cuatro capas, un solo marco</h3></div><span class="chip">v1.0</span></div>
              <p>El motor combina dimensiones con pesos explícitos y renormaliza cuando falta una fuente. No usa atributos protegidos ni datos clínicos.</p>
              <div class="weight-bar" aria-hidden="true"><span style="width:32%"></span><span style="width:30%"></span><span style="width:16%"></span><span style="width:22%"></span></div>
              <ul class="weight-list">
                <li><span class="dot dot-mint"></span><strong>Autoreporte</strong><em>32%</em></li>
                <li><span class="dot dot-blue"></span><strong>Descanso y carga</strong><em>30%</em></li>
                <li><span class="dot dot-violet"></span><strong>Tono de interacción</strong><em>16%</em></li>
                <li><span class="dot dot-amber"></span><strong>Contexto operativo</strong><em>22%</em></li>
              </ul>
              <div class="formula">p = 3 + 0,98 × Σ (puntaje × peso renormalizado)</div>
              <p class="fine-print">El resultado se expresa como porcentaje central y rango. No está calibrado clínicamente: es un índice heurístico de demo.</p>
            </section>

            <section class="card method-card method-uncertainty">
              <div class="card-head compact"><div><span class="kicker">Incertidumbre</span><h3>El rango también es información</h3></div><div class="uncertainty-icon"><svg class="icon" aria-hidden="true"><use href="#i-gauge"/></svg></div></div>
              <p>La interfaz nunca muestra un número aislado. El ancho del rango crece cuando hay datos faltantes, respuestas breves, fuentes desactivadas o señales contradictorias.</p>
              <div class="uncertainty-demo">
                <div><span>Alta claridad</span><div class="mini-track"><i style="width:22%"></i></div><em>rango estrecho</em></div>
                <div><span>Baja claridad</span><div class="mini-track mini-track-wide"><i style="width:64%"></i></div><em>rango amplio</em></div>
              </div>
              <p class="fine-print">Si la señal es débil, la respuesta correcta es preguntar más, no fingir precisión.</p>
            </section>

            <section class="card method-card method-guardrails">
              <div class="card-head compact"><div><span class="kicker">Guardrails</span><h3>Seis controles antes de responder</h3></div><span class="icon-orb"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg></span></div>
              <ul class="check-list">
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Atributos protegidos fuera.</strong> Género, edad, etnia, discapacidad, orientación y apariencia no entran al modelo.</span></li>
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Brevedad no es riesgo.</strong> Solo aumenta la incertidumbre y se declara en la auditoría.</span></li>
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Señales mixtas se muestran.</strong> La contradicción entre fuentes no se esconde.</span></li>
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Datos faltantes declarados.</strong> Nunca se inventa una señal para completar el cuadro.</span></li>
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Uso previsto limitado.</strong> Nada de sanciones, ranking o decisiones automáticas.</span></li>
                <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Revisión humana.</strong> Toda alerta debe pasar por una conversación y un responsable.</span></li>
              </ul>
            </section>

            <section class="card method-card method-limits">
              <div class="card-head compact"><div><span class="kicker">Límites explícitos</span><h3>Lo que esta DEMO no hace</h3></div><span class="chip chip-warn">Importante</span></div>
              <ul class="limit-list">
                <li><span>×</span><div><strong>No diagnostica.</strong> No identifica depresión, ansiedad, burnout ni ninguna condición de salud.</div></li>
                <li><span>×</span><div><strong>No detecta crisis.</strong> No sustituye protocolos de emergencia ni acompañamiento profesional.</div></li>
                <li><span>×</span><div><strong>No evalúa desempeño.</strong> Un porcentaje no mide talento, productividad ni compromiso.</div></li>
                <li><span>×</span><div><strong>No decide por el equipo.</strong> La salida es un insumo para una conversación humana.</div></li>
              </ul>
              <div class="safety-note static"><svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg><p>Si hay riesgo inmediato, activa el protocolo humano de tu institución y contacta a los servicios de emergencia. Esta herramienta no es un canal de crisis.</p></div>
            </section>

            <section class="card method-card method-privacy">
              <div class="card-head compact"><div><span class="kicker">Privacidad</span><h3>Mínimo dato, máximo cuidado</h3></div><span class="icon-orb"><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg></span></div>
              <div class="privacy-grid">
                <div><strong>Alias, no nombre</strong><p>El nombre completo se reemplaza por una inicial y un hash corto antes del análisis.</p></div>
                <div><strong>Texto no devuelto</strong><p>El mensaje se resume en tono y longitud; no se publica ni se exporta.</p></div>
                <div><strong>Cero persistencia</strong><p>La DEMO vive en el navegador. No hay base de datos ni historial.</p></div>
                <div><strong>Consentimiento primero</strong><p>Sin autorización explícita, el motor bloquea la evaluación.</p></div>
              </div>
            </section>

            <section class="card method-card method-team">
              <div class="card-head compact"><div><span class="kicker">Equipo</span><h3>Tres aprendices, una demo</h3></div><span class="chip">Riwi · Semana 1</span></div>
              <div class="team-list">
                <div><span class="avatar">DP</span><div><strong>Daniel Pabón</strong><small>Lógica probabilística, agente e integración.</small></div></div>
                <div><span class="avatar">CS</span><div><strong>Christian Suárez</strong><small>UX/UI y experiencia de la sala.</small></div></div>
                <div><span class="avatar">SM</span><div><strong>Santiago Manjarrez</strong><small>Riesgos psicoemocionales, sesgos y pruebas.</small></div></div>
              </div>
              <div class="stack-row"><span>n8n</span><span>GPT-6.2 Astra</span><span>Ghost</span><span>Kalif</span><span>HTML/CSS/JS</span></div>
              <p class="fine-print">Prototipo académico. No es un producto clínico ni un servicio de salud.</p>
            </section>
          </div>

          <div class="method-foot">
            <div><span class="kicker">Checklist ética</span><p>¿La persona puede decir que no? ¿Entiende para qué se usa? ¿Hay una conversación después? ¿Alguien puede impugnar el resultado? Si alguna respuesta es “no”, el sistema no está listo.</p></div>
            <div class="method-actions">
              <a class="btn btn-quiet" href="../docs/guia-cero-codigo.md" target="_blank" rel="noopener">Guía cero código <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></a>
              <a class="btn btn-quiet" href="../README.md" target="_blank" rel="noopener">README <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></a>
            </div>
          </div>
        </section>
      </main>

      <footer class="app-footer">
        <p><strong>Astra · Sala de entrenamiento</strong> — prototipo académico de Daniel Pabón, Christian Suárez y Santiago Manjarrez.</p>
        <p class="footer-note">Uso orientativo. Nunca diagnóstico. La decisión final es humana.</p>
      </footer>
    </div>
  </div>

  <div class="toast-stack" id="toasts" aria-live="polite" aria-atomic="false"></div>

  <div class="processing" id="processing" hidden aria-hidden="true">
    <div class="processing-card" role="status" aria-live="polite">
      <div class="processing-orb" aria-hidden="true"><span></span></div>
      <span class="kicker">Orquestando subagentes</span>
      <h2>Estamos ordenando las señales</h2>
      <ol class="processing-steps" id="processing-steps">
        <li data-step="0"><span></span>Anonimizando y validando rangos</li>
        <li data-step="1"><span></span>Subagente emocional en curso</li>
        <li data-step="2"><span></span>Auditoría de sesgos y límites</li>
        <li data-step="3"><span></span>Contexto Ghost y Kalif</li>
        <li data-step="4"><span></span>Astra consolidando el contrato</li>
      </ol>
      <p class="processing-note">Ningún dato sale de este navegador en el modo local.</p>
    </div>
  </div>

  <dialog class="json-dialog" id="json-dialog" aria-labelledby="json-title">
    <div class="dialog-head">
      <div><span class="kicker" id="json-kicker">Contrato JSON</span><h2 id="json-title">Resultado estructurado</h2></div>
      <button class="icon-btn" type="button" data-action="close-dialog" aria-label="Cerrar"><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
    </div>
    <pre class="dialog-code"><code id="json-code">—</code></pre>
    <div class="dialog-foot">
      <span id="json-file-name">astra-resultado.json</span>
      <div>
        <button class="btn btn-quiet btn-sm" type="button" data-action="copy-json"><svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg> Copiar</button>
        <button class="btn btn-primary btn-sm" type="button" data-action="download-json"><svg class="icon" aria-hidden="true"><use href="#i-download"/></svg> Descargar</button>
      </div>
    </div>
  </dialog>

  <script src="../agent-logic/motor.js"></script>
  <script src="escenarios.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

### `ui/styles/base.css`

```text
11509 bytes · 401 líneas · sha256 6ea53245aadf
```

```css
/* =========================================================
   ASTRA · Base: fuentes, tokens, tipografía y controles
   ========================================================= */

@font-face {
  font-family: "Instrument Sans";
  src: url("../assets/instrument-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Instrument Sans";
  src: url("../assets/instrument-sans-italic.woff2") format("woff2");
  font-weight: 400 700;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Instrument Serif";
  src: url("../assets/instrument-serif.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Instrument Serif";
  src: url("../assets/instrument-serif-italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}

:root {
  --bg: #070c14;
  --bg-2: #09111d;
  --surface: #0c1624;
  --surface-2: #101d2e;
  --surface-3: #14243a;
  --line: rgba(166, 190, 219, 0.12);
  --line-strong: rgba(166, 190, 219, 0.22);
  --text: #eaf1fa;
  --text-2: #a6b6cb;
  --text-3: #74879e;
  --text-4: #52637a;
  --mint: #7fe7c4;
  --mint-strong: #5bd7b2;
  --mint-deep: #0f3b31;
  --blue: #9fb1ff;
  --violet: #bea5ff;
  --amber: #f3c979;
  --coral: #ff9d84;
  --rose: #ff8391;
  --danger: #ff7b89;
  --font: "Instrument Sans", "Segoe UI", system-ui, -apple-system, sans-serif;
  --serif: "Instrument Serif", Georgia, serif;
  --mono: "JetBrainsMono Nerd Font", "JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace;
  --radius: 20px;
  --radius-sm: 12px;
  --shadow: 0 24px 70px rgba(0, 0, 0, 0.25);
  --sidebar-w: 272px;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; overflow-x: clip; }

body {
  margin: 0;
  min-height: 100vh;
  background:
    radial-gradient(1100px 620px at 88% -8%, rgba(91, 215, 178, 0.09), transparent 62%),
    radial-gradient(900px 620px at -8% 34%, rgba(126, 143, 255, 0.08), transparent 60%),
    radial-gradient(800px 500px at 60% 112%, rgba(190, 165, 255, 0.05), transparent 60%),
    var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow-x: hidden;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.022;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

body.no-scroll { overflow: hidden; }

::selection { background: rgba(127, 231, 196, 0.26); color: #fff; }

h1, h2, h3, h4, p, blockquote, figure { margin: 0; }
h1, h2, h3, h4 { font-weight: 600; letter-spacing: -0.025em; line-height: 1.12; }
a { color: inherit; }
button, input, select, textarea { font: inherit; }
button { color: inherit; }
ul, ol { margin: 0; padding: 0; list-style: none; }
code, pre { font-family: var(--mono); }

.svg-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.icon {
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sr-only {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

[hidden] { display: none !important; }

:focus-visible {
  outline: 2px solid var(--mint);
  outline-offset: 3px;
  border-radius: 4px;
}

.skip-link {
  position: fixed;
  top: -60px;
  left: 18px;
  z-index: 500;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--mint);
  color: #06110d;
  font-weight: 700;
  text-decoration: none;
  transition: top 0.2s ease;
}
.skip-link:focus { top: 14px; }

/* Scrollbars */
* { scrollbar-width: thin; scrollbar-color: rgba(127, 231, 196, 0.22) transparent; }
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(127, 231, 196, 0.18); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: rgba(127, 231, 196, 0.3); }

/* ---------- Texto ---------- */
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-2);
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}
.eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 0 4px rgba(127, 231, 196, 0.09), 0 0 18px rgba(127, 231, 196, 0.5);
}
.kicker {
  display: block;
  color: var(--text-3);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.13em;
  line-height: 1.3;
  text-transform: uppercase;
}
.hint { color: var(--text-3); font-size: 10.5px; font-weight: 500; }
.optional {
  color: var(--text-4);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.fine-print { color: var(--text-3); font-size: 10.5px; line-height: 1.5; }
code {
  color: var(--mint);
  font-size: 0.92em;
  background: rgba(127, 231, 196, 0.07);
  border: 1px solid rgba(127, 231, 196, 0.1);
  padding: 1px 5px;
  border-radius: 5px;
}

/* ---------- Botones ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 9px 15px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--text);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}
.btn .icon { width: 16px; height: 16px; }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

.btn-primary {
  background: linear-gradient(135deg, #9af1d3, #62d8b6);
  border-color: rgba(255, 255, 255, 0.12);
  color: #06110d;
  box-shadow: 0 9px 28px rgba(91, 215, 178, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.45);
}
.btn-primary:hover {
  background: linear-gradient(135deg, #b2f7de, #75e4c3);
  box-shadow: 0 12px 34px rgba(91, 215, 178, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  transform: translateY(-1px);
}
.btn-quiet {
  background: rgba(255, 255, 255, 0.032);
  border-color: var(--line);
  color: var(--text-2);
}
.btn-quiet:hover {
  background: rgba(255, 255, 255, 0.065);
  border-color: var(--line-strong);
  color: var(--text);
}
.btn-ghost {
  background: transparent;
  color: var(--text-2);
}
.btn-ghost:hover { background: rgba(255, 255, 255, 0.045); color: var(--text); }
.btn-sm { min-height: 34px; padding: 7px 11px; font-size: 11.5px; border-radius: 9px; }
.btn-sm .icon { width: 14px; height: 14px; }
.btn-lg { min-height: 48px; padding: 12px 20px; font-size: 13.5px; border-radius: 12px; }
.btn-block { width: 100%; }

.icon-btn {
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-2);
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.icon-btn:hover { background: rgba(255, 255, 255, 0.08); color: var(--text); border-color: var(--line-strong); }
.icon-btn .icon { width: 16px; height: 16px; }

/* ---------- Chips / etiquetas ---------- */
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-2);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.chip .icon { width: 12px; height: 12px; }
.chip-live { color: var(--mint); background: rgba(127, 231, 196, 0.07); border-color: rgba(127, 231, 196, 0.16); }
.chip-warn { color: var(--amber); background: rgba(243, 201, 121, 0.08); border-color: rgba(243, 201, 121, 0.18); }
.chip-soft { background: rgba(159, 177, 255, 0.07); border-color: rgba(159, 177, 255, 0.15); color: var(--blue); }
.badge-soft {
  padding: 2px 6px;
  border: 1px solid var(--line);
  border-radius: 5px;
  color: var(--text-3);
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.code-pill {
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.18);
  color: var(--text-2);
  font-family: var(--mono);
  font-size: 9.5px;
}

.status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 0 3px rgba(127, 231, 196, 0.1), 0 0 12px rgba(127, 231, 196, 0.55);
  animation: softPulse 2.8s ease-in-out infinite;
}
.live-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 0 3px rgba(127, 231, 196, 0.1), 0 0 12px rgba(127, 231, 196, 0.5);
  animation: softPulse 2.8s ease-in-out infinite;
}

/* ---------- Tonos por nivel ---------- */
.tone-bajo { --tone: var(--mint); --tone-soft: rgba(127, 231, 196, 0.1); --tone-line: rgba(127, 231, 196, 0.25); }
.tone-moderado { --tone: var(--amber); --tone-soft: rgba(243, 201, 121, 0.1); --tone-line: rgba(243, 201, 121, 0.25); }
.tone-elevado { --tone: var(--coral); --tone-soft: rgba(255, 157, 132, 0.1); --tone-line: rgba(255, 157, 132, 0.25); }
.tone-alerta { --tone: var(--rose); --tone-soft: rgba(255, 131, 145, 0.11); --tone-line: rgba(255, 131, 145, 0.28); }
.tone-neutral { --tone: var(--blue); --tone-soft: rgba(159, 177, 255, 0.1); --tone-line: rgba(159, 177, 255, 0.24); }

.level-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--tone-line, var(--line));
  border-radius: 999px;
  background: var(--tone-soft, rgba(255, 255, 255, 0.04));
  color: var(--tone, var(--text-2));
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.level-chip::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

/* ---------- Animaciones ---------- */
@keyframes viewIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes softPulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 3px rgba(127, 231, 196, 0.09), 0 0 12px rgba(127, 231, 196, 0.45); }
  50% { opacity: 0.65; box-shadow: 0 0 0 5px rgba(127, 231, 196, 0.04), 0 0 20px rgba(127, 231, 196, 0.35); }
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}
@keyframes toastIn {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```

### `ui/styles/forms.css`

```text
19407 bytes · 582 líneas · sha256 88503bc0330a
```

```css
/* =========================================================
   ASTRA · Chequeo: hero, formulario y panel lateral
   ========================================================= */

/* ---------- Hero ---------- */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: center;
  gap: 34px;
  padding: 20px 0 34px;
  min-height: 286px;
}
.hero-copy h1 {
  max-width: 760px;
  margin-top: 14px;
  font-size: clamp(42px, 4.9vw, 67px);
  font-weight: 550;
  line-height: 0.98;
  letter-spacing: -0.052em;
}
.hero-copy h1 em {
  font-family: var(--serif);
  font-size: 1.06em;
  font-weight: 400;
  letter-spacing: -0.025em;
  background: linear-gradient(105deg, #d9fff2 5%, #8eeccd 48%, #a6b8ff 104%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-lede {
  max-width: 640px;
  margin-top: 17px;
  color: var(--text-2);
  font-size: 14.5px;
  line-height: 1.65;
}
.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-top: 20px;
  color: var(--text-3);
  font-size: 10.5px;
  font-weight: 500;
}
.hero-meta span { display: inline-flex; align-items: center; gap: 6px; }
.hero-meta .icon { width: 13px; height: 13px; color: var(--mint); }

.hero-art { display: grid; place-items: center; min-height: 290px; }
.orbit { position: relative; width: 340px; height: 300px; }
.orbit-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.ring-a {
  width: 172px;
  height: 172px;
  border: 1px solid rgba(127, 231, 196, 0.13);
  background: radial-gradient(circle, rgba(127, 231, 196, 0.07), transparent 68%);
}
.ring-b {
  width: 258px;
  height: 258px;
  border: 1px dashed rgba(166, 190, 219, 0.13);
  animation: spin 55s linear infinite;
}
.ring-c {
  width: 324px;
  height: 324px;
  border: 1px dotted rgba(166, 190, 219, 0.1);
  animation: spin 90s linear infinite reverse;
}
.orbit-core {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 104px;
  height: 104px;
  border: 1px solid rgba(127, 231, 196, 0.26);
  border-radius: 50%;
  background:
    radial-gradient(circle at 36% 28%, rgba(232, 255, 248, 0.14), transparent 40%),
    radial-gradient(circle at 50% 60%, rgba(18, 52, 56, 0.95), rgba(9, 25, 38, 0.98));
  box-shadow: inset 0 0 30px rgba(127, 231, 196, 0.09), 0 0 50px rgba(127, 231, 196, 0.1);
  transform: translate(-50%, -50%);
}
.core-glow {
  position: absolute;
  inset: 16px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(127, 231, 196, 0.2), transparent 68%);
  filter: blur(8px);
}
.core-mark {
  position: relative;
  z-index: 1;
  font-family: var(--serif);
  font-size: 42px;
  line-height: 1;
  color: #dffff5;
  text-shadow: 0 0 24px rgba(127, 231, 196, 0.55);
}
.core-status {
  position: relative;
  z-index: 1;
  margin-top: 4px;
  color: var(--text-3);
  font-size: 7.5px;
  font-weight: 650;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.orbit-node {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(9, 17, 29, 0.88);
  color: var(--text-2);
  font-size: 9.5px;
  font-weight: 600;
  backdrop-filter: blur(8px);
  animation: float 7s ease-in-out infinite;
}
.orbit-node .icon { width: 12px; height: 12px; color: var(--mint); }
.node-ghost { top: 46px; left: -4px; animation-delay: -1.5s; }
.node-kalif { top: 54px; right: -4px; animation-delay: -3.2s; }
.node-n8n { right: 0; bottom: 30px; animation-delay: -4.6s; }
.node-astra { left: 6px; bottom: 23px; animation-delay: -2.4s; }

/* ---------- Layout del chequeo ---------- */
.check-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.58fr) minmax(300px, 0.82fr);
  align-items: start;
  gap: 20px;
}
.form-card { padding: 27px 28px 24px; }
.form-card .card-head { align-items: center; margin-bottom: 2px; }
.form-card .card-head h2 { margin-top: 3px; font-size: 22px; }

.form-section {
  padding: 17px 0;
  border-top: 1px solid var(--line);
}
.form-section:first-of-type { margin-top: 16px; }
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 9px;
}
.field { display: flex; flex-direction: column; gap: 0; min-width: 0; }
.field-label {
  color: var(--text-2);
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.065em;
  text-transform: uppercase;
}
.field-grid { display: grid; gap: 13px; }
.field-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.field-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }

input[type="text"],
input[type="number"],
input[type="url"],
select,
textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: rgba(5, 12, 21, 0.58);
  color: var(--text);
  font-size: 12.5px;
  font-weight: 500;
  padding: 10px 11px;
  transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}
input::placeholder, textarea::placeholder { color: var(--text-4); }
input[type="text"]:hover, input[type="number"]:hover, input[type="url"]:hover, select:hover, textarea:hover { border-color: var(--line-strong); }
input[type="text"]:focus, input[type="number"]:focus, input[type="url"]:focus, select:focus, textarea:focus {
  outline: none;
  border-color: rgba(127, 231, 196, 0.5);
  background: rgba(8, 18, 29, 0.9);
  box-shadow: 0 0 0 3px rgba(127, 231, 196, 0.08);
}
select {
  appearance: none;
  padding-right: 30px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2374879e' stroke-width='1.7' stroke-linecap='round'%3E%3Cpath d='m8 10 4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  cursor: pointer;
}
select option { background: #0c1624; color: var(--text); }
textarea { resize: vertical; min-height: 82px; line-height: 1.55; }
.input-suffix { position: relative; }
.input-suffix input { padding-right: 32px; }
.input-suffix > span {
  position: absolute;
  top: 50%;
  right: 11px;
  transform: translateY(-50%);
  color: var(--text-3);
  font-size: 10.5px;
  pointer-events: none;
}
.field-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
  color: var(--text-4);
  font-size: 9.5px;
}

/* ---------- Ánimo ---------- */
.mood-picker { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 7px; }
.mood-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 5px 8px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.018);
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease, transform 0.18s ease;
}
.mood-option:hover { border-color: var(--line-strong); background: rgba(255, 255, 255, 0.04); }
.mood-option:has(input:checked) {
  border-color: rgba(127, 231, 196, 0.32);
  background: rgba(127, 231, 196, 0.06);
  box-shadow: inset 0 0 0 1px rgba(127, 231, 196, 0.08);
}
.mood-option input:focus-visible + .mood-face { outline: 2px solid var(--mint); outline-offset: 4px; border-radius: 50%; }
.mood-face { display: block; width: 34px; height: 34px; color: var(--text-3); transition: transform 0.18s ease, color 0.18s ease, filter 0.18s ease; }
.mood-face svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; }
.mood-1 { color: #ff8d99; }
.mood-2 { color: #f9ad8d; }
.mood-3 { color: #e8c67e; }
.mood-4 { color: #8ddfc3; }
.mood-5 { color: #7fe7c4; }
.mood-option input:checked + .mood-face { transform: translateY(-2px); filter: drop-shadow(0 0 9px currentColor); }
.mood-label { color: var(--text-3); font-size: 9px; font-weight: 600; white-space: nowrap; transition: color 0.18s ease; }
.mood-option input:checked ~ .mood-label { color: var(--text); }

/* ---------- Segmentados ---------- */
.segmented {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(5, 12, 21, 0.58);
}
.segmented label { cursor: pointer; min-width: 0; }
.segmented label > span {
  display: grid;
  place-items: center;
  height: 32px;
  border-radius: 7px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 600;
  transition: background 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
}
.segmented label:hover > span { background: rgba(255, 255, 255, 0.05); color: var(--text-2); }
.segmented input:focus-visible + span { outline: 2px solid var(--mint); outline-offset: 1px; }
.segmented input:checked + span {
  background: rgba(127, 231, 196, 0.13);
  color: var(--mint);
  box-shadow: inset 0 0 0 1px rgba(127, 231, 196, 0.22), 0 0 16px rgba(127, 231, 196, 0.05);
}

/* ---------- Rangos ---------- */
.range {
  --pct: 50%;
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  margin: 8px 0 0;
  border-radius: 99px;
  background: linear-gradient(90deg, rgba(127, 231, 196, 0.9) 0%, rgba(91, 215, 178, 0.7) var(--pct), rgba(255, 255, 255, 0.075) var(--pct), rgba(255, 255, 255, 0.075) 100%);
  cursor: pointer;
  outline: none;
}
.range::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 15px;
  height: 15px;
  border: 2px solid var(--mint-strong);
  border-radius: 50%;
  background: #ecfff9;
  box-shadow: 0 0 0 4px rgba(127, 231, 196, 0.09), 0 2px 7px rgba(0, 0, 0, 0.4);
  transition: transform 0.15s ease;
}
.range::-webkit-slider-thumb:hover { transform: scale(1.14); }
.range::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border: 2px solid var(--mint-strong);
  border-radius: 50%;
  background: #ecfff9;
  box-shadow: 0 0 0 4px rgba(127, 231, 196, 0.09);
}
.range::-moz-range-track { height: 6px; border-radius: 99px; background: transparent; }
.range:focus-visible { box-shadow: 0 0 0 3px rgba(127, 231, 196, 0.09); }
.range:disabled { opacity: 0.3; cursor: not-allowed; }
.range-scale { display: flex; justify-content: space-between; margin-top: 6px; color: var(--text-4); font-size: 8.5px; }
.value-pill {
  padding: 3px 7px;
  border: 1px solid rgba(127, 231, 196, 0.14);
  border-radius: 999px;
  background: rgba(127, 231, 196, 0.05);
  color: var(--mint);
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 600;
  white-space: nowrap;
}

/* ---------- Contexto opt-in ---------- */
.context-box {
  margin-top: 15px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.context-box summary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 0;
  list-style: none;
  cursor: pointer;
  user-select: none;
}
.context-box summary::-webkit-details-marker { display: none; }
.context-box summary:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; border-radius: 6px; }
.summary-left { display: inline-flex; align-items: center; gap: 8px; color: var(--text-2); font-size: 11px; font-weight: 600; }
.summary-left .icon { width: 15px; height: 15px; color: var(--mint); }
.summary-left .badge-soft { margin-left: 2px; }
.summary-state { margin-left: auto; color: var(--text-3); font-size: 9.5px; }
.summary-chevron { width: 14px; height: 14px; color: var(--text-3); transition: transform 0.2s ease; }
.context-box[open] .summary-chevron { transform: rotate(180deg); }
.context-body { padding: 2px 0 16px; animation: viewIn 0.25s ease both; }
.source-switches { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
.source-switch {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.018);
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;
}
.source-switch:hover { border-color: var(--line-strong); }
.source-switch:has(input:checked) { border-color: rgba(127, 231, 196, 0.18); background: rgba(127, 231, 196, 0.04); }
.source-switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.source-switch input:focus-visible + .switch { outline: 2px solid var(--mint); outline-offset: 3px; }
.source-switch-copy { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.source-switch-copy strong { display: inline-flex; align-items: center; gap: 4px; color: var(--text-2); font-size: 10.5px; font-weight: 600; }
.source-switch-copy strong .icon { width: 12px; height: 12px; color: var(--mint); }
.source-switch-copy small { color: var(--text-4); font-size: 9px; line-height: 1.3; }

.switch {
  position: relative;
  display: inline-block;
  width: 32px;
  height: 18px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  transition: background 0.18s ease, border-color 0.18s ease;
}
.switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--text-3);
  transition: transform 0.18s ease, background 0.18s ease;
}
input:checked + .switch { background: rgba(127, 231, 196, 0.22); border-color: rgba(127, 231, 196, 0.36); }
input:checked + .switch::after { transform: translateX(14px); background: var(--mint); box-shadow: 0 0 8px rgba(127, 231, 196, 0.5); }

.context-fields { row-gap: 14px; }
.context-fields .field:last-child { grid-column: 1 / -1; }
.context-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin-top: 14px;
  color: var(--text-4);
  font-size: 10.5px;
  line-height: 1.45;
}
.context-note .icon { width: 12px; height: 12px; margin-top: 1px; flex: none; color: var(--text-3); }

/* ---------- Consentimiento / acciones ---------- */
.consent {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 15px;
  padding: 12px 13px;
  border: 1px solid rgba(127, 231, 196, 0.13);
  border-radius: 10px;
  background: rgba(127, 231, 196, 0.035);
  color: var(--text-2);
  font-size: 11.5px;
  line-height: 1.5;
  cursor: pointer;
}
.consent input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.consent strong { color: var(--text); font-weight: 600; }
.checkmark {
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  flex: none;
  margin-top: 1px;
  border: 1px solid var(--line-strong);
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.035);
  color: #07130f;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.checkmark .icon { width: 11px; height: 11px; opacity: 0; stroke-width: 2.4; }
.consent input:checked ~ .checkmark { background: var(--mint); border-color: var(--mint); }
.consent input:checked ~ .checkmark .icon { opacity: 1; }
.consent input:focus-visible ~ .checkmark { outline: 2px solid var(--mint); outline-offset: 3px; }

.inline-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 7px 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.022);
  color: var(--text-3);
  font-size: 10px;
  cursor: pointer;
}
.inline-check input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.inline-check .checkmark { width: 15px; height: 15px; margin-top: 0; }
.inline-check input:checked ~ .checkmark { background: var(--mint); border-color: var(--mint); }
.inline-check input:checked ~ .checkmark .icon { opacity: 1; }
.inline-check input:focus-visible ~ .checkmark { outline: 2px solid var(--mint); outline-offset: 3px; }
.inline-check:has(input:checked) { color: var(--text-2); border-color: rgba(127, 231, 196, 0.18); background: rgba(127, 231, 196, 0.04); }

input:disabled, select:disabled { opacity: 0.35; cursor: not-allowed; }
.field.is-disabled .field-label { color: var(--text-4); }

.form-actions { display: flex; align-items: center; gap: 9px; margin-top: 18px; }
.form-actions .btn-primary { flex: 1; }
.form-actions .btn-primary .icon { transition: transform 0.2s ease; }
.form-actions .btn-primary:hover .icon { transform: translateX(3px); }

/* ---------- Aside ---------- */
.check-aside { position: sticky; top: 92px; display: flex; flex-direction: column; gap: 15px; }
.astra-panel { overflow: hidden; padding: 21px; }
.astra-panel::before {
  content: "";
  position: absolute;
  top: -110px;
  right: -90px;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(127, 231, 196, 0.11), transparent 68%);
  pointer-events: none;
}
.astra-panel-head { position: relative; display: flex; align-items: center; gap: 11px; }
.astra-panel-head h3 { margin-top: 2px; font-size: 16px; }
.astra-panel-head .chip { margin-left: auto; }
.mini-orb {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: none;
  border: 1px solid rgba(127, 231, 196, 0.22);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(230, 255, 245, 0.3), rgba(127, 231, 196, 0.12) 40%, transparent 70%);
}
.mini-orb span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #effffa, var(--mint) 55%, #6f7eff);
  box-shadow: 0 0 16px rgba(127, 231, 196, 0.45);
  animation: softPulse 3.4s ease-in-out infinite;
}
.panel-lede { position: relative; margin-top: 12px; color: var(--text-3); font-size: 12.3px; line-height: 1.55; }
.layer-list { position: relative; margin-top: 10px; }
.layer-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid var(--line);
}
.layer-index { width: 18px; flex: none; color: var(--text-4); font-family: var(--mono); font-size: 8.5px; }
.layer-list div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.layer-list strong { color: var(--text-2); font-size: 10.5px; font-weight: 600; }
.layer-list small { color: var(--text-4); font-size: 9px; }
.layer-weight { margin-left: auto; color: var(--text-3); font-family: var(--mono); font-size: 9px; }
.astra-panel .inline-note { position: relative; margin-top: 13px; }

.privacy-panel { display: flex; gap: 13px; padding: 18px; }
.privacy-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: rgba(159, 177, 255, 0.07);
  color: var(--blue);
}
.privacy-icon .icon { width: 17px; height: 17px; }
.privacy-panel h3 { margin-top: 3px; font-size: 14px; }
.privacy-panel p { margin-top: 5px; color: var(--text-3); font-size: 11.5px; line-height: 1.5; }
.tag-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 9px; }
.tag-row span {
  padding: 3px 7px;
  border: 1px solid var(--line);
  border-radius: 5px;
  color: var(--text-3);
  font-size: 8.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.tip-strip {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px;
  border: 1px dashed rgba(166, 190, 219, 0.15);
  border-radius: 11px;
  color: var(--text-3);
  font-size: 9.5px;
  line-height: 1.5;
}
.tip-strip .icon { width: 14px; height: 14px; flex: none; margin-top: 1px; color: var(--mint); }
.tip-strip a { color: var(--mint); text-underline-offset: 2px; }
```

### `ui/styles/layout.css`

```text
11973 bytes · 413 líneas · sha256 3a7866b7b917
```

```css
/* =========================================================
   ASTRA · Layout: shell, sidebar, topbar, tarjetas y pie
   ========================================================= */

.app-shell {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
  min-height: 100vh;
}

/* ---------- Sidebar ---------- */
.sidebar {
  position: sticky;
  top: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 24px 16px 18px;
  overflow-y: auto;
  background:
    linear-gradient(180deg, rgba(127, 231, 196, 0.03), transparent 24%),
    linear-gradient(180deg, rgba(9, 17, 29, 0.97), rgba(7, 13, 23, 0.98));
  border-right: 1px solid var(--line);
}
.sidebar::after {
  content: "";
  position: absolute;
  top: 0;
  right: -1px;
  width: 1px;
  height: 180px;
  background: linear-gradient(180deg, rgba(127, 231, 196, 0.35), transparent);
  pointer-events: none;
}

.sidebar-top { display: flex; align-items: flex-start; justify-content: space-between; }
.sidebar-close { display: none; }

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 2px 8px 24px;
  text-decoration: none;
  border-radius: 12px;
}
.brand-mark {
  position: relative;
  width: 38px;
  height: 38px;
  flex: none;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, rgba(238, 255, 250, 0.9), rgba(127, 231, 196, 0.65) 28%, rgba(100, 120, 255, 0.35) 66%, transparent 72%);
  box-shadow: inset 0 0 18px rgba(127, 231, 196, 0.2), 0 0 30px rgba(127, 231, 196, 0.1);
}
.brand-ring {
  position: absolute;
  inset: -4px;
  border: 1px solid rgba(127, 231, 196, 0.24);
  border-radius: 50%;
}
.brand-ring::after {
  content: "";
  position: absolute;
  top: 2px;
  right: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 10px rgba(127, 231, 196, 0.8);
}
.brand-core {
  position: absolute;
  inset: 9px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #f0fff9, #7fe7c4 42%, #6b7dff 100%);
  box-shadow: 0 0 18px rgba(127, 231, 196, 0.4);
}
.brand-copy { display: flex; flex-direction: column; gap: 2px; }
.brand-copy strong {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
}
.brand-copy span {
  color: var(--text-3);
  font-size: 9.5px;
  font-weight: 550;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.nav { display: flex; flex-direction: column; gap: 3px; }
.nav-label {
  margin: 18px 12px 7px;
  color: var(--text-4);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.nav-label:first-child { margin-top: 2px; }
.nav-link {
  position: relative;
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto;
  align-items: center;
  gap: 9px;
  min-height: 42px;
  padding: 9px 11px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 550;
  text-decoration: none;
  transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;
}
.nav-link .icon { width: 17px; height: 17px; color: var(--text-3); transition: color 0.18s ease; }
.nav-link:hover { color: var(--text); background: rgba(255, 255, 255, 0.04); }
.nav-link:hover .icon { color: var(--text-2); }
.nav-link.is-active {
  color: var(--text);
  background: linear-gradient(90deg, rgba(127, 231, 196, 0.11), rgba(127, 231, 196, 0.025));
  border-color: rgba(127, 231, 196, 0.14);
}
.nav-link.is-active::before {
  content: "";
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: -1px;
  width: 2px;
  border-radius: 2px;
  background: var(--mint);
  box-shadow: 0 0 10px rgba(127, 231, 196, 0.5);
}
.nav-link.is-active .icon { color: var(--mint); }
.nav-index {
  color: var(--text-4);
  font-family: var(--mono);
  font-size: 9px;
}
.nav-badge {
  min-width: 26px;
  padding: 2px 6px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--text-4);
  font-size: 9.5px;
  font-weight: 650;
  text-align: center;
}
.nav-badge.has-value { color: var(--tone, var(--mint)); border-color: var(--tone-line, rgba(127, 231, 196, 0.25)); background: var(--tone-soft, rgba(127, 231, 196, 0.08)); }
.nav-live {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 10px rgba(127, 231, 196, 0.55);
}

.sidebar-bottom { display: flex; flex-direction: column; gap: 14px; margin-top: auto; padding-top: 24px; }
.side-card {
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(127, 231, 196, 0.055), rgba(255, 255, 255, 0.018));
}
.side-card-title {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--text);
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.side-card-title .icon { width: 14px; height: 14px; color: var(--mint); }
.side-card-title .status-dot { margin-left: auto; }
.side-card p { margin-top: 8px; color: var(--text-3); font-size: 10.5px; line-height: 1.5; }
.week-dots { display: flex; gap: 4px; margin-top: 12px; }
.week-dots span { flex: 1; height: 3px; border-radius: 99px; background: rgba(255, 255, 255, 0.07); }
.week-dots span.done { background: rgba(127, 231, 196, 0.55); }
.week-dots span.current { background: var(--mint); box-shadow: 0 0 10px rgba(127, 231, 196, 0.45); animation: softPulse 2.8s ease-in-out infinite; }
.side-meta { display: flex; justify-content: space-between; margin-top: 7px; color: var(--text-4); font-size: 8.5px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; }

.team-mini { display: flex; align-items: center; gap: 10px; padding: 0 4px; }
.avatar-stack { display: flex; padding-left: 5px; }
.avatar-stack span {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-left: -5px;
  border: 2px solid #09111d;
  border-radius: 50%;
  background: linear-gradient(135deg, #20354e, #15273b);
  color: var(--text-2);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.avatar-stack span:nth-child(2) { background: linear-gradient(135deg, #2b3c5e, #1b2943); }
.avatar-stack span:nth-child(3) { background: linear-gradient(135deg, #3c335c, #271f3d); }
.team-mini strong { display: block; color: var(--text-2); font-size: 9.5px; font-weight: 600; }
.team-mini div > span { display: block; margin-top: 1px; color: var(--text-4); font-size: 9px; }
.version-line { padding: 0 4px; color: var(--text-4); font-size: 8.5px; letter-spacing: 0.02em; }
.version-line span { padding: 0 3px; }

.sidebar-backdrop { display: none; }

/* ---------- Columna principal / topbar ---------- */
.main-column { display: flex; flex-direction: column; min-width: 0; min-height: 100vh; }

.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: 72px;
  padding: 0 34px;
  border-bottom: 1px solid var(--line);
  background: rgba(7, 12, 20, 0.76);
  backdrop-filter: blur(20px) saturate(1.2);
  -webkit-backdrop-filter: blur(20px) saturate(1.2);
}
.topbar-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
.menu-btn { display: none; }
.page-id { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.page-kicker {
  color: var(--text-4);
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.page-title { font-size: 13px; font-weight: 600; letter-spacing: -0.01em; }
.topbar-right { display: flex; align-items: center; gap: 9px; }
.engine-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 34px;
  padding: 6px 11px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.025);
  color: var(--text-2);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}
.engine-pill .engine-sub { color: var(--text-4); font-weight: 500; }
.engine-pill .live-dot { width: 5px; height: 5px; }

/* ---------- Main / footer ---------- */
.main {
  width: 100%;
  max-width: 1460px;
  margin: 0 auto;
  padding: 34px 38px 58px;
  outline: none;
}
.view { animation: viewIn 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both; }

.app-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  width: 100%;
  max-width: 1460px;
  margin: auto auto 0;
  padding: 18px 38px 26px;
  border-top: 1px solid var(--line);
  color: var(--text-4);
  font-size: 9.5px;
  line-height: 1.5;
}
.app-footer strong { color: var(--text-3); font-weight: 600; }
.footer-note { color: var(--text-4); text-align: right; }

/* ---------- Tarjetas ---------- */
.card {
  position: relative;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.012)),
    var(--surface);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045), var(--shadow);
}
.card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.card-head.compact { align-items: center; margin-bottom: 16px; }
.card-head h2 { margin-top: 4px; font-size: 20px; }
.card-head h3 { margin-top: 3px; font-size: 17px; }
.card h2, .card h3 { letter-spacing: -0.025em; }
.title-with-icon { display: flex; align-items: center; gap: 11px; }
.title-with-icon h3 { font-size: 16px; }
.icon-orb {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-2);
}
.icon-orb .icon { width: 16px; height: 16px; }
.icon-orb-warm { color: var(--amber); background: rgba(243, 201, 121, 0.06); border-color: rgba(243, 201, 121, 0.14); }

/* ---------- Heroes de página ---------- */
.page-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  padding: 18px 0 30px;
}
.page-hero h1 {
  max-width: 780px;
  margin-top: 12px;
  font-size: clamp(38px, 4.4vw, 58px);
  font-weight: 550;
  line-height: 1.02;
  letter-spacing: -0.045em;
}
.page-hero h1 em {
  font-family: var(--serif);
  font-size: 1.05em;
  font-weight: 400;
  letter-spacing: -0.02em;
  color: var(--mint);
}
.page-lede {
  max-width: 700px;
  margin-top: 14px;
  color: var(--text-2);
  font-size: 14px;
  line-height: 1.65;
}
.hero-stat {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
  padding: 10px 16px 10px 12px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
}
.hero-stat strong {
  font-family: var(--serif);
  font-size: 48px;
  font-weight: 400;
  line-height: 0.9;
  color: var(--mint);
}
.hero-stat span { color: var(--text-3); font-size: 9.5px; line-height: 1.4; text-transform: uppercase; letter-spacing: 0.08em; }

/* ---------- Avisos generales ---------- */
.inline-note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 12px;
  border: 1px solid rgba(127, 231, 196, 0.12);
  border-radius: 10px;
  background: rgba(127, 231, 196, 0.045);
}
.inline-note .icon { width: 14px; height: 14px; margin-top: 1px; color: var(--mint); }
.inline-note p { color: var(--text-2); font-size: 10.5px; line-height: 1.5; }
.inline-note strong { color: var(--text); }
.inline-note a { color: var(--mint); text-underline-offset: 2px; }

.notice {
  margin-bottom: 18px;
  padding: 13px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  font-size: 12px;
}
.notice-warning { border-color: rgba(243, 201, 121, 0.25); background: rgba(243, 201, 121, 0.08); color: var(--amber); }

/* ---------- Utilidades ---------- */
.mt-0 { margin-top: 0 !important; }
.flex { display: flex; }
.items-center { align-items: center; }
.gap-8 { gap: 8px; }
.gap-12 { gap: 12px; }
.text-mint { color: var(--mint); }
.text-muted { color: var(--text-3); }
.hide { display: none !important; }
```

### `ui/styles/overlays.css`

```text
13600 bytes · 402 líneas · sha256 d48ce489f626
```

```css
/* =========================================================
   ASTRA · Overlays, notificaciones y adaptación responsive
   ========================================================= */

/* ---------- Avisos flotantes ---------- */
.toast-stack {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 300;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(360px, calc(100vw - 32px));
  pointer-events: none;
}
.toast {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: rgba(14, 26, 42, 0.96);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(14px);
  color: var(--text-2);
  font-size: 10.5px;
  line-height: 1.5;
  pointer-events: auto;
  animation: toastIn 0.22s ease both;
}
.toast.is-leaving { opacity: 0; transform: translateY(6px); transition: opacity 0.2s ease, transform 0.2s ease; }
.toast-icon {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  flex: none;
  border-radius: 50%;
  background: rgba(127, 231, 196, 0.08);
  color: var(--mint);
}
.toast-icon .icon { width: 11px; height: 11px; }
.toast strong { color: var(--text); font-weight: 600; }
.toast.success { border-color: rgba(127, 231, 196, 0.2); }
.toast.warning { border-color: rgba(243, 201, 121, 0.24); }
.toast.warning .toast-icon { background: rgba(243, 201, 121, 0.09); color: var(--amber); }
.toast.error { border-color: rgba(255, 131, 145, 0.24); }
.toast.error .toast-icon { background: rgba(255, 131, 145, 0.09); color: var(--rose); }

/* ---------- Procesamiento ---------- */
.processing {
  position: fixed;
  inset: 0;
  z-index: 250;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(4, 8, 14, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.processing-card {
  width: min(460px, 100%);
  padding: 32px 30px 25px;
  border: 1px solid rgba(127, 231, 196, 0.17);
  border-radius: 22px;
  background:
    radial-gradient(420px 250px at 50% -10%, rgba(127, 231, 196, 0.12), transparent 65%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.015)),
    #0b1523;
  text-align: center;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.5);
  animation: viewIn 0.3s ease both;
}
.processing-orb {
  position: relative;
  width: 64px;
  height: 64px;
  margin: 0 auto 17px;
  border: 1px solid rgba(127, 231, 196, 0.24);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(127, 231, 196, 0.12), transparent 68%);
}
.processing-orb::before {
  content: "";
  position: absolute;
  inset: 6px;
  border: 1px dashed rgba(127, 231, 196, 0.3);
  border-radius: 50%;
  animation: spin 8s linear infinite;
}
.processing-orb span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #effffa, var(--mint) 52%, #697cff);
  box-shadow: 0 0 22px rgba(127, 231, 196, 0.5);
  transform: translate(-50%, -50%);
  animation: softPulse 1.8s ease-in-out infinite;
}
.processing-card h2 { margin-top: 7px; font-size: 24px; }
.processing-steps { margin: 22px 0 15px; text-align: left; }
.processing-steps li {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 0;
  color: var(--text-4);
  font-size: 10.5px;
  transition: color 0.2s ease;
}
.processing-steps li > span {
  position: relative;
  width: 12px;
  height: 12px;
  flex: none;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
}
.processing-steps li.is-active { color: var(--text); }
.processing-steps li.is-active > span {
  border-color: var(--mint);
  background: rgba(127, 231, 196, 0.1);
  box-shadow: 0 0 0 4px rgba(127, 231, 196, 0.05);
}
.processing-steps li.is-active > span::after {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  background: var(--mint);
  animation: softPulse 1.3s ease-in-out infinite;
}
.processing-steps li.is-done { color: var(--text-3); }
.processing-steps li.is-done > span { border-color: rgba(127, 231, 196, 0.45); background: var(--mint); }
.processing-steps li.is-done > span::after {
  content: "";
  position: absolute;
  top: 1px;
  left: 3px;
  width: 4px;
  height: 7px;
  border: solid #07110d;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.processing-note { color: var(--text-4); font-size: 9px; }

/* ---------- Diálogo JSON ---------- */
.json-dialog {
  width: min(940px, 92vw);
  max-height: 88vh;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 20px;
  background: #0a1421;
  color: var(--text);
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.6);
}
.json-dialog::backdrop {
  background: rgba(3, 7, 13, 0.74);
  backdrop-filter: blur(9px);
}
.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px 15px;
  border-bottom: 1px solid var(--line);
}
.dialog-head h2 { margin-top: 4px; font-size: 21px; }
.dialog-code {
  max-height: 54vh;
  margin: 0;
  padding: 18px 22px;
  overflow: auto;
  color: #a9e7d2;
  font-size: 10.5px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}
.dialog-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 22px;
  border-top: 1px solid var(--line);
}
.dialog-foot > span { color: var(--text-4); font-family: var(--mono); font-size: 8.5px; }
.dialog-foot > div { display: flex; gap: 7px; }

/* =========================================================
   RESPONSIVE
   ========================================================= */

@media (max-width: 1320px) {
  :root { --sidebar-w: 248px; }
  .main { padding: 30px 28px 50px; }
  .topbar { padding: 0 28px; }
  .app-footer { padding-left: 28px; padding-right: 28px; }
  .hero { grid-template-columns: minmax(0, 1fr) 330px; gap: 20px; }
  .orbit { transform: scale(0.94); }
}

@media (max-width: 1180px) {
  .check-grid { grid-template-columns: 1fr; }
  .check-aside {
    position: static;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
  .tip-strip { grid-column: 1 / -1; }
  .result-grid > .score-card,
  .result-grid > .ethics-card,
  .result-grid > .factors-card,
  .result-grid > .rec-card { grid-column: 1 / -1; }
  .result-grid { gap: 16px; }
  .scenario-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .integration-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .astra-integration { grid-column: 1 / -1; }
  .integration-bottom { grid-template-columns: 1fr; }
  .hero { grid-template-columns: minmax(0, 1fr) 310px; }
  .hero-copy h1 { font-size: clamp(40px, 4.8vw, 58px); }
  .orbit { transform: scale(0.88); }
}

@media (max-width: 1024px) {
  .app-shell { grid-template-columns: minmax(0, 1fr); }
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: min(320px, 88vw);
    height: 100vh;
    transform: translateX(-103%);
    transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
    z-index: 120;
    box-shadow: 30px 0 80px rgba(0, 0, 0, 0.4);
  }
  body.sidebar-open .sidebar { transform: translateX(0); }
  .sidebar-close { display: inline-grid; }
  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 110;
    padding: 0;
    border: 0;
    background: rgba(3, 7, 13, 0.62);
    backdrop-filter: blur(3px);
  }
  .menu-btn { display: inline-grid; }
  .topbar { padding: 0 22px; }
  .main { padding: 26px 22px 44px; }
  .app-footer { padding: 17px 22px 24px; }
  .hero { grid-template-columns: minmax(0, 1fr) 300px; }
  .hero-art { min-height: 260px; }
  .hero-copy h1 { font-size: clamp(38px, 5.1vw, 54px); }
}

@media (max-width: 900px) {
  .method-grid { grid-template-columns: 1fr; }
  .method-quote { max-width: none; }
  .page-hero { align-items: flex-start; }
  .result-head { align-items: flex-start; }
}

@media (max-width: 820px) {
  .hero { grid-template-columns: 1fr; min-height: 0; padding-bottom: 24px; }
  .hero-art { display: none; }
  .hero-copy h1 { max-width: 680px; }
  .page-hero { flex-direction: column; gap: 18px; }
  .hero-stat, .integration-health { align-self: flex-start; }
  .result-actions { flex-wrap: wrap; }
  .integration-grid { grid-template-columns: 1fr; }
  .astra-integration { grid-column: auto; }
  .scenario-grid { gap: 14px; }
  .method-hero { align-items: flex-start; }
  .method-quote { padding-left: 16px; font-size: 20px; }
  .method-foot { flex-direction: column; align-items: flex-start; }
  .scenario-foot { flex-direction: column; align-items: flex-start; }
}

@media (max-width: 760px) {
  .topbar { min-height: 64px; padding: 0 16px; }
  .main { padding: 20px 16px 38px; }
  .app-footer { flex-direction: column; align-items: flex-start; padding: 16px; gap: 5px; }
  .footer-note { text-align: left; }
  .page-kicker { display: none; }
  .engine-sub { display: none; }
  .form-card { padding: 21px 18px 19px; }
  .form-card .card-head { align-items: flex-start; }
  .field-grid.three { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .field-grid.three .field:last-child { grid-column: 1 / -1; }
  .context-fields .field:last-child { grid-column: auto; }
  .check-aside { grid-template-columns: 1fr; }
  .tip-strip { grid-column: auto; }
  .result-head { flex-direction: column; gap: 14px; }
  .result-grid > * { grid-column: 1 / -1; }
  .score-number { font-size: 80px; }
  .trace-flow { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 17px; }
  .trace-flow li:nth-child(3)::after { display: none; }
  .trace-flow li:nth-child(4)::after { left: 50%; width: 0; }
  .trace-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .trace-foot { flex-direction: column; align-items: flex-start; }
  .compare-card { padding: 18px; }
  .flow-actions { flex-wrap: wrap; justify-content: flex-end; }
  .contract-card, .runtime-card { padding: 19px; }
  .method-grid { gap: 14px; }
  .privacy-grid { grid-template-columns: 1fr; }
  .method-foot { padding: 16px; }
  .method-actions { flex-wrap: wrap; }
  .result-footer-note { font-size: 14px; }
}

@media (max-width: 620px) {
  .scenario-grid { grid-template-columns: 1fr; }
  .scenario-card { min-height: 0; }
  .scenario-summary { -webkit-line-clamp: unset; }
  .scenario-read { margin-top: 14px; }
  .hero-copy h1 { font-size: clamp(36px, 10vw, 48px); }
  .hero-lede { font-size: 13px; }
  .hero-meta { gap: 7px 13px; }
  .field-grid.two { grid-template-columns: 1fr; }
  .field-grid.three { grid-template-columns: 1fr; }
  .field-grid.three .field:last-child { grid-column: auto; }
  .form-actions { flex-direction: column; align-items: stretch; }
  .form-actions .btn { width: 100%; }
  .source-switches { grid-template-columns: 1fr; }
  .mood-option { padding: 9px 3px 7px; }
  .mood-face { width: 30px; height: 30px; }
  .mood-label { font-size: 8px; }
  .score-card { padding: 21px 18px 18px; }
  .score-number { font-size: 72px; }
  .score-side { gap: 5px; }
  .score-stamp { display: none; }
  .score-meta { gap: 8px; }
  .score-disclaimer { padding: 9px; }
  .ethics-card, .factors-card, .rec-card, .trace-card { padding: 19px; }
  .trace-flow li:not(:last-child)::after { display: none; }
  .trace-flow { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .trace-meta { grid-template-columns: 1fr 1fr; }
  .flow-canvas { padding: 18px 13px; }
  .flow-detail { flex-direction: column; gap: 4px; }
  .flow-detail .kicker { width: auto; }
  .flow-actions { width: 100%; justify-content: flex-start; }
  .integration-head { flex-wrap: wrap; }
  .integration-head .chip { margin-left: 0; }
  .method-quote { font-size: 19px; }
  .weight-list { grid-template-columns: 1fr; }
  .topbar-right .btn-quiet .btn-label { display: none; }
  .topbar-right .btn-quiet { width: 34px; padding: 0; }
  .processing-card { padding: 26px 20px 21px; }
  .dialog-head, .dialog-code, .dialog-foot { padding-left: 16px; padding-right: 16px; }
  .toast-stack { right: 16px; bottom: 16px; }
}

@media (max-width: 480px) {
  .engine-pill { display: none; }
  .page-title { font-size: 12.5px; }
  .topbar-right { gap: 6px; }
  .topbar-right .btn-primary { font-size: 10.5px; padding-left: 9px; padding-right: 9px; }
  .form-card { padding: 18px 14px 16px; }
  .mood-picker { gap: 4px; }
  .mood-option { padding: 8px 2px 6px; border-radius: 9px; }
  .mood-face { width: 26px; height: 26px; }
  .mood-label { font-size: 7.5px; }
  .segmented { gap: 2px; padding: 3px; }
  .segmented label > span { height: 30px; }
  .section-head { align-items: flex-start; flex-direction: column; gap: 3px; }
  .score-number { font-size: 62px; }
  .score-number sup { font-size: 18px; margin-top: 6px; }
  .score-number-row { flex-direction: column; align-items: flex-start; gap: 7px; }
  .score-side { flex-direction: row; align-items: center; flex-wrap: wrap; padding-bottom: 0; }
  .score-meta { grid-template-columns: 1fr; gap: 7px; }
  .mini-metric { flex-direction: row; justify-content: space-between; align-items: center; }
  .result-actions { width: 100%; }
  .result-actions .btn { flex: 1; }
  .trace-meta { grid-template-columns: 1fr; }
  .page-hero h1 { font-size: 34px; }
  .page-lede { font-size: 12.5px; }
  .hero-stat strong, .integration-health strong { font-size: 36px; }
  .dialog-foot { flex-direction: column; align-items: flex-start; gap: 9px; }
  .dialog-foot > div { width: 100%; }
  .dialog-foot .btn { flex: 1; }
  .toast-stack { width: calc(100vw - 24px); right: 12px; bottom: 12px; }
}

@media (min-width: 1025px) {
  .sidebar-backdrop { display: none !important; }
}
```

### `ui/styles/result.css`

```text
15964 bytes · 482 líneas · sha256 026aa73917e6
```

```css
/* =========================================================
   ASTRA · Resultado: probabilidad, ética, factores y apoyo
   ========================================================= */

/* ---------- Vacío ---------- */
.empty-result {
  max-width: 560px;
  margin: 64px auto;
  padding: 42px 30px;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.012)), var(--surface);
  text-align: center;
  box-shadow: var(--shadow);
}
.empty-icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  margin: 0 auto 18px;
  border: 1px solid rgba(127, 231, 196, 0.18);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(127, 231, 196, 0.12), transparent 70%);
  color: var(--mint);
}
.empty-icon .icon { width: 23px; height: 23px; }
.empty-result h1 { margin-top: 10px; font-size: 30px; }
.empty-result p { margin: 12px auto 0; max-width: 430px; color: var(--text-3); font-size: 12.5px; line-height: 1.6; }
.empty-actions { display: flex; justify-content: center; gap: 9px; margin-top: 22px; }

/* ---------- Cabecera del resultado ---------- */
.result-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 10px 0 25px;
}
.result-head h1 {
  margin-top: 9px;
  font-size: clamp(30px, 3.2vw, 42px);
  font-weight: 550;
  letter-spacing: -0.04em;
}
.result-sub { margin-top: 7px; color: var(--text-3); font-size: 12px; }
.result-actions { display: flex; align-items: center; gap: 8px; flex: none; }

.result-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 18px;
}
.result-grid > .score-card { grid-column: span 7; }
.result-grid > .ethics-card { grid-column: span 5; }
.result-grid > .factors-card { grid-column: span 7; }
.result-grid > .rec-card { grid-column: span 5; }
.result-grid > .trace-card { grid-column: 1 / -1; }

/* ---------- Tarjeta de probabilidad ---------- */
.score-card {
  padding: 26px 27px 22px;
  overflow: hidden;
  background:
    radial-gradient(620px 260px at 82% -20%, var(--tone-soft), transparent 68%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012)),
    var(--surface);
  border-color: var(--tone-line);
}
.score-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 28px;
  right: 28px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--tone), transparent);
  opacity: 0.55;
}
.score-top { display: flex; justify-content: space-between; gap: 18px; }
.score-top > div:first-child { min-width: 0; }
.score-number-row { display: flex; align-items: flex-end; gap: 14px; margin-top: 10px; }
.score-number {
  display: flex;
  align-items: flex-start;
  color: var(--text);
  font-size: clamp(72px, 8vw, 100px);
  font-weight: 500;
  letter-spacing: -0.07em;
  line-height: 0.83;
  font-variant-numeric: tabular-nums;
}
.score-number sup {
  margin-top: 9px;
  margin-left: 3px;
  color: var(--tone);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: 0;
}
.score-side { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding-bottom: 5px; }
.score-side .level-chip { font-size: 11px; padding: 6px 11px; }
.range-pill {
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--text-3);
  font-family: var(--mono);
  font-size: 9px;
  white-space: nowrap;
}
.score-stamp {
  flex: none;
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--text-4);
  font-family: var(--mono);
  font-size: 8.5px;
  white-space: nowrap;
}

.risk-gauge { margin: 20px 0 6px; }
.risk-track {
  position: relative;
  display: flex;
  gap: 2px;
  height: 11px;
  overflow: visible;
}
.risk-zone { height: 100%; opacity: 0.32; }
.risk-zone:first-child { border-radius: 99px 0 0 99px; }
.risk-zone:last-child { border-radius: 0 99px 99px 0; }
.zone-low { width: 30%; background: #7fe7c4; }
.zone-mid { width: 20%; background: #f3c979; }
.zone-high { width: 20%; background: #ff9d84; }
.zone-alert { width: 30%; background: #ff8391; }
.risk-range {
  position: absolute;
  top: -3px;
  bottom: -3px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.09);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
  transition: left 0.6s ease, width 0.6s ease;
}
.risk-marker {
  position: absolute;
  top: 50%;
  width: 17px;
  height: 17px;
  border: 2px solid var(--tone);
  border-radius: 50%;
  background: #f4fffb;
  box-shadow: 0 0 0 4px var(--tone-soft), 0 0 18px var(--tone);
  transform: translate(-50%, -50%);
  transition: left 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  z-index: 2;
}
.risk-marker span {
  position: absolute;
  top: -19px;
  left: 50%;
  width: 1px;
  height: 11px;
  background: linear-gradient(var(--tone), transparent);
  transform: translateX(-50%);
}
.risk-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 7px;
  color: var(--text-4);
  font-family: var(--mono);
  font-size: 8px;
}
.score-desc { margin-top: 16px; color: var(--text); font-size: 14px; font-weight: 500; line-height: 1.45; }
.score-semantics { margin-top: 5px; color: var(--text-3); font-size: 11.5px; line-height: 1.5; }
.score-meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 19px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.mini-metric { display: flex; flex-direction: column; gap: 2px; }
.mini-metric span { color: var(--text-4); font-size: 8.5px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; }
.mini-metric strong { color: var(--text-2); font-size: 11.5px; font-weight: 600; }
.score-disclaimer {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 17px;
  padding: 10px 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.025);
}
.score-disclaimer .icon { width: 14px; height: 14px; flex: none; margin-top: 1px; color: var(--tone); }
.score-disclaimer p { color: var(--text-3); font-size: 11px; line-height: 1.5; }

/* ---------- Lectura ética ---------- */
.ethics-card { display: flex; flex-direction: column; }
.ethics-summary {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.025);
}
.ethics-score {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border: 1px solid var(--tone-line, var(--line));
  border-radius: 50%;
  background: var(--tone-soft, rgba(255, 255, 255, 0.04));
  color: var(--tone, var(--mint));
  font-family: var(--mono);
  font-size: 17px;
  font-weight: 600;
}
.ethics-summary strong { display: block; color: var(--text-2); font-size: 11px; font-weight: 600; }
.ethics-summary p { margin-top: 2px; color: var(--text-4); font-size: 9.5px; line-height: 1.4; }
.ethics-revision {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 9px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--text-3);
  font-size: 9.5px;
}
.ethics-revision .icon { width: 13px; height: 13px; color: var(--text-3); }
.ethics-revision strong { color: var(--text-2); }
.ethics-revision.is-needed { border-color: rgba(243, 201, 121, 0.2); background: rgba(243, 201, 121, 0.05); }
.ethics-revision.is-needed .icon, .ethics-revision.is-needed strong { color: var(--amber); }

.audit-list { margin-top: 8px; }
.audit-list li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  gap: 8px;
  padding: 8px 0;
  border-top: 1px solid var(--line);
}
.audit-icon {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  border-radius: 50%;
  font-size: 9px;
}
.audit-icon .icon { width: 10px; height: 10px; stroke-width: 2.4; }
.audit-icon.ok { background: rgba(127, 231, 196, 0.09); color: var(--mint); }
.audit-icon.atencion { background: rgba(243, 201, 121, 0.1); color: var(--amber); }
.audit-icon.alerta { background: rgba(255, 131, 145, 0.1); color: var(--rose); }
.audit-copy { min-width: 0; }
.audit-name { display: flex; align-items: center; gap: 6px; color: var(--text-2); font-size: 11.5px; font-weight: 600; }
.audit-detail { margin-top: 2px; color: var(--text-4); font-size: 10.5px; line-height: 1.45; }
.audit-flag {
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 7.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.audit-flag.ok { color: var(--mint); background: rgba(127, 231, 196, 0.07); }
.audit-flag.atencion { color: var(--amber); background: rgba(243, 201, 121, 0.08); }
.audit-flag.alerta { color: var(--rose); background: rgba(255, 131, 145, 0.08); }
.ethics-card .fine-print { margin-top: auto; padding-top: 11px; }

/* ---------- Factores ---------- */
.factors-card .panel-lede { margin: -5px 0 5px; }
.factor-list { margin-top: 6px; }
.factor-item { padding: 12px 0 11px; border-top: 1px solid var(--line); }
.factor-item.is-inactive { opacity: 0.52; }
.factor-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.factor-name { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; min-width: 0; }
.factor-name strong { color: var(--text-2); font-size: 11.5px; font-weight: 600; }
.factor-dir {
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 7.5px;
  font-weight: 650;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}
.factor-dir.protector { color: var(--mint); background: rgba(127, 231, 196, 0.07); }
.factor-dir.neutral { color: var(--blue); background: rgba(159, 177, 255, 0.07); }
.factor-dir.carga { color: var(--coral); background: rgba(255, 157, 132, 0.08); }
.factor-dir.inactive { color: var(--text-4); background: rgba(255, 255, 255, 0.04); }
.factor-score { color: var(--text-2); font-family: var(--mono); font-size: 13px; font-weight: 600; white-space: nowrap; }
.factor-score span { color: var(--text-4); font-size: 8px; font-weight: 400; }
.factor-bar { height: 6px; margin-top: 7px; overflow: hidden; border-radius: 99px; background: rgba(255, 255, 255, 0.055); }
.factor-bar span { display: block; height: 100%; border-radius: 99px; transition: width 0.7s cubic-bezier(0.2, 0.7, 0.2, 1); }
.factor-item[data-direction="protector"] .factor-bar span { background: linear-gradient(90deg, rgba(127, 231, 196, 0.28), var(--mint)); }
.factor-item[data-direction="neutral"] .factor-bar span { background: linear-gradient(90deg, rgba(159, 177, 255, 0.24), var(--blue)); }
.factor-item[data-direction="carga"] .factor-bar span { background: linear-gradient(90deg, rgba(255, 157, 132, 0.28), var(--coral)); }
.factor-item.is-inactive .factor-bar span { background: rgba(255, 255, 255, 0.14); }
.factor-foot { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-top: 6px; }
.factor-evidence { color: var(--text-3); font-size: 10.8px; line-height: 1.4; }
.factor-weight { flex: none; color: var(--text-4); font-family: var(--mono); font-size: 8px; }
.key-factors {
  margin-top: 14px;
  padding: 12px 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.022);
}
.key-factors .kicker { margin-bottom: 7px; }
.key-factors li {
  position: relative;
  padding-left: 12px;
  margin-top: 5px;
  color: var(--text-3);
  font-size: 10px;
  line-height: 1.5;
}
.key-factors li::before {
  content: "";
  position: absolute;
  top: 6px;
  left: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--mint);
  opacity: 0.7;
}

/* ---------- Recomendación ---------- */
.rec-card { display: flex; flex-direction: column; }
.rec-heading { margin-top: 2px; color: var(--text); font-size: 19px; line-height: 1.2; }
.rec-summary { margin-top: 7px; color: var(--text-2); font-size: 11px; line-height: 1.55; }
.action-list { margin-top: 14px; }
.action-list li {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 9px;
  padding: 9px 0;
  border-top: 1px solid var(--line);
}
.action-list li > span {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border: 1px solid rgba(127, 231, 196, 0.16);
  border-radius: 50%;
  background: rgba(127, 231, 196, 0.05);
  color: var(--mint);
  font-family: var(--mono);
  font-size: 7.5px;
}
.action-list p { color: var(--text-2); font-size: 11.5px; line-height: 1.5; }
.avoid-box {
  margin-top: 10px;
  padding: 11px 12px;
  border: 1px solid rgba(255, 157, 132, 0.13);
  border-radius: 9px;
  background: rgba(255, 157, 132, 0.035);
}
.avoid-title {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--coral);
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.avoid-title .icon { width: 12px; height: 12px; }
.avoid-box li {
  position: relative;
  margin-top: 5px;
  padding-left: 10px;
  color: var(--text-3);
  font-size: 10.5px;
  line-height: 1.45;
}
.avoid-box li::before {
  content: "×";
  position: absolute;
  top: -1px;
  left: 0;
  color: var(--coral);
  font-size: 11px;
}
.safety-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 10px;
  padding: 9px 10px;
  border: 1px solid rgba(243, 201, 121, 0.14);
  border-radius: 8px;
  background: rgba(243, 201, 121, 0.04);
}
.safety-note.static { margin-top: 14px; }
.safety-note.is-urgent { border-color: rgba(255, 131, 145, 0.22); background: rgba(255, 131, 145, 0.06); }
.safety-note .icon { width: 13px; height: 13px; flex: none; margin-top: 1px; color: var(--amber); }
.safety-note.is-urgent .icon { color: var(--rose); }
.safety-note p { color: var(--text-3); font-size: 10.5px; line-height: 1.45; }
.rec-actions { display: flex; gap: 7px; margin-top: auto; padding-top: 13px; }
.rec-actions .btn { flex: 1; }

/* ---------- Trazabilidad ---------- */
.trace-card { padding-bottom: 18px; }
.trace-meta {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  padding: 13px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.trace-meta div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.trace-meta span { color: var(--text-4); font-size: 8px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
.trace-meta strong { overflow: hidden; color: var(--text-2); font-family: var(--mono); font-size: 10px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
.trace-flow {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0;
  padding: 18px 0 15px;
}
.trace-flow li {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: var(--text-3);
  text-align: center;
}
.trace-flow li:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 17px;
  left: calc(50% + 24px);
  width: calc(100% - 48px);
  height: 1px;
  background: linear-gradient(90deg, rgba(127, 231, 196, 0.25), rgba(127, 231, 196, 0.06));
}
.trace-node {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-2);
}
.trace-node .icon { width: 14px; height: 14px; }
.trace-flow strong { color: var(--text-2); font-size: 10.5px; font-weight: 600; }
.trace-flow small { color: var(--text-4); font-family: var(--mono); font-size: 8.5px; }
.trace-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding-top: 12px; border-top: 1px solid var(--line); }
.trace-foot p { display: flex; align-items: flex-start; gap: 6px; color: var(--text-4); font-size: 9px; }
.trace-foot .icon { width: 12px; height: 12px; flex: none; margin-top: 1px; }
.result-footer-note {
  margin-top: 22px;
  color: var(--text-4);
  font-family: var(--serif);
  font-size: 16px;
  font-style: italic;
  text-align: center;
}
```

### `ui/styles/views.css`

```text
20269 bytes · 421 líneas · sha256 fdedad88a68c
```

```css
/* =========================================================
   ASTRA · Escenarios, integraciones y método
   ========================================================= */

/* ---------- Escenarios ---------- */
.scenario-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
  margin-top: 8px;
}
.scenario-card {
  display: flex;
  flex-direction: column;
  min-height: 350px;
  padding: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 18px;
  background:
    radial-gradient(420px 200px at 88% -12%, var(--tone-soft, rgba(255, 255, 255, 0.03)), transparent 65%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.012)),
    var(--surface);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 18px 40px rgba(0, 0, 0, 0.14);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}
.scenario-card:hover {
  border-color: var(--tone-line, var(--line-strong));
  transform: translateY(-3px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.055), 0 24px 50px rgba(0, 0, 0, 0.22);
}
.scenario-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 20px;
  right: 20px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--tone, var(--mint)), transparent);
  opacity: 0.35;
}
.scenario-top { display: flex; align-items: center; gap: 7px; }
.scenario-index { color: var(--text-4); font-family: var(--mono); font-size: 9px; }
.scenario-top .chip { padding: 4px 7px; font-size: 8.5px; }
.scenario-top .level-chip { margin-left: auto; font-size: 8.5px; padding: 4px 7px; }
.scenario-person { display: flex; align-items: center; gap: 9px; margin-top: 17px; }
.scenario-avatar {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(127, 231, 196, 0.16), rgba(127, 143, 255, 0.12));
  color: var(--text);
  font-family: var(--serif);
  font-size: 15px;
}
.scenario-person strong { display: block; color: var(--text-2); font-size: 11.5px; font-weight: 600; }
.scenario-person small { display: block; margin-top: 1px; color: var(--text-4); font-size: 9px; }
.scenario-card h3 { margin-top: 15px; font-size: 20px; line-height: 1.1; }
.scenario-summary {
  display: -webkit-box;
  margin-top: 8px;
  overflow: hidden;
  color: var(--text-3);
  font-size: 11.5px;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
.scenario-signals { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 12px; }
.scenario-signals span {
  padding: 3px 6px;
  border: 1px solid var(--line);
  border-radius: 5px;
  color: var(--text-3);
  font-size: 8px;
  font-weight: 550;
  white-space: nowrap;
}
.scenario-read {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.scenario-read span { color: var(--text-4); font-size: 8px; font-weight: 650; letter-spacing: 0.07em; text-transform: uppercase; }
.scenario-read strong { color: var(--tone, var(--text-2)); font-family: var(--mono); font-size: 9.5px; font-weight: 600; }
.scenario-read strong em { color: var(--text-3); font-style: normal; font-weight: 400; }
.scenario-actions { display: flex; gap: 6px; margin-top: 11px; }
.scenario-actions .btn:first-child { flex: 1; }
.scenario-actions .icon-btn { width: 34px; height: 34px; }
.scenario-card .fine-print { margin-top: 7px; }

/* Tabla comparativa */
.compare-card { margin-top: 24px; }
.table-wrap { overflow-x: auto; }
.compare-table { width: 100%; border-collapse: collapse; min-width: 680px; }
.compare-table th {
  padding: 9px 10px;
  border-bottom: 1px solid var(--line);
  color: var(--text-4);
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-align: left;
  text-transform: uppercase;
}
.compare-table td { padding: 11px 10px; border-bottom: 1px solid var(--line); vertical-align: middle; }
.compare-table tbody tr:last-child td { border-bottom: 0; }
.compare-table tbody tr { transition: background 0.16s ease; }
.compare-table tbody tr:hover { background: rgba(255, 255, 255, 0.025); }
.table-scenario { display: flex; align-items: center; gap: 9px; min-width: 160px; }
.table-dot { width: 7px; height: 7px; flex: none; border-radius: 50%; background: var(--tone, var(--mint)); box-shadow: 0 0 8px var(--tone, var(--mint)); }
.table-scenario strong { display: block; color: var(--text-2); font-size: 10.5px; font-weight: 600; }
.table-scenario small { display: block; margin-top: 1px; color: var(--text-4); font-size: 8.5px; }
.table-prob { display: flex; align-items: center; gap: 8px; min-width: 110px; }
.mini-bar { width: 56px; height: 5px; overflow: hidden; border-radius: 99px; background: rgba(255, 255, 255, 0.06); }
.mini-bar i { display: block; height: 100%; border-radius: 99px; background: var(--tone, var(--mint)); }
.table-prob strong { color: var(--text-2); font-family: var(--mono); font-size: 10px; font-weight: 600; }
.compare-table .level-chip { font-size: 8px; padding: 3px 7px; }
.compare-table .table-clear { color: var(--text-2); font-size: 9.5px; text-transform: capitalize; }
.compare-table .table-audit { color: var(--text-2); font-size: 9.5px; text-transform: capitalize; }
.compare-table .btn { min-height: 27px; padding: 4px 9px; font-size: 9px; }
.scenario-foot { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-top: 20px; }
.scenario-foot .inline-note { max-width: 760px; }

/* ---------- Integraciones ---------- */
.integration-health {
  display: flex;
  align-items: center;
  gap: 11px;
  flex: none;
  padding: 11px 14px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.025);
}
.integration-health strong { font-family: var(--serif); font-size: 34px; font-weight: 400; line-height: 1; color: var(--mint); }
.integration-health span:last-child { color: var(--text-3); font-size: 8.5px; line-height: 1.4; text-transform: uppercase; letter-spacing: 0.07em; }
.integration-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.integration-card { padding: 21px; display: flex; flex-direction: column; }
.integration-head { display: flex; align-items: center; gap: 10px; }
.integration-head h2 { margin-top: 2px; font-size: 19px; }
.integration-head .chip { margin-left: auto; font-size: 8.5px; padding: 4px 7px; }
.integration-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 11px;
}
.integration-icon .icon { width: 19px; height: 19px; }
.integration-icon.ghost { color: var(--blue); background: rgba(159, 177, 255, 0.08); border-color: rgba(159, 177, 255, 0.16); }
.integration-icon.kalif { color: var(--violet); background: rgba(190, 165, 255, 0.08); border-color: rgba(190, 165, 255, 0.16); }
.integration-icon.astra { color: var(--mint); background: rgba(127, 231, 196, 0.08); border-color: rgba(127, 231, 196, 0.18); }
.integration-desc { margin-top: 13px; color: var(--text-3); font-size: 11.5px; line-height: 1.55; }
.integration-signals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  margin-top: 14px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.integration-signals div { display: flex; flex-direction: column; gap: 2px; }
.integration-signals span { color: var(--text-4); font-size: 8px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; }
.integration-signals strong { color: var(--text-2); font-family: var(--mono); font-size: 11px; font-weight: 500; }
.integration-scope { margin-top: 13px; }
.integration-scope .kicker { margin-bottom: 6px; }
.integration-scope li { position: relative; padding-left: 10px; margin-top: 4px; color: var(--text-3); font-size: 10.5px; line-height: 1.4; }
.integration-scope li::before { content: ""; position: absolute; top: 6px; left: 0; width: 3px; height: 3px; border-radius: 50%; background: var(--text-4); }
.integration-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  color: var(--text-4);
  font-size: 8.5px;
}
.integration-foot > span { display: inline-flex; align-items: center; gap: 5px; }
.integration-foot .icon { width: 12px; height: 12px; }
.mini-switch { display: inline-flex; align-items: center; gap: 6px; color: var(--text-3); font-size: 8.5px; cursor: pointer; }
.mini-switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.mini-switch input:focus-visible + .switch { outline: 2px solid var(--mint); outline-offset: 2px; }
.mini-switch .switch { width: 28px; height: 16px; }
.mini-switch .switch::after { width: 10px; height: 10px; }
.mini-switch input:checked + .switch::after { transform: translateX(12px); }
.astra-integration {
  background:
    radial-gradient(460px 230px at 80% -30%, rgba(127, 231, 196, 0.14), transparent 65%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012)),
    var(--surface);
  border-color: rgba(127, 231, 196, 0.17);
}
.agent-subgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-top: 13px; }
.agent-subgrid > span {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 8px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.022);
}
.agent-subgrid .icon { width: 13px; height: 13px; color: var(--mint); }
.agent-subgrid strong { color: var(--text-2); font-size: 9.5px; font-weight: 600; }
.agent-subgrid small { color: var(--text-4); font-size: 7.5px; line-height: 1.3; }

/* Flujo n8n */
.flow-card { margin-top: 17px; overflow: hidden; }
.flow-actions { display: flex; gap: 7px; }
.flow-canvas {
  display: flex;
  align-items: center;
  padding: 26px 20px;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 13px;
  background:
    radial-gradient(circle at 1px 1px, rgba(166, 190, 219, 0.11) 1px, transparent 0) 0 0 / 18px 18px,
    linear-gradient(180deg, rgba(255, 255, 255, 0.022), rgba(0, 0, 0, 0.06));
}
.flow-stage {
  position: relative;
  flex: 0 0 auto;
  width: 124px;
  padding: 13px 8px 11px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: rgba(9, 17, 29, 0.9);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease, transform 0.18s ease;
}
.flow-stage:hover, .flow-stage:focus-visible { border-color: rgba(127, 231, 196, 0.3); background: rgba(13, 26, 40, 0.96); transform: translateY(-2px); }
.flow-stage.is-active { border-color: rgba(127, 231, 196, 0.42); box-shadow: 0 0 0 1px rgba(127, 231, 196, 0.08), 0 0 26px rgba(127, 231, 196, 0.08); }
.flow-stage .flow-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0 auto 7px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--text-2);
}
.flow-stage .flow-icon .icon { width: 14px; height: 14px; }
.flow-stage strong { display: block; color: var(--text-2); font-size: 10px; font-weight: 600; }
.flow-stage small { display: block; margin-top: 2px; color: var(--text-4); font-size: 7.5px; line-height: 1.3; }
.flow-tag { position: absolute; top: 5px; right: 6px; color: var(--text-4); font-family: var(--mono); font-size: 6.5px; }
.flow-stage-cluster { width: 162px; padding-top: 9px; }
.flow-cluster { display: flex; flex-direction: column; gap: 2px; margin-bottom: 5px; }
.flow-mini { display: flex; align-items: center; gap: 4px; padding: 2px 5px; border-radius: 4px; background: rgba(255, 255, 255, 0.025); color: var(--text-3); font-size: 7.5px; text-align: left; }
.flow-mini .icon { width: 9px; height: 9px; color: var(--mint); }
.flow-stage-astra { background: linear-gradient(180deg, rgba(127, 231, 196, 0.1), rgba(9, 17, 29, 0.95)); border-color: rgba(127, 231, 196, 0.24); }
.flow-stage-astra .flow-icon { color: var(--mint); border-color: rgba(127, 231, 196, 0.2); background: rgba(127, 231, 196, 0.06); }
.flow-connector { position: relative; flex: 0 0 auto; width: 30px; height: 1px; background: linear-gradient(90deg, rgba(127, 231, 196, 0.1), rgba(127, 231, 196, 0.28), rgba(127, 231, 196, 0.1)); }
.flow-connector::before {
  content: "";
  position: absolute;
  top: -2px;
  left: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 8px rgba(127, 231, 196, 0.6);
  animation: flowDot 3.2s linear infinite;
}
.flow-connector:nth-of-type(2)::before { animation-delay: 0.5s; }
@keyframes flowDot {
  0% { transform: translateX(-5px); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateX(24px); opacity: 0; }
}
.flow-detail {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 12px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.025);
  min-height: 55px;
}
.flow-detail .kicker { flex: none; width: 120px; padding-top: 2px; }
.flow-detail p { color: var(--text-3); font-size: 10px; line-height: 1.5; }
.flow-detail strong { color: var(--text-2); }

.integration-bottom { display: grid; grid-template-columns: minmax(0, 1.14fr) minmax(0, 0.86fr); gap: 17px; margin-top: 17px; }
.contract-card { min-width: 0; }
.tab-btn-group { display: inline-flex; padding: 3px; border: 1px solid var(--line); border-radius: 8px; background: rgba(255, 255, 255, 0.025); }
.tab-btn {
  padding: 5px 9px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--text-3);
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
}
.tab-btn.is-active { background: rgba(127, 231, 196, 0.1); color: var(--mint); }
.code-preview {
  max-height: 300px;
  margin: 0;
  overflow: auto;
  padding: 13px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(4, 9, 16, 0.55);
  color: #a9e7d2;
  font-size: 9.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}
.contract-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 9px; }
.code-path { color: var(--text-4); font-family: var(--mono); font-size: 8px; }
.contract-foot > div { display: flex; gap: 5px; }
.contract-foot .icon-btn { width: 28px; height: 28px; border-radius: 7px; }
.contract-foot .icon-btn .icon { width: 13px; height: 13px; }

.runtime-list { border-top: 1px solid var(--line); }
.runtime-list li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); }
.runtime-list span { color: var(--text-3); font-size: 9.5px; }
.runtime-list strong { color: var(--text-2); font-size: 9.5px; font-weight: 600; }
.runtime-list code { padding: 1px 4px; font-size: 8px; }
.runtime-mode { margin-top: 13px; padding-top: 12px; border-top: 1px solid var(--line); }
.runtime-mode .field-label { margin-bottom: 6px; }
.runtime-actions { display: flex; gap: 6px; margin-top: 7px; }
.runtime-actions .btn { flex: 1; font-size: 10px; min-height: 30px; }
.runtime-mode .fine-print { margin-top: 8px; }

/* ---------- Método ---------- */
.method-hero { align-items: center; }
.method-quote {
  flex: none;
  max-width: 340px;
  padding: 6px 0 6px 22px;
  border-left: 1px solid rgba(127, 231, 196, 0.25);
  color: var(--text-2);
  font-family: var(--serif);
  font-size: 22px;
  font-style: italic;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.method-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; }
.method-card { padding: 22px; }
.method-card p { margin-top: 10px; color: var(--text-3); font-size: 11.5px; line-height: 1.6; }
.method-weights .weight-bar { display: flex; gap: 3px; height: 8px; margin-top: 15px; overflow: hidden; border-radius: 99px; }
.weight-bar span:nth-child(1) { background: #7fe7c4; }
.weight-bar span:nth-child(2) { background: #9fb1ff; }
.weight-bar span:nth-child(3) { background: #bea5ff; }
.weight-bar span:nth-child(4) { background: #f3c979; }
.weight-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px 14px; margin-top: 12px; }
.weight-list li { display: flex; align-items: center; gap: 7px; color: var(--text-3); font-size: 10.5px; }
.weight-list strong { color: var(--text-2); font-weight: 550; }
.weight-list em { margin-left: auto; color: var(--text-4); font-family: var(--mono); font-size: 8.5px; font-style: normal; }
.dot { width: 6px; height: 6px; flex: none; border-radius: 50%; }
.dot-mint { background: #7fe7c4; }
.dot-blue { background: #9fb1ff; }
.dot-violet { background: #bea5ff; }
.dot-amber { background: #f3c979; }
.formula {
  margin-top: 13px;
  padding: 9px 11px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: rgba(4, 9, 16, 0.4);
  color: var(--text-3);
  font-family: var(--mono);
  font-size: 9px;
  line-height: 1.5;
}
.uncertainty-icon { display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid var(--line); border-radius: 9px; color: var(--amber); }
.uncertainty-icon .icon { width: 16px; height: 16px; }
.uncertainty-demo { display: flex; flex-direction: column; gap: 12px; margin-top: 17px; }
.uncertainty-demo > div { display: grid; grid-template-columns: 82px 1fr auto; align-items: center; gap: 9px; }
.uncertainty-demo span { color: var(--text-3); font-size: 9px; }
.uncertainty-demo em { color: var(--text-4); font-size: 8px; font-style: normal; white-space: nowrap; }
.mini-track { height: 5px; overflow: hidden; border-radius: 99px; background: rgba(255, 255, 255, 0.06); }
.mini-track i { display: block; height: 100%; border-radius: 99px; background: var(--mint); }
.mini-track-wide i { background: linear-gradient(90deg, var(--amber), var(--coral)); }
.check-list { display: flex; flex-direction: column; gap: 9px; margin-top: 13px; }
.check-list li { display: flex; align-items: flex-start; gap: 8px; color: var(--text-3); font-size: 10.8px; line-height: 1.5; }
.check-list .icon { width: 13px; height: 13px; flex: none; margin-top: 1px; color: var(--mint); }
.check-list strong { color: var(--text-2); font-weight: 600; }
.limit-list { display: flex; flex-direction: column; gap: 9px; margin-top: 13px; }
.limit-list li { display: flex; align-items: flex-start; gap: 8px; color: var(--text-3); font-size: 10.8px; line-height: 1.5; }
.limit-list li > span { display: grid; place-items: center; width: 15px; height: 15px; flex: none; margin-top: 1px; border-radius: 50%; background: rgba(255, 131, 145, 0.08); color: var(--rose); font-size: 11px; }
.limit-list strong { color: var(--text-2); font-weight: 600; }
.privacy-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; margin-top: 13px; }
.privacy-grid strong { color: var(--text-2); font-size: 10px; font-weight: 600; }
.privacy-grid p { margin-top: 3px; font-size: 10.2px; line-height: 1.5; }
.team-list { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.team-list > div { display: flex; align-items: center; gap: 9px; }
.avatar { display: grid; place-items: center; width: 32px; height: 32px; flex: none; border: 1px solid var(--line); border-radius: 50%; background: linear-gradient(135deg, #1a2d42, #162339); color: var(--text-2); font-size: 8px; font-weight: 700; }
.team-list strong { display: block; color: var(--text-2); font-size: 10px; font-weight: 600; }
.team-list small { display: block; margin-top: 1px; color: var(--text-4); font-size: 8.5px; line-height: 1.4; }
.stack-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 15px; }
.stack-row span { padding: 4px 7px; border: 1px solid var(--line); border-radius: 5px; color: var(--text-3); font-size: 8px; font-weight: 550; }
.method-foot { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 18px; padding: 18px 20px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255, 255, 255, 0.025); }
.method-foot > div:first-child { max-width: 760px; }
.method-foot p { margin-top: 5px; color: var(--text-3); font-size: 10.5px; line-height: 1.55; }
.method-actions { display: flex; gap: 7px; flex: none; }
```

---

Documento generado para la entrega académica de Riwi. La demo es una maqueta: no es un producto clínico ni un servicio de salud.
