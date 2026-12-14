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
