# 📘 MANUAL.md — Manual Operativo, de Edición y Ejecutivo (`ECUADOR-IT v2`)

> **ECUADOR-IT v2** (`https://www.ecuador-it.com/`) es una plataforma web corporativa estática e interactiva construida con Astro 5, React 19, Tailwind CSS v4 y daisyUI v5. Todo el contenido comercial —servicios, 7 productos propios, equipo, redes y contacto— se administra desde archivos JSON validados con Zod, con correo corporativo SMTP/TLS propio (`info@ecuador-it.com`) y despliegue directo en **Hostinger**.

---

## 1. Guía Rápida de Edición (Sin Tocar Código de Componentes)

Todo el contenido del sitio vive en `src/data/` y está protegido por validación automática **Zod** (`src/schemas/content.ts`). Si un campo queda mal formateado, `npm.cmd run check` te avisará antes de publicar.

| Archivo | Qué controla | Ejemplos de uso frecuente |
|---|---|---|
| `src/data/site.json` | Marca (`+15 años`), teléfono, WhatsApp, correo oficial (`info@ecuador-it.com`), dirección y enlaces de redes sociales | Actualizar URL de Facebook, Instagram, X o LinkedIn |
| `src/data/navigation.json` | Mega-menú de Servicios, desplegable de Tecnología (`Brand Book`, `Descargar Logo`) y las 3 columnas + 3 destacados del Footer | Cambiar los 3 productos destacados del Footer (`featuredProductSlug`) |
| `src/data/hero.json` | Los 5 pilares del carrusel 3D WebGL del Inicio y las 4 métricas inferiores | Cambiar textos, etiquetas o enlaces CTA del Hero |
| `src/data/services.json` | Las 6 páginas de `/servicios/[slug]` (subtítulo, `stats`, `modules`, alcance, entregables y `faqs`) | Agregar una nueva pregunta frecuente o servicio técnico en cualquier especialidad |
| `src/data/products.json` | Catálogo de `/productos`, la **Órbita Interactiva** y las fichas `/productos/[slug]` | **Agregar un producto nuevo** (se genera su página y entra automáticamente a la órbita y al pill `‹ 0X/0N ›`) |

### Cómo agregar un producto propio nuevo (3 pasos)
1. Coloca su logotipo optimizado `.webp` (cuadrado, fondo transparente, `< 30 KB`) en `public/images/logos/`.
2. Agrega un nuevo bloque al final de `src/data/products.json` con `slug`, `name`, `tagline`, `category`, `summary`, `description`, `features`, `targetAudience`, `liveUrl`, `logoPath` y `featuredOnHome: false`.
3. Ejecuta `$env:ASTRO_TELEMETRY_DISABLED = "1"; npm.cmd run check` para validar el esquema Zod. Astro generará automáticamente `/productos/<tu-slug>`.

### Cómo actualizar el Equipo (`/nosotros`)
- Fotos optimizadas `.webp` en `public/images/team/` (`andres-almeida.webp`, `darwin-paz.webp`, `cesar-andaluz.webp`).
- Roles, biografías, colores tricolor y enlaces de LinkedIn en `src/components/TeamFlipCards.tsx`.

---

## 2. Operación de Correo Seguro (SMTP/TLS) y Formulario `/contacto`

El formulario de contacto envía correos directamente mediante el servidor SMTP propio de ECUADOR-IT (`mail.ecuador-it.com:587` con STARTTLS) hacia **`info@ecuador-it.com`**.

### Protecciones activas en el formulario
- **Área de interés:** lista blanca estricta (los 6 servicios oficiales + `Consulta general`).
- **Longitud de mensaje:** mínimo `10` y máximo **`5000` caracteres** con contador en vivo.
- **Privacidad sin pérdida de datos:** el enlace *Política de Privacidad* abre un modal nativo `<dialog>` con botón **`He leído y aceptar`**, sin abandonar la página ni escribir en `localStorage`.
- **Seguridad servidor:** Rate Limit por IP (`5 envíos / 15 min`), Honeypot silencioso (`website`), validación de `Origin`, límite de payload `16 KB`, saneamiento anti-CRLF y `escapeHtml`.

### Pruebas en local (Windows PowerShell 5.1)
1. Asegúrate de tener tu archivo `.env` local (nunca se sube a Git) basado en `.env.example` con `SMTP_PASSWORD`.
2. Inicia el servidor local:
   ```powershell
   $env:ASTRO_TELEMETRY_DISABLED = "1"
   npm.cmd run dev
   ```
3. Abre `http://localhost:4321/contacto`, completa el formulario y verifica la llegada a `info@ecuador-it.com`.

> [!IMPORTANT]
> En la demo pública de **GitHub Pages** (`dwn10.github.io/ecuador-it-v2/`) el servidor es 100 % estático y no ejecuta código SMTP; allí el formulario muestra un aviso amigable redirigiendo a **WhatsApp**. El envío real funciona en **local** y en **Hostinger**.

---

## 3. Despliegue: Demo (GitHub Pages) vs. Producción (Hostinger)

### A. Actualizar la Demo en GitHub Pages
Cada `push` a `main` ejecuta automáticamente `.github/workflows/deploy-pages.yml` (`GITHUB_PAGES=true`), prefija las rutas con `/ecuador-it-v2/` y publica en `https://dwn10.github.io/ecuador-it-v2/` en ~1–2 minutos.

```powershell
git status
git add .
git commit -m "feat: descripcion breve del cambio"
git push origin main
```

### B. Paso a Producción en Hostinger (`https://www.ecuador-it.com/`)

> [!CAUTION]
> **Antes de tocar `public_html/` en Hostinger**, realiza siempre un respaldo completo de los archivos y la base de datos del WordPress antiguo desde hPanel.

1. **Si el plan de Hostinger es Hosting Compartido (Apache/LiteSpeed + PHP):**
   - Compila la versión limpia de producción (`npm.cmd run build` sin `GITHUB_PAGES`).
   - Sube el contenido de `dist/` a `public_html/`.
   - Incluye `public/.htaccess` con las **6 Security Headers (Grado A/A+)**, forzado HTTPS hacia `https://www.ecuador-it.com/` y las **redirecciones `301`** de WordPress antiguo.
   - Usa el micro-endpoint PHP (`public/api/contact.php`) para conectar con `mail.ecuador-it.com:587` manteniendo las credenciales en un archivo de configuración protegido fuera de `public_html/`.
2. **Si el plan de Hostinger es Node.js Web App / VPS:**
   - Configura `@astrojs/node` (`mode: 'standalone'`), carga las variables de `.env.example` en el panel de Hostinger y arranca el servidor Node.
3. **Verificación post-despliegue:**
   - Comprobar SSL/HTTPS y cabeceras en `securityheaders.com` (objetivo **Grado A/A+**).
   - Enviar un correo de prueba real desde `https://www.ecuador-it.com/contacto`.
   - Probar `https://www.ecuador-it.com/robots.txt`, `/sitemap-index.xml`, `/llms.txt` y `/og-preview.jpg`.

---

## 4. Preguntas Frecuentes Operativas (FAQs & AEO)

**¿Por qué al copiar el correo `info@ecuador-it.com` se pega como `moc(tod)ti-rodauce(ta)ofni`?**  
Es una protección anti-bots intencional (`ObfuscatedEmail.astro`): el texto real en el HTML está invertido y codificado en Base64 para evitar que scrapers recolecten el correo y envíen spam. Al hacer clic normalmente, se abre el cliente de correo hacia `info@ecuador-it.com` sin problemas.

**¿Cómo refresco la imagen de vista previa (`og-preview.jpg`) si Telegram o WhatsApp muestran una versión vieja?**  
Comparte el enlace agregando un parámetro de versión al final (ej. `https://www.ecuador-it.com/?v=2`) o envía la URL a `@WebpageBot` en Telegram para forzar la actualización de caché.

**¿Cuándo aparece la nieve animada en el sitio?**  
`SeasonalSnow.tsx` se activa automáticamente únicamente del **1 al 31 de diciembre** y consume `0 %` de CPU el resto del año. Además se pausa si el usuario cambia de pestaña o tiene activado *Reducir movimiento*.

**¿El sitio usa cookies o requiere banner molesto de cookies?**  
No. Gracias a la arquitectura **Zero-Storage** (0 cookies de rastreo, 0 `localStorage` en primera visita, fuentes locales y mapas/redes sin carga automática), cumple con la LOPDP del Ecuador y los estándares internacionales más exigentes sin degradar la experiencia de usuario.

---

## 5. Análisis Ejecutivo de Inversión y Costes Operativos (TCO)

### A. Valor de Ingeniería Equivalente (Desarrollo Senior)

| Disciplina | Alcance Entregado | Horas Est. | Tarifa Senior Ref. | Valor Equivalente |
|---|---|---:|---:|---:|
| **Arquitectura & Migración SEO/AEO** | Auditoría WordPress, `Project.md`, Zod, `llms.txt`, `301`, `AGENTS.md` | 16 h | \$65/h | \$1.040 |
| **UI/UX & Design System Dual** | Paleta Claro/Oscuro WCAG AA/AAA, daisyUI v5, 5 escenas WebGL 3D + Depth Maps | 26 h | \$65/h | \$1.690 |
| **Desarrollo Frontend & Efectos 60 FPS** | Landing, 6 Servicios, 7 Productos, `EcosystemOrbit`, `QuitoSignalMap`, `TeamFlipCards`, `TopoWaveBackdrop`, TTS móvil | 44 h | \$70/h | \$3.080 |
| **Backend Seguro, Privacidad & QA** | SMTP/TLS `nodemailer`, blindaje `04-el-critico`, `ObfuscatedEmail`, CI/CD GitHub Pages y checklist Hostinger | 14 h | \$75/h | \$1.050 |
| **Total Valor de Ingeniería** | **Sitio corporativo llave en mano sin deuda técnica** | **100 h** | — | **\$6.860** |

### B. Costes Operativos Recurrentes (TCO Anual — Web Corporativa vs. WordPress)

Al desplegar en el **Hostinger ya contratado** y usar **correo SMTP propio**, el coste marginal de infraestructura se mantiene al mínimo y desaparecen los costes de plugins premium y mantenimiento de parches de WordPress:

| Concepto | WordPress Anterior | ECUADOR-IT v2 (Hostinger) | Ahorro / Ventaja |
|---|---:|---:|---|
| **Alojamiento Web (Hostinger)** | Plan actual contratado | Mismo plan Hostinger (\$0 extra) | Sin pagos duplicados en Vercel/cloud |
| **Correo Corporativo (`info@ecuador-it.com`)** | SMTP incluido | SMTP propio incluido (\$0/mes) | Cero cuotas de Resend/SendGrid |
| **Plugins, Temas y Seguridad WP** | \$120 – \$350 / año | **\$0 / año** | Cero superficie de ataque PHP/WP plugins |
| **Asistente IA (`/api/chat` opcional)** | N/A | **\$0 – \$3 / mes** *(Groq / Gemini Flash)* | Cuota gratuita cubre ~1.000+ consultas/mes |

### C. FinOps de Tokens IA (`/api/chat` opcional)

Si se activa el asistente virtual en producción con un modelo económico (ej. `gemini-3.5-flash-lite` o Groq Llama):
- Consumo medio estimado por conversación (5 turnos): $\approx 1.800\text{ tokens de entrada} + 600\text{ tokens de salida}$.
- Con un coste de referencia de $\$0{,}28 / 1\text{M}$ entrada y $\$2{,}32 / 1\text{M}$ salida (`gemini-3.5-flash-lite`), el coste por conversación es:
  $$\text{Coste}_{\text{conv}} = \frac{1.800}{10^6}\times 0{,}28 + \frac{600}{10^6}\times 2{,}32 = \$0{,}0019 \text{ por conversación}$$
- Incluso con **1.000 conversaciones mensuales**, el coste total en IA sería de apenas **\$1,90 / mes** (y $\$0$ dentro de capas gratuitas), protegido además por el Rate Limit por IP.
