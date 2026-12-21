# 🎨 Guía Oficial de Diseño y Branding (`Branding.md`) — ECUADOR-IT v2

> **Generado por:** `02a-el-disenador-ui`  
> **Inspiración estructural:** Palo Alto Networks (*Enterprise Cybersecurity*, clean-room)  
> **Identidad:** **ECUADOR-IT** — *"En tecnología su mejor aliado."* (`https://www.ecuador-it.com/`)  
> **Validación WCAG 2.2:** ✅ **36/36 pares aprobados (0 fallos AA)** mediante `contrast.py` sobre [`tokens.json`](./tokens.json)  
> **Alcance:** Sitio corporativo 100 % informativo en **español (`es`)**, sin pasarelas/iconos de pago y con cumplimiento **DSGVO / § 25 TDDDG / LOPDP** desde el minuto cero.

---

## 1. Intención de Diseño (Design Intent)

Transmitir autoridad técnica en **ciberseguridad, servidores y desarrollo a medida** combinando la precisión estructural y contraste editorial de **Palo Alto Networks** con el **azul corporativo ECUADOR-IT**, manteniendo carga instantánea, accesibilidad WCAG 2.2 AA/AAA y privacidad *Zero-Storage* por defecto.

---

## 2. Reglas No Negociables de Privacidad en UI (DSGVO / § 25 TDDDG)

1. **Tipografía 100 % Self-Hosted:** `Figtree` **DEBE** instalarse vía `@fontsource/figtree` y servirse desde nuestro propio dominio. **PROHIBIDO** incluir `<link>` a `fonts.googleapis.com` o `fonts.gstatic.com` (protección de IP del visitante).
2. **Zero-Storage en Modo Claro/Oscuro (`02c-el-dark-hell`):** El tema inicial respeta `prefers-color-scheme` sin escribir cookies ni `localStorage` por defecto. El botón del header alterna el tema en memoria con `document.startViewTransition()` y script inline anti-FOUC.
3. **Cero iframes automáticos de terceros:** El mapa del footer muestra una tarjeta local estilizada con dirección (`Quito - Norte, Pichincha - Ecuador`) y botón explícito *"Ver en Google Maps"* (`rel="noopener noreferrer"`).
4. **Cero pasarelas ni iconos de pago / cero newsletter:** Web 100 % informativa orientada a contacto directo (WhatsApp `+593 995 284 856`, formulario `/contacto` vía **Resend** y Chatbot IA).
5. **Lectura en Voz Alta (`07b-el-alta-voz`) 100 % local:** Usa Web Speech API nativa del navegador en español (`es`), sin peticiones externas.

---

## 3. Paleta Semántica Dual (HEX + `oklch()`)

> **Regla:** Los componentes nunca usan códigos HEX crudos; siempre consumen tokens semánticos (`var(--color-*)`). Los valores `oklch()` garantizan uniformidad perceptual en hovers y `color-mix()`.

### 3.1 Modo Oscuro — *Enterprise Cybersecurity* (Referencia principal estilo Palo Alto)

| Token Semántico | HEX | Equivalente `oklch()` | Contraste WCAG | Uso |
|---|---|---|---|---|
| `--color-bg` | `#000000` | `oklch(0% 0 0)` | Base | Fondo Hero y bandas de alto impacto |
| `--color-surface` | `#141414` | `oklch(19.1% 0 0)` | Base | Secciones alternas, Mega-menú, Footer |
| `--color-surface-elevated` | `#1c222d` | `oklch(25.2% 0.019 258)` | Base | Tarjetas interactivas, modales, controles |
| `--color-border` | `#2a3342` | `oklch(32.1% 0.024 258)` | Decorativo | Bordes finos de 1px en tarjetas y divisores |
| `--color-border-input` | `#73849c` | `oklch(60.8% 0.036 254)` | **5.51:1 PASS (ui)** | Bordes de inputs, focus rings secundarios |
| `--color-text` | `#ffffff` | `oklch(100% 0 0)` | **21.00:1 AAA** | Titulares y texto principal |
| `--color-text-muted` | `#b6c2d2` | `oklch(81.0% 0.023 252)` | **11.64:1 AAA** | Subtítulos, descripciones y metadatos |
| `--color-accent` | `#1565d8` | `oklch(52.4% 0.194 258)` | **5.41:1 AA** (`on-accent`) | Botón primario CTA, estados activos |
| `--color-accent-hover` | `#1d74f2` | `oklch(57.8% 0.205 258)` | Hover | Hover de botones primarios |
| `--color-accent-text` | `#63a8ff` | `oklch(72.6% 0.148 252)` | **8.58:1 AAA** | Enlaces, iconos activos, etiquetas sobre oscuro |
| `--color-on-accent` | `#ffffff` | `oklch(100% 0 0)` | **5.41:1 AA** | Texto/iconos dentro de botones primarios |
| `--color-signal` | `#ff7a52` | `oklch(71.8% 0.178 36)` | **8.16:1 AAA** | Acento técnico puntual (Ethical Hacking / KPIs / alertas) |
| `--color-on-signal` | `#0f172a` | `oklch(20.8% 0.039 265)` | **6.93:1 AA** | Texto sobre badges `--color-signal` |
| `--color-success` | `#2bd97c` | `oklch(79.4% 0.184 152)` | **11.32:1 AAA** | Estado confirmado / envío exitoso |
| `--color-danger` | `#ff7575` | `oklch(71.8% 0.179 22)` | **8.05:1 AAA** | Validación de errores en formularios |

### 3.2 Modo Claro — *Corporativo de Alto Contraste*

| Token Semántico | HEX | Equivalente `oklch()` | Contraste WCAG | Uso |
|---|---|---|---|---|
| `--color-bg` | `#ffffff` | `oklch(100% 0 0)` | Base | Fondo principal claro |
| `--color-surface` | `#f4f6f9` | `oklch(97.1% 0.005 258)` | Base | Bandas alternas y tarjetas suaves |
| `--color-surface-elevated` | `#e8edf5` | `oklch(94.1% 0.011 258)` | Base | Hover de tarjetas, chips, mega-menú |
| `--color-border` | `#d2dce8` | `oklch(88.8% 0.018 254)` | Decorativo | Divisores y contornos de tarjetas |
| `--color-border-input` | `#64748b` | `oklch(55.4% 0.041 257)` | **4.76:1 PASS (ui)** | Bordes de inputs en modo claro |
| `--color-text` | `#0f172a` | `oklch(20.8% 0.039 265)` | **17.85:1 AAA** | Titulares y cuerpo principal |
| `--color-text-muted` | `#475569` | `oklch(44.6% 0.039 257)` | **7.58:1 AAA** | Texto secundario y descripciones |
| `--color-accent` | `#0b5ed7` | `oklch(49.5% 0.198 259)` | **5.84:1 AA** (`on-accent`) | CTA primario y enlaces corporativos |
| `--color-accent-hover` | `#094db3` | `oklch(43.2% 0.178 259)` | Hover | Hover de CTA primario |
| `--color-accent-text` | `#0b5ed7` | `oklch(49.5% 0.198 259)` | **5.84:1 AA** | Enlaces sobre fondo blanco y gris claro |
| `--color-on-accent` | `#ffffff` | `oklch(100% 0 0)` | **5.84:1 AA** | Texto sobre botones primarios |
| `--color-signal` | `#c43d14` | `oklch(51.8% 0.175 35)` | **5.22:1 AA** | Acento técnico puntual en modo claro |
| `--color-on-signal` | `#ffffff` | `oklch(100% 0 0)` | **5.22:1 AA** | Texto sobre badges `--color-signal` |
| `--color-success` | `#0f7044` | `oklch(48.6% 0.119 156)` | **6.14:1 AA** | Confirmación de envío |
| `--color-danger` | `#c62828` | `oklch(50.5% 0.191 27)` | **5.62:1 AA** | Errores de formulario |

---

## 4. Tipografía, Espaciado y Geometría (ADN Palo Alto)

- **Fuente Principal:** `'Figtree'` (`@fontsource/figtree` pesos `400`, `500`, `600`, `700`, `800`).
- **Fuente Técnica (Badges ISO-27001 / COBIT / CLI):** Pila monoespaciada nativa (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`).
- **Escala Tipográfica Fluida (Mobile-First):**
  - `Display Hero (H1)`: `clamp(2rem, 1.4rem + 2.6vw, 3.25rem)` (32px móvil → 52px desktop, `line-height: 1.1`, `letter-spacing: -0.025em`, `font-weight: 800`).
  - `H2 Sección`: `clamp(1.5rem, 1.2rem + 1.4vw, 2.25rem)` (24px → 36px, `font-weight: 700`).
  - `H3 Tarjeta`: `1.25rem` (20px–22px, `font-weight: 600`).
  - `Body`: `1rem` (16px, `line-height: 1.5`).
  - `Caption / Eyebrow`: `0.75rem`–`0.875rem` (12px–14px, `uppercase`, `letter-spacing: 0.08em`).
- **Grid de Espaciado (base 8px):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`. Contenedor máximo `max-w-7xl` (`1280px`) con padding horizontal fluido (`16px` móvil, `24px` tablet, `32px` desktop).
- **Radios de Borde:**
  - Inputs / Badges: `6px` (`--radius-sm`)
  - Botones / Tarjetas estándar: `8px` (`--radius-md`)
  - Mega-menú / Paneles: `16px` (`--radius-lg`)
  - Contenedores Hero / Bloques destacados estilo Palo Alto: `24px`–`36px` (`--radius-xl` / `--radius-2xl`)
  - Pills / Badges redondos / FABs: `9999px` (`--radius-pill`)

---

## 5. Reglas de Componentes, Estados y Accesibilidad

Todo componente interactivo (`Button`, `MegaMenu`, `HeroCarousel`, `ThemeToggle`, `ReadAloudButton`, `ContactForm`, `ChatWidget`) **DEBE** definir explícitamente:
- **Estados:** `default`, `hover`, `focus-visible` (`outline: 2px solid var(--color-accent-text); outline-offset: 2px`), `active` (`transform: scale(0.97)` inmediato), `disabled` (`opacity: 0.5; cursor: not-allowed`), `loading` y `error`.
- **Teclado & Touch:**
  - `MegaMenu`: apertura/cierre con `Enter`/`Space`, cierre con `Escape`, navegación con `Tab`/`Arrow` y `transform-origin: top center`.
  - `HeroCarousel`: controles de pausa/reanudación, flechas teclado, indicadores accesibles y swipe táctil en móvil.
  - `ChatWidget` + botón flotante **WhatsApp**: apilados limpiamente en esquina inferior derecha con separación mínima de `12px`, sin tapar texto ni el botón *Scroll to Top* en pantallas `390px`.
- **Resistencia a contenido largo:** `min-width: 0` en hijos flex/grid, `overflow-wrap: anywhere` en URLs/correos y alineación con CSS `subgrid` en rejillas de tarjetas de servicios y productos.

---

## 6. Animaciones y Plataforma Web Moderna (Chrome Modern Web Guidance)

- **GPU Only:** Animar únicamente `transform` y `opacity` (nunca `width`, `height`, `margin`, `top/left`).
- **Curva estándar:** `cubic-bezier(0.22, 1, 0.36, 1)` (`180ms`–`240ms`). Entradas desde `scale(0.97)` y `translateY(20px)` (nunca `scale(0)`).
- **Scroll-Driven Animations (CSS nativo, 0 JS):**
  - Revelación de módulos con `animation-timeline: view()` y `animation-range: entry 10% cover 26%`.
  - Barra de lectura superior sutil con `animation-timeline: scroll(root)`.
  - Navbar con transición progresiva a *Glassmorphism* (`backdrop-filter: blur(12px)`).
- **Bento Spotlight sutil:** Borde/resplandor con `color-mix(in oklch, var(--color-accent), transparent 82%)` al pasar el cursor sobre tarjetas de servicios y productos.
- **Popovers y Modales (`@starting-style`):** Animación de entrada/salida nativa con `transition-behavior: allow-discrete`.
- **Container Queries (`@container`):** Las tarjetas de servicios, productos y portafolio responden a su contenedor padre (`@container (min-width: 360px)`).
- **Accesibilidad obligatoria (`prefers-reduced-motion`):**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```
  *(También desactiva automáticamente `SeasonalSnow.tsx` y el auto-avance de `HeroCarousel.tsx`.)*

---

## 7. Checklist QA Visual (Antes de Pasar a Producción)

- [ ] `python contrast.py tokens.json` devuelve **0 fallos AA**.
- [ ] Cero peticiones externas de fuentes, analítica o mapas en DevTools → Network (`DSGVO / § 25 TDDDG`).
- [ ] Cero cookies ni entradas en `localStorage` en carga inicial (`Zero-Storage`).
- [ ] Sin scroll horizontal en `390px`, `768px`, `1280px` y `1440px`.
- [ ] Modo Claro y Modo Oscuro legibles en todos los componentes (Header, Mega-Menú, Hero, Servicios, Productos, Portafolio, Contacto, Footer, Chatbot y Nieve Estacional).
- [ ] Navegación completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Escape`) con `focus-visible` nítido.
