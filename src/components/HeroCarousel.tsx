import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from 'lucide-react';
import type { HeroData } from '@schemas/content';
import ParallaxDepthImage from './ParallaxDepthImage';

interface HeroCarouselProps {
  hero: HeroData;
}

export default function HeroCarousel({ hero }: HeroCarouselProps) {
  const { slides, metrics } = hero;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const current = slides[activeIndex];
  const isSignal = current.accentVariant === 'signal';

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Pilares tecnológicos de ECUADOR-IT"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden border-b border-border bg-black text-white"
    >
      {/* Escena WebGL 3D Interactiva por Pilar (60 FPS, 0 peticiones externas · DSGVO) */}
      <div className="absolute inset-0">
        <ParallaxDepthImage
          key={current.id}
          src={current.imageSrc}
          depthSrc={current.depthSrc}
          intensity={0.028}
          alt={`${current.title} — ECUADOR-IT`}
          className="h-full w-full"
        />
        {/* Degradado adaptable: más luminoso al centro en móvil y lateral en desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.52) 45%, rgba(0,0,0,0.88) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(96deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 44%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0.68) 100%), linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 35%, rgba(0,0,0,0.92) 100%)',
          }}
        />
      </div>

      {/* Contenido Hero + Callouts estilo Quantum-Human */}
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
              <ShieldCheck
                className={`h-4 w-4 ${isSignal ? 'text-[#ff7a52]' : 'text-[#63a8ff]'}`}
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/85">
                {current.eyebrow}
              </span>
            </div>

            <h1 className="heading-display mt-6 text-white">
              {current.title.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="bg-gradient-to-r from-[#63a8ff] via-[#38bdf8] to-[#93c5fd] bg-clip-text text-transparent">
                {current.title.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {current.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={current.ctaHref}
                className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1565d8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(21,101,216,0.45)] hover:bg-[#1d74f2] sm:w-auto"
              >
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={current.secondaryCtaHref}
                className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:border-[#63a8ff] hover:bg-white/10 sm:w-auto"
              >
                {current.secondaryCtaLabel}
              </a>
            </div>
          </div>

          {/* Callouts técnicos flotantes sobre el núcleo 3D (dinámicos por pilar) */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-between lg:gap-24">
            <div className="rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 backdrop-blur-md">
              <p className="font-mono text-xs font-bold text-[#63a8ff]">
                {current.calloutTop.title}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/65">
                {current.calloutTop.subtitle}
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 backdrop-blur-md">
              <p className="font-mono text-xs font-bold text-[#ff7a52]">
                {current.calloutBottom.title}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/65">
                {current.calloutBottom.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Indicadores minimalistas en móvil (swipe + rotación automática) */}
        <div
          role="tablist"
          aria-label="Pilares de ECUADOR-IT"
          className="mt-8 flex items-center justify-center gap-2 lg:hidden"
        >
          {slides.map((slide, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={slide.badge}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  selected ? 'w-7 bg-[#63a8ff]' : 'w-1.5 bg-white/30'
                }`}
              />
            );
          })}
        </div>

        {/* Dock Glassmorphism horizontal (solo escritorio) */}
        <div className="mt-14 hidden rounded-2xl border border-white/15 bg-black/65 p-3 backdrop-blur-xl lg:block">
          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label="Seleccionar pilar"
              className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-2 overflow-x-auto pb-0.5 lg:grid lg:grid-cols-5 lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {slides.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPaused(true);
                    }}
                    className={`flex shrink-0 snap-start items-center justify-between gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-xs transition-all lg:shrink lg:whitespace-normal ${
                      selected
                        ? 'border border-[#63a8ff]/70 bg-[#1565d8]/25 font-bold text-white shadow-[0_0_20px_rgba(21,101,216,0.28)]'
                        : 'border border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white lg:border-transparent lg:bg-transparent'
                    }`}
                  >
                    <span className="lg:truncate">{slide.badge}</span>
                    <span className="font-mono text-[10px] text-[#63a8ff]">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-1 border-l border-white/10 pl-2 lg:flex">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Pilar anterior"
                className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#63a8ff]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                aria-pressed={paused}
                className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#63a8ff]"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente pilar"
                className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#63a8ff]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Franja de métricas de confianza */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="bg-gradient-to-r from-[#63a8ff] to-[#38bdf8] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-white/70 sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
