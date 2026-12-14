#!/usr/bin/env bash
# Arranca n8n (Podman o Docker), importa el workflow local y lo deja activo.
# Uso: ./scripts/n8n-arrancar.sh
# Requisitos: podman o docker, curl y node (ya se usan en el proyecto).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKFLOW="$ROOT/n8n/workflow-demo-local.json"
NOMBRE="astra-n8n"
VOLUMEN="astra-n8n-data"
IMAGEN="${ASTRA_N8N_IMAGE:-docker.n8n.io/n8nio/n8n:2.50.11}"
PUERTO="${ASTRA_N8N_PORT:-5678}"
NOMBRE_WORKFLOW="Astra · Demo local (sin credenciales)"
URL="http://localhost:${PUERTO}/webhook/astra/evaluar"

elegir_runtime() {
  if command -v podman >/dev/null 2>&1 && podman info >/dev/null 2>&1; then
    echo "podman"
    return
  fi
  if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
    echo "docker"
    return
  fi
  echo ""
}

esperar_n8n() {
  local intento
  for intento in $(seq 1 60); do
    if curl -fsS "http://127.0.0.1:${PUERTO}/healthz" >/dev/null 2>&1; then
      return 0
    fi
    sleep 2
  done
  return 1
}

RUNTIME="$(elegir_runtime)"
if [ -z "$RUNTIME" ]; then
  echo "No encontré Podman ni Docker funcionando."
  echo "Instala uno de los dos, o abre n8n en otro equipo y usa la URL pública en Integraciones."
  exit 1
fi

echo "Runtime: $RUNTIME"

if ! $RUNTIME image inspect "$IMAGEN" >/dev/null 2>&1; then
  echo "Descargando $IMAGEN (solo la primera vez)…"
  $RUNTIME pull "$IMAGEN"
fi

if $RUNTIME container inspect "$NOMBRE" >/dev/null 2>&1; then
  echo "Contenedor existente: $NOMBRE"
  $RUNTIME start "$NOMBRE" >/dev/null 2>&1 || true
else
  echo "Creando contenedor $NOMBRE…"
  $RUNTIME run -d \
    --name "$NOMBRE" \
    --restart unless-stopped \
    -p "127.0.0.1:${PUERTO}:5678" \
    -e N8N_SECURE_COOKIE=false \
    -e WEBHOOK_URL="http://localhost:${PUERTO}/" \
    -e GENERIC_TIMEZONE=America/Bogota \
    -e N8N_DIAGNOSTICS_ENABLED=false \
    -e EXECUTIONS_DATA_SAVE_ON_SUCCESS=none \
    -e EXECUTIONS_DATA_SAVE_ON_ERROR=none \
    -e EXECUTIONS_DATA_PRUNE=true \
    -v "${VOLUMEN}:/home/node/.n8n" \
    "$IMAGEN" >/dev/null
fi

echo "Esperando a que n8n responda…"
if ! esperar_n8n; then
  echo "n8n no respondió en 2 minutos. Revisa los logs:"
  echo "  $RUNTIME logs --tail 80 $NOMBRE"
  exit 1
fi

echo "Importando workflow local…"
$RUNTIME cp "$WORKFLOW" "$NOMBRE:/tmp/astra-workflow.json"
$RUNTIME exec "$NOMBRE" n8n import:workflow --input=/tmp/astra-workflow.json >/dev/null

ID="$(node -e '
const fs = require("fs");
const w = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
process.stdout.write(String(w.id || ""));
' "$WORKFLOW" 2>/dev/null || true)"

if [ -z "$ID" ]; then
  ID="$($RUNTIME exec "$NOMBRE" n8n list:workflow 2>/dev/null \
    | grep -aF "$NOMBRE_WORKFLOW" \
    | head -1 \
    | sed -E 's/^[^A-Za-z0-9]*([A-Za-z0-9_-]+).*/\1/' || true)"
fi

ACTIVADO=0
if [ -n "$ID" ]; then
  if $RUNTIME exec "$NOMBRE" n8n publish:workflow --id="$ID" >/dev/null 2>&1; then
    ACTIVADO=1
  elif $RUNTIME exec "$NOMBRE" n8n update:workflow --id="$ID" --active=true >/dev/null 2>&1; then
    ACTIVADO=1
  fi
fi

if [ "$ACTIVADO" -eq 1 ]; then
  echo "Workflow activo. Reiniciando para registrar el webhook…"
  $RUNTIME restart "$NOMBRE" >/dev/null
  esperar_n8n || true
else
  echo "No pude activarlo por CLI."
  echo "Abre http://localhost:${PUERTO}, entra al workflow «$NOMBRE_WORKFLOW» y actívalo con el interruptor."
fi

echo ""
echo "n8n:      http://localhost:${PUERTO}"
echo "Webhook:  $URL"
echo "UI:       abre ui/index.html → Integraciones → pega la URL → Probar"
echo ""
echo "Prueba rápida:"
echo "  curl -s -X POST '$URL' -H 'Content-Type: application/json' --data @$ROOT/n8n/ejemplo-entrada.json"
echo ""
echo "Para detenerlo:  $RUNTIME stop $NOMBRE"
