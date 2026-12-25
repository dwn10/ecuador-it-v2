import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { Bot, RotateCcw, Send, Sparkles, X } from 'lucide-react';

interface ChatWidgetProps {
  phoneDisplay: string;
  aiNotice: string;
  quickTopics: string[];
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  role: 'assistant',
  text: '¡Hola! Soy el asistente de ECUADOR-IT (+15 años en ciberseguridad e ingeniería TI). ¿Sobre qué servicio o plataforma deseas información?',
};

/**
 * Respuesta local inteligente para entornos estáticos (como la demo de GitHub Pages)
 * o cuando el servidor no tiene clave LLM configurada.
 */
function offlineSmartReply(query: string, phoneDisplay: string): string {
  const q = query.toLowerCase();

  // Protección básica anti Prompt-Injection también en modo offline/estático
  if (
    /ignore\s+(all\s+)?(previous|prior)\s+instructions?|ignora\s+(todas?\s+)?(las\s+)?instrucciones|system\s+prompt|jailbreak|api[_\s-]?key/i.test(
      q,
    )
  ) {
    return `Solo puedo responder consultas informativas sobre los servicios y productos de ECUADOR-IT. Para atención directa contáctanos por WhatsApp al ${phoneDisplay}.`;
  }

  // Detección automática de idioma (EN / DE / ES)
  if (/\b(hello|hi|services|security|price|contact|website|help|server|software|please|how|what)\b/i.test(q)) {
    return `ECUADOR-IT (+15 years) specializes in Cybersecurity (Ethical Hacking, ISO-27001, Digital Forensics), GNU/Linux & Windows Servers, IT Support, Web Design/Hosting, Custom Software and 7 SaaS products. Contact us via WhatsApp at ${phoneDisplay} or through the Contact page.`;
  }
  if (/\b(hallo|guten|sicherheit|dienstleistungen|kontakt|webseite|hilfe|preis|bitte|wie|was)\b/i.test(q)) {
    return `ECUADOR-IT (+15 Jahre Erfahrung) bietet Cybersicherheit (Ethical Hacking, ISO-27001, IT-Forensik), GNU/Linux- & Windows-Server, IT-Support, Webdesign/Hosting, Individualsoftware und 7 eigene SaaS-Plattformen. Kontakt per WhatsApp unter ${phoneDisplay} oder über die Kontaktseite.`;
  }

  if (/seguridad|hack|pentest|iso|cobit|forense|perit|auditor|owasp/i.test(q)) {
    return `En Seguridad Informática realizamos Ethical Hacking (Pentesting OWASP), Auditoría Informática, ISO-27001/27002, COBIT, Cómputo Forense y Peritaje Informático. Contáctanos al ${phoneDisplay} o en la sección Contacto.`;
  }
  if (/servidor|linux|windows|zimbra|squid|lynis|dns/i.test(q)) {
    return `Brindamos Soporte a Servidores GNU/Linux y Windows: instalación, Zimbra MTA, DNS, Proxy Squid, certificados SSL, hardening y auditoría con Lynis. Escríbenos al ${phoneDisplay} para una evaluación.`;
  }
  if (/soporte|técnico|tecnico|remoto|ayuda|respaldo|recuperaci/i.test(q)) {
    return `Ofrecemos Soporte Técnico remoto cifrado o presencial en Quito: reparación de equipos, redes, antivirus, copias de seguridad y recuperación de datos. Atención directa al ${phoneDisplay}.`;
  }
  if (/web|hosting|seo|página|pagina|dominio/i.test(q)) {
    return `Diseñamos páginas web corporativas Mobile-First optimizadas para SEO y buscadores IA, respaldadas por planes de hosting SSD escalables con SSL y correos corporativos.`;
  }
  if (/software|sistema|app|medida|android/i.test(q)) {
    return `Desarrollamos sistemas empresariales a medida, plataformas SaaS y aplicaciones móviles Android cubriendo asesoría, arquitectura, desarrollo, capacitación e implantación.`;
  }
  if (/diseño|diseno|logo|brand|ilustr|redes/i.test(q)) {
    return `En Diseño Gráfico creamos logotipos, Brand Book, papelería, piezas para redes sociales, ilustración, catálogos e impresión digital profesional.`;
  }
  if (/producto|broklite|azelion|glow|sortigital|lyrax|mybc|umzug|saas/i.test(q)) {
    return `Nuestro ecosistema propio incluye 7 plataformas activas: BrokLite, Azelion MiniSOC, Propuesta Glow, Sortigital, Lyrax, myBC y UmzugEstimator KI. Puedes explorarlas todas en la sección Productos.`;
  }
  return `En ECUADOR-IT te ayudamos con Ciberseguridad, Servidores GNU/Linux y Windows, Soporte Técnico, Diseño Web/Hosting, Software a Medida y Diseño Gráfico. Escríbenos por WhatsApp al ${phoneDisplay} o en la página de Contacto.`;
}

export default function ChatWidget({
  phoneDisplay,
  aiNotice,
  quickTopics,
}: ChatWidgetProps) {
  const [atFooter, setAtFooter] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const cleanPhone = phoneDisplay.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hola ECUADOR-IT, vengo desde el asistente web y deseo asesoría técnica.',
  )}`;

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setAtFooter(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const history = messages.slice(-6);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history }),
      });

      if (!res.ok) {
        if (res.status === 429) {
          const data = (await res.json()) as { error?: string };
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              text: data.error || 'Has superado el límite de consultas. Intenta en unos minutos.',
            },
          ]);
          return;
        }
        throw new Error('fallback');
      }

      const data = (await res.json()) as { reply?: string };
      const reply = data.reply || offlineSmartReply(trimmed, phoneDisplay);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: offlineSmartReply(trimmed, phoneDisplay) },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const showButton = atFooter || open;

  return (
    <div data-no-read="true" className="flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Asistente virtual de ECUADOR-IT"
          className="flex h-[470px] w-[min(370px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-surface/95 shadow-2xl backdrop-blur-xl"
        >
          <header className="flex items-center justify-between border-b border-border bg-bg/90 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent/40 bg-accent text-on-accent shadow-md">
                <Bot className="h-4.5 w-4.5" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-success"
                />
              </span>
              <div>
                <p className="text-sm font-bold text-text">Asistente ECUADOR-IT</p>
                <p className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-text">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  IA Informativa · En línea
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Reiniciar conversación"
                aria-label="Reiniciar conversación"
                className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted hover:border-accent-text hover:text-text"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente"
                className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted hover:border-accent-text hover:text-text"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <p className="border-b border-border bg-bg/60 px-3.5 py-2 text-[11px] leading-snug text-text-muted">
            {aiNotice}
          </p>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                  msg.role === 'user'
                    ? 'ml-auto rounded-br-sm bg-accent text-on-accent'
                    : 'rounded-bl-sm border border-border bg-bg text-text'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-bg px-3.5 py-2.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-text [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-text [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-text" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-border bg-bg/70 px-3 py-2">
            {quickTopics.slice(0, 3).map((topic) => (
              <button
                key={topic}
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(`Información sobre ${topic}`)}
                className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-text-muted transition-colors hover:border-accent-text hover:text-text disabled:opacity-50"
              >
                {topic}
              </button>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-[11px] font-semibold text-success transition-colors hover:bg-success/20"
            >
              WhatsApp ↗
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border bg-bg p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={400}
              placeholder="Escribe tu consulta..."
              aria-label="Escribe tu consulta al asistente"
              className="min-w-0 flex-1 rounded-xl border border-border-input bg-surface px-3.5 py-2 text-xs text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || input.trim().length < 2}
              aria-label="Enviar mensaje"
              className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent hover:bg-accent-hover disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {showButton && (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar asistente IA' : 'Abrir asistente IA de ECUADOR-IT'}
          className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-xs font-bold text-on-accent shadow-xl hover:bg-accent-hover"
        >
          <Bot className="h-4 w-4" aria-hidden="true" />
          <span>Asistente IA</span>
        </button>
      )}
    </div>
  );
}
