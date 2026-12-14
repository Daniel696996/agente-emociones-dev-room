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
