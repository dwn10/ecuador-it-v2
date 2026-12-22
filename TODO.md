# 📋 TODO — ECUADOR-IT v2 (`ecuador-it.com`)

*Última Actualización: 2026-12-22*

> **Estado General:** Base técnica y arquitectura completadas; **Landing Page al ~70 %** (falta pulido fino de UI/animaciones y luego revisión página por página con datos definitivos y diseño propio en cada vista interna).

---

## ✅ Fase 1 & 2 — Arquitectura, Base Técnica y Core UI (Completado)
- [x] Planificación arquitectónica y de negocio (`Project.md`, `PROYECTO_ECUADOR_IT_V2.md`) — 100 % en español, web informativa sin pagos ni newsletter.
- [x] Design System dual Claro/Oscuro (`tokens.json` validado 36/36 WCAG AA/AAA + `Branding.md`).
- [x] Inicialización de **Astro 5 (`output: 'static'`) + React 19 + Tailwind CSS v4 + `@fontsource/figtree`** (*self-hosted*).
- [x] Capa de datos editable validada con Zod (`src/data/*.json` + `src/schemas/content.ts`).
- [x] Integración de logotipos originales (`Logo-header.png`, `Logo-footer.png`, variantes Claro/Oscuro y suite completa de favicons desde `EC-IT-favicon.png`).
- [x] Hero 3D interactivo con **5 escenas WebGL Parallax (60 FPS, sin EXIF/C2PA, Depth Maps locales)** y nuevo escudo 3D de cristal en bloque central.
- [x] Bento Grid equilibrado de 12 columnas para los 6 servicios (sin tarjetas huérfanas).
- [x] Navegación y UX base: Mega-Menú (`SERVICIOS` y `TECNOLOGÍA`) con puente hover sin cierre accidental, botón azul `CONTACTO`, `ThemeToggle` Zero-Storage, `ReadAloudButton` siempre flotante, `ScrollToTop`, `SeasonalSnow` (diciembre) y `ChatWidget` visible al llegar al Footer.
- [x] Endpoints serverless base (`/api/contact` con **Resend** + Honeypot + Rate Limit `429` y `/api/chat` con Groq + fallback local).
- [x] Paquete SEO/AEO inicial (`robots.txt`, `humans.txt`, `.well-known/security.txt`, `llms.txt`, `llms-full.txt`, `og-preview.jpg`, `vercel.json` con Security Headers Grado A+ y redirecciones `301`).
- [x] Copy ajustado a enfoque **Ecuador, LATAM y estándares internacionales** (sin menciones visibles innecesarias a normativa europea).

---

## ⏳ Pendiente — 1. Pulido UI de la Landing Page (`/` · 30 % restante)
- [ ] Refinar detalles visuales, espaciados, contrastes y microinteracciones en Modo Claro y Modo Oscuro de la Landing Page.
- [ ] Revisar tipografía, jerarquía visual y transiciones entre secciones (Hero, Bento de Servicios, Bloque Escudo 3D, Productos Propios, CTA y Footer).
- [ ] Integrar los logotipos/gráficos reales de los 3 productos propios (**BrokLite**, **Ecuavoley 1.0 App**, **my VK**) en las tarjetas de la Landing y en el Footer.
- [ ] Verificar enlaces reales de redes sociales en `src/data/site.json` (LinkedIn, Facebook, Instagram, X).

---

## ⏳ Pendiente — 2. Revisión Página por Página (Diseño + Datos Reales)
- [ ] **`/nosotros`**: Revisar textos definitivos de empresa, misión/visión, fotos o perfiles del equipo (Andrés Almeida, Darwin Paz, César Andaluz) y diseño visual.
- [ ] **`/portafolio`**: Agregar capturas reales, enlaces verificados y mejorar el diseño de tarjetas/filtros por categoría.
- [ ] **`/servicios` y las 6 fichas `/servicios/[slug]`**: Revisar y enriquecer el copy real, entregables, FAQs y diseño de cada especialidad:
  - [ ] `/servicios/seguridad-informatica`
  - [ ] `/servicios/soporte-a-servidores`
  - [ ] `/servicios/soporte-tecnico`
  - [ ] `/servicios/hosting-disenio-web`
  - [ ] `/servicios/desarrollo-de-sistemas`
  - [ ] `/servicios/disenio-grafico`
- [ ] **`/productos` y las 3 fichas `/productos/[slug]`**: Enriquecer con imágenes/capturas reales, beneficios y CTAs propios:
  - [ ] `/productos/brok-lite`
  - [ ] `/productos/ecuavoley-app`
  - [ ] `/productos/my-vk`
- [ ] **Sección Tecnología (`/tecnologia/*`)**:
  - [ ] `/tecnologia/brand-book` (pulir presentación visual del manual de marca).
  - [ ] `/tecnologia/catalogo` (revisar contenido y diseño comercial).
  - [ ] `/tecnologia/descargar-logo` (validar aceptación de uso y vistas previas finales).
- [ ] **`/contacto`**: Revisar textos, mapa interactivo y probar envío real con Resend.
- [ ] **`/terminos-condiciones` y `/privacidad`**: Revisión final de textos legales con datos exactos de titularidad.

---

## ⏳ Pendiente — 3. Integraciones Finales, QA y Despliegue
- [ ] Configurar variables de entorno reales en `.env` local y en Vercel (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `GROQ_API_KEY`).
- [ ] Probar en vivo el envío real de correos en `/api/contact` (Resend) y respuestas LLM en `/api/chat`.
- [ ] Revisión QA completa en móvil real (iPhone/Android) y escritorio (Modo Claro y Oscuro).
- [ ] Inicializar repositorio Git limpio, desplegar en Vercel y verificar redirecciones `301` + Security Headers A+ en producción.
