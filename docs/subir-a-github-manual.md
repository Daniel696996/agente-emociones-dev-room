# Subir Astra al repositorio · guía manual

Esta guía es para subir la entrega **sin usar la terminal**. El repositorio es:

```text
https://github.com/Daniel696996/agente-emociones-dev-room
```

La rama de trabajo es `main`. La carpeta local es:

```text
/home/ghost/Projects/riwi/agente-emociones-dev-room
```

Hay dos caminos manuales. **Elige uno solo**, no mezcles los dos, para no duplicar commits ni crear conflictos.

---

## Antes de empezar

- [ ] La demo abre bien desde `ui/index.html`.
- [ ] Tienes la carpeta completa del proyecto, no solo el HTML.
- [ ] Vas a subir la carpeta **sin** `.git`, sin `node_modules` y sin archivos temporales.
- [ ] Tienes acceso de escritura al repositorio con tu cuenta de GitHub.
- [ ] No hay nombres reales ni datos personales en los archivos.

La entrega tiene **44 archivos**: 39 de texto y 4 fuentes `.woff2`, más el documento consolidado `docs/entrega-completa.md`. El archivo más grande es ese documento, de menos de 1 MB. No hay archivos que superen el límite de GitHub.

---

## Opción A · GitHub Desktop (recomendada)

Esta opción conserva el commit local y sube todo de una vez. Es la más segura si ya tienes la carpeta en el equipo.

1. Abre **GitHub Desktop**.
2. Entra con la cuenta que tiene permiso sobre `Daniel696996/agente-emociones-dev-room`.
3. En el menú superior elige **File → Add local repository…**.
4. Selecciona la carpeta:
   ```text
   /home/ghost/Projects/riwi/agente-emociones-dev-room
   ```
5. GitHub Desktop detecta la rama `main` y el commit:
   ```text
   Astra: demo ética completa con UI, motor, workflows n8n y documentación
   ```
6. Pulsa **Push origin** (arriba a la derecha). Si el botón dice **Publish branch**, úsalo.
7. Espera a que termine. No cierres la ventana hasta que desaparezca el indicador de subida.
8. Abre el repositorio en el navegador y comprueba que aparecen las carpetas `agent-logic`, `data`, `docs`, `n8n`, `prompts`, `scripts` y `ui`.

Si GitHub Desktop dice que el repositorio no existe o no tienes permiso, revisa que iniciaste sesión con la cuenta correcta. No cambies la rama ni fuerces nada.

---

## Opción B · GitHub web, arrastrando archivos

Esta opción crea un commit nuevo directamente en GitHub. Úsala solo si no tienes GitHub Desktop o si prefieres hacerlo desde el navegador.

1. Abre:
   ```text
   https://github.com/Daniel696996/agente-emociones-dev-room
   ```
2. Verifica que estás en la rama `main`.
3. Pulsa **Add file → Upload files**.
4. Abre el explorador de archivos en la carpeta local del proyecto.
5. Selecciona y arrastra **el contenido**, no la carpeta raíz:
   - `agent-logic`
   - `data`
   - `docs`
   - `n8n`
   - `prompts`
   - `scripts`
   - `ui`
   - `README.md`
   - `package.json`
6. Suelta todo en la zona de carga de GitHub. Espera a que se listen los archivos; no pulses **Commit changes** antes de que termine.
7. En el mensaje del commit escribe:
   ```text
   Astra: demo ética completa con UI, motor, workflows n8n y documentación
   ```
8. Deja seleccionada la opción de commit directo a `main`.
9. Pulsa **Commit changes**.
10. Revisa el árbol del repositorio y abre `README.md` para confirmar que se ve la presentación.

### Reglas importantes de la opción web

- No arrastres la carpeta `agente-emociones-dev-room` completa: crearía una carpeta extra dentro del repositorio.
- No subas `.git`: es una carpeta oculta y no debe ir al repositorio.
- No subas `node_modules` ni archivos `.zip`.
- Usa Chrome o Edge para arrastrar carpetas; algunos navegadores no conservan bien la estructura.
- El límite de GitHub web es de 100 archivos por carga y 25 MB por archivo. Esta entrega cabe de sobra.
- Si un archivo ya existe, GitHub lo reemplaza. Es normal al actualizar una entrega.
- **No mezcles** esta opción con un `git push` posterior desde la carpeta local: el historial local y el remoto quedarían divergentes.

---

## Opción C · Solo si ya usas Git (no es necesaria)

Si en algún momento prefieres la terminal, desde la carpeta del proyecto:

```bash
git push -u origin main
```

Eso sube el commit local ya creado. No ejecutes `git push --force` ni borres la rama.

---

## Qué debe quedar en GitHub

```text
README.md
package.json
agent-logic/motor.js
data/escenarios.json
data/esquema-escenarios.schema.json
docs/contrato-json.md
docs/entrega-completa.md
docs/etica-y-limites.md
docs/guia-cero-codigo.md
docs/handoff-equipo.md
docs/pruebas-y-verificacion.md
docs/resumen-ejecutivo.md
docs/roles-y-flujo.md
docs/sesgos-y-casos-de-prueba.md
docs/subir-a-github-manual.md
n8n/workflow-demo-local.json
n8n/workflow-produccion-astra.json
prompts/README.md
prompts/calibracion-ia.md
prompts/contexto-agentes.md
prompts/orquestador-astra.md
prompts/subagente-contexto.md
prompts/subagente-emocional.md
prompts/subagente-sesgos.md
scripts/build-demo.mjs
scripts/build-n8n.mjs
scripts/generar-entrega-completa.mjs
scripts/probar-motor.mjs
scripts/probar-n8n.mjs
scripts/verificar-demo.mjs
ui/index.html
ui/app.js
ui/escenarios.js
ui/assets/fonts.css
ui/assets/instrument-sans-italic.woff2
ui/assets/instrument-sans.woff2
ui/assets/instrument-serif-italic.woff2
ui/assets/instrument-serif.woff2
ui/styles/base.css
ui/styles/forms.css
ui/styles/layout.css
ui/styles/overlays.css
ui/styles/result.css
ui/styles/views.css
```

Si falta una carpeta o un archivo, vuelve a subir solo esa pieza. No borres el repositorio para “empezar de nuevo”.

---

## Verificación después de subir

- [ ] El README se ve en la página principal del repositorio.
- [ ] Existen las 7 carpetas: `agent-logic`, `data`, `docs`, `n8n`, `prompts`, `scripts`, `ui`.
- [ ] `ui/index.html` está en el repositorio y se puede descargar.
- [ ] `n8n/workflow-demo-local.json` se puede descargar.
- [ ] `docs/entrega-completa.md` está presente.
- [ ] Los 4 archivos `.woff2` están en `ui/assets/`.
- [ ] El último commit aparece en `main`.
- [ ] No existe una carpeta duplicada tipo `agente-emociones-dev-room/agente-emociones-dev-room`.

Para probar la demo desde otra máquina, descarga el repositorio completo y abre `ui/index.html`; no descargues solo el HTML, porque necesita `app.js`, `escenarios.js`, `styles/`, `assets/` y `../agent-logic/motor.js`.

---

## Problemas frecuentes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| GitHub no muestra las carpetas | Se arrastró la carpeta raíz completa | Sube el contenido interno, no la raíz |
| Se creó una carpeta repetida | Se arrastró `agente-emociones-dev-room` dentro del repo | Borra la carpeta duplicada desde GitHub y vuelve a subir el contenido |
| Faltan las fuentes | No se subió `ui/assets/` | Sube la carpeta `assets` completa |
| El README no se renderiza | Se subió como `.txt` o dentro de otra carpeta | Debe llamarse `README.md` y estar en la raíz |
| GitHub Desktop no ve cambios | El commit local ya existe | Pulsa **Push origin**, no **Commit** |
| Error de permisos | Cuenta equivocada | Cierra sesión y entra con la cuenta dueña del repositorio |
| La web tarda | Son 43 archivos, incluido un documento de 494 KB | Espera; no recargues la página durante la carga |
| Se subió un `.zip` | Se arrastró el respaldo | Bórralo del repositorio; el ZIP es solo para transporte local |

---

## Respaldo local

Si necesitas mover la entrega a otro equipo, usa el ZIP de respaldo:

```text
/home/ghost/Projects/riwi/astra-entrega-manual.zip
```

Descomprímelo y arrastra su **contenido** a GitHub. No subas el ZIP al repositorio.

---

## Cierre

La ruta más limpia es **GitHub Desktop → Add local repository → Push origin**. La ruta web funciona igual, pero crea un commit nuevo y no debes combinarla con un push local posterior.

Cuando termines, abre la demo, recorre los seis escenarios y verifica que el README y los workflows estén disponibles. La decisión final y el cuidado siguen siendo humanos.
