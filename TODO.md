# 📋 TODO — ECUADOR-IT v2 (`ecuador-it.com`)

*Última Actualización: 2026-12-25*

> **Estado General:** **Landing Page (`/`)**, **Servicios (`/servicios` + las 6 fichas `/servicios/[slug]`)**, **Productos (`/productos/*` + Órbita interactiva)**, **Nosotros (`/nosotros`)**, **Contacto (`/contacto` + SMTP propio + Red de señales desde Quito)**, **Política de Privacidad (`/privacidad`)** y **Demo en GitHub Pages (`dwn10.github.io/ecuador-it-v2/`)** completados y verificados (`astro check`: 0 errores).
> **Cambio de Despliegue:** Producción se desplegará directamente en **Hostinger** sobre la web antigua (`https://www.ecuador-it.com/`), en lugar de Vercel.

---

## ✅ Completado — Arquitectura, Demo GitHub Pages y Páginas Pulidas
- [x] Planificación arquitectónica y de negocio (`Project.md`, `PROYECTO_ECUADOR_IT_V2.md`) — 100 % en español, web informativa sin pagos ni newsletter.
- [x] Design System dual Claro/Oscuro (`tokens.json` 36/36 WCAG AA/AAA + `Branding.md`) + **daisyUI v5** mapeado a temas `dark`/`light` sin colisión de variables (`--ec-*`).
- [x] Inicialización de **Astro 5 (`output: 'static'`) + React 19 + Tailwind CSS v4 + `@fontsource/figtree`** (*self-hosted*) + Dev Toolbar desactivada en local.
- [x] Capa de datos editable validada con Zod (`src/data/*.json` + `src/schemas/content.ts`) con trayectoria actualizada a **+15 años** y correo oficial **`info@ecuador-it.com`**.
- [x] **Navegación & Componentes Globales:**
  - [x] Menú unificado en PC y móvil (`INICIO`, `NOSOTROS`, `SERVICIOS ▾`, `PRODUCTOS`, `TECNOLOGÍA ▾`, `CONTACTO`); eliminados `Portafolio` del menú móvil y `Catálogo` de `Tecnología` (`src/pages/tecnologia/catalogo.astro` eliminado).
  - [x] **`ReadAloudButton.tsx` optimizado para móviles** (Android Chrome / iOS Safari): lectura en bloques secuenciales (~200 caracteres), pausa/reanudar fiable, filtro de `<dialog>`, soporte `data-no-read` y `<span class="sr-only">` en el texto máquina de escribir de la Landing.
  - [x] **Ofuscación de correo anti-bots (`ObfuscatedEmail.astro`)**: visualmente `info@ecuador-it.com`, al copiar se distorsiona como `moc(tod)ti-rodauce(ta)ofni`, y al hacer clic decodifica `mailto:` dinámicamente.
  - [x] **Footer oficial:** logotipos duales Claro/Oscuro, ondas topográficas (`TopoWaveBackdrop.astro`) + emblema vectorial `ec-it-core.svg`, 3 destacados con logos reales (**myBC**, **Azelion MiniSOC**, **UmzugEstimator KI**), iconos SVG locales para redes sociales (LinkedIn enlazado a Andrés Almeida, Facebook, Instagram, X; 100 % DSGVO/TDDDG), WhatsApp directo, mapa con clic explícito y enlace **`Política de Privacidad`**.
- [x] **Landing Page (`/`):**
  - [x] Hero 3D interactivo con **5 escenas WebGL Parallax** (incluyendo copy depurado en pilar `02 · Soporte a Servidores GNU/Linux y Windows`), optimizado para móvil.
  - [x] Banda de declaración con efecto **máquina de escribir (0 CLS)** orientada a empresas, PYMES, emprendedores y particulares (100 % legible por botón Escuchar).
  - [x] **Bento Grid de 12 columnas** para los 6 servicios con **ondas topográficas (`TopoWaveBackdrop.astro`)**, Spotlight y `.scroll-stagger`.
  - [x] **`timeline` vertical de daisyUI** + video corporativo `ecuador-it-video.webm` con reproducción lazy.
  - [x] Sección **Productos desarrollados por ECUADOR-IT** con **Retícula SaaS difuminada + Aurora tricolor** alineada a los 3 destacados (**BrokLite**, **Azelion MiniSOC**, **Propuesta Glow**), mockups daisyUI y logos `.webp`.
- [x] **Servicios (`/servicios` y las 6 fichas `/servicios/[slug]`):**
  - [x] Contenido real rescatado y modernizado de la web original (`migracion_wp`) para las 6 áreas: **Seguridad Informática**, **Soporte a Servidores**, **Soporte Técnico**, **Hosting | Diseño Web**, **Desarrollo de Sistemas** y **Diseño Gráfico**.
  - [x] Títulos en azul corporativo unificado, Hero 3D + efecto ambiental propio por servicio arriba (`ServiceBackdrop.astro`, 0 KB JS), indicadores `stats` (daisyUI), módulos Bento con Spotlight y `.scroll-stagger`, ondas topográficas (`TopoWaveBackdrop.astro`), FAQs en acordeón `collapse-plus`, CTA *Servicio Personalizado* y pill flotante **`‹ 01/06 ›`**.
  - [x] Portada índice `/servicios` modernizada con `TopoWaveBackdrop`, títulos en azul, Spotlight y botones limpios sin flecha `→`.
- [x] **Catálogo `/productos` y 7 fichas `/productos/[slug]`:**
  - [x] **Órbita Interactiva del Ecosistema (`EcosystemOrbit.astro`)** en el Hero de `/productos` con logo oficial `Logo-footer.png` / `Logo-footer-light.png` en el núcleo y los 7 productos orbitando en GPU (60 FPS).
  - [x] 7 productos con logos `.webp` y enlaces en vivo: **BrokLite**, **Azelion MiniSOC**, **Propuesta Glow**, **Sortigital**, **Lyrax**, **myBC** y **UmzugEstimator KI**.
  - [x] Fondo Parallax (`Protección Activa 01`) en `/productos` + emblema `ec-it-core.svg`, CTA limpio `Visitar {Producto}` y pill flotante `‹ 0X/07 ›` en cada ficha.
- [x] **Página `/nosotros`:**
  - [x] Hero con fondo interactivo **`CyberMeshBackground.tsx`** (60 FPS), botón primario azul **`Hablar con el Equipo`** y bloque `stats` (`+15 años`, `ISO 27001`, `Ecuador & LATAM`).
  - [x] 6 pilares *"¿Por qué elegir ECUADOR-IT?"* + **Tarjetas giratorias 3D del equipo (`TeamFlipCards.tsx`)** con acento tricolor 🇪🇨, protección anti-screenshot, rol **`CEH`** para Andrés Almeida y botones **LinkedIn** debajo de Andrés Almeida y Darwin Paz.
- [x] **Página `/contacto` y Backend SMTP (`/api/contact`):**
  - [x] Hero con **Mapa / Red de Señales desde Quito hacia Ecuador, LATAM y Europa (`QuitoSignalMap.tsx`)** en Canvas 2D (60 FPS).
  - [x] Formulario blindado (`04-el-critico`): solo 6 servicios + `Consulta general` en *Área de interés*, límite de **5000 caracteres**, validación doble, anti-CRLF, modal nativo `<dialog>` de Política de Privacidad, y botón **Escuchar** acotado al encabezado.
  - [x] Migrado de Resend a **SMTP propio (`nodemailer`)** con TLS (`mail.ecuador-it.com:587`, `info@ecuador-it.com`) y `.env` local excluido en `.gitignore`.
- [x] **Página `/privacidad`:**
  - [x] Modernizada con `CyberMeshBackground`, indicadores `stats`, 5 tarjetas numeradas, texto SMTP/TLS + Ecuador/LATAM y correo ofuscado.
- [x] **Demo en GitHub Pages + SEO/AEO:**
  - [x] Workflow `.github/workflows/deploy-pages.yml` + `scripts/prefix-gh-pages.mjs` + `public/og-preview.jpg` (1200×630 desde `showcase-exploded-3d.webp`).

---

## ⏳ Pendiente — 1. Últimos Detalles Antes del Paso a Producción
- [x] **Sección Tecnología (`/tecnologia/*`)**:
  - [x] `/tecnologia/brand-book` (PDF oficial integrado `2,73 MB`, los 5 colores exactos, historia/simbología del logo `ZOTA = 10` / Raymond Tomlinson, tipografías `SPARTAKUS` & `Decker / Negrita` y zona `1x`).
  - [x] `/tecnologia/descargar-logo` (2 variantes verticales oficiales: Fondo Oscuro y Fondo Claro).
- [x] **`/terminos-condiciones` y `/privacidad`**: Revisadas con `13-el-legislador` (Ecuador LOPDP & LATAM, sin parafernalia europea, diseño unificado).
- [x] **Limpieza final de `Portafolio`**: Eliminados `src/pages/portafolio.astro` y `src/data/portfolio.json` para no diluir el sitemap.
- [x] **Auditoría & Optimización SEO / AEO / GEO (`10-el-seo` + `10b-el-geo-seo`)**: Schemas `ProfessionalService`, `WebSite`, `AboutPage` + `Person` (E-E-A-T con LinkedIn), `BreadcrumbList`, `ContactPage` y `robots.txt` explícito para crawlers IA apuntando a `https://www.ecuador-it.com/`.
- [x] **Asistente IA (`ChatWidget.tsx` + `/api/chat`)**: Diseño pulido estilo ArteQ-IT sin barra de botones, soporte dual **Gemini (`gemini-3.5-flash-lite`) y Groq**, respuesta automática en el idioma del usuario (ES/EN/DE), blindaje anti Prompt-Injection / Jailbreak y sincronización automática con `products.json`.
- [x] **Documentación completa (`07-el-narrador`)**: `README.md`, `Project.md`, `PROYECTO_ECUADOR_IT_V2.md`, `MANUAL.md`, `AGENTS.md` y `public/llms-full.txt` 100 % sincronizados.
- [x] **Redes sociales en `src/data/site.json`**: Confirmadas y actualizadas las 4 oficiales (LinkedIn, Facebook, Instagram y YouTube con icono SVG local).

---

## ✅ Listo para Subir — Paquete de Producción Hostinger (PHP)
- [x] **Paquete Hostinger PHP (`public_html/`) creado y verificado (`npm.cmd run build:hostinger`):**
  - [x] `public/.htaccess`: 6 Security Headers (Grado A/A+ con soporte para visor PDF local), forzado HTTPS a `https://www.ecuador-it.com/`, reescritura `/api/contact` → `contact.php` y `/api/chat` → `chat.php`, compresión Gzip, caché de activos y todas las redirecciones `301` del WordPress antiguo.
  - [x] `public/api/contact.php`: cliente SMTP STARTTLS nativo (0 dependencias Composer) hacia `mail.ecuador-it.com:587` con Rate Limit, Honeypot, anti-CRLF y lectura de secretos fuera de `public_html/`.
  - [x] `public/api/chat.php`: endpoint PHP nativo (`cURL`) para **Gemini (`gemini-3.5-flash-lite`)** / Groq con idioma automático (ES/EN/DE), blindaje anti Prompt-Injection y fallback local.
  - [x] `hostinger-secrets.example.php`: plantilla limpia (sin contraseñas) para colocar un nivel arriba de `public_html/` como `.ecuador-it-secrets.php` (`chmod 600`).
  - [x] `astro.config.mjs` + `scripts/build-hostinger.mjs` + script `harden:hostinger` (`37-el-anti-ingeniero-inverso` / `bla-agents`) con `sourcemap: false` y `drop: ['console', 'debugger']`.
- [x] **QA Final (`04-el-critico`)**: Aprobado `9.7/10` (`astro check` 0 errores, 0 secretos filtrados, 0 escrituras Zero-Storage).

---

## ⏳ Solo Queda Subir a Hostinger (Acciones en hPanel)
- [ ] **Backup completo del WordPress antiguo** (archivos + base de datos) en Hostinger antes de reemplazar `public_html/`.
- [ ] *(Opcional)* Ejecutar `npm.cmd run harden:hostinger` (`37-el-anti-ingeniero-inverso`) tras `npm.cmd run build:hostinger` si se desea ofuscación BLA adicional en `dist/_astro/*.js`.
- [ ] **Subir `.ecuador-it-secrets.php`** (con `SMTP_PASSWORD` real y opcional `GEMINI_API_KEY`) un nivel arriba de `public_html/` con permisos `600`.
- [ ] **Subir el contenido de `dist/` dentro de `public_html/`** y verificar en vivo: formulario (`info@ecuador-it.com`), chatbot IA, `301`, SSL y Security Headers A+ en `https://www.ecuador-it.com/`.
