import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { CheckCircle2, Loader2, Send, ShieldCheck, X } from 'lucide-react';

interface ContactFormProps {
  serviceOptions: string[];
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  accepted?: string;
}

const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]*$/;

export default function ContactForm({ serviceOptions }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(serviceOptions[0] ?? 'Consulta general');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (privacyOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [privacyOpen]);

  const validateFields = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      errors.name = 'Ingrese su nombre completo (entre 2 y 80 caracteres).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 100) {
      errors.email = 'Ingrese un correo electrónico válido.';
    }
    if (trimmedPhone.length > 20 || !PHONE_REGEX.test(trimmedPhone)) {
      errors.phone = 'Use solo números, espacios y símbolos + ( ) - (máximo 20 caracteres).';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Describa brevemente su requerimiento (mínimo 10 caracteres).';
    } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      errors.message = `El detalle no puede superar los ${MAX_MESSAGE_LENGTH} caracteres.`;
    }
    if (!accepted) {
      errors.accepted = 'Debe aceptar la Política de Privacidad para enviar la consulta.';
    }

    return errors;
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const errors = validateFields();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus('error');
      setFeedback('Por favor revise los campos marcados antes de enviar.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: serviceOptions.includes(service) ? service : 'Consulta general',
          message: message.trim(),
          website,
        }),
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
      setFieldErrors({});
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
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Ej. María Fernanda López"
            className={`mt-2 w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none ${
              fieldErrors.name ? 'border-danger' : 'border-border-input'
            }`}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.name}</p>
          )}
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
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="nombre@empresa.com"
            className={`mt-2 w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none ${
              fieldErrors.email ? 'border-danger' : 'border-border-input'
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.email}</p>
          )}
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
            autoComplete="tel"
            aria-invalid={Boolean(fieldErrors.phone)}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+593 999 000 000"
            className={`mt-2 w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none ${
              fieldErrors.phone ? 'border-danger' : 'border-border-input'
            }`}
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.phone}</p>
          )}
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
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Detalle de su requerimiento *
          </label>
          <span
            className={`font-mono text-[11px] ${
              message.length >= MAX_MESSAGE_LENGTH ? 'font-semibold text-danger' : 'text-text-muted'
            }`}
          >
            {message.length} / {MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <textarea
          id="contact-message"
          required
          minLength={10}
          maxLength={MAX_MESSAGE_LENGTH}
          rows={5}
          aria-invalid={Boolean(fieldErrors.message)}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Cuéntenos brevemente sobre su infraestructura, auditoría o proyecto..."
          className={`mt-2 w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent-text focus:outline-none ${
            fieldErrors.message ? 'border-danger' : 'border-border-input'
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-danger">{fieldErrors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-text-muted">
          <input
            type="checkbox"
            required
            checked={accepted}
            onChange={(e) => {
              setAccepted(e.target.checked);
              if (fieldErrors.accepted) setFieldErrors((prev) => ({ ...prev, accepted: undefined }));
            }}
            className="mt-0.5 h-4 w-4 rounded border-border-input accent-accent"
          />
          <span>
            He leído y acepto la{' '}
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                setPrivacyOpen(true);
              }}
              className="cursor-pointer font-semibold text-accent-text underline-offset-2 hover:underline"
            >
              Política de Privacidad
            </button>{' '}
            para el tratamiento seguro de esta consulta (LOPDP y estándares internacionales).
          </span>
        </label>
        {fieldErrors.accepted && (
          <p className="mt-1 text-xs text-danger">{fieldErrors.accepted}</p>
        )}
      </div>

      {/* Modal nativo <dialog> de Política de Privacidad (mantiene el formulario intacto, 0 storage) */}
      <dialog
        ref={dialogRef}
        onClose={() => setPrivacyOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setPrivacyOpen(false);
        }}
        aria-labelledby="modal-privacidad-titulo"
        className="m-auto w-[min(92vw,40rem)] max-h-[85dvh] overflow-hidden rounded-3xl border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b border-border bg-bg/80 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent-text">
              <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h3 id="modal-privacidad-titulo" className="text-sm font-bold text-text sm:text-base">
                Política de Privacidad
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                LOPDP Ecuador · Arquitectura Zero-Storage
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            aria-label="Cerrar Política de Privacidad"
            className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted hover:border-accent-text hover:text-text"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[56dvh] space-y-4 overflow-y-auto px-5 py-5 text-xs leading-relaxed text-text-muted sm:px-6 sm:text-sm">
          <div>
            <h4 className="font-bold text-text">1. Responsable del Tratamiento</h4>
            <p className="mt-1">
              <strong className="text-text">ECUADOR-IT</strong> (Quito - Norte, Pichincha - Ecuador)
              trata los datos que proporcionas voluntariamente únicamente para responder tu consulta
              técnica o comercial.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-text">2. Navegación Zero-Storage</h4>
            <p className="mt-1">
              No instalamos cookies de rastreo ni escribimos en almacenamiento local durante tu
              visita. Tipografías e iconos se alojan localmente sin peticiones a terceros.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-text">3. Transmisión Cifrada (HTTPS + SMTP/TLS)</h4>
            <p className="mt-1">
              Tu nombre, correo, teléfono opcional y requerimiento se transmiten bajo cifrado HTTPS
              y se entregan mediante nuestro servidor corporativo SMTP con TLS exclusivamente a
              nuestro equipo. No vendemos ni cedemos datos a terceros ni enviamos newsletters.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-text">4. Tus Derechos</h4>
            <p className="mt-1">
              Conforme a la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador y
              estándares internacionales, puedes solicitar acceso, rectificación o eliminación de tus
              datos en cualquier momento.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-bg/80 px-5 py-4 sm:px-6">
          <a
            href="/privacidad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-accent-text hover:underline"
          >
            Ver documento completo ↗
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="btn-press rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-muted hover:text-text"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                setAccepted(true);
                setFieldErrors((prev) => ({ ...prev, accepted: undefined }));
                setPrivacyOpen(false);
              }}
              className="btn-press rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-on-accent hover:bg-accent-hover"
            >
              He leído y aceptar
            </button>
          </div>
        </div>
      </dialog>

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
