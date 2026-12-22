import { useEffect, useState } from 'react';
import { Pause, Play, Square } from 'lucide-react';

interface ReadAloudButtonProps {
  targetSelector?: string;
}

type SpeechState = 'idle' | 'speaking' | 'paused';

function extractCleanSpeechText(selector: string): string {
  const source = document.querySelector(selector);
  if (!source) return '';

  const clone = source.cloneNode(true) as HTMLElement;
  const noisySelectors = [
    'svg',
    'i',
    'img',
    'button',
    'input',
    'nav',
    'select',
    'script',
    'style',
    'code',
    'pre',
    'kbd',
    '[aria-hidden="true"]',
    '[data-no-read]',
  ];

  clone.querySelectorAll(noisySelectors.join(',')).forEach((el) => el.remove());

  const rawText = clone.innerText || clone.textContent || '';
  return rawText
    .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
    .replace(/https?:\/\/\S+/g, 'enlace')
    .replace(/[#*_~`>|]+/g, ' ')
    .replace(/%/g, ' por ciento')
    .replace(/\$/g, ' dólares ')
    .replace(/\//g, ', ')
    .replace(/\.{2,}/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickSpanishVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const spanish = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (spanish.length === 0) return null;

  const preferred = spanish.find((v) => /natural|neural|google|microsoft|helena|jorge/i.test(v.name));
  return preferred ?? spanish[0];
}

export default function ReadAloudButton({
  targetSelector = '#contenido-principal',
}: ReadAloudButtonProps) {
  const [state, setState] = useState<SpeechState>('idle');
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        window.speechSynthesis.cancel();
        setState('idle');
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleTogglePlay = () => {
    if (!supported) return;

    if (state === 'speaking') {
      window.speechSynthesis.pause();
      setState('paused');
      return;
    }

    if (state === 'paused') {
      window.speechSynthesis.resume();
      setState('speaking');
      return;
    }

    const cleanText = extractCleanSpeechText(targetSelector);
    if (!cleanText) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-EC';
    utterance.rate = 1.0;

    const voice = pickSpanishVoice();
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setState('speaking');
    utterance.onend = () => setState('idle');
    utterance.onerror = () => {
      window.speechSynthesis.cancel();
      setState('idle');
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setState('idle');
  };

  if (!supported) return null;

  return (
    <div
      data-no-read="true"
      className="inline-flex items-center gap-1 rounded-full border border-border bg-surface/90 p-1 shadow-xl backdrop-blur-xl transition-colors hover:border-accent-text sm:gap-1.5 sm:p-1.5 sm:pr-3.5"
    >
      <button
        type="button"
        onClick={handleTogglePlay}
        aria-label={
          state === 'speaking'
            ? 'Pausar lectura en voz alta'
            : state === 'paused'
              ? 'Reanudar lectura en voz alta'
              : 'Escuchar página en voz alta'
        }
        aria-pressed={state === 'speaking'}
        className="btn-press inline-flex items-center gap-2 rounded-full focus-visible:outline-none sm:gap-2.5"
      >
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-on-accent shadow-md sm:h-8 sm:w-8 ${
            state === 'speaking' ? 'animate-pulse' : ''
          }`}
          aria-hidden="true"
        >
          {state === 'speaking' ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5" />
          )}
        </span>
        <span className="hidden font-mono text-[11px] font-bold uppercase tracking-widest text-text sm:inline">
          {state === 'speaking' ? 'Pausar' : state === 'paused' ? 'Reanudar' : 'Escuchar'}
        </span>
      </button>

      {state !== 'idle' && (
        <button
          type="button"
          onClick={handleStop}
          aria-label="Detener lectura en voz alta"
          className="btn-press ml-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg text-text-muted hover:text-danger sm:ml-1"
        >
          <Square className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
