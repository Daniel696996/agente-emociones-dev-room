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
