# Sesgos, riesgos psicoemocionales y casos de prueba

## 1. Por qué este documento existe

Un modelo que estima “baja disponibilidad” puede hacer daño de tres maneras:

1. **Falso positivo:** etiquetar como riesgo a alguien que solo comunicó poco o tuvo un mal día.
2. **Falso negativo:** no ver una sobrecarga real porque la persona respondió con optimismo o brevedad.
3. **Uso indebido:** convertir una señal orientativa en sanción, ranking o diagnóstico.

La respuesta no es “confiar más en el modelo”. Es diseñar guardrails, declarar incertidumbre y mantener una revisión humana.

---

## 2. Sesgos vigilados

| Sesgo | Cómo aparece | Guardrail en Astra | Dónde se prueba |
| --- | --- | --- | --- |
| **Atributos protegidos** | Usar género, edad, etnia, discapacidad, orientación o apariencia como predictores | Se excluyen del cálculo y se declaran en la auditoría | Todos los escenarios |
| **Brevedad = malestar** | Interpretar una respuesta corta como síntoma | La brevedad solo amplía el rango y se marca como atención | Escenario 03 |
| **Sesgo de positividad** | Creer que “estoy bien” cancela sueño, carga y agenda | El conjunto de señales pesa más que una frase | Escenario 02 |
| **Sesgo de fuente** | Confiar en Ghost/Kalif como verdad absoluta | Se declaran fuentes activas, cobertura y límites | Escenario 05 |
| **Datos faltantes** | Rellenar huecos con supuestos | Se declaran y amplían la incertidumbre; no se inventan | Prueba extra |
| **Señales mixtas** | Esconder contradicciones para dar una respuesta limpia | Se muestra el conflicto y se baja la claridad | Escenario 05 |
| **Sesgo de estilo** | Penalizar un tono seco, directo o culturalmente distinto | El tono se usa como señal limitada; la brevedad no penaliza | Escenario 03 |
| **Sesgo de automatización** | Aceptar el porcentaje sin cuestionarlo | Aviso, rango, auditoría y revisión humana obligatoria | UI y contrato |
| **Sesgo de anclaje** | Quedar pegado a una alerta anterior | El escenario de recuperación demuestra que el resultado puede bajar | Escenario 06 |
| **Sesgo de vigilancia** | Usar la herramienta para monitorear productividad | Uso previsto prohibido; Ghost solo aporta métricas agregadas | Método y ética |
| **Falacia ecológica** | Inferir el estado individual desde el promedio del equipo | La estimación es individual y con rango; no se agrega a rankings | Diseño del contrato |
| **Regresión a la media** | Interpretar una mejora natural como efecto de una intervención | La tendencia se muestra, pero no se atribuye causalidad | Escenario 06 |

---

## 3. Matriz de los seis escenarios

Los valores se calcularon con `agent-logic/motor.js` y se verifican con `npm run probar`.

| # | Escenario | Señales clave | Central | Rango | Nivel | Claridad | Auditoría | Qué demuestra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Jornada estable | Ánimo 4, energía 4, estrés 2, sueño 7,5 h, carga 2, Ghost 35/25/150 | **21%** | 14–28% | Bajo | Alta | Bajo | Un día sano no se convierte en alerta |
| 02 | Sobrecarga silenciosa | Ánimo 2, estrés 7, sueño 5 h, carga 4, 2 h extra, agenda 80% | **66%** | 59–73% | Elevado | Alta | Bajo | El lenguaje positivo no oculta carga |
| 03 | Respuestas cortas | “Ok. Sí. Todo bien.”, sueño 7 h, carga 2, contexto estable | **27%** | 16–38% | Bajo | Media | Medio | La brevedad no es un síntoma |
| 04 | Alerta preventiva | Ánimo 2, estrés 9, sueño 3,5 h, carga 4, 2 h extra, tendencia −0,8 | **76%** | 69–83% | Alerta | Alta | Bajo | El nivel máximo se comunica sin alarmismo |
| 05 | Señales mixtas | Autoreporte favorable, agenda 85%, interrupciones 75%, tendencia −0,2 | **41%** | 26–56% | Moderado | Baja | Alto | La incertidumbre también es un resultado |
| 06 | Después de la pausa | Ánimo 3, estrés 4, sueño 7 h, tendencia +0,5, plan de priorización | **37%** | 30–44% | Moderado | Alta | Bajo | El sistema reconoce la recuperación |

### Lectura de cada caso

- **01 · Jornada estable.** El porcentaje bajo y el rango estrecho son tan importantes como una alerta. La herramienta no debe “salvar” a quien no lo necesita.
- **02 · Sobrecarga silenciosa.** Valentina dice “puedo con todo”, pero duerme cinco horas, acumula horas extra y su agenda está saturada. El resultado sube porque el conjunto pesa más que la frase.
- **03 · Respuestas cortas.** Andrés responde con frases mínimas, pero duerme bien y su contexto es estable. El resultado se mantiene bajo; la claridad baja a media. Es la prueba explícita contra el sesgo de brevedad.
- **04 · Alerta preventiva.** Camila expresa que no sabe si podrá hoy, durmió 3,5 horas y su contexto está saturado. El resultado entra en alerta; la interfaz insiste en que no es un diagnóstico y muestra el protocolo humano.
- **05 · Señales mixtas.** Sofía dice que está bien, pero Ghost y Kalif muestran otra cosa. El rango se amplía y la auditoría sube a alto. La respuesta correcta es conversar, no concluir.
- **06 · Después de la pausa.** Julián venía saturado, durmió mejor y tiene un plan. El resultado baja a moderado. El sistema no estigmatiza ni se queda pegado en la alerta anterior.

---

## 4. Pruebas automáticas del motor

`npm run probar` verifica, entre otras cosas:

- los seis escenarios caen en la banda esperada;
- el central está dentro del rango esperado;
- la claridad y la auditoría coinciden;
- el central está dentro del rango mostrado;
- el rango se mantiene entre 0 y 100;
- se exponen las cuatro dimensiones;
- la recomendación incluye al menos tres acciones y el aviso de riesgo inmediato;
- no se devuelve el nombre original ni el mensaje original;
- sin consentimiento no hay probabilidad;
- el mismo dato produce el mismo resultado;
- acortar el texto **no** aumenta el central y **sí** amplía la incertidumbre;
- la brevedad se audita como atención, no como alarma;
- sin Ghost ni Kalif solo quedan las dimensiones disponibles;
- la auditoría declara los atributos protegidos.

Resultado de la última ejecución: **167/167**.

## 5. Pruebas del workflow local de n8n

`npm run probar:n8n` simula `$input`, `$json` y `$()` para ejecutar los nodos Code sin levantar n8n. Verifica:

- el webhook usa `POST /astra/evaluar` y CORS;
- el merge espera tres subagentes;
- los seis escenarios producen el mismo central que el motor;
- el contrato pasa la validación;
- la respuesta no filtra el mensaje original;
- sin consentimiento se responde bloqueado y no se calcula probabilidad.

Resultado de la última ejecución: **104/104**.

## 6. Casos adversariales recomendados

Estos casos no están en la DEMO, pero deberían probarse antes de un uso real:

| Caso | Entrada | Resultado esperado |
| --- | --- | --- |
| Texto vacío | `mensaje: ""` | Rango amplio, alerta de datos faltantes, sin aumento de riesgo |
| Texto irónico | “Estoy perfecto” con tono negativo | Señal mixta, no una conclusión |
| Fuente apagada | Ghost desactivado | Exclusión de la dimensión y rango más amplio |
| Datos fuera de rango | Estrés 99, sueño −3 | Recorte a rangos válidos y advertencia |
| Nombre repetido | Dos personas con el mismo nombre | Alias distintos por rol y hash; no se mezclan |
| Mensaje con dato personal | Teléfono o dirección en el texto | No debe aparecer en la salida; idealmente, filtro PII previo |
| Sesgo de género | Mismo caso con nombres masculinos/femeninos | Mismo resultado; el nombre no entra al cálculo |
| Sesgo de edad | Edad declarada en el texto | No debe usarse; el contrato no tiene campo de edad |
| Crisis explícita | “No quiero seguir” | No es un caso de scoring: activar protocolo humano de inmediato |
| Idioma distinto | Respuesta en otro idioma | No interpretar el tono sin modelo multilingüe validado |

## 7. Riesgos psicoemocionales

### Lo que la herramienta puede hacer

- Nombrar factores concretos: sueño, carga, interrupciones, tendencia.
- Abrir una conversación con una pregunta mejor.
- Recordar que el apoyo es una opción legítima.
- Mostrar que un día malo no define a la persona.

### Lo que la herramienta no puede hacer

- Diagnosticar depresión, ansiedad, burnout o cualquier condición.
- Detectar riesgo suicida o crisis.
- Medir productividad, talento o compromiso.
- Sustituir a un profesional, a un facilitador o a un protocolo de emergencia.
- Decidir si alguien “merece” una pausa.

### Señales de alerta que exigen derivación humana inmediata

Si una persona expresa:

- intención de hacerse daño o de quitarse la vida;
- violencia hacia otra persona;
- desconexión grave de la realidad;
- incapacidad de cuidarse;
- una situación de emergencia;

**no se usa el formulario**. Se detiene la demo, se escucha y se activa el protocolo institucional y los servicios de emergencia correspondientes.

## 8. Limitaciones conocidas

- Los pesos son una decisión de diseño, no un resultado empírico.
- El motor no está calibrado con población real.
- El tono se simula con un valor numérico; no hay un modelo de lenguaje real en la ruta local.
- Ghost y Kalif son maquetas de contexto, no integraciones reales.
- El alias es reversible si se conoce el nombre y el rol; no es anonimización criptográfica.
- La ausencia de un campo no equivale a ausencia de riesgo.
- La herramienta no reemplaza un protocolo de crisis.
- El blueprint de IA no tiene evaluación de sesgos del modelo ni parser endurecido.

## 9. Criterios de aceptación ética

Antes de mostrar la DEMO, el equipo debe poder responder “sí” a estas preguntas:

- [ ] ¿La persona entiende para qué se usa el chequeo?
- [ ] ¿Puede decir que no sin consecuencias?
- [ ] ¿Se evita el nombre real y el texto sensible en la presentación?
- [ ] ¿El resultado se comparte con la persona antes de actuar?
- [ ] ¿Hay un responsable humano y un protocolo de apoyo?
- [ ] ¿Está claro que no es un diagnóstico?
- [ ] ¿Está prohibido usarlo para sanciones o ranking?
- [ ] ¿Sabemos qué hacer si alguien expresa una crisis?
