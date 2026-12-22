import { useState, type SyntheticEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

interface ContactFormProps {
  serviceOptions: string[];
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm({ serviceOptions }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(serviceOptions[0] ?? 'Consulta general');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!accepted || status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, service, message, website }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'No se pudo enviar su mensaje. Revise los campos e intente nuevamente.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Mensaje enviado correctamente. Nuestro equipo le responderá pronto.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setAccepted(false);
    } catch {
      setStatus('error');
      setFeedback('Error de conexión. También puede escribirnos directamente por WhatsApp.');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-2xl border border-success/40 bg-bg p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold text-text">¡Consulta recibida!</h3>
        <p className="mt-2 text-sm text-text-muted">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-press mt-6 rounded-md border border-border bg-surface px-4 py-2 text-xs font-semibold text-text hover:border-accent-text"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-bg p-6 sm:p-8"
    >
      {/* Campo Honeypot anti-spam silencioso (oculto para usuarios reales) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Sitio web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Nombre completo *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. María Fernanda López"
            className="mt-2 w-full rounded-md border border-border-input bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Correo electrónico *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={100}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="mt-2 w-full rounded-md border border-border-input bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Teléfono / WhatsApp (opcional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+593 999 000 000"
            className="mt-2 w-full rounded-md border border-border-input bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Área de interés
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 w-full rounded-md border border-border-input bg-surface px-3.5 py-2.5 text-sm text-text focus:border-accent-text focus:outline-none"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
          Detalle de su requerimiento *
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          maxLength={1500}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntenos brevemente sobre su infraestructura, auditoría o proyecto..."
          className="mt-2 w-full rounded-md border border-border-input bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-text-muted">
        <input
          type="checkbox"
          required
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border-input accent-accent"
        />
        <span>
          He leído y acepto la{' '}
          <a href="/privacidad" className="font-semibold text-accent-text hover:underline">
            Política de Privacidad
          </a>{' '}
          para el tratamiento seguro de esta consulta (LOPDP y estándares internacionales).
        </span>
      </label>

      {status === 'error' && feedback && (
        <p role="alert" className="rounded-md border border-danger/40 bg-surface px-3.5 py-2.5 text-xs font-medium text-danger">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting' || !accepted}
        className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-on-accent hover:bg-accent-hover disabled:opacity-50"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando consulta...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Enviar Consulta
          </>
        )}
      </button>
    </form>
  );
}
