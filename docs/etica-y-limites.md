# Ética y límites

Astra es una maqueta académica. Su valor no está en “predecir” a una persona, sino en **hacer visible la incertidumbre y abrir una conversación a tiempo**. Este documento fija las reglas que no se negocian.

---

## 1. Principio rector

> La probabilidad es una excusa para conversar, no un veredicto.

La herramienta ordena señales. La decisión y el cuidado son humanos.

---

## 2. Consentimiento

- Sin consentimiento explícito no se procesa ningún dato.
- El checkbox de la UI es obligatorio; el workflow corta el flujo si falta.
- El consentimiento debe explicar para qué se usa el chequeo, quién lo verá y cómo se retira.
- Decir “no” no puede tener consecuencias académicas, laborales ni sociales.
- En la DEMO se usan personajes ficticios; no se piden datos de personas reales.

---

## 3. Anonimización

- El nombre se reemplaza por un alias antes de cualquier análisis.
- El mensaje abierto se usa para tono y longitud; no se devuelve en el contrato.
- La vista de contrato de la UI redacta nombre y texto.
- El alias no es anonimización criptográfica: es una medida de minimización para la demo.
- En producción se requiere evaluar seudonimización, retención, acceso y borrado.

---

## 4. Atributos protegidos

Se excluyen del cálculo:

- género;
- edad;
- etnia o raza;
- discapacidad;
- orientación sexual;
- apariencia física;
- nacionalidad;
- religión;
- estado civil;
- situación económica.

Si aparecen en el texto, no se usan como evidencia. La auditoría lo declara, pero **no certifica ausencia total de sesgo**.

---

## 5. Brevedad

Una respuesta corta puede significar prisa, estilo, cansancio, desconfianza o simplemente una persona concisa. El motor la trata como **menor claridad**, nunca como mayor riesgo.

El escenario 03 existe para demostrar y vigilar este sesgo. Si un cambio futuro hace que acortar el texto suba el central, la prueba automática debe fallar.

---

## 6. Incertidumbre

- Todo resultado se muestra como rango, no como número aislado.
- El rango se amplía con datos faltantes, respuestas breves, fuentes apagadas o señales contradictorias.
- No se inventan datos para “completar” el cuadro.
- Si la señal es mixta, la respuesta correcta es preguntar, no concluir.
- La ausencia de un dato no equivale a ausencia de riesgo.

---

## 7. Revisión humana

- En nivel **elevado** o **alerta**, la revisión humana es obligatoria.
- La persona debe conocer el resultado antes de que se actúe sobre él.
- El resultado no se comparte con terceros sin consentimiento.
- Un facilitador formado decide el siguiente paso; la herramienta no lo decide.
- Si hay discrepancia entre la persona y el sistema, prevalece la persona.

---

## 8. Usos prohibidos

Está prohibido usar Astra para:

- sancionar, amonestar o disciplinar;
- rankear personas o cohortes;
- decidir contratación, promoción o despido;
- evaluar desempeño, talento o compromiso;
- vigilar productividad o pantallas;
- diagnosticar o descartar condiciones de salud;
- sustituir una conversación humana;
- tomar decisiones automáticas sin revisión.

El aviso aparece en la interfaz, en el contrato y en los prompts. No es decorativo.

---

## 9. Riesgo inmediato

Astra **no detecta crisis**. Si una persona expresa:

- intención de hacerse daño o de quitarse la vida;
- violencia hacia otra persona;
- desconexión grave de la realidad;
- incapacidad de cuidarse;
- una emergencia;

se detiene la evaluación y se activa el protocolo humano institucional y los servicios de emergencia correspondientes. La herramienta no es un canal de emergencia.

---

## 10. Ghost y Kalif

- Ghost aporta métricas agregadas de agenda, interrupciones y foco.
- Kalif aporta tono y tendencia de chequeos.
- Ambas fuentes son simuladas en esta entrega.
- En producción requerirían consentimiento específico, contrato de datos, retención limitada y auditoría.
- No se usan para vigilar pantallas, mensajes ni actividad individual.
- Una fuente apagada se excluye; no se rellena con supuestos.

---

## 11. Lenguaje

| Evitar | Preferir |
| --- | --- |
| “Riesgo de burnout” | “Señales de sobrecarga sostenida” |
| “La persona está mal” | “El conjunto de señales sugiere” |
| “El algoritmo detecta” | “Estimación orientativa” |
| “Nivel de riesgo” | “Probabilidad orientativa de baja disponibilidad” |
| “Caso grave” | “Nivel de alerta preventiva” |
| “Debe descansar” | “Puede ser útil conversar sobre una pausa” |

El lenguaje no clínico no es una cuestión de estilo: reduce el riesgo de estigmatización y de decisiones injustas.

---

## 12. Límites conocidos

- El índice no está calibrado clínicamente.
- Los pesos son una decisión de diseño, no un resultado empírico.
- El tono se simula con un valor numérico en la ruta local.
- Ghost y Kalif no son integraciones reales.
- El alias es reversible si se conoce el nombre y el rol.
- La ausencia de un campo no equivale a ausencia de riesgo.
- La herramienta no reemplaza un protocolo de crisis.
- El blueprint de IA no tiene evaluación de sesgos del modelo ni parser endurecido.
- La tentación de usar el resultado para evaluar desempeño sigue siendo el riesgo ético principal.

---

## 13. Checklist ético antes de presentar

- [ ] La persona entiende para qué se usa el chequeo.
- [ ] Puede decir que no sin consecuencias.
- [ ] Se evita el nombre real y el texto sensible en la presentación.
- [ ] El resultado se comparte con la persona antes de actuar.
- [ ] Hay un responsable humano y un protocolo de apoyo.
- [ ] Está claro que no es un diagnóstico.
- [ ] Está prohibido usarlo para sanciones o ranking.
- [ ] Sabemos qué hacer si alguien expresa una crisis.
- [ ] La demo se detiene si alguien del público comparte una situación delicada.

---

## 14. Cierre

La ética no es una sección al final del producto. Está en el checkbox, en el alias, en el rango, en la palabra “orientativo”, en la revisión humana y en la decisión de no usar el resultado para castigar.

Si una función nueva mejora el porcentaje pero rompe alguna de estas reglas, la función no entra.
