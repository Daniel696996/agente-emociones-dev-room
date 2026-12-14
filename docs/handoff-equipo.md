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
