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

Forma rápida, con Podman o Docker:

```bash
./scripts/n8n-arrancar.sh
```

El script descarga n8n, importa `n8n/workflow-demo-local.json`, lo activa y deja el webhook en `http://localhost:5678/webhook/astra/evaluar`.

Ruta manual:

1. Importa `n8n/workflow-demo-local.json` en n8n.
2. Activa el workflow.
3. Copia la URL del webhook de producción: `http://localhost:5678/webhook/astra/evaluar`.
4. En la UI, abre **Integraciones**, pega la URL en **Conectar UI a n8n** y pulsa **Guardar URL**.
5. Pulsa **Probar**. Si responde, la UI usará n8n para las próximas evaluaciones.

La guía detallada, con el arranque, la diferencia entre URL de prueba y de producción y la solución de problemas, está en [`docs/conectar-n8n.md`](docs/conectar-n8n.md).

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
- [Conectar con n8n](docs/conectar-n8n.md) — levantar el workflow local y vincular la UI.
- [Resumen ejecutivo](docs/resumen-ejecutivo.md) — qué se construyó y por qué.
- [Roles y flujo](docs/roles-y-flujo.md) — responsabilidades y recorrido de la señal.
- [Sesgos y casos de prueba](docs/sesgos-y-casos-de-prueba.md) — riesgos, matriz y resultados.
- [Ética y límites](docs/etica-y-limites.md) — consentimiento, anonimización y protocolo.
- [Contrato JSON](docs/contrato-json.md) — campos de entrada y salida.
- [Pruebas y verificación](docs/pruebas-y-verificacion.md) — comandos y checklist.
- [Entrega completa](docs/entrega-completa.md) — contenido íntegro de cada archivo.
- [Prompts](prompts/README.md) — orquestador, subagentes y calibración.
