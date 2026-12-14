# Conectar la UI con n8n

La vinculación ya está implementada. La UI envía el chequeo al webhook, n8n ejecuta el motor determinista y devuelve el contrato JSON; si n8n no responde, la UI usa el motor local y avisa. Esta guía pone esa conexión a funcionar en tu equipo.

---

## 1. Qué existe

| Pieza | Dónde | Qué hace |
| --- | --- | --- |
| Formulario y escenarios | `ui/index.html` · `ui/app.js` | Arman la entrada y llaman al webhook si hay una URL guardada. |
| Workflow local | `n8n/workflow-demo-local.json` | Recibe el POST, anonimiza, ejecuta 3 subagentes, orquesta, valida el contrato y responde. |
| Contrato | `docs/contrato-json.md` | Define la entrada y los campos que la UI exige en la respuesta. |
| Arranque | `scripts/n8n-arrancar.sh` | Descarga, crea, importa y activa n8n con un comando. |
| Alternativa | `n8n/docker-compose.yml` | Levanta n8n con Docker o Podman Compose. |
| Ejemplos | `n8n/ejemplo-entrada.json` · `n8n/ejemplo-sin-consentimiento.json` | Permiten probar el webhook sin abrir la UI. |

Flujo real:

```text
ui/index.html
   │  POST JSON  (si hay URL guardada)
   ▼
http://localhost:5678/webhook/astra/evaluar
   │
   ├── Normalizar y anonimizar
   ├── ¿Hay consentimiento? ── no ──► respuesta bloqueada
   │        sí
   ├── Subagente emocional
   ├── Subagente de sesgos
   ├── Subagente de contexto
   ├── Unir lecturas
   ├── Orquestador Astra (mismo motor que la UI)
   ├── Validar contrato
   └── Responder a la UI
   │
   ▼
La UI valida probabilidad, factores, auditoría y recomendación.
Si algo falla, cae al motor local sin romper la demo.
```

---

## 2. Antes de empezar

- Ten **Podman** o **Docker Desktop** instalado y funcionando.
- El puerto **5678** debe estar libre.
- La primera descarga ocupa entre 1 y 2 GB.
- No necesitas cuenta de n8n, API keys ni modelo de lenguaje.
- Usa solo datos ficticios. n8n guarda ejecuciones si no se desactiva; el arranque incluido ya las desactiva.

Comprueba el puerto:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5678/healthz
```

Si responde `200`, n8n ya está corriendo. Si responde `000`, está libre.

---

## 3. Opción A · un solo comando (recomendada)

Desde la carpeta del proyecto:

```bash
./scripts/n8n-arrancar.sh
```

El script:

1. Detecta Podman o Docker.
2. Descarga la imagen `docker.n8n.io/n8nio/n8n:2.50.11` si no está.
3. Crea el contenedor `astra-n8n` con volumen persistente.
4. Espera a que n8n responda.
5. Importa `n8n/workflow-demo-local.json`.
6. Activa el workflow.
7. Imprime la URL del webhook.

Al terminar verás algo como:

```text
n8n:      http://localhost:5678
Webhook:  http://localhost:5678/webhook/astra/evaluar
UI:       abre ui/index.html → Integraciones → pega la URL → Probar
```

Deja esa terminal abierta o ciérrala: el contenedor sigue corriendo en segundo plano.

> En Windows con Docker Desktop, ejecuta el script desde Git Bash o WSL. Si no tienes bash, usa la opción B.

---

## 4. Opción B · Docker Compose

```bash
cd n8n
docker compose up -d
```

Si usas Podman:

```bash
cd n8n
podman compose up -d
```

Luego:

1. Abre `http://localhost:5678`.
2. Crea la cuenta local de propietario (solo la primera vez; no sale de tu equipo).
3. Menú **⋯ → Import from File**.
4. Selecciona `n8n/workflow-demo-local.json`.
5. Abre el workflow **Astra · Demo local (sin credenciales)**.
6. Activa el interruptor **Active** (o **Publish**, según la versión).
7. Guarda.

El webhook de producción queda en:

```text
http://localhost:5678/webhook/astra/evaluar
```

No uses `/webhook-test/` para la demo: esa ruta solo escucha mientras pulsas **Listen for test event** y se consume con una llamada.

---

## 5. Conectar la UI

1. Abre `ui/index.html` con doble clic.
2. Ve a **Integraciones**.
3. En **Conectar UI a n8n**, pega:
   ```text
   http://localhost:5678/webhook/astra/evaluar
   ```
4. Pulsa **Guardar URL**.
5. Pulsa **Probar**.
6. Debe aparecer: **“Webhook conectado. Respuesta OK: 21%.”**

La URL queda guardada en el navegador. Desde ese momento, cada evaluación intenta primero n8n. Si n8n se apaga, la UI avisa y sigue con el motor local.

Para desconectar, borra el campo y pulsa **Guardar URL**.

---

## 6. Probar el webhook sin la UI

Con n8n activo:

```bash
curl -s -X POST http://localhost:5678/webhook/astra/evaluar \
  -H "Content-Type: application/json" \
  --data @n8n/ejemplo-entrada.json
```

La respuesta trae `respuesta.probabilidad.central` en **21** y `meta.modo` en `n8n-local`.

Para leer solo lo importante:

```bash
curl -s -X POST http://localhost:5678/webhook/astra/evaluar \
  -H "Content-Type: application/json" \
  --data @n8n/ejemplo-entrada.json \
  | python3 -c "import json,sys; d=json.load(sys.stdin); r=d.get('respuesta',d); print(r['probabilidad']['central'], r['probabilidad']['etiqueta'], r['probabilidad']['rango'])"
```

Sin consentimiento:

```bash
curl -s -X POST http://localhost:5678/webhook/astra/evaluar \
  -H "Content-Type: application/json" \
  --data @n8n/ejemplo-sin-consentimiento.json
```

Debe devolver `"bloqueado": true` y no calcular probabilidad.

---

## 7. Cómo comprobar que de verdad está usando n8n

En la UI:

1. Ejecuta un escenario.
2. Abre **Resultado → Ver JSON**.
3. Busca `trazabilidad.modo`.
4. Debe decir **“workflow local n8n”**.

Si dice **“simulación determinista en navegador”**, la UI no está usando el webhook: revisa la URL, que el workflow esté activo y que n8n responda.

También puedes mirar la pestaña **Network** del navegador: debe aparecer un `POST` a `/webhook/astra/evaluar` con estado `200`.

---

## 8. Detener, reiniciar y actualizar

Con Podman o Docker:

```bash
podman stop astra-n8n      # detener
podman start astra-n8n     # volver a arrancar
podman logs --tail 80 astra-n8n
```

Con Compose:

```bash
cd n8n
docker compose stop
docker compose start
docker compose logs --tail 80
```

Los datos de n8n viven en el volumen `astra-n8n-data`. El workflow y la configuración sobreviven a reinicios y actualizaciones del contenedor.

Si cambias el motor:

```bash
npm run build:n8n
./scripts/n8n-arrancar.sh
```

Vuelve a importar el workflow si el script no lo actualiza automáticamente.

---

## 9. Problemas frecuentes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| `connection refused` | n8n no está corriendo o el puerto es otro. | `podman start astra-n8n` y verifica `http://localhost:5678/healthz`. |
| `404` en `/webhook/astra/evaluar` | Workflow inactivo o ruta mal escrita. | Actívalo y usa exactamente `/webhook/astra/evaluar`. |
| `404` en `/webhook-test/astra/evaluar` | Esa ruta solo vive mientras escuchas un test. | Usa la ruta de producción con el workflow activo. |
| La UI dice “n8n no respondió” | URL incorrecta, n8n apagado, CORS o timeout. | Pulsa **Probar** y revisa la consola del navegador. |
| CORS bloqueado | El webhook no tiene `allowedOrigins`. | Usa el workflow del repositorio, que ya trae `*`. |
| El puerto 5678 está ocupado | Otro n8n o servicio. | `podman stop astra-n8n` o arranca con `ASTRA_N8N_PORT=5679 ./scripts/n8n-arrancar.sh`. |
| El contenedor se llama igual | Ya existe uno anterior. | `podman rm -f astra-n8n` y vuelve a ejecutar; el volumen se conserva. |
| Error de límite de Docker Hub | Descargas anónimas agotadas. | Espera, autentica Docker Hub, o usa la imagen desde otro equipo. |
| n8n pide crear cuenta | Es la primera vez. | Crea la cuenta local; no se envía a internet. |
| El workflow no aparece activo | Se importó pero no se activó. | Actívalo en la UI de n8n y guarda. |

---

## 10. Seguridad y alcance

- El arranque recomendado publica n8n solo en `127.0.0.1`: no queda expuesto a la red local.
- No hay credenciales, modelo externo ni servicios de terceros.
- El guardado de ejecuciones está desactivado en el arranque incluido (`EXECUTIONS_DATA_SAVE_ON_SUCCESS=none`). Si lo activas, n8n conservará las entradas y salidas en su base local.
- Aun así, usa solo personajes y datos ficticios.
- Esto es una demo académica: no diagnostica, no mide desempeño y no debe usarse para sanciones, ranking o decisiones automáticas.
- La decisión final es humana.

---

## 11. Resumen para la presentación

> “La interfaz se conecta al workflow local de n8n por un webhook. n8n normaliza y anonimiza, ejecuta tres subagentes, orquesta el motor determinista, valida el contrato y responde. Si n8n no está disponible, la demo sigue con el mismo motor en el navegador. No hay credenciales ni modelos externos: la vinculación es real, local y verificable.”

Con eso puedes mostrar la integración sin depender de internet ni de una cuenta de IA.
