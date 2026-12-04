# Automatización de aprobación por WhatsApp y publicación multicanal

Este documento describe la arquitectura real implementada en el repositorio para automatizar la revisión humana por **WhatsApp (Meta Cloud API)** y la publicación multicanal controlada por **GitHub Actions**.

## Flujo completo

1. **Validación y render local (`colombia-fosil-audiovisual-architect`):**
   - `scripts/validate_knowledge_record.ps1` exige `editorialStatus: "verified"`.
   - `scripts/render_audiovisual_package.ps1` genera los MP4 `9:16` y `16:9` y el manifiesto `render_summary.json`.
   - `scripts/generate_blog_and_delivery.ps1` genera la ficha SEO y el paquete de entrega.
2. **Notificación interactiva a tu WhatsApp (`request_whatsapp_approval.ps1`):**
   - Envía por **Meta WhatsApp Cloud API** un resumen con el registro verificado, fuentes DOI, enlaces de vista previa y dos botones interactivos:
     - **`Aprobar y publicar`** (`APPROVE::<episode_id>`)
     - **`Rechazar`** (`REJECT::<episode_id>`)
3. **Webhook receptor en Cloudflare Worker (`automation/whatsapp-approval-worker/worker.js`):**
   - Valida firma criptográfica `X-Hub-Signature-256` con `META_APP_SECRET`.
   - Comprueba que el remitente coincida exactamente con `ALLOWED_APPROVER_PHONE`.
   - Dispara el workflow `.github/workflows/multichannel-publish.yml` vía GitHub API con `decision=approved` o `decision=rejected`.
4. **Publicación multicanal condicionada (`automation/publish/run-multichannel-publish.mjs`):**
   - Si `decision != "approved"`, detiene la ejecución sin publicar nada.
   - Revalida que `docs/registros/<episode_id>.json` tenga `editorialStatus === "verified"`.
   - Ejecuta cada canal según los secrets configurados (**Web**, **Facebook Reels**, **Instagram Reels**, **YouTube Shorts** y **TikTok**); cualquier canal sin credenciales queda en `skipped_missing_secrets` (nunca se marca como publicado sin respuesta real de la API).

---

## Guía paso a paso para activar tus credenciales reales

### Paso 1 — Meta for Developers (WhatsApp + Facebook + Instagram)
1. En [Meta for Developers](https://developers.facebook.com/), crea o abre una app de tipo **Business** vinculada a tu portafolio donde está la página **`Colombia-fosil`**.
2. Agrega el producto **WhatsApp**:
   - Copia **`WHATSAPP_PHONE_NUMBER_ID`** y genera un token de sistema permanente (`WHATSAPP_TOKEN` desde Business Settings → System Users con permiso `whatsapp_business_messaging`).
   - Copia el **App Secret** (`META_APP_SECRET`) en *App Settings → Basic*.
3. Si publicarás también en **Instagram Reels**, entra a **Meta Business Suite → Configuración → Cuentas de Instagram** y vincula tu perfil profesional de Instagram a la página **`Colombia-fosil`**.
   - Obtén `FB_PAGE_ID` (`1429868206882110`), `FB_PAGE_ACCESS_TOKEN`, `IG_USER_ID` e `IG_ACCESS_TOKEN` con permisos `pages_manage_posts`, `pages_read_engagement`, `instagram_basic`, `instagram_content_publish`.

### Paso 2 — Desplegar el Worker de aprobación en Cloudflare
```bash
cd automation/whatsapp-approval-worker
npx wrangler deploy
npx wrangler secret put WHATSAPP_VERIFY_TOKEN
npx wrangler secret put META_APP_SECRET
npx wrangler secret put ALLOWED_APPROVER_PHONE   # Ej: 573001234567
npx wrangler secret put GH_DISPATCH_TOKEN        # GitHub PAT con Actions: Write en jmtechquindio/colombia-fosil
npx wrangler secret put WHATSAPP_TOKEN
npx wrangler secret put WHATSAPP_PHONE_NUMBER_ID
```
Luego, en **Meta for Developers → WhatsApp → Configuration → Webhook**:
- **Callback URL:** `https://<tu-worker>.workers.dev/webhook`
- **Verify token:** el mismo valor de `WHATSAPP_VERIFY_TOKEN`
- Suscribe el campo **`messages`**.

### Paso 3 — Activar el workflow y Secrets en GitHub Actions
1. El token OAuth actual no tiene permiso `workflow`, por lo que las plantillas quedaron guardadas en `automation/workflows/multichannel-publish.yml` y `automation/workflows/whatsapp-automation-tests.yml`.
2. Cópialas a `.github/workflows/` directamente desde la interfaz web de GitHub (*Add file → Create new file*) o ejecutando en tu terminal `gh auth refresh -s workflow`.
3. En `https://github.com/jmtechquindio/colombia-fosil/settings/secrets/actions`, agrega los secrets de los canales que quieras activar:
- **Web:** `WEB_REPO_DISPATCH_TOKEN`
- **Facebook Reels:** `FB_PAGE_ID`, `FB_PAGE_ACCESS_TOKEN`
- **Instagram Reels:** `IG_USER_ID`, `IG_ACCESS_TOKEN`
- **YouTube Shorts:** `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`
- **TikTok:** `TIKTOK_ACCESS_TOKEN`

### Paso 4 — Prueba local segura (`Dry Run`)
Antes de enviar mensajes reales o publicar, puedes probar ambos componentes en local sin consumir cuotas ni publicar:
```powershell
pwsh .agents/skills/colombia-fosil-audiovisual-architect/scripts/request_whatsapp_approval.ps1 `
  -RecordPath docs/registros/ep-01-titanoboa-cerrejonensis.json `
  -RenderSummaryPath render_summary.json `
  -OutputDir out_test `
  -DryRun
```
```bash
node automation/publish/run-multichannel-publish.mjs --episode ep-01-titanoboa-cerrejonensis --decision approved --dry-run
```
