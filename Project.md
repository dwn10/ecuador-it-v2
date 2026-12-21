# 🏗️ Plano Arquitectónico Oficial (`Project.md`) — ECUADOR-IT v2

> **Generado por:** `01-el-arquitecto`  
> **Fecha:** 2026-12-21  
> **Dominio objetivo:** `https://www.ecuador-it.com/`  
> **Referencia de negocio y migración:** `PROYECTO_ECUADOR_IT_V2.md` y `migracion_wp/`

---

## 1. Stack Tecnológico Justificado

| Capa | Tecnología | Justificación Técnica y de Negocio |
|---|---|---|
| **Framework Frontend** | **Astro 5** (`output: 'static'`) + islas de **React 19** (TypeScript) | Generación estática (SSG) con **0 KB de JS innecesario** por defecto → Core Web Vitals 95–100/100, SEO/AEO inmediato, React solo donde hace falta interactividad y `prerender = false` únicamente en los 2 endpoints `/api/*`. |
| **Estilos & Design System** | **Tailwind CSS v4** + tokens CSS (`oklch`) | Desarrollo ágil Mobile-First, consistencia visual estilo **Palo Alto Networks** con identidad azul corporativo **ECUADOR-IT**, fácil de mantener por cualquier diseñador o dev. |
| **Capa de Datos Editables** | **JSON/Markdown tipado (`src/data/` + Astro Content Collections)** *(escalable a Keystatic / Storyblok)* | Cero coste de base de datos, versionado en Git, validación estricta con **Zod** en build-time; otros diseñadores/devs editan textos, servicios, portafolio y productos sin tocar código de componentes. |
| **Backend Ligero (Contacto & Chat)** | **Vercel Serverless Functions** (`/api/contact`, `/api/chat`) *(o Cloudflare Pages Functions)* | Envío de consultas vía **Resend** y respuestas del Chatbot IA con validación Zod, Honeypot anti-spam y Rate Limiting sin mantener servidores 24/7. |
| **Hosting & Edge CDN** | **Vercel** *(staging/prod)* · **100 % portable a Cloudflare Pages** | Despliegue CI/CD automático desde GitHub, SSL/TLS automático, redirecciones `301` nativas en `vercel.json` (y `_redirects` para Cloudflare). |

---

## 2. Estructura de Directorios Planificada

```text
ecuador-it-v2/
├── .env.example                    # Plantilla de secretos vacía (RESEND_API_KEY, clave LLM para /api/chat)
├── .gitignore                      # Exclusión estricta (.env*, node_modules, dist, .vercel, migracion_wp, referencia_paloalto)
├── .vercelignore                   # Excluir migracion_wp/, referencia_paloalto/ y borradores del despliegue
├── astro.config.mjs                # Astro 5 (output: 'static') + React + Tailwind v4 + Sitemap
├── vercel.json                     # Security Headers HTTP (Grado A+) + Redirecciones 301 SEO depuradas (sin / ni basura WP)
├── package.json
├── public/
│   ├── .well-known/
│   │   └── security.txt            # Contacto de divulgación responsable (RFC 9116)
│   ├── robots.txt                  # Directivas para buscadores y crawlers de IA
│   ├── humans.txt                  # Créditos de ingeniería (ECUADOR-IT)
│   ├── llms.txt                    # Resumen estructurado AEO/GEO para LLMs
│   ├── llms-full.txt               # Contexto completo de servicios y productos para IAs
│   ├── favicon.ico
│   └── images/                     # Activos optimizados (.webp / .svg) de ECUADOR-IT
├── src/
│   ├── data/                       # ⭐ CAPA 100 % EDITABLE (validada con Zod; fuente única para Header, Body y Footer)
│   │   ├── site.json               # Datos globales: teléfono, correo, dirección, redes sociales (sin pagos; web informativa)
│   │   ├── navigation.json         # Header, Mega-menú (6 servicios), Tecnología (3 ítems) y columnas del Footer
│   │   ├── hero.json               # 5 pilares del carrusel principal
│   │   ├── services.json           # Detalle de servicios (Seguridad, Servidores, Web, Sistemas, Soporte, Diseño)
│   │   ├── products.json           # BrokLite, Ecuavoley 1.0 App, my VK (con ficha completa para /productos/[slug])
│   │   └── portfolio.json          # Casos de éxito y clientes (migrados y depurados)
│   ├── schemas/                    # Esquemas Zod para validar los JSON editables
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML semántico, SEO/OG/JSON-LD, Header, Footer, WhatsApp FAB
│   ├── components/
│   │   ├── Header.astro            # Barra superior + Mega-menú accesible + ThemeToggle (Claro/Oscuro)
│   │   ├── ThemeToggle.tsx         # Isla React Modo Claro/Oscuro (02c-el-dark-hell, anti-FOUC + View Transitions)
│   │   ├── ReadAloudButton.tsx     # Isla React Lectura en Voz Alta TTS de la landing (07b-el-alta-voz, estilo ArteQ-IT)
│   │   ├── SeasonalSnow.tsx        # Isla React Nieve de alto rendimiento (Canvas 2D, solo 1-31 dic, prefers-reduced-motion)
│   │   ├── MegaMenu.tsx            # Isla React interactiva (teclado + hover + móvil)
│   │   ├── HeroCarousel.tsx        # Isla React de los 5 pilares (con pausa y swipe)
│   │   ├── ChatWidget.tsx          # Isla React Chatbot IA estilo ArteQ-IT + acceso rápido WhatsApp
│   │   ├── ContactForm.tsx         # Formulario seguro (Honeypot + validación + estados)
│   │   └── Footer.astro            # 4 columnas + 3 productos + redes sociales + mapa DSGVO + año automático
│   ├── pages/
│   │   ├── index.astro             # Inicio (Hero 5 pilares + Servicios + Productos + CTA)
│   │   ├── nosotros.astro          # Empresa, Misión, Equipo/Darwin Paz
│   │   ├── portafolio.astro        # Portafolio depurado
│   │   ├── servicios/
│   │   │   ├── index.astro         # Vista general de los 6 servicios
│   │   │   └── [slug].astro        # Página dedicada por servicio (SEO individual)
│   │   ├── productos/
│   │   │   ├── index.astro         # Vista general de productos propios (BrokLite, Ecuavoley 1.0 App, my VK)
│   │   │   └── [slug].astro        # Página dedicada por producto (/productos/brok-lite, /productos/ecuavoley-app, /productos/my-vk)
│   │   ├── tecnologia/
│   │   │   ├── brand-book.astro    # Brand Book
│   │   │   ├── catalogo.astro      # Catálogo de servicios
│   │   │   └── descargar-logo.astro# Descarga de variantes del logo
│   │   ├── contacto.astro          # Contacto directo + teléfono + ubicación DSGVO
│   │   ├── terminos-condiciones.astro # Aviso Legal / Términos (migrado y actualizado)
│   │   ├── privacidad.astro        # Privacy Policy (DSGVO / LOPDP Ecuador)
│   │   └── api/                    # Endpoints Serverless (export const prerender = false)
│   │       ├── contact.ts          # Envío de consultas vía Resend (Zod + Rate Limit + Honeypot)
│   │       └── chat.ts             # Chatbot IA estilo ArteQ-IT (Rate Limit + contexto ECUADOR-IT)
│   └── styles/
│       └── global.css              # Tokens oklch, tipografía fluida y animaciones scroll-driven
└── migracion_wp/                   # Respaldo local de WordPress (excluido de build/deploy)
```

---

## 3. Modelo de Datos e Integridad (ERD)

Aunque el sitio es SSG sin base de datos transaccional pesada, el contenido editable sigue un modelo relacional estricto validado en compilación con **Zod**:

```mermaid
erDiagram
    SITE_CONFIG ||--o{ NAV_ITEM : "expone"
    SITE_CONFIG ||--o{ HERO_SLIDE : "presenta"
    SERVICE_CATEGORY ||--o{ SERVICE : "agrupa"
    SERVICE ||--o{ FAQ_ITEM : "responde"
    PRODUCT ||--o{ MEDIA_ASSET : "ilustra"
    PORTFOLIO_ITEM }o--|| SERVICE_CATEGORY : "pertenece_a"
    CONTACT_SUBMISSION {
        string id PK
        string name
        string email
        string phone
        string service_slug
        string message
        string ip_hash
        datetime created_at
    }
    SERVICE {
        string slug PK
        string title
        string short_desc
        string[] highlights
        string seo_title
        string seo_description
        string icon
    }
    PRODUCT {
        string slug PK
        string name
        string tagline
        string url
        string image_path
    }
```

---

## 4. Flujos de Usuario e Integración de Sistemas

### Core Loop de Conversión
1. Visitante llega desde Google / IA (`llms.txt`) → aterriza en `/` o `/servicios/<slug>` con carga `< 1s`.
2. Explora los 5 pilares del Hero o abre el **Mega-Menú `SERVICIOS`** → consulta detalles técnicos (Seguridad Informática, ISO-27001, Servidores, Desarrollo, Web, Soporte).
3. Convierte por 2 vías sin fricción: **WhatsApp directo (`+593 995 284 856`)** o **Formulario `/contacto`**.

```mermaid
sequenceDiagram
    actor U as Usuario / Cliente
    participant CDN as Edge CDN (Vercel / Cloudflare)
    participant ASTRO as Sitio Estático Astro (HTML/CSS/JS)
    participant API as /api/contact (Serverless)
    participant MAIL as Resend API

    U->>CDN: GET / o /servicios/seguridad-informatica
    CDN->>U: HTML pre-renderizado + Headers Seguridad A+ (<100ms)
    U->>ASTRO: Completa formulario /contacto
    ASTRO->>API: POST /api/contact (JSON + campo Honeypot vacío)
    API->>API: Verifica Rate Limit (IP) + Honeypot + Esquema Zod
    alt Inválido / Bot / Exceso de tasa
        API-->>ASTRO: 400 / 429 (sin revelar detalles internos)
    else Válido
        API->>MAIL: Envía notificación a ecuador@ecuador-it.com
        MAIL-->>API: 200 OK
        API-->>ASTRO: 200 OK (confirmación en pantalla)
    end
```

---

## 5. Cumplimiento Normativo y Seguridad por Diseño (DSGVO / § 25 TDDDG / LOPDP)

- **Zero-Storage por Defecto (§ 25 TDDDG / CCM19):**
  - Cero cookies de rastreo, cero Google Analytics invasivo y **cero iframe automático de Google Maps** (el mapa del footer muestra una tarjeta estática local con botón *"Ver en Google Maps"* que solo carga Google tras clic explícito del usuario).
  - **Sin newsletter** (excluido por requerimiento: elimina necesidad de flujo Double Opt-In).
- **Security Headers HTTP (Grado A/A+ en `vercel.json`):**
  - `Strict-Transport-Security`, `Content-Security-Policy` estricta, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- **Estrategia de Rate Limiting:**
  - Capa de red: Protección DDoS automática del Edge (Vercel Firewall / Cloudflare WAF).
  - Capa de aplicación (`/api/contact` y `/api/chat`): Ventana deslizante estricta por IP (máx. **5 envíos / 15 min** en `/api/contact` y **15 mensajes / 10 min** en `/api/chat`) + campo oculto **Honeypot** + sanitización contra XSS/Prompt Injection.
- **Modo Claro / Oscuro (`02c-el-dark-hell`):**
  - Detección anti-FOUC en `<head>` basada en `prefers-color-scheme`, transición fluida con **View Transitions API** y paleta semántica dual (Oscuro *Enterprise Cybersecurity* + Claro corporativo de alto contraste WCAG 2.2 AA).
- **Lectura en Voz Alta (`07b-el-alta-voz`, estilo `ArteQ-IT`):**
  - `ReadAloudButton.tsx` en la landing page usando Web Speech API nativa (100 % local/DSGVO, 0 peticiones externas) en español (`es`), filtrado estricto de iconos/emojis/ruido visual y controles Play/Pausa/Stop en Glassmorphism.
- **Efecto Estacional de Nieve (1 al 31 de diciembre · Alto Rendimiento):**
  - `SeasonalSnow.tsx`: se activa únicamente del **1 al 31 de diciembre** (0 % CPU el resto del año). Renderizado en un único `<canvas>` 2D (`pointer-events: none`) con 3 capas de profundidad/parallax adaptadas a Modo Claro y Oscuro, límite dinámico de partículas (`≤ 45` en PC, `≤ 18` en móvil), pausa automática en `document.hidden`, respeto estricto a `prefers-reduced-motion: reduce` y toggle discreto para pausar.
- **Chatbot IA (estilo `ArteQ-IT`) + WhatsApp + Redes Sociales:**
  - Widget flotante coordinado en esquina inferior derecha (Chatbot IA + acceso directo **WhatsApp `+593 995 284 856`** sin solaparse en móvil), aviso transparente de asistente IA (EU AI Act) y enlaces editables a **Redes Sociales** en `src/data/site.json` (`rel="noopener noreferrer"`).
  - Referencia de implementación reutilizable disponible en local: `C:\Users\Student\Documents\DEV\ArteQ-IT`.
- **Aislamiento de Datos Sensibles:**
  - Cero claves hardcodeadas. Toda credencial de correo (**Resend**: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`) y del proveedor IA para `/api/chat` (ej. `GROQ_API_KEY` / `GEMINI_API_KEY`, siguiendo el patrón de `ArteQ-IT`) vive únicamente en variables de entorno de Vercel/Cloudflare.
  - `.env.example` documentará las claves vacías; `.gitignore` y `.vercelignore` bloquearán `.env*`, `migracion_wp/` y `referencia_paloalto/`.

---

## 6. Sinergia SEO, AEO & Migración WordPress (`10-el-seo`)

- **Archivos obligatorios en `public/`:** `robots.txt` (permitiendo indexación de buscadores e IAs públicas), `sitemap.xml` (autogenerado por `@astrojs/sitemap`), `humans.txt`, `.well-known/security.txt`, `llms.txt` y `llms-full.txt`.
- **Datos Estructurados (JSON-LD):** `Organization` (ECUADOR-IT, Quito - Norte, `+593 995 284 856`), `ITService` por servicio y `FAQPage` en preguntas frecuentes.
- **Preservación de SEO (`301`):** Mapeo explícito en `vercel.json` tomando como insumo el inventario de `migracion_wp/redirects_301_template.json` hacia las nuevas rutas limpias (`/catalogo-de-servicios/` → `/tecnologia/catalogo`, `/ecuador-it-portafolio-2022/` → `/portafolio`, `/brok-lite/` → `/productos/brok-lite`, `/my-vk/` → `/productos/my-vk`, `/ecuavoley-app/` → `/productos/ecuavoley-app`, `/libro-de-marca/` → `/tecnologia/brand-book`, `/descargar-logo-2/` → `/tecnologia/descargar-logo`), excluyendo `/` y descartando las páginas basura/pruebas/WooCommerce (`/restaurante-test/`, `/carrito/`, `/tienda/`, etc.).

---

## 7. Diseño Responsive y Adaptable (Mobile-First)

- **Breakpoints:** Base `< 640px` (móvil 1 columna, menú hamburguesa accesible, botón WhatsApp sin tapar texto), `md (768px)` (tablet 2 columnas), `lg (1024px)` (mega-menú 2 columnas + grid 3 tarjetas), `xl/2xl (1280px–1536px)` (contenedor máximo `max-w-7xl` centrado para pantallas ultra-anchas).
- **Tipografía fluida:** Escala con `clamp()` para que los titulares del Hero nunca se corten en móviles pequeños.
- **Footer:** Año automático con `new Date().getFullYear()` → `Copyright © {año} ECUADOR-IT.COM - Todos los Derechos reservados.`

---

## 8. Gestión de Riesgos y Mitigaciones

| Riesgo | Impacto | Estrategia de Mitigación |
|---|---|---|
| **1. Pérdida de posicionamiento SEO al apagar WordPress** | Alto | Aplicar todas las redirecciones `301` de `migracion_wp/redirects_301_template.json` en `vercel.json` antes de cambiar DNS y corregir títulos duplicados. |
| **2. Uso comercial en Vercel Hobby (límite de términos)** | Medio | Mantener arquitectura **100 % SSG estándar** sin dependencias propietarias de Vercel para poder migrar a **Cloudflare Pages** (\$0 comercial) en menos de 5 minutos si se requiere. |
| **3. Spam/bots en el formulario `/contacto`** | Medio | Doble barrera sin CAPTCHAs molestos: campo **Honeypot** + validación **Zod** + **Rate Limiting** por IP en `/api/contact`. |
| **4. Bloqueo de edición por diseñadores no técnicos** | Medio | Separar todos los textos, servicios e imágenes en `src/data/*.json` con comentarios/esquema claro y listo para conectar **Keystatic** o **Storyblok** en Fase 2 sin rehacer el frontend. |

---

## 9. Orden de Ejecución Recomendado (Al Abrir el IDE en `ecuador-it-v2`)

1. **Fase 1 (Base & Design Tokens — `02a-el-disenador-ui`):** Inicializar Astro + Tailwind + React, configurar `global.css` (paleta Palo Alto + ECUADOR-IT) y archivos `src/data/*.json`.
2. **Fase 2 (Core Loop — `02b-el-constructor`):** Construir `BaseLayout`, `Header` + `MegaMenu`, `HeroCarousel` (5 pilares), secciones de Servicios/Productos y `Footer` oficial.
3. **Fase 3 (Páginas & Migración):** Poblar `/nosotros`, `/portafolio`, `/servicios/[slug]`, `/productos`, `/productos/[slug]`, `/tecnologia/*`, `/contacto`, `/terminos-condiciones` y `/privacidad` con los datos reales de `migracion_wp/`.
4. **Fase 4 (SEO/AEO & Auditoría — `10-el-seo` + `04-el-critico`):** Generar `llms.txt`, `robots.txt`, `sitemap.xml`, `vercel.json` (Headers A+ y 301s) y auditar rendimiento + DSGVO antes de desplegar.
