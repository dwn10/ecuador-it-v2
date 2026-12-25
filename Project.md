# 🏗️ Plano Arquitectónico Oficial (`Project.md`) — ECUADOR-IT v2

> **Actualizado por:** `07-el-narrador` (base `01-el-arquitecto`)  
> **Última actualización:** 2026-12-25  
> **Dominio de producción:** `https://www.ecuador-it.com/` (Hostinger)  
> **Demo temporal:** `https://dwn10.github.io/ecuador-it-v2/` (GitHub Pages)

---

## 1. Stack Tecnológico Consolidado

| Capa | Tecnología | Justificación Técnica y de Negocio |
|---|---|---|
| **Framework Frontend** | **Astro 5** (`output: 'static'`) + islas **React 19** (TypeScript) | Generación estática (SSG) con mínimo JS en cliente → Core Web Vitals altos, SEO/AEO inmediato e interactividad modular en islas. |
| **Estilos & Design System** | **Tailwind CSS v4** + **daisyUI 5.8.3** + tokens `--ec-*` (`oklch`) + `@fontsource/figtree` | Paleta dual Claro/Oscuro WCAG 2.2 AA/AAA (36/36), tipografía 100 % auto-alojada (0 peticiones a Google Fonts). |
| **Capa de Datos Editables** | **JSON tipado (`src/data/*.json`) + esquemas Zod (`src/schemas/content.ts`)** | Cero base de datos transaccional; contenido versionado en Git y validado en build-time para edición segura por diseñadores o desarrolladores. |
| **Correo Corporativo** | **SMTP propio con TLS (`mail.ecuador-it.com:587`)** vía `nodemailer` en local/Node *(o micro-endpoint `contact.php` en Hosting Compartido Hostinger)* | Control total del correo oficial `info@ecuador-it.com` sin dependencias de terceros de pago, con Rate Limit, Honeypot, Zod y anti-CRLF. |
| **Despliegue Producción** | **Hostinger** (sobre la web WordPress anterior en `https://www.ecuador-it.com/`) | Unifica dominio, correo corporativo y sitio web bajo la infraestructura ya contratada por ECUADOR-IT. |
| **Despliegue Demo** | **GitHub Pages** vía `.github/workflows/deploy-pages.yml` (`GITHUB_PAGES=true`) | Entorno de revisión visual continua sin alterar las rutas de producción (`/`). |

---

## 2. Arquitectura de Componentes y Módulos

```mermaid
flowchart TB
    U[Visitante PC / Móvil] --> H[Hostinger · www.ecuador-it.com]
    H --> STATIC[Sitio Estático Astro 5<br/>HTML + CSS + WebP/SVG + Islas React]
    H --> SEC[.htaccess / Node Server<br/>6 Security Headers A+ & 301 WordPress]

    STATIC --> HERO[HeroCarousel 3D WebGL<br/>5 Pilares + Depth Maps]
    STATIC --> SERV[6 Servicios + ServiceBackdrop<br/>+ TopoWaveBackdrop + FAQs]
    STATIC --> PROD[7 Productos + EcosystemOrbit<br/>+ Parallax + Pill 0X/07]
    STATIC --> NOS[Nosotros + CyberMeshBackground<br/>+ TeamFlipCards Anti-Screenshot]
    STATIC --> CONT[Contacto + QuitoSignalMap<br/>+ ContactForm + Modal Privacidad]

    CONT -->|POST /api/contact| API[Endpoint Contacto<br/>Rate Limit · Zod · Honeypot · Anti-CRLF]
    API -->|STARTTLS :587| SMTP[SMTP mail.ecuador-it.com<br/>info@ecuador-it.com]
```

---

## 3. Modelo de Datos e Integridad (Zod)

Todos los archivos de `src/data/*.json` se validan estrictamente con `src/schemas/content.ts`:

```mermaid
erDiagram
    SITE_CONFIG ||--o{ SOCIAL_LINK : "expone"
    NAVIGATION ||--o{ SERVICE : "enlaza"
    NAVIGATION ||--o{ PRODUCT : "destaca_en_footer"
    HERO_DATA ||--o{ HERO_SLIDE : "presenta"
    SERVICE ||--o{ SERVICE_MODULE : "contiene"
    SERVICE ||--o{ SERVICE_STAT : "resume"
    SERVICE ||--o{ FAQ_ITEM : "responde"
    CONTACT_PAYLOAD {
        string name "2-80 chars, sin CRLF"
        string email "email válido, máx 100"
        string phone "opcional, máx 20"
        string service "lista blanca 6 servicios + Consulta general"
        string message "10-5000 chars"
        string website "honeypot oculto"
    }
```

---

## 4. Flujo de Conversión y Seguridad en Contacto

```mermaid
sequenceDiagram
    actor U as Cliente
    participant UI as ContactForm (React + Modal Privacidad)
    participant API as /api/contact (Node o PHP en Hostinger)
    participant SMTP as mail.ecuador-it.com:587 (TLS)

    U->>UI: Llena formulario (hasta 5000 chars) y revisa Privacidad en <dialog>
    UI->>UI: Validación cliente (campos + consentimiento) sin tocar storage
    UI->>API: POST JSON (name, email, phone, service, message, website)
    API->>API: Valida Origin + Tamaño <=16KB + Rate Limit + Zod + Honeypot + Anti-CRLF
    alt Bot / Inválido / Límite excedido
        API-->>UI: 400 / 403 / 413 / 429 (sin filtrar detalles internos)
    else Válido
        API->>SMTP: Envío cifrado STARTTLS hacia info@ecuador-it.com
        SMTP-->>API: 250 OK
        API-->>UI: 200 OK (confirmación en pantalla)
    end
```

---

## 5. Cumplimiento de Privacidad, Seguridad y Rendimiento

- **Arquitectura Zero-Storage (§ 25 TDDDG / LOPDP Ecuador):**
  - 0 cookies de rastreo, 0 escrituras en `localStorage`/`sessionStorage` en primera visita, 0 Google Fonts CDN y 0 iframes automáticos de Google Maps o redes sociales.
  - En el copy público se enmarca siempre bajo **Ecuador, LATAM, LOPDP y estándares internacionales** (sin textos que mencionen legislación europea como "privacidad europea DSGVO").
- **Protección Anti-Scraping de Correo (`ObfuscatedEmail.astro`):**
  - `info@ecuador-it.com` se renderiza visualmente normal mediante `direction: rtl; unicode-bidi: bidi-override`, nunca expone `mailto:` plano en HTML y al copiar produce `moc(tod)ti-rodauce(ta)ofni`.
- **Protección Anti-Screenshot en Equipo (`TeamFlipCards.tsx`):**
  - Desenfoque automático ante `PrintScreen`, pérdida de foco o cambio de pestaña, bloqueo de clic derecho y atajos de inspección/guardado.
- **Accesibilidad de Voz (`ReadAloudButton.tsx`):**
  - Lectura local con Web Speech API dividida en bloques (~200 caracteres) para compatibilidad total con Android Chrome y Safari iOS, filtrando `<dialog>` y bloques marcados con `data-no-read="true"`.
- **Efectos Visuales a 60 FPS (PC y Móvil):**
  - Nieve estacional (`SeasonalSnow.tsx`, solo 1–31 dic), `CyberMeshBackground`, `QuitoSignalMap`, `EcosystemOrbit`, `ServiceBackdrop` y `TopoWaveBackdrop` con pausa automática en pestaña oculta y respeto estricto a `prefers-reduced-motion`.

---

## 6. Estrategia de Migración y Despliegue en Hostinger

Para sustituir la web antigua de WordPress en `https://www.ecuador-it.com/` sin pérdida de SEO ni caídas:

1. **Respaldo previo obligatorio:** exportar copia completa de archivos y base de datos del WordPress antiguo en Hostinger.
2. **Modalidad de alojamiento en Hostinger:**
   - **Hosting Compartido (Apache/LiteSpeed + PHP en `public_html/`):** subir `dist/` estático + `public/.htaccess` (con las 6 Security Headers A+ y redirecciones `301` de URLs antiguas de WordPress) + `public/api/contact.php` (SMTP TLS con credenciales fuera de `public_html/`).
   - **Hostinger Node.js / VPS:** cambiar el adaptador de Astro a `@astrojs/node` (`mode: 'standalone'`) y cargar variables de `.env.example` en el panel de Hostinger.
3. **Preservación SEO (`301`):** mantener todas las redirecciones depuradas (`/brok-lite/` → `/productos/brok-lite`, `/my-vk/` → `/productos/mybc`, `/libro-de-marca/` → `/tecnologia/brand-book`, `/descargar-logo-2/` → `/tecnologia/descargar-logo`, etc.) y descartar páginas basura de WordPress/WooCommerce.

---

## 7. Gestión de Riesgos y Mitigaciones

| Riesgo | Impacto | Estrategia de Mitigación |
|---|---|---|
| **1. Hosting compartido sin Node.js para `/api/contact`** | Alto | Proveer `public/api/contact.php` equivalente (SMTP TLS + Rate Limit + Honeypot + anti-CRLF) si el plan de Hostinger es PHP tradicional. |
| **2. Pérdida de SEO al sustituir WordPress** | Alto | Migrar las redirecciones `301` y Security Headers A+ a `.htaccess` antes de reemplazar `public_html/`, manteniendo `sitemap-index.xml`, `robots.txt` y `llms.txt` apuntando a `https://www.ecuador-it.com/`. |
| **3. Fuga de credenciales SMTP** | Crítico | `.env` excluido en `.gitignore`, `.env.example` sin contraseñas y rotación recomendada de `SMTP_PASSWORD` al pasar a producción. |
| **4. Spam o abuso del formulario** | Medio | Cuádruple barrera sin CAPTCHA intrusivo: validación doble (cliente + Zod), Honeypot silencioso, Rate Limit por IP y lista blanca de orígenes. |
