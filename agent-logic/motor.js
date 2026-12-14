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
