# 📐 Blueprint Oficial — `ecuador-it-v2` (`https://www.ecuador-it.com/`)

*Última actualización: 2026-12-25*

## 1. Stack Tecnológico Confirmado
- **Framework:** **Astro 5** (`output: 'static'`) + **React 19** (TypeScript) + **Tailwind CSS v4** + **daisyUI 5.8.3** + `@fontsource/figtree`.
- **Editabilidad:** Contenido 100 % desacoplado en `src/data/*.json` (`site.json`, `navigation.json`, `hero.json`, `services.json`, `products.json`, `portfolio.json`) validado con **Zod**.
- **Correo & Contacto:** Envío mediante **servidor SMTP corporativo propio con TLS** (`mail.ecuador-it.com:587`, cuenta oficial **`info@ecuador-it.com`**). Web 100 % informativa/corporativa (sin pasarelas de pago ni newsletter).
- **Despliegue Producción:** **Hostinger** sobre la web antigua (`https://www.ecuador-it.com/`).
- **Demo de Revisión:** **GitHub Pages** (`https://dwn10.github.io/ecuador-it-v2/`) vía GitHub Actions.
- **Privacidad & Seguridad:** Arquitectura Zero-Storage (LOPDP Ecuador y estándares internacionales), correo ofuscado anti-bots (`ObfuscatedEmail.astro`), modal nativo `<dialog>` de privacidad en formulario y enlaces externos sin carga automática de trackers.

---

## 2. Identidad & Dirección Visual
- **Marca:** **ECUADOR-IT** (`https://www.ecuador-it.com/`) — *"En tecnología su mejor aliado."* · **+15 años** de trayectoria.
- **Estética:** Ciberseguridad e ingeniería corporativa moderna en Modo Oscuro y Modo Claro (WCAG 2.2 AA/AAA), con escenas **WebGL 3D Parallax**, ondas topográficas (`TopoWaveBackdrop`), órbita interactiva de productos (`EcosystemOrbit`), mapa de señales desde Quito (`QuitoSignalMap`) y tarjetas giratorias 3D del equipo.

---

## 3. Arquitectura de Navegación (PC y Móvil Unificados)
- **Logo:** `ECUADOR-IT` dual Claro/Oscuro (enlace a `/`)
- **Menú Principal:**
  1. **INICIO** (`/`)
  2. **NOSOTROS** (`/nosotros`)
  3. **SERVICIOS** *(Mega-menú de 2 columnas con puente hover sin cierre accidental)*:
     - **Seguridad Informática** (`/servicios/seguridad-informatica`) — *Ethical Hacking, Auditoría Informática, Pentesting OWASP, Peritaje, Cómputo Forense, ISO-27001/27002, COBIT*
     - **Soporte a Servidores** (`/servicios/soporte-a-servidores`) — *GNU/Linux y Windows, Zimbra MTA, DNS, Squid, Hardening, Lynis*
     - **Soporte Técnico** (`/servicios/soporte-tecnico`) — *Remoto cifrado o presencial, equipos, redes y recuperación de datos*
     - **Hosting | Diseño Web** (`/servicios/hosting-disenio-web`) — *Mobile-First, SEO/AEO/IA y Hosting SSD escalable*
     - **Desarrollo de Sistemas** (`/servicios/desarrollo-de-sistemas`) — *Software empresarial a medida, SaaS y Apps Android/Web*
     - **Diseño Gráfico** (`/servicios/disenio-grafico`) — *Branding, logotipos, redes sociales, ilustración e impresión digital*
  4. **PRODUCTOS** (`/productos`)
  5. **TECNOLOGÍA** *(Desplegable depurado)*:
     - **Brand Book** (`/tecnologia/brand-book`)
     - **Descargar Logo** (`/tecnologia/descargar-logo`)
  6. **CONTACTO** (`/contacto`, botón azul corporativo) + **ThemeToggle** (Claro/Oscuro)

---

## 4. Hero Principal (5 Pilares 3D WebGL Parallax)
1. **Protección Activa (`01`):** Seguridad Informática de Nivel Empresarial (Ethical Hacking · ISO-27001 · COBIT)
2. **GNU/Linux & Windows (`02`):** Soporte a Servidores GNU/Linux y Windows — *Asesoría técnica especializada para plataformas corporativas*
3. **Software a Medida (`03`):** Desarrollo de Sistemas a Su Medida
4. **Web + Hosting + SEO (`04`):** Desarrollo y Diseño Web Corporativo
5. **Respuesta Rápida (`05`):** Soporte Técnico Remoto o Presencial

Debajo del Hero: banda de declaración con efecto **máquina de escribir (0 CLS)** orientada a **empresas, PYMES, emprendedores y particulares**, totalmente legible por el botón flotante **Escuchar**.

---

## 5. Ecosistema de 7 Productos Propios (`/productos` y `/productos/[slug]`)
Con **Órbita Interactiva (`EcosystemOrbit`)** en el Hero, fondo Parallax y pill flotante **`‹ 01/07 ›`**:
1. **BrokLite** (`https://sys-nova.com/broklite/`) — Destacado en Landing
2. **Azelion MiniSOC** (`https://soc.ecuador-it.com/`) — Destacado en Landing y Footer
3. **Propuesta Glow** (`https://propuestaglow.com/`) — Destacado en Landing
4. **Sortigital** (`https://sortigital.ecuador-it.com/`)
5. **Lyrax** (`https://lyrax.ecuador-it.com/`)
6. **myBC** (`https://mybc.bio/`) — Destacado en Footer
7. **UmzugEstimator KI** (`https://www.umzug-estimator.app/es`) — Destacado en Footer

---

## 6. Equipo Directivo (`/nosotros`)
Tarjetas giratorias 3D (`TeamFlipCards.tsx`) con acento tricolor 🇪🇨, fotografías reales `.webp` y protección anti-screenshot:
- **Andrés Almeida** — **CEH** · *Seguridad IT & Desarrollo de Software* (ámbar + botón LinkedIn)
- **Darwin Paz** — **Co-fundador** · *Marketing & Desarrollo de Software* (azul + botón LinkedIn)
- **César Andaluz** — **Supervisor de Soporte** · *Sistemas & Consultoría* (rojo)

---

## 7. Footer Corporativo Oficial
- **Barra superior:** *"¿NECESITAS AYUDA? CONTÁCTENOS"* → **`+593 995 284 856`** (sin newsletter).
- **Fondo:** `TopoWaveBackdrop.astro` (izquierda/ancho completo) + emblema vectorial `ec-it-core.svg` (derecha).
- **3 Productos Destacados con logos `.webp`:** **myBC**, **Azelion MiniSOC** y **UmzugEstimator KI**.
- **Contacto:** Logo oficial no cliqueable, *Quito - Norte, Pichincha - Ecuador*, botón **WhatsApp**, correo ofuscado **`info@ecuador-it.com`**, tarjeta de mapa con clic explícito e **iconos SVG locales de Redes Sociales** (LinkedIn → Andrés Almeida, Facebook, Instagram, X).
- **Barra inferior legal:** `Copyright © {año} ECUADOR-IT.COM - Todos los Derechos reservados.` · **Aviso Legal** (`/terminos-condiciones`) · **Política de Privacidad** (`/privacidad`).
- **Controles flotantes:** Botón **Escuchar** siempre accesible (chunked para móviles), **ScrollToTop**, **Nieve estacional** (1–31 dic) y **Asistente IA** (visible al llegar al footer).

---

## 8. Exclusiones Confirmadas (No Migrar)
- ❌ Newsletter y formularios de suscripción masiva.
- ❌ Pasarelas o iconos de pago (sitio 100 % informativo).
- ❌ `Ecuavoley 1.0 App` y `my VK` (reemplazados por el catálogo actual de 7 productos).
- ❌ `Catálogo` bajo Tecnología, tarjeta *"Páginas Web desde \$399"*, *"Apps demos"*, *"Crea tu tienda Online"* y páginas basura de WordPress/WooCommerce.
