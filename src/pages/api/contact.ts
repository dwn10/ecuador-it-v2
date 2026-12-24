import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { ContactPayloadSchema } from '@schemas/content';
import { siteConfig } from '@/lib/data';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const prerender = false;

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
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
      <p><strong>Teléfono:</strong> ${escapeHtml(phone || 'No proporcionado')}</p>
      <p><strong>Área de interés:</strong> ${escapeHtml(service)}</p>
      <hr />
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
    `;

    const text = [
      'Nueva consulta desde ecuador-it.com',
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone || 'No proporcionado'}`,
      `Área de interés: ${service}`,
      '',
      'Mensaje:',
      message,
    ].join('\n');

    await transporter.sendMail({
      from: `"${fromName.replaceAll('"', '')}" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `[ECUADOR-IT Web] ${service} — ${name}`,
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
