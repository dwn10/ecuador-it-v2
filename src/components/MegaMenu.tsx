import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Code2,
  Download,
  Globe,
  Headset,
  Layers,
  Menu,
  Palette,
  Server,
  Shield,
  X,
} from 'lucide-react';
import type { NavigationData } from '@schemas/content';

interface MegaMenuProps {
  navigation: NavigationData;
  currentPath: string;
}

type OpenMenu = 'services' | 'technology' | null;

function ServiceIcon({ name }: { name?: string }) {
  const cls = 'h-5 w-5 shrink-0 text-accent-text';
  switch (name) {
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'headset':
      return <Headset className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'download':
      return <Download className={cls} aria-hidden="true" />;
    default:
      return <Shield className={cls} aria-hidden="true" />;
  }
}

export default function MegaMenu({ navigation, currentPath }: MegaMenuProps) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openWithCancel = (menu: OpenMenu) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  return (
    <div ref={navRef} className="flex items-center">
      {/* Navegación Desktop */}
      <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
        <a
          href="/"
          className={`rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
            isActive('/') ? 'text-accent-text' : 'text-text hover:text-accent-text'
          }`}
        >
          INICIO
        </a>

        <a
          href="/nosotros"
          className={`rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
            isActive('/nosotros') || isActive('/portafolio')
              ? 'text-accent-text'
              : 'text-text hover:text-accent-text'
          }`}
        >
          NOSOTROS
        </a>

        {/* Mega-Menú SERVICIOS (2 columnas limpias, puente hover sin hueco + retardo suave) */}
        <div
          className="relative"
          onMouseEnter={() => openWithCancel('services')}
          onMouseLeave={scheduleClose}
        >
          <button
            type="button"
            aria-expanded={openMenu === 'services'}
            aria-controls="megamenu-servicios"
            onClick={() => openWithCancel(openMenu === 'services' ? null : 'services')}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
              isActive('/servicios') ? 'text-accent-text' : 'text-text hover:text-accent-text'
            }`}
          >
            SERVICIOS
            <ChevronDown
              className={`h-4 w-4 transition-transform ${openMenu === 'services' ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {openMenu === 'services' && (
            <div
              id="megamenu-servicios"
              role="region"
              aria-label="Servicios de ECUADOR-IT"
              onMouseEnter={() => openWithCancel('services')}
              onMouseLeave={scheduleClose}
              className="absolute left-1/2 top-full z-50 w-[660px] -translate-x-1/2 pt-2.5"
            >
              <div className="origin-top rounded-2xl border border-border bg-surface p-5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-text">
                    Soluciones Corporativas TI
                  </span>
                  <a
                    href="/servicios"
                    className="text-xs font-semibold text-accent-text hover:underline"
                  >
                    Ver todos los servicios
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {navigation.megaMenuServices.map((item) => (
                    <a
                      key={item.slug}
                      href={item.href}
                      className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-border hover:bg-surface-elevated"
                    >
                      <div className="mt-0.5 rounded-md bg-bg p-2">
                        <ServiceIcon name={item.icon} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-text group-hover:text-accent-text">
                          {item.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-text-muted">
                          {item.subtitle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <a
          href="/productos"
          className={`rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
            isActive('/productos') ? 'text-accent-text' : 'text-text hover:text-accent-text'
          }`}
        >
          PRODUCTOS
        </a>

        {/* Desplegable TECNOLOGÍA (3 ítems depurados, puente hover sin hueco + retardo suave) */}
        <div
          className="relative"
          onMouseEnter={() => openWithCancel('technology')}
          onMouseLeave={scheduleClose}
        >
          <button
            type="button"
            aria-expanded={openMenu === 'technology'}
            aria-controls="dropdown-tecnologia"
            onClick={() => openWithCancel(openMenu === 'technology' ? null : 'technology')}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
              isActive('/tecnologia') ? 'text-accent-text' : 'text-text hover:text-accent-text'
            }`}
          >
            TECNOLOGÍA
            <ChevronDown
              className={`h-4 w-4 transition-transform ${openMenu === 'technology' ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {openMenu === 'technology' && (
            <div
              id="dropdown-tecnologia"
              role="region"
              aria-label="Recursos de Tecnología"
              onMouseEnter={() => openWithCancel('technology')}
              onMouseLeave={scheduleClose}
              className="absolute right-0 top-full z-50 w-72 pt-2.5"
            >
              <div className="origin-top rounded-2xl border border-border bg-surface p-3 shadow-2xl">
                {navigation.technologyDropdown.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-surface-elevated"
                  >
                    <ServiceIcon name={item.icon} />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text group-hover:text-accent-text">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 text-xs text-text-muted">{item.description}</p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Botón Menú Móvil */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text lg:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Drawer Móvil */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-surface p-5 shadow-2xl lg:hidden"
        >
          <div className="flex flex-col gap-3">
            <a href="/" className="rounded-md px-3 py-2 text-base font-semibold text-text hover:bg-surface-elevated">
              INICIO
            </a>
            <a href="/nosotros" className="rounded-md px-3 py-2 text-base font-semibold text-text hover:bg-surface-elevated">
              NOSOTROS
            </a>
            <a
              href="/productos"
              className={`rounded-md px-3 py-2 text-base font-semibold hover:bg-surface-elevated ${
                isActive('/productos') ? 'text-accent-text' : 'text-text'
              }`}
            >
              PRODUCTOS
            </a>
            <div className="rounded-lg border border-border bg-bg p-3">
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-text">
                Servicios
              </p>
              <div className="grid gap-2">
                {navigation.megaMenuServices.map((item) => (
                  <a
                    key={item.slug}
                    href={item.href}
                    className="flex items-center gap-2.5 rounded-md p-2 text-sm font-medium text-text hover:bg-surface"
                  >
                    <ServiceIcon name={item.icon} />
                    <span>{item.title}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-bg p-3">
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-text">
                Tecnología
              </p>
              <div className="grid gap-1.5">
                {navigation.technologyDropdown.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-md px-2 py-1.5 text-sm font-medium text-text hover:bg-surface"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <a
              href="/contacto"
              className="btn-press mt-1 inline-flex items-center justify-center rounded-md bg-accent px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-hover"
            >
              Contactar a ECUADOR-IT
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
