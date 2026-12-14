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

> Si quieres que n8n quede corriendo en tu equipo con un solo comando, sigue [`docs/conectar-n8n.md`](conectar-n8n.md). Esta sección es la ruta manual, por si ya tienes n8n abierto.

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
