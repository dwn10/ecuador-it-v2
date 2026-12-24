import { useEffect, useState } from 'react';
import { Code2, Headset, RotateCw, Shield } from 'lucide-react';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  tags: string[];
  accentGradient: string;
  frontRoleClass: string;
  frontHoverClass: string;
  backBorderClass: string;
  backTextClass: string;
  iconBoxClass: string;
  icon: 'shield' | 'code' | 'headset';
  image?: string;
  linkedinUrl?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'andres',
    initials: 'AA',
    name: 'Andrés Almeida',
    role: 'CEH',
    specialty: 'Seguridad IT & Desarrollo de Software',
    bio: 'Especialista en seguridad de la información, auditoría ISO-27001, pruebas de penetración y arquitectura de plataformas tecnológicas seguras para empresas e instituciones.',
    tags: ['Ethical Hacking', 'ISO-27001', 'Arquitectura'],
    accentGradient: 'from-amber-400/30 via-amber-400/5 to-transparent',
    frontRoleClass: 'text-amber-300',
    frontHoverClass: 'group-hover:text-amber-300',
    backBorderClass: 'border-amber-400/45 shadow-[0_0_45px_rgba(245,158,11,0.18)]',
    backTextClass: 'text-amber-600 dark:text-amber-400',
    iconBoxClass: 'border-amber-400/40 text-amber-600 dark:text-amber-400',
    icon: 'shield',
    image: '/images/team/andres-almeida.webp',
    linkedinUrl: 'https://www.linkedin.com/in/jaime-andr%C3%A9s-almeida-baja%C3%B1a-96642238/',
  },
  {
    id: 'darwin',
    initials: 'DP',
    name: 'Darwin Paz',
    role: 'Co-fundador',
    specialty: 'Marketing & Desarrollo de Software',
    bio: 'Arquitecto de software y estratega de marketing digital enfocado en aplicaciones web y móviles escalables. Impulsa la innovación integrando inteligencia artificial (IA) y diseño visual en procesos empresariales.',
    tags: ['Software & IA', 'Marketing Digital', 'Diseño UI/UX'],
    accentGradient: 'from-blue-500/30 via-blue-500/5 to-transparent',
    frontRoleClass: 'text-[#63a8ff]',
    frontHoverClass: 'group-hover:text-[#63a8ff]',
    backBorderClass: 'border-accent/45 shadow-[0_0_45px_rgba(21,101,216,0.18)]',
    backTextClass: 'text-accent-text',
    iconBoxClass: 'border-accent/40 text-accent-text',
    icon: 'code',
    image: '/images/team/darwin-paz.webp',
    linkedinUrl: 'https://www.linkedin.com/in/d-paz-6b24a6435/',
  },
  {
    id: 'cesar',
    initials: 'CA',
    name: 'César Andaluz',
    role: 'Supervisor de Soporte',
    specialty: 'Sistemas & Consultoría',
    bio: 'Lidera la atención técnica remota y presencial, administración de estaciones y servidores, mantenimiento preventivo y consultoría operativa para PYMES y particulares.',
    tags: ['Soporte 24/7', 'Infraestructura', 'Consultoría TI'],
    accentGradient: 'from-red-500/30 via-red-500/5 to-transparent',
    frontRoleClass: 'text-red-400',
    frontHoverClass: 'group-hover:text-red-400',
    backBorderClass: 'border-red-500/45 shadow-[0_0_45px_rgba(239,68,68,0.18)]',
    backTextClass: 'text-red-600 dark:text-red-400',
    iconBoxClass: 'border-red-500/40 text-red-600 dark:text-red-400',
    icon: 'headset',
    image: '/images/team/cesar-andaluz.webp',
  },
];

function MemberIcon({ kind }: { kind: TeamMember['icon'] }) {
  if (kind === 'shield') return <Shield className="h-7 w-7" aria-hidden="true" />;
  if (kind === 'code') return <Code2 className="h-7 w-7" aria-hidden="true" />;
  return <Headset className="h-7 w-7" aria-hidden="true" />;
}

export default function TeamFlipCards() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [isProtected, setIsProtected] = useState(true);

  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (
        event.key === 'PrintScreen' ||
        event.key === 'F12' ||
        (event.ctrlKey && (key === 's' || key === 'p' || key === 'u')) ||
        (event.ctrlKey && event.shiftKey && (key === 'i' || key === 'j' || key === 'c'))
      ) {
        event.preventDefault();
        if (event.key === 'PrintScreen') {
          setIsProtected(false);
          window.setTimeout(() => setIsProtected(true), 1200);
        }
      }
    };

    const handleVisibility = () => setIsProtected(!document.hidden);
    const handleBlur = () => setIsProtected(false);
    const handleFocus = () => setIsProtected(true);

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const toggleFlip = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`select-none transition-all duration-300 ${
        !isProtected ? 'pointer-events-none scale-[0.98] blur-2xl' : ''
      }`}
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-8">
        {TEAM_MEMBERS.map((member) => {
          const isFlipped = Boolean(flipped[member.id]);
          return (
            <div key={member.id} className="mx-auto w-full max-w-[340px]">
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggleFlip(member.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleFlip(member.id);
                  }
                }}
                aria-pressed={isFlipped}
                aria-label={`${member.name}, ${member.role}. Pulsa para girar la tarjeta y ver su perfil.`}
                className="perspective-1000 group relative block h-[430px] w-full cursor-pointer text-left focus-visible:outline-none sm:h-[450px]"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Cara Frontal */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[2.25rem] border border-border bg-surface shadow-2xl">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b ${member.accentGradient}`}
                    />

                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        draggable={false}
                        loading="lazy"
                        className="h-full w-full object-cover object-top saturate-[0.82] contrast-110 transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-100"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center bg-bg pb-24">
                        <img
                          src="/images/ec-it-core.svg"
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="pointer-events-none absolute h-56 w-56 object-contain opacity-15 dark:opacity-20"
                        />
                        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-accent/40 bg-surface font-mono text-3xl font-extrabold text-accent-text shadow-lg transition-transform duration-500 group-hover:scale-105">
                          {member.initials}
                        </div>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/35 to-transparent dark:from-black/95"
                    />

                    <div className="absolute inset-x-0 bottom-8 z-30 px-6 text-center">
                      <h3
                        className={`text-2xl font-bold italic tracking-tight text-white transition-colors duration-300 ${member.frontHoverClass}`}
                      >
                        {member.name}
                      </h3>
                      <p
                        className={`mt-1.5 font-mono text-xs font-bold uppercase tracking-widest ${member.frontRoleClass}`}
                      >
                        {member.role}
                      </p>
                      <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/75">
                        {member.specialty}
                      </p>
                    </div>
                  </div>

                  {/* Cara Trasera (Bio + Especialidades, sin QR ni V-Card) */}
                  <div
                    className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-[2.25rem] border-2 bg-bg p-7 text-center ${member.backBorderClass}`}
                  >
                    <div
                      className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border bg-surface shadow-inner ${member.iconBoxClass}`}
                    >
                      <MemberIcon kind={member.icon} />
                    </div>

                    <h3 className="text-lg font-extrabold uppercase tracking-widest text-text">
                      {member.name}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${member.backTextClass}`}
                    >
                      {member.role} · {member.specialty}
                    </p>

                    <p className="mt-4 text-xs leading-relaxed text-text-muted">{member.bio}</p>

                    <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                      {member.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold ${member.backTextClass}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`Perfil de LinkedIn de ${member.name}`}
                          className="btn-press inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-on-accent shadow-sm transition-colors hover:bg-accent-hover"
                        >
                          <LinkedInIcon className="h-3.5 w-3.5" />
                          LinkedIn
                        </a>
                      )}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest ${member.iconBoxClass}`}
                      >
                        <RotateCw className="h-3 w-3" aria-hidden="true" />
                        Girar tarjeta
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-text-muted">
                  Toca o haz clic para girar
                </p>
                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir LinkedIn de ${member.name}`}
                    className="btn-press inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-text transition-colors hover:border-accent-text hover:text-accent-text"
                  >
                    <LinkedInIcon className="h-3 w-3" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
