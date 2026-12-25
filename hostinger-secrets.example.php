<?php
/**
 * ECUADOR-IT v2 — Plantilla de Secretos para Hostinger PHP
 *
 * INSTRUCCIONES PARA EL ADMINISTRADOR DE HOSTINGER:
 * 1. Copia este archivo UN NIVEL ARRIBA de public_html/ (FUERA de public_html)
 *    con el nombre exacto:  .ecuador-it-secrets.php
 *    Ejemplo: /home/u123456789/domains/ecuador-it.com/.ecuador-it-secrets.php
 * 2. Asigna permisos 600 (solo lectura para el dueño del hosting).
 * 3. Completa SMTP_PASSWORD y (opcional) GEMINI_API_KEY / GROQ_API_KEY.
 * 4. NUNCA subas este archivo con contraseñas reales a Git ni dentro de public_html/.
 */

return [
    // Correo corporativo SMTP (obligatorio para /contacto)
    'SMTP_HOST' => 'mail.ecuador-it.com',
    'SMTP_PORT' => '587',
    'SMTP_USERNAME' => 'info@ecuador-it.com',
    'SMTP_PASSWORD' => 'REEMPLAZAR_CON_CONTRASENA_SMTP_REAL',
    'SMTP_USE_TLS' => 'true',
    'SMTP_FROM_EMAIL' => 'info@ecuador-it.com',
    'SMTP_FROM_NAME' => 'ECUADOR-IT Ciberseguridad',
    'CONTACT_TO_EMAIL' => 'info@ecuador-it.com',

    // Asistente IA (opcional; si queda vacío responde con modo inteligente local)
    'LLM_PROVIDER' => 'gemini',
    'GEMINI_API_KEY' => '',
    'GEMINI_MODEL' => 'gemini-3.5-flash-lite',
    'GROQ_API_KEY' => '',
];
