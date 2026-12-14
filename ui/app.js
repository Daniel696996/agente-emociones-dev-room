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
