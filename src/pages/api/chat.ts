import type { APIRoute } from 'astro';
import { z } from 'zod';
import { productsData, servicesData, siteConfig } from '@/lib/data';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const prerender = false;

const ChatRequestSchema = z.object({
  message: z.string().trim().min(2).max(400),
});

function buildSystemPrompt(): string {
  const servicesSummary = servicesData
    .map((s) => `- ${s.title} (/servicios/${s.slug}): ${s.shortDesc}`)
    .join('\n');
  const productsSummary = productsData
    .map((p) => `- ${p.name} (/productos/${p.slug}): ${p.tagline}. ${p.summary}`)
    .join('\n');

  return [
    `Eres el asistente virtual oficial de ${siteConfig.brand.name} (${siteConfig.brand.domain}).`,
    'Responde siempre en español, de forma concisa, profesional y útil (máximo 4 frases).',
    'No inventes precios, ni ofrezcas pasarelas de pago (esta web es informativa).',
    `Contacto oficial: WhatsApp/Teléfono ${siteConfig.contact.phoneDisplay}, correo ${siteConfig.contact.email}, ubicación ${siteConfig.contact.location}.`,
    'Servicios disponibles:\n' + servicesSummary,
    'Productos propios:\n' + productsSummary,
  ].join('\n\n');
}

function localFallbackReply(query: string): string {
  const q = query.toLowerCase();

  const matchedService = servicesData.find(
    (s) =>
      q.includes(s.title.toLowerCase()) ||
      q.includes(s.slug.replaceAll('-', ' ')) ||
      (s.slug === 'seguridad-informatica' && /hack|pentest|iso|cobit|forense|auditor/i.test(q)) ||
      (s.slug === 'soporte-a-servidores' && /servidor|linux|windows/i.test(q)) ||
      (s.slug === 'hosting-disenio-web' && /web|hosting|seo|página|pagina/i.test(q)) ||
      (s.slug === 'desarrollo-de-sistemas' && /software|sistema|app|medida/i.test(q)) ||
      (s.slug === 'disenio-grafico' && /logo|diseño|diseno|brand|ilustr/i.test(q)) ||
      (s.slug === 'soporte-tecnico' && /soporte|ayuda|remoto|técnico|tecnico/i.test(q)),
  );

  if (matchedService) {
    return `${matchedService.title}: ${matchedService.shortDesc} Puedes ver el detalle en /servicios/${matchedService.slug} o escribirnos al ${siteConfig.contact.phoneDisplay}.`;
  }

  const matchedProduct = productsData.find(
    (p) => q.includes(p.name.toLowerCase()) || q.includes(p.slug.replaceAll('-', ' ')),
  );

  if (matchedProduct) {
    return `${matchedProduct.name} — ${matchedProduct.tagline}. ${matchedProduct.summary} Conoce más en /productos/${matchedProduct.slug}.`;
  }

  return `En ECUADOR-IT te apoyamos con Seguridad Informática (Ethical Hacking, ISO-27001), Soporte a Servidores, Desarrollo a medida, Diseño Web y Soporte Técnico. Contáctanos en /contacto o por WhatsApp al ${siteConfig.contact.phoneDisplay}.`;
}

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`chat:${ip}`, 15, 10 * 60 * 1000);

  if (!limit.allowed) {
    return new Response(
      JSON.stringify({ error: 'Has superado el límite de consultas. Intenta en unos minutos.' }),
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
    return new Response(JSON.stringify({ error: 'Solicitud inválida.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: 'Escribe una consulta entre 2 y 400 caracteres.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const userMessage = parsed.data.message;
  const groqKey = import.meta.env.GROQ_API_KEY;

  if (groqKey) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          temperature: 0.3,
          max_tokens: 240,
          messages: [
            { role: 'system', content: buildSystemPrompt() },
            { role: 'user', content: userMessage },
          ],
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return new Response(JSON.stringify({ reply }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }
    } catch {
      // Continúa con respuesta determinista local si el proveedor falla
    }
  }

  return new Response(JSON.stringify({ reply: localFallbackReply(userMessage) }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
