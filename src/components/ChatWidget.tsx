import { useEffect, useState, type SyntheticEvent } from 'react';
import { Bot, Send, X } from 'lucide-react';

interface ChatWidgetProps {
  phoneDisplay: string;
  aiNotice: string;
  quickTopics: string[];
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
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
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: '¡Hola! Soy el asistente de ECUADOR-IT. ¿Sobre qué servicio o producto deseas información?',
    },
  ]);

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

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const reply =
        data.reply ||
        data.error ||
        `No pude procesar tu consulta. Contáctanos por WhatsApp al ${phoneDisplay}.`;
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Hubo un problema de conexión. Puedes escribirnos directo por WhatsApp al ${phoneDisplay}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const showButton = atFooter || open;

  return (
    <div data-no-read="true" className="flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Asistente virtual de ECUADOR-IT"
          className="flex h-[440px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-border bg-bg px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-on-accent">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-text">Asistente ECUADOR-IT</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent-text">
                  IA Informativa
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-text-muted hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <p className="border-b border-border bg-surface-elevated px-3.5 py-2 text-[11px] leading-snug text-text-muted">
            {aiNotice}
          </p>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-auto bg-accent text-on-accent'
                    : 'border border-border bg-bg text-text'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="w-fit rounded-xl border border-border bg-bg px-3.5 py-2 text-xs text-text-muted">
                Escribiendo respuesta...
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-border bg-bg/70 px-3 py-2">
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
              className="min-w-0 flex-1 rounded-md border border-border-input bg-surface px-3 py-2 text-xs text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || input.trim().length < 2}
              aria-label="Enviar mensaje"
              className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-on-accent hover:bg-accent-hover disabled:opacity-50"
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
          className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-xs font-bold text-on-accent shadow-lg hover:bg-accent-hover"
        >
          <Bot className="h-4 w-4" aria-hidden="true" />
          <span>Asistente IA</span>
        </button>
      )}
    </div>
  );
}
