# 📋 TODO — ECUADOR-IT v2 (`ecuador-it.com`)

*Última Actualización: 2026-12-23*

> **Estado General:** **Landing Page (`/`)**, **Catálogo + 7 fichas de Productos (`/productos/*`)** y **Nosotros (`/nosotros`)** completados y pulidos en Modo Claro, Modo Oscuro y Móvil. Siguiente bloque al retomar: revisión y pulido de `/portafolio`, `/servicios/*`, `/tecnologia/*`, `/contacto` y despliegue final.

---

## ✅ Completado — Arquitectura, Landing Page, Productos y Nosotros
- [x] Planificación arquitectónica y de negocio (`Project.md`, `PROYECTO_ECUADOR_IT_V2.md`) — 100 % en español, web informativa sin pagos ni newsletter.
- [x] Design System dual Claro/Oscuro (`tokens.json` 36/36 WCAG AA/AAA + `Branding.md`) + **daisyUI v5** mapeado a temas `dark`/`light` sin colisión de variables (`--ec-*`).
- [x] Inicialización de **Astro 5 (`output: 'static'`) + React 19 + Tailwind CSS v4 + `@fontsource/figtree`** (*self-hosted*) + Dev Toolbar desactivada en local.
- [x] Capa de datos editable validada con Zod (`src/data/*.json` + `src/schemas/content.ts`) con trayectoria actualizada a **+15 años**.
- [x] **Landing Page (`/`):**
  - [x] Hero 3D interactivo con **5 escenas WebGL Parallax** (incluyendo nueva escena `05 · Soporte Técnico` y botón `"Hablar con un Especialista"`), optimizado para móvil con indicadores minimalistas.
  - [x] Banda de declaración con efecto **máquina de escribir (0 CLS)** orientada a empresas, PYMES, emprendedores y particulares.
  - [x] **Bento Grid equilibrado de 12 columnas** para los 6 servicios: iconos SVG vectoriales, mini terminales `mockup-code` en tarjetas `01` y `05`, Spotlight interactivo y `.scroll-stagger` global en `BaseLayout.astro`.
  - [x] Bloque *"Evaluamos sus necesidades"* con **`timeline` vertical de daisyUI** (títulos en azul corporativo) + **video corporativo `ecuador-it-video.webm`** con `poster` y reproducción lazy por `IntersectionObserver`.
  - [x] Sección **Productos desarrollados por ECUADOR-IT** (`ECUADOR-IT` en azul, subtítulo general) con los 3 destacados (**BrokLite**, **Azelion MiniSOC**, **Propuesta Glow**), mockups daisyUI y logos oficiales `.webp`.
  - [x] **Footer oficial:** logotipos originales adaptados a Claro/Oscuro, emblema vectorial `ec-it-core.svg` (`14 KB`), 3 destacados con logos reales (**myBC**, **Azelion MiniSOC**, **UmzugEstimator KI**), WhatsApp directo, mapa con clic explícito y copyright automático.
- [x] **Catálogo `/productos` y 7 fichas `/productos/[slug]`:**
  - [x] Eliminado `Ecuavoley 1.0 App` y reemplazado `my VK` por `myBC` (redirecciones `301` actualizadas en `vercel.json`).
  - [x] 7 productos con logos `.webp` optimizados y enlaces en vivo: **BrokLite** (`sys-nova.com/broklite/`), **Azelion MiniSOC** (`soc.ecuador-it.com`), **Propuesta Glow** (`propuestaglow.com`), **Sortigital** (`sortigital.ecuador-it.com`), **Lyrax** (`lyrax.ecuador-it.com`), **myBC** (`mybc.bio`) y **UmzugEstimator KI** (`umzug-estimator.app/es`).
  - [x] Fondo Parallax (`Protección Activa 01`) en `/productos` con tarjetas *glassmorphism*, Spotlight y `.scroll-stagger`.
  - [x] Emblema `ec-it-core.svg`, botón limpio `Visitar {Producto}` y **pill flotante inferior centrado `‹ 0X/07 ›`** en todas las fichas `/productos/[slug]`.
- [x] **Página `/nosotros`:**
  - [x] Hero con fondo interactivo **`CyberMeshBackground.tsx`** (60 FPS, optimizado PC/móvil, pausa fuera de viewport) y bloque **`stats`** (`+15 años`, `ISO 27001`, `Ecuador & LATAM`).
  - [x] 6 pilares *"¿Por qué elegir ECUADOR-IT?"* con SVG vectoriales, Spotlight y `.scroll-stagger`.
  - [x] **Tarjetas giratorias 3D del equipo (`TeamFlipCards.tsx`)** con acento tricolor 🇪🇨 (Andrés Almeida — Ámbar, Darwin Paz — Azul, César Andaluz — Rojo), fotografías reales optimizadas `.webp` (`24–26 KB`) y **protección anti-screenshot**.
  - [x] Bloques finales de Manual de Marca y Servicio Personalizado.
- [x] SEO/AEO y Seguridad base: `robots.txt`, `humans.txt`, `.well-known/security.txt`, `llms.txt`, `llms-full.txt`, `og-preview.jpg`, `vercel.json` (Headers A+ y 301s), `/api/contact` (Resend) y `/api/chat`.

---

## ⏳ Pendiente — 1. Revisión Página por Página (Diseño + Datos Reales)
- [ ] **`/portafolio`**: Pulir diseño visual con `.scroll-stagger`, Spotlight, filtros por categoría y verificar enlaces/capturas de proyectos.
- [ ] **`/servicios` y las 6 fichas `/servicios/[slug]`**: Pulir diseño visual, animaciones `.scroll-stagger`, acordeón `collapse` de daisyUI en FAQs y revisar copy/entregables reales:
  - [ ] `/servicios/seguridad-informatica`
  - [ ] `/servicios/soporte-a-servidores`
  - [ ] `/servicios/soporte-tecnico`
  - [ ] `/servicios/hosting-disenio-web`
  - [ ] `/servicios/desarrollo-de-sistemas`
  - [ ] `/servicios/disenio-grafico`
- [ ] **Sección Tecnología (`/tecnologia/*`)**:
  - [ ] `/tecnologia/brand-book` (pulir presentación visual del manual de marca).
  - [ ] `/tecnologia/catalogo` (revisar contenido y diseño comercial).
  - [ ] `/tecnologia/descargar-logo` (validar descargas y vistas previas finales).
- [ ] **`/contacto`**: Pulir detalles visuales, verificar enlaces reales de redes sociales en `src/data/site.json` y probar envío real con Resend.
- [ ] **`/terminos-condiciones` y `/privacidad`**: Revisión final de textos legales con datos exactos de titularidad.

---

## ⏳ Pendiente — 2. Integraciones Finales, QA y Despliegue
- [ ] Configurar variables de entorno reales en `.env` local y en Vercel (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `GROQ_API_KEY`).
- [ ] Probar en vivo el envío real de correos en `/api/contact` (Resend) y respuestas LLM en `/api/chat`.
- [ ] Revisión QA completa (`astro check && astro build`, `sweep.py`, `contrast.py`) en móvil real y escritorio (Modo Claro y Oscuro).
- [ ] Inicializar repositorio Git limpio, desplegar en Vercel y verificar redirecciones `301` + Security Headers A+ en producción.
