import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { ContactPayloadSchema } from '@schemas/content';
import { servicesData, siteConfig } from '@/lib/data';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const prerender = false;

const ALLOWED_SERVICES = new Set([
  ...servicesData.map((s) => s.title),
  'Consulta general',
]);

const ALLOWED_ORIGINS = new Set([
  'https://www.ecuador-it.com',
  'https://ecuador-it.com',
  'https://dwn10.github.io',
]);

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim();
}

function getEnv(key: string): string | undefined {
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  if (fromMeta !== undefined && fromMeta !== '') return fromMeta;
  return process.env[key];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const POST: APIRoute = async ({ request }) => {
  if (!isAllowedOrigin(request.headers.get('origin'))) {
    return new Response(JSON.stringify({ error: 'Origen no autorizado.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (contentLength > 16_384) {
    return new Response(JSON.stringify({ error: 'La solicitud excede el tamaño permitido.' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);

  if (!limit.allowed) {
    return new Response(
      JSON.stringify({
        error: 'Demasiados envíos en poco tiempo. Por favor intenta en unos minutos.',
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(limit.retryAfterSeconds),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Formato de solicitud inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = ContactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Datos incompletos o inválidos.';
    return new Response(JSON.stringify({ error: firstIssue }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { name, email, phone, service, message, website } = parsed.data;
  const safeService = ALLOWED_SERVICES.has(service) ? service : 'Consulta general';
  const safeName = sanitizeHeaderValue(name);
  const safeEmail = sanitizeHeaderValue(email);

  // Honeypot anti-spam silencioso: responde 200 OK sin enviar correo
  if (website.trim().length > 0) {
    return new Response(
      JSON.stringify({ message: 'Consulta recibida correctamente.' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const deliveryMode = (getEnv('EMAIL_DELIVERY_MODE') ?? 'smtp').toLowerCase();
  const smtpHost = getEnv('SMTP_HOST');
  const smtpPort = Number(getEnv('SMTP_PORT') ?? '587');
  const smtpUser = getEnv('SMTP_USERNAME');
  const smtpPass = getEnv('SMTP_PASSWORD');
  const smtpUseTls = (getEnv('SMTP_USE_TLS') ?? 'true').toLowerCase() === 'true';
  const fromEmail = getEnv('SMTP_FROM_EMAIL') || 'info@ecuador-it.com';
  const fromName = getEnv('SMTP_FROM_NAME') || 'ECUADOR-IT Ciberseguridad';
  const toEmail = getEnv('CONTACT_TO_EMAIL') || fromEmail;

  if (deliveryMode !== 'smtp' || !smtpHost || !smtpUser || !smtpPass) {
    return new Response(
      JSON.stringify({
        error:
          'El servicio de correo aún no está configurado en el servidor. Escríbenos por WhatsApp al ' +
          siteConfig.contact.phoneDisplay +
          '.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpUseTls && smtpPort !== 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    const html = `
      <h2>Nueva consulta desde ecuador-it.com</h2>
      <p><strong>Nombre:</strong> ${escapeHtml(safeName)}</p>
      <p><strong>Correo:</strong> ${escapeHtml(safeEmail)}</p>
      <p><strong>Teléfono:</strong> ${escapeHtml(phone || 'No proporcionado')}</p>
      <p><strong>Área de interés:</strong> ${escapeHtml(safeService)}</p>
      <hr />
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
    `;

    const text = [
      'Nueva consulta desde ecuador-it.com',
      `Nombre: ${safeName}`,
      `Correo: ${safeEmail}`,
      `Teléfono: ${phone || 'No proporcionado'}`,
      `Área de interés: ${safeService}`,
      '',
      'Mensaje:',
      message,
    ].join('\n');

    await transporter.sendMail({
      from: `"${sanitizeHeaderValue(fromName).replaceAll('"', '')}" <${sanitizeHeaderValue(fromEmail)}>`,
      to: sanitizeHeaderValue(toEmail),
      replyTo: safeEmail,
      subject: `[ECUADOR-IT Web] ${sanitizeHeaderValue(safeService)} — ${safeName}`,
      text,
      html,
    });

    return new Response(
      JSON.stringify({
        message: 'Gracias por contactarnos. Un especialista de ECUADOR-IT te responderá pronto.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch {
    return new Response(
      JSON.stringify({
        error: 'No se pudo entregar el correo en este momento. Intenta nuevamente o escríbenos por WhatsApp.',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
