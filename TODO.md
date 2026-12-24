# 📋 TODO — ECUADOR-IT v2 (`ecuador-it.com`)

*Última Actualización: 2026-12-24*

> **Estado General:** **Landing Page (`/`)**, **Productos (`/productos/*` + Órbita interactiva)**, **Nosotros (`/nosotros`)**, **Contacto (`/contacto` + SMTP propio + Red de señales desde Quito)**, **Política de Privacidad (`/privacidad`)** y **Demo en GitHub Pages (`dwn10.github.io/ecuador-it-v2/`)** completados y verificados (`astro check`: 0 errores). Siguiente bloque: pulido de `/servicios/*`, `/tecnologia/*` (`brand-book` y `descargar-logo`), `/terminos-condiciones` y despliegue final en **Vercel (`www.ecuador-it.com`)**.

---

## ✅ Completado — Arquitectura, Demo GitHub Pages y Páginas Pulidas
- [x] Planificación arquitectónica y de negocio (`Project.md`, `PROYECTO_ECUADOR_IT_V2.md`) — 100 % en español, web informativa sin pagos ni newsletter.
- [x] Design System dual Claro/Oscuro (`tokens.json` 36/36 WCAG AA/AAA + `Branding.md`) + **daisyUI v5** mapeado a temas `dark`/`light` sin colisión de variables (`--ec-*`).
- [x] Inicialización de **Astro 5 (`output: 'static'`) + React 19 + Tailwind CSS v4 + `@fontsource/figtree`** (*self-hosted*) + Dev Toolbar desactivada en local.
- [x] Capa de datos editable validada con Zod (`src/data/*.json` + `src/schemas/content.ts`) con trayectoria actualizada a **+15 años** y correo oficial **`info@ecuador-it.com`**.
- [x] **Navegación & Componentes Globales:**
  - [x] Menú unificado en PC y móvil (`INICIO`, `NOSOTROS`, `SERVICIOS ▾`, `PRODUCTOS`, `TECNOLOGÍA ▾`, `CONTACTO`); eliminados `Portafolio` del menú móvil y `Catálogo` de `Tecnología` (`src/pages/tecnologia/catalogo.astro` eliminado).
  - [x] **`ReadAloudButton.tsx` optimizado para móviles** (Android Chrome / iOS Safari): lectura en bloques secuenciales (~200 caracteres), pausa/reanudar fiable, filtro de `<dialog>` y soporte `data-no-read`.
  - [x] **Ofuscación de correo anti-bots (`ObfuscatedEmail.astro`)**: visualmente `info@ecuador-it.com`, al copiar se distorsiona como `moc(tod)ti-rodauce(ta)ofni`, y al hacer clic decodifica `mailto:` dinámicamente.
  - [x] **Footer oficial:** logotipos duales Claro/Oscuro, emblema vectorial `ec-it-core.svg`, 3 destacados con logos reales (**myBC**, **Azelion MiniSOC**, **UmzugEstimator KI**), iconos SVG locales para redes sociales (LinkedIn enlazado a Andrés Almeida, Facebook, Instagram, X; 100 % DSGVO/TDDDG), WhatsApp directo, mapa con clic explícito y enlace **`Política de Privacidad`**.
- [x] **Landing Page (`/`):**
  - [x] Hero 3D interactivo con **5 escenas WebGL Parallax** (incluyendo copy depurado en pilar `02 · Soporte a Servidores GNU/Linux y Windows`), optimizado para móvil.
  - [x] Banda de declaración con efecto **máquina de escribir (0 CLS)** orientada a empresas, PYMES, emprendedores y particulares.
  - [x] **Bento Grid de 12 columnas** para los 6 servicios con Spotlight y `.scroll-stagger`.
  - [x] **`timeline` vertical de daisyUI** + video corporativo `ecuador-it-video.webm` con reproducción lazy.
  - [x] Destacados (**BrokLite**, **Azelion MiniSOC**, **Propuesta Glow**) con mockups daisyUI y logos `.webp`.
- [x] **Catálogo `/productos` y 7 fichas `/productos/[slug]`:**
  - [x] **Órbita Interactiva del Ecosistema (`EcosystemOrbit.astro`)** en el Hero de `/productos` con logo oficial `Logo-footer.png` / `Logo-footer-light.png` en el núcleo y los 7 productos orbitando en GPU (60 FPS).
  - [x] 7 productos con logos `.webp` y enlaces en vivo: **BrokLite**, **Azelion MiniSOC**, **Propuesta Glow**, **Sortigital**, **Lyrax**, **myBC** y **UmzugEstimator KI**.
  - [x] Fondo Parallax (`Protección Activa 01`) en `/productos` + emblema `ec-it-core.svg`, CTA limpio `Visitar {Producto}` y pill flotante `‹ 0X/07 ›` en cada ficha.
- [x] **Página `/nosotros`:**
  - [x] Hero con fondo interactivo **`CyberMeshBackground.tsx`** (60 FPS), botón primario azul **`Hablar con el Equipo`** (eliminado `Ver Portafolio de Proyectos`) y bloque `stats` (`+15 años`, `ISO 27001`, `Ecuador & LATAM`).
  - [x] 6 pilares *"¿Por qué elegir ECUADOR-IT?"* con SVG vectoriales, Spotlight y `.scroll-stagger`.
  - [x] **Tarjetas giratorias 3D del equipo (`TeamFlipCards.tsx`)** con acento tricolor 🇪🇨, fotografías reales `.webp`, protección anti-screenshot, rol **`CEH`** para Andrés Almeida y botones **LinkedIn** debajo de Andrés Almeida y Darwin Paz.
- [x] **Página `/contacto` y Backend SMTP (`/api/contact`):**
  - [x] Hero con **Mapa / Red de Señales desde Quito hacia Ecuador, LATAM y Europa (`QuitoSignalMap.tsx`)** en Canvas 2D (60 FPS).
  - [x] Formulario blindado (`04-el-critico`): solo 6 servicios + `Consulta general` en *Área de interés*, límite de **5000 caracteres** con contador en vivo, validación doble (cliente + Zod servidor), protección anti-CRLF, lista blanca de orígenes, Rate Limiting y Honeypot.
  - [x] **Modal nativo `<dialog>` de Política de Privacidad** dentro del formulario (mantiene los datos intactos con 0 `localStorage` y botón `He leído y aceptar`).
  - [x] Botón **Escuchar** en `/contacto` acotado únicamente al encabezado principal (`data-no-read` en formulario y canales).
  - [x] Migrado de Resend a **SMTP propio (`nodemailer`)** con TLS (`mail.ecuador-it.com:587`, `info@ecuador-it.com`) y `.env` local excluido en `.gitignore`.
- [x] **Página `/privacidad`:**
  - [x] Modernizada con `CyberMeshBackground`, indicadores `stats` (`0 Cookies`, `HTTPS + TLS`, `LOPDP`), 5 tarjetas numeradas, texto adaptado a SMTP/TLS + Ecuador/LATAM y correo ofuscado.
- [x] **Demo en GitHub Pages + SEO/AEO:**
  - [x] Workflow `.github/workflows/deploy-pages.yml` + `scripts/prefix-gh-pages.mjs` + `astro.config.mjs` dual (GitHub Pages en demo, `https://www.ecuador-it.com/` por defecto para Vercel).
  - [x] Tarjeta Open Graph `public/og-preview.jpg` (1200×630 desde `showcase-exploded-3d.webp`) con URL dinámica por entorno.

---

## ⏳ Pendiente — 1. Revisión Página por Página (Diseño + Datos Reales)
- [ ] **`/servicios` y las 6 fichas `/servicios/[slug]`**: Pulir diseño visual, animaciones `.scroll-stagger`, acordeón `collapse` de daisyUI en FAQs y revisar copy/entregables reales:
  - [ ] `/servicios/seguridad-informatica`
  - [ ] `/servicios/soporte-a-servidores`
  - [ ] `/servicios/soporte-tecnico`
  - [ ] `/servicios/hosting-disenio-web`
  - [ ] `/servicios/desarrollo-de-sistemas`
  - [ ] `/servicios/disenio-grafico`
- [ ] **Sección Tecnología (`/tecnologia/*`)**:
  - [ ] `/tecnologia/brand-book` (pulir presentación visual del manual de marca).
  - [ ] `/tecnologia/descargar-logo` (validar descargas y vistas previas finales).
- [ ] **`/terminos-condiciones`**: Pulir diseño (a juego con `/privacidad`) y validar datos finales de titularidad.
- [ ] **Limpieza final de `Portafolio`**: Decidir si se elimina definitivamente `src/pages/portafolio.astro` y los enlaces residuales en footer / slide 03 del Hero.
- [ ] **Redes sociales en `src/data/site.json`**: Confirmar URLs definitivas de Facebook, Instagram y X (LinkedIn ya actualizado).

---

## ⏳ Pendiente — 2. Pruebas Finales, QA y Despliegue a Producción (Vercel)
- [ ] Probar envío real de correo SMTP desde `localhost:4321/contacto` (reiniciando `astro dev` para cargar `.env` + `nodemailer`).
- [ ] Configurar variables de entorno en **Vercel** (`EMAIL_DELIVERY_MODE`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_USE_TLS`, `SMTP_FROM_EMAIL`, `SMTP_FROM_NAME`, `CONTACT_TO_EMAIL` y `GROQ_API_KEY` para `/api/chat`).
- [ ] Probar en producción (`/api/contact` SMTP y `/api/chat` IA) y verificar redirecciones `301` + Security Headers A+ en `https://www.ecuador-it.com/`.
- [ ] Revisión QA final (`astro check && astro build`, `sweep.py`, `contrast.py`) en móvil real y escritorio (Modo Claro y Oscuro).
