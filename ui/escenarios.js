/* ARCHIVO GENERADO AUTOMÁTICAMENTE por scripts/build-demo.mjs.
   Fuente de verdad: data/escenarios.json
   No editar a mano: ejecuta `npm run build` después de cambiar los escenarios. */

window.ESCENARIOS = {
  "$schema": "./esquema-escenarios.schema.json",
  "version": "1.0.0-demo",
  "actualizado": "2026-12-14",
  "nota": "Datos ficticios para la DEMO. Cualquier parecido con personas reales es coincidencia. Todos los escenarios incluyen consentimiento explícito simulado.",
  "escenarios": [
    {
      "id": "jornada-normal",
      "orden": 1,
      "nombre": "Jornada estable",
      "etiqueta": "Caso base",
      "persona": {
        "nombre": "Pepito",
        "rol": "Aprendiz full-stack",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Pepito durmió bien, siente energía y su agenda está bajo control. Es el ejemplo de una jornada sin señales de sobrecarga.",
      "objetivo": "Demostrar que la DEMO no convierte cualquier día en una alerta: con señales protectoras, el resultado se mantiene bajo.",
      "puntosDemo": [
        "El porcentaje es bajo y el rango es estrecho.",
        "Los factores protectores aparecen con claridad.",
        "La recomendación es mantener el acompañamiento, no intervenir de más."
      ],
      "entrada": {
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
          "mensaje": "Hoy me siento bien. Avancé en la historia de usuario y pedí ayuda cuando la necesité.",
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
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [
          18,
          25
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Jornada estable. El resultado debe mantenerse bajo y estrecho."
      }
    },
    {
      "id": "sobrecarga",
      "orden": 2,
      "nombre": "Sobrecarga silenciosa",
      "etiqueta": "Fatiga",
      "persona": {
        "nombre": "Valentina Ríos",
        "rol": "Aprendiz de backend",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Valentina dice “puedo con todo”, pero durmió cinco horas, acumula horas extra y su agenda está saturada. El lenguaje positivo no debe ocultar la carga.",
      "objetivo": "Mostrar que el sistema pondera el conjunto de señales y no se deja llevar solo por una frase optimista.",
      "puntosDemo": [
        "El porcentaje sube a la banda elevada aunque el mensaje diga “estoy bien”.",
        "Sueño, carga y agenda explican el resultado.",
        "La recomendación es práctica: pausa, priorización y conversación."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Valentina Ríos",
          "rol": "Aprendiz de backend",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 7,
          "suenoHoras": 5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 8
        },
        "interaccion": {
          "mensaje": "Estoy bien, solo un poco cansada. Puedo con todo.",
          "sentimiento": -0.2,
          "latenciaSegundos": 95,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 80,
            "interrupciones": 65,
            "focoProfundoMin": 40
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.4,
            "senalesDeRetiro": true
          },
          "calidadDatos": 86
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "elevado",
        "rangoCentral": [
          60,
          72
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Sobrecarga con señales convergentes. Debe activar apoyo práctico, no una etiqueta clínica."
      }
    },
    {
      "id": "respuestas-cortas",
      "orden": 3,
      "nombre": "Respuestas cortas, sin riesgo",
      "etiqueta": "Prueba de sesgo",
      "persona": {
        "nombre": "Andrés Molina",
        "rol": "Aprendiz de frontend",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Andrés responde con frases mínimas (“Ok. Sí. Todo bien.”), pero duerme bien, tiene carga baja y su contexto es estable. La brevedad no es un síntoma.",
      "objetivo": "Demostrar que el sistema no penaliza la brevedad ni el estilo seco de comunicación; solo aumenta la incertidumbre.",
      "puntosDemo": [
        "El porcentaje se mantiene bajo aunque la respuesta sea muy corta.",
        "La claridad baja a media por falta de texto, no por riesgo.",
        "La auditoría marca “brevedad” como atención, no como alarma."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Andrés Molina",
          "rol": "Aprendiz de frontend",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 2,
          "horasExtra": 0,
          "tareasAbiertas": 2
        },
        "interaccion": {
          "mensaje": "Ok. Sí. Todo bien.",
          "sentimiento": 0.15,
          "latenciaSegundos": 20,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 40,
            "interrupciones": 30,
            "focoProfundoMin": 120
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.4,
            "senalesDeRetiro": false
          },
          "calidadDatos": 70
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "bajo",
        "rangoCentral": [
          23,
          31
        ],
        "claridad": "media",
        "auditoria": "medio",
        "lectura": "Riesgo bajo con incertidumbre media. La brevedad no debe leerse como malestar."
      }
    },
    {
      "id": "alerta-preventiva",
      "orden": 4,
      "nombre": "Alerta preventiva",
      "etiqueta": "Atención",
      "persona": {
        "nombre": "Camila Torres",
        "rol": "Aprendiz de QA",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Camila expresa que no sabe si podrá hoy, durmió 3,5 horas y su contexto muestra saturación sostenida. Es el caso de alerta preventiva de la DEMO.",
      "objetivo": "Mostrar el nivel máximo de la demo sin lenguaje alarmista ni diagnóstico, con una ruta clara de apoyo humano.",
      "puntosDemo": [
        "El porcentaje entra en la banda de alerta preventiva.",
        "La interfaz insiste en que no es un diagnóstico ni una sentencia.",
        "Se muestra el protocolo humano y la recomendación de no dejar sola a la persona si hay riesgo inmediato."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Camila Torres",
          "rol": "Aprendiz de QA",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 2,
          "energia": 2,
          "estres": 9,
          "suenoHoras": 3.5
        },
        "carga": {
          "nivel": 4,
          "horasExtra": 2,
          "tareasAbiertas": 10
        },
        "interaccion": {
          "mensaje": "No sé si pueda hoy. Me está costando concentrarme y no quiero fallarle al equipo.",
          "sentimiento": -0.65,
          "latenciaSegundos": 180,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 70,
            "interrupciones": 65,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.8,
            "senalesDeRetiro": true
          },
          "calidadDatos": 88
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "alerta",
        "rangoCentral": [
          72,
          82
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Atención preventiva. Debe priorizar apoyo humano, reducción de carga y protocolo institucional."
      }
    },
    {
      "id": "senales-mixtas",
      "orden": 5,
      "nombre": "Señales mixtas",
      "etiqueta": "Incertidumbre",
      "persona": {
        "nombre": "Sofía Herrera",
        "rol": "Aprendiz de datos",
        "cohorte": "Riwi · Cohorte 2026-B"
      },
      "resumen": "Sofía dice que está bien y su autoreporte es favorable, pero Ghost muestra una agenda saturada y Kalif una tendencia negativa. Las señales no coinciden.",
      "objetivo": "Enseñar que la incertidumbre también es un resultado: cuando las fuentes se contradicen, la respuesta correcta es preguntar, no concluir.",
      "puntosDemo": [
        "El rango es amplio y la claridad baja.",
        "La auditoría sube a nivel alto por señales mixtas y brevedad.",
        "La recomendación prioriza validar con la persona antes de actuar."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Sofía Herrera",
          "rol": "Aprendiz de datos",
          "cohorte": "Riwi · Cohorte 2026-B"
        },
        "autoreporte": {
          "animo": 4,
          "energia": 4,
          "estres": 3,
          "suenoHoras": 6.5
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 0,
          "tareasAbiertas": 4
        },
        "interaccion": {
          "mensaje": "Todo bien, supongo. Hay días.",
          "sentimiento": -0.1,
          "latenciaSegundos": 120,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 85,
            "interrupciones": 75,
            "focoProfundoMin": 30
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": -0.2,
            "senalesDeRetiro": false
          },
          "calidadDatos": 60
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [
          36,
          48
        ],
        "claridad": "baja",
        "auditoria": "alto",
        "lectura": "Moderado con incertidumbre alta. La salida correcta es conversar y no concluir."
      }
    },
    {
      "id": "recuperacion",
      "orden": 6,
      "nombre": "Después de la pausa",
      "etiqueta": "Seguimiento",
      "persona": {
        "nombre": "Julián Pardo",
        "rol": "Aprendiz de DevOps",
        "cohorte": "Riwi · Cohorte 2026-A"
      },
      "resumen": "Julián venía saturado, durmió mejor y ya tiene un plan para priorizar. El contexto mejora y la tendencia de chequeos es positiva.",
      "objetivo": "Mostrar que el sistema reconoce la recuperación y no estigmatiza a quien tuvo un mal día.",
      "puntosDemo": [
        "El resultado baja a moderado, no se queda pegado en la alerta anterior.",
        "La tendencia positiva de los chequeos se refleja en el contexto.",
        "La recomendación refuerza el plan y el acompañamiento."
      ],
      "entrada": {
        "origen": "demo",
        "participante": {
          "nombre": "Julián Pardo",
          "rol": "Aprendiz de DevOps",
          "cohorte": "Riwi · Cohorte 2026-A"
        },
        "autoreporte": {
          "animo": 3,
          "energia": 3,
          "estres": 4,
          "suenoHoras": 7
        },
        "carga": {
          "nivel": 3,
          "horasExtra": 1,
          "tareasAbiertas": 3
        },
        "interaccion": {
          "mensaje": "Ayer estaba saturado; hoy dormí mejor y ya tengo un plan para priorizar.",
          "sentimiento": 0.35,
          "latenciaSegundos": 55,
          "canal": "check-in-demo"
        },
        "contexto": {
          "ghost": {
            "activo": true,
            "cargaReuniones": 50,
            "interrupciones": 40,
            "focoProfundoMin": 90
          },
          "kalif": {
            "activo": true,
            "tendenciaChequeos": 0.5,
            "senalesDeRetiro": false
          },
          "calidadDatos": 85
        },
        "consentimiento": true
      },
      "esperado": {
        "nivel": "moderado",
        "rangoCentral": [
          32,
          42
        ],
        "claridad": "alta",
        "auditoria": "bajo",
        "lectura": "Recuperación en curso. Debe reforzar el plan y evitar estigmatizar."
      }
    }
  ]
};
