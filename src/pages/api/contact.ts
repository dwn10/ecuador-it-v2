import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { ContactPayloadSchema } from '@schemas/content';
import { siteConfig } from '@/lib/data';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const prerender = false;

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

  const apiKey = import.meta.env.RESEND_API_KEY;
  const fromEmail = import.meta.env.RESEND_FROM_EMAIL || 'ECUADOR-IT <no-reply@ecuador-it.com>';
  const toEmail = import.meta.env.CONTACT_TO_EMAIL || siteConfig.contact.email;

  if (!apiKey) {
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
    const resend = new Resend(apiKey);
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

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[ECUADOR-IT Web] ${service} — ${name}`,
      html,
    });

    if (error) {
      return new Response(
        JSON.stringify({ error: 'No se pudo entregar el correo en este momento. Intenta más tarde.' }),
        { status: 502, headers: { 'Content-Type': 'application/json' } },
      );
    }

    return new Response(
      JSON.stringify({
        message: 'Gracias por contactarnos. Un especialista de ECUADOR-IT te responderá pronto.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'Ocurrió un error al enviar tu consulta. Intenta nuevamente.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
