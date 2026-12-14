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
