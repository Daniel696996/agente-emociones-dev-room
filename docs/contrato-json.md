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
