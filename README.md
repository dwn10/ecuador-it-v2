# ECUADOR-IT v2 — Sitio Web Corporativo (`ecuador-it.com`)

> **ECUADOR-IT** es una empresa ecuatoriana con más de 15 años de trayectoria especializada en ciberseguridad (Ethical Hacking, auditoría ISO-27001/27002, COBIT, cómputo forense y peritaje informático), soporte a servidores GNU/Linux y Windows, soporte técnico remoto/presencial, diseño web + hosting, desarrollo de sistemas a medida, diseño gráfico y un ecosistema propio de 7 plataformas SaaS.

---

## 🚀 Stack Tecnológico

| Capa | Tecnología | Propósito |
|---|---|---|
| **Framework** | **Astro 5** (`output: 'static'`) + **React 19** (TypeScript) | SSG ultrarrápido con islas interactivas solo donde se requiere dinamismo |
| **UI & Estilos** | **Tailwind CSS v4** + **daisyUI 5.8.3** + `@fontsource/figtree` | Design System dual Claro/Oscuro (`--ec-*`), tipografía auto-alojada (0 CDN externos) |
| **Validación** | **Zod** (`src/schemas/content.ts`) | Validación estricta en compilación (JSON de datos) y en runtime (`/api/contact`) |
| **Correo (Contacto)** | **Nodemailer** (SMTP propio con TLS `mail.ecuador-it.com:587`) | Envío cifrado a `info@ecuador-it.com` con Rate Limit, Honeypot y anti-CRLF |
| **Gráficos & FX** | WebGL 3D Depth Parallax, Canvas 2D (`QuitoSignalMap`, `CyberMeshBackground`, `SeasonalSnow`) y SVG GPU-only (`EcosystemOrbit`, `TopoWaveBackdrop`, `ServiceBackdrop`) | Alto impacto visual a 60 FPS en PC y móvil sin dependencias pesadas |
| **Privacidad & AEO** | Zero-Storage (§ 25 TDDDG / LOPDP), `llms.txt`, `llms-full.txt`, JSON-LD, `ObfuscatedEmail` | 0 cookies de rastreo, 0 `localStorage` inicial y máxima citabilidad en buscadores e IAs |
| **Despliegue** | **Producción:** Hostinger (`https://www.ecuador-it.com/`) · **Demo:** GitHub Pages (`https://dwn10.github.io/ecuador-it-v2/`) | Producción sobre la web corporativa actual y preview continua en GitHub Actions |

---

## 📁 Estructura Real del Repositorio

```text
ecuador-it-v2/
├── .github/workflows/
│   └── deploy-pages.yml            # CI/CD automático para la demo en GitHub Pages
├── .env.example                    # Plantilla de variables SMTP e IA (sin secretos)
├── .gitignore                      # Bloquea .env*, node_modules, dist, migracion_wp, referencia_paloalto
├── astro.config.mjs                # Config dual: producción (ecuador-it.com) y demo (GITHUB_PAGES=true)
├── scripts/
│   └── prefix-gh-pages.mjs         # Post-build que prefija /ecuador-it-v2/ y crea .nojekyll en demo
├── public/
│   ├── .well-known/security.txt    # Divulgación responsable (RFC 9116)
│   ├── robots.txt                  # Directivas SEO y crawlers de IA
│   ├── humans.txt                  # Créditos técnicos de ECUADOR-IT
│   ├── llms.txt / llms-full.txt    # Contexto estructurado AEO/GEO para motores de IA
│   ├── og-preview.jpg              # Tarjeta Open Graph 1200×630 (desde showcase-exploded-3d.webp)
│   ├── site.webmanifest            # Suite completa de favicons multi-resolución
│   ├── images/                     # Escenas WebGL 3D + depth maps, logos .webp, team/*.webp, ec-it-core.svg
│   └── video/ecuador-it-video.webm # Video corporativo comprimido con reproducción lazy
├── src/
│   ├── data/                       # Capa de contenido 100 % editable (validada con Zod)
│   │   ├── site.json               # Marca (+15 años), contacto (info@ecuador-it.com), redes sociales
│   │   ├── navigation.json         # Mega-menú Servicios (6), Tecnología (2) y 3 columnas del Footer
│   │   ├── hero.json               # 5 pilares del Hero 3D Parallax + métricas
│   │   ├── services.json           # 6 servicios completos con módulos, stats, entregables y FAQs
│   │   ├── products.json           # 7 productos propios (BrokLite, Azelion, Propuesta Glow, Sortigital, Lyrax, myBC, UmzugEstimator)
│   │   └── portfolio.json          # Portafolio de proyectos
│   ├── schemas/content.ts          # Esquemas Zod (datos + ContactPayloadSchema máx. 5000 caracteres)
│   ├── lib/
│   │   ├── data.ts                 # Cargador tipado + helper WhatsApp
│   │   └── rateLimit.ts            # Ventana deslizante por IP para endpoints API
│   ├── layouts/BaseLayout.astro    # Shell SEO/OG/JSON-LD, Anti-FOUC, Header, Footer, controles flotantes
│   ├── components/
│   │   ├── Header.astro & MegaMenu.tsx       # Navegación desktop + móvil unificada
│   │   ├── Footer.astro                      # 4 columnas, TopoWaveBackdrop, ec-it-core.svg, 3 destacados, iconos SVG sociales
│   │   ├── HeroCarousel.tsx & ParallaxDepthImage.tsx # Hero 5 pilares WebGL 3D Parallax
│   │   ├── EcosystemOrbit.astro              # Órbita GPU-only de los 7 productos (núcleo Logo oficial)
│   │   ├── QuitoSignalMap.tsx                # Mapa Canvas 2D de señales desde Quito hacia LATAM/Europa
│   │   ├── CyberMeshBackground.tsx           # Fondo Canvas 2D interactivo (Nosotros y Privacidad)
│   │   ├── TeamFlipCards.tsx                 # Tarjetas giratorias 3D del equipo + anti-screenshot + LinkedIn
│   │   ├── ServiceBackdrop.astro             # Efecto GPU-only temático por servicio en el Hero
│   │   ├── TopoWaveBackdrop.astro            # Ondas topográficas vectoriales SVG (Servicios, Landing, Footer)
│   │   ├── ContactForm.tsx                   # Formulario blindado (5000 chars + modal nativo <dialog> de privacidad)
│   │   ├── ObfuscatedEmail.astro             # Correo anti-bots (copia distorsionada moc(tod)ti-rodauce(ta)ofni)
│   │   ├── ReadAloudButton.tsx               # Lectura en voz alta Web Speech API (chunked para Android/iOS)
│   │   ├── ChatWidget.tsx                    # Asistente IA (visible al llegar al footer)
│   │   ├── ScrollToTop.tsx                   # Botón volver arriba
│   │   ├── ThemeToggle.tsx                   # Selector Claro/Oscuro (View Transitions API)
│   │   └── SeasonalSnow.tsx                  # Nieve estacional Canvas 2D (solo 1–31 de diciembre)
│   ├── pages/
│   │   ├── index.astro                       # Landing Page principal
│   │   ├── nosotros.astro                    # Historia (+15 años), 6 pilares y Equipo 3D
│   │   ├── servicios/index.astro & [slug].astro # Índice y 6 fichas completas de servicios
│   │   ├── productos/index.astro & [slug].astro # Catálogo Parallax + Órbita y 7 fichas de productos
│   │   ├── tecnologia/brand-book.astro & descargar-logo.astro # Recursos de marca
│   │   ├── contacto.astro                    # Contacto con mapa de señales y formulario seguro
│   │   ├── privacidad.astro & terminos-condiciones.astro # Páginas legales
│   │   └── api/contact.ts & chat.ts          # Endpoints backend (SMTP TLS y Asistente IA)
│   └── styles/global.css                     # Tokens --ec-*, daisyUI themes, spotlight, scroll-stagger, keyframes
├── Project.md                      # Plano arquitectónico actualizado
├── MANUAL.md                       # Manual operativo, de edición y análisis ejecutivo
├── PROYECTO_ECUADOR_IT_V2.md       # Blueprint funcional y de marca
├── Branding.md                     # Guía visual y tokens WCAG 2.2 AA/AAA
├── AGENTS.md                       # Arquitectura técnica, diagramas y reglas para agentes/devs
└── TODO.md                         # Estado vivo y checklist hacia producción en Hostinger
```

---

## 🔌 API y Endpoints

| Método | Ruta | Función | Seguridad / Límites | Códigos HTTP |
|---|---|---|---|---|
| `POST` | `/api/contact` | Envía consultas corporativas vía SMTP TLS (`info@ecuador-it.com`) | Rate Limit (5/15 min por IP), Zod (`message` 10–5000 chars), Honeypot silencioso, lista blanca de servicios y orígenes, anti-CRLF, máx. 16 KB | `200`, `400`, `403`, `413`, `429`, `502`, `503` |
| `POST` | `/api/chat` | Asistente virtual informativo sobre servicios y productos de ECUADOR-IT | Rate Limit por IP, contexto acotado, aviso transparente de IA | `200`, `400`, `429`, `500`, `503` |

---

## 🔐 Variables de Entorno

Copia `.env.example` a `.env` para pruebas locales (nunca subas `.env` a Git):

| Variable | Obligatoria | Uso |
|---|---|---|
| `EMAIL_DELIVERY_MODE` | Sí | Modo de entrega (`smtp`) |
| `SMTP_HOST` | Sí | Servidor SMTP corporativo (`mail.ecuador-it.com`) |
| `SMTP_PORT` | Sí | Puerto SMTP (`587` para STARTTLS o `465` SSL) |
| `SMTP_USERNAME` | Sí | Usuario autenticado SMTP (`info@ecuador-it.com`) |
| `SMTP_PASSWORD` | Sí | Contraseña SMTP (solo en `.env` local o panel de Hostinger) |
| `SMTP_USE_TLS` | Sí | Activar cifrado TLS (`true`) |
| `SMTP_FROM_EMAIL` | Sí | Remitente oficial (`info@ecuador-it.com`) |
| `SMTP_FROM_NAME` | No | Nombre visible (`ECUADOR-IT Ciberseguridad`) |
| `CONTACT_TO_EMAIL` | No | Destinatario (por defecto `SMTP_FROM_EMAIL`) |
| `LLM_PROVIDER` | Opcional | Proveedor del chat IA (`groq` o `gemini`) |
| `GROQ_API_KEY` / `GEMINI_API_KEY` | Opcional | Clave API del proveedor LLM elegido |

---

## 🛠️ Desarrollo Local

```powershell
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno y completar SMTP_PASSWORD en .env
copy .env.example .env

# 3. Iniciar servidor de desarrollo (http://localhost:4321)
npm run dev

# 4. Verificar tipos y diagnósticos (0 errores)
npm run check

# 5. Compilar para producción
npm run build
```

> **Windows PowerShell 5.1:** si la política de ejecución bloquea `npm.ps1`, usa `npm.cmd` y `npx.cmd` con `$env:ASTRO_TELEMETRY_DISABLED = "1"`.

---

## 🌐 Despliegue

- **Demo continua (GitHub Pages):** cada `push` a `main` dispara `.github/workflows/deploy-pages.yml` → publica la versión estática en `https://dwn10.github.io/ecuador-it-v2/` (en demo estática el formulario muestra aviso amigable con acceso directo a WhatsApp).
- **Producción (Hostinger — `https://www.ecuador-it.com/`):** se desplegará sobre el alojamiento actual de Hostinger (ver plan de migración `.htaccess` / PHP o Node.js en [Project.md](Project.md) y [MANUAL.md](MANUAL.md)).
