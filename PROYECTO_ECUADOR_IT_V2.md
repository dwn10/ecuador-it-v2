# 📐 Blueprint Oficial — `ecuador-it-v2` (Rediseño Moderno estilo Palo Alto Networks)

## 1. Stack Tecnológico Confirmado (Opción A)
- **Framework:** **Astro** + **Tailwind CSS** + islas interactivas de **React** (TypeScript).
- **Editabilidad:** Contenido 100 % desacoplado en archivos JSON editables (`src/data/site.json`, `navigation.json`, `hero.json`, `services.json`, `products.json`, `portfolio.json`) para que diseñadores web y desarrolladores puedan actualizar textos, servicios, productos, enlaces e imágenes sin tocar la lógica.
- **Correo & Contacto:** Envío de formularios mediante **Resend** (`/api/contact` con Zod, Honeypot y Rate Limit). Web 100 % informativa/corporativa (sin pasarelas ni iconos de pago).
- **Despliegue:** Compatible 1-clic con **Vercel** (y también listo para **Cloudflare Pages** si se requiere hosting comercial gratuito).
- **Cumplimiento & Seguridad:** Zero-Storage DSGVO/TDDDG, formulario con Honeypot/validación y enlace seguro a Google Maps (sin carga automática de trackers de terceros).

---

## 2. Identidad & Dirección Visual
- **Marca:** ECUADOR-IT (`https://www.ecuador-it.com/`) — *"En tecnología su mejor aliado."*
- **Estilo:** Estética corporativa de ciberseguridad e ingeniería inspirada en **Palo Alto Networks** (dark/light contrastado, tipografía limpia, mega-menú estructurado, tarjetas con bordes precisos y acentos en azul corporativo ECUADOR-IT).

---

## 3. Arquitectura de Navegación (Header & Mega-Menú)
- **Logo:** `ECUADOR-IT` (enlace a `/`)
- **Menú Principal:**
  1. **INICIO** (`/`)
  2. **NOSOTROS** (`/nosotros` + subsección/enlace directo a **Portafolio** `/portafolio`)
  3. **SERVICIOS** *(Mega-menú limpio de 2 columnas — **SIN** la tarjeta "Páginas Web desde \$399 / CATÁLOGO")*:
     - **Seguridad Informática** — *Ethical Hacking, Auditoría Informática, Pruebas Pentesting, Peritaje Informático, Cómputo Forense, ISO-27001, COBIT*
     - **Soporte a Servidores** — *Plataformas Linux y Windows*
     - **Soporte Técnico** — *Remoto o Presencial*
     - **Hosting | Diseño Web** — *Para su negocio o proyecto*
     - **Desarrollo de Sistemas** — *Software a medida*
     - **Diseño Gráfico** — *Ilustración | Logo | Impresión Digital*
  4. **TECNOLOGÍA** *(Desplegable depurado — **SIN** "Apps demos" ni "Crea tu tienda Online")*:
     - **Brand Book**
     - **Catálogo**
     - **Descargar Logo**
  5. **CONTACTO** (`/contacto`)

---

## 4. Hero Principal (5 Pilares / Carrusel Interactivo)
1. **ETHICAL HACKING — SEGURIDAD INFORMÁTICA:** *Asesoramiento en seguridad lógica y física. Auditoría Informática | Pruebas Pentesting | Peritaje Informático | ISO-27001 | COBIT*
2. **SOPORTE A SERVIDORES:** *Asesoría técnica para servidores en plataformas Linux y Windows.*
3. **DESARROLLO DE SISTEMAS:** *Realizamos desarrollo de software a su medida.*
4. **DESARROLLO Y DISEÑO WEB:** *Diseñamos páginas web para su negocio o proyecto.*
5. **¿NECESITA AYUDA INMEDIATA? — SOPORTE TÉCNICO:** *Soluciones con soporte remoto o presencial.*

---

## 5. Footer Corporativo Completo (Referencia Visual Oficial)

### Barra Superior del Footer
- **Bloque de Atención:** *"¿NECESITAS AYUDA? CONTÁCTENOS"* → **`+593 995 284 856`** (`tel:+593995284856`) *(sin newsletter).*

### 4 Columnas Principales + Productos Propios Destacados (cada uno con su página en `/productos/[slug]`)
1. **Nosotros:** Empresa · Aportes | Media · Testimonios · Portafolio  
   → **Producto destacado:** **BrokLite** (*Sistema para Asesores de Seguros* → `/productos/brok-lite`)
2. **Servicios:** Diseño web & Hosting · Soporte técnico remoto · Marketing | SEO · Diseño gráfico  
   → **Producto destacado:** **Ecuavoley 1.0 App** (*Marcador Virtual* → `/productos/ecuavoley-app`)
3. **Seguridad:** Soporte a servidores Linux · Ethical hacking · Cómputo forense · Peritaje informático  
   → **Producto destacado:** **my VK** (*Digital Business Card* → `/productos/my-vk`)
4. **Dirección & Contacto:**
   - Logo blanco `ECUADOR-IT`
   - **Ubicación:** Quito - Norte, Pichincha - Ecuador
   - **Phone:** `+593 995 284 856`
   - **Mail:** `ecuador@ecuador-it.com`
   - **Mapa / Ver Dirección:** Tarjeta interactiva con clic explícito a Google Maps (*DSGVO-friendly*, sin trackers automáticos).

### Barra Inferior Legal, WhatsApp, Chatbot IA & Redes Sociales
- **Botón Modo Claro / Oscuro (`02c-el-dark-hell`):** En el Header, con transición fluida (*View Transitions API*) y soporte anti-FOUC.
- **Lectura en Voz Alta (`07b-el-alta-voz`, estilo `ArteQ-IT`):** Botón TTS en la landing page (Web Speech API nativa/DSGVO, sin ruido de iconos, Play/Pausa/Stop).
- **Nieve Estacional (1–31 de diciembre · Alto Rendimiento):** Nuevo diseño *Cyber-Snow* en `<canvas>` único con 3 capas parallax (PC `≤ 45` partículas / móvil `≤ 18`), adaptado a Claro/Oscuro, pausa automática al cambiar de pestaña y respeto a `prefers-reduced-motion`.
- **Chatbot IA (estilo `https://arteq-it.com/`):** Asistente interactivo conectado a los datos de servicios/productos de ECUADOR-IT (`/api/chat` con Rate Limit y aviso de IA).
- **Botón flotante de WhatsApp:** Acceso directo a `+593 995 284 856` (coordinado con el Chatbot para no solaparse en móvil).
- **Redes Sociales:** Iconos accesibles en Footer y Contacto (configurables desde `src/data/site.json`).
- **Copyright con año dinámico automático:**  
  `Copyright © {new Date().getFullYear()} ECUADOR-IT.COM - Todos los Derechos reservados.` *(con enlace a `https://www.ecuador-it.com/`)*.
- **Enlaces Legales:** `Aviso Legal` (`/terminos-condiciones`) · `Privacy Policy` (`/privacidad`).

---

## 6. Exclusiones Explícitas (No Migrar)
- ❌ Newsletter (*"Suscríbase para recibir ofertas especiales"*).
- ❌ Métodos o pasarelas de pago (PayPal, tarjetas, etc. — web 100 % informativa/corporativa).
- ❌ Tarjeta promocional `Páginas Web desde $399 / CATÁLOGO` en el mega-menú.
- ❌ `Apps demos` y `Crea tu tienda Online` en el menú `TECNOLOGÍA`.
- ❌ Páginas basura/pruebas de WordPress (`/restaurante-test/`, `/carrito/`, `/finalizar-compra/`, `/tienda/`, `/marketing-online-old-2/`, apuntes duplicados).

---

## 7. SEO, AEO & Migración WordPress
- **Fuente de datos reales extraída:** `C:\Users\Student\Documents\DEV\ecuador-it-v2\migracion_wp\`
- **Mejoras técnicas en v2:** Títulos SEO únicos y limpios, `robots.txt`, `sitemap.xml`, `llms.txt`, Schema.org (`Organization`, `ITService`, `FAQPage`) y redirecciones `301` para conservar la autoridad del dominio `ecuador-it.com`.
