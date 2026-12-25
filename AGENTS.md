# 🤖 AGENTS.md — Guía Técnica y Reglas del Proyecto (`ecuador-it-v2`)

Este documento orienta a desarrolladores y agentes de IA que trabajen sobre el repositorio **ECUADOR-IT v2** (`https://www.ecuador-it.com/`).

---

## 1. Principios Arquitectónicos Obligatorios

1. **Idioma único:** 100 % **español (`es`)** enfocado a **Ecuador, LATAM y estándares internacionales**.
2. **Sitio informativo:** sin pasarelas de pago, sin carritos y sin newsletter.
3. **Privacidad Zero-Storage (§ 25 TDDDG / LOPDP Ecuador):**
   - Prohibido escribir en `localStorage`, `sessionStorage` o `document.cookie` en primera visita o `useEffect` de arranque.
   - Prohibido cargar Google Fonts por CDN, iframes automáticos de Google Maps o SDKs externos de redes sociales.
   - **Regla de copy público:** aplicar la privacidad estricta a nivel técnico, pero **nunca mencionar "privacidad europea DSGVO / TDDDG" ni "EU AI Act"** en textos visibles al usuario; redactar siempre como *"LOPDP del Ecuador y estándares internacionales"*.
4. **Estética y UI:**
   - Sin flechas `→` en botones o enlaces internos de texto.
   - Mantener soporte completo para **Modo Oscuro** y **Modo Claro** (variables fuente `--ec-*` en `src/styles/global.css`, nunca colisionar `--color-*` de Tailwind v4 / daisyUI v5).
   - Todo efecto visual de fondo (`TopoWaveBackdrop`, `ServiceBackdrop`, `EcosystemOrbit`, `CyberMeshBackground`, `QuitoSignalMap`) debe correr a 60 FPS en PC y móvil, pausarse cuando `document.hidden` y respetar `prefers-reduced-motion`.

---

## 2. Reglas de Seguridad y Secretos

- **`.env` jamás se sube a Git** (protegido por `.gitignore`). Solo `.env.example` con valores vacíos/placeholder se versiona.
- **Correo público ofuscado:** usar siempre `<ObfuscatedEmail email={siteConfig.contact.email} />` (`src/components/ObfuscatedEmail.astro`) en lugar de `<a href="mailto:...">` plano.
- **Formulario `/contacto` y `/api/contact`:**
  - Límite de mensaje: **10 a 5000 caracteres** sincronizado entre `ContactForm.tsx` y `ContactPayloadSchema` (`src/schemas/content.ts`).
  - Área de interés: solo los **6 servicios oficiales + `Consulta general`** (validados por lista blanca en servidor).
  - Protección obligatoria: Rate Limit por IP, Honeypot silencioso (`website`), validación de `Origin`, límite de payload `16 KB`, saneamiento anti-CRLF y `escapeHtml`.
  - Privacidad en formulario: modal nativo `<dialog>` dentro de `ContactForm.tsx` para no vaciar campos al consultar la política.

---

## 3. Reglas de Entorno (Windows / Builds Duales)

- **Windows PowerShell 5.1:** usar `npm.cmd` / `npx.cmd` y exportar `$env:ASTRO_TELEMETRY_DISABLED = "1"` antes de ejecutar comandos de Astro.
- **No romper rutas de producción por la demo de GitHub Pages:**
  - En `src/` y `public/`, todas las rutas internas van en raíz (`/contacto`, `/productos`, `/images/...`) y el SEO/AEO apunta siempre a **`https://www.ecuador-it.com/`**.
  - El prefijo `/ecuador-it-v2/` **solo** se aplica en CI cuando `GITHUB_PAGES=true` (`astro.config.mjs` + `scripts/prefix-gh-pages.mjs`).
- **Producción en Hostinger:**
  - Si se despliega en Hosting Compartido (Apache/LiteSpeed + PHP), mantener `public/.htaccess` (6 Security Headers A+ y redirecciones `301`) y el micro-endpoint PHP SMTP (`contact.php`).
  - Si se despliega en Hostinger Node.js / VPS, usar `@astrojs/node` (`mode: 'standalone'`).

---

## 4. Comandos de Verificación Rápida

```powershell
$env:ASTRO_TELEMETRY_DISABLED = "1"
npm.cmd run check    # Debe terminar con 0 errors, 0 warnings, 0 hints
npm.cmd run build    # Compilación de producción
```
