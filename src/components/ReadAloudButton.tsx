import { useEffect, useRef, useState } from 'react';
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
    'video',
    'canvas',
    'dialog',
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

  // Add natural pauses after block elements (detached nodes don't compute innerText layout reliably on mobile)
  clone.querySelectorAll('h1, h2, h3, h4, h5, p, li, blockquote, dt, dd').forEach((el) => {
    const txt = el.textContent?.trim();
    if (txt && !/[.!?:;]$/.test(txt)) {
      el.append('. ');
    } else {
      el.append(' ');
    }
  });

  const rawText = clone.textContent || '';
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

/**
 * Splits long text into ~200-char sentence chunks.
 * Essential for Android Chrome and iOS Safari, which silently abort utterances > 250-4000 chars.
 */
function splitIntoChunks(text: string, maxLen = 200): string[] {
  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
  const chunks: string[] = [];
  let current = '';

  for (const raw of sentences) {
    const sentence = raw.trim();
    if (!sentence) continue;

    if (current.length + sentence.length + 1 <= maxLen) {
      current = current ? `${current} ${sentence}` : sentence;
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        // Hard-wrap very long sentences on word boundaries
        const words = sentence.split(/\s+/);
        let part = '';
        for (const word of words) {
          if (part.length + word.length + 1 <= maxLen) {
            part = part ? `${part} ${word}` : word;
          } else {
            if (part) chunks.push(part);
            part = word;
          }
        }
        current = part;
      }
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

function pickSpanishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const spanish = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (spanish.length === 0) return null;

  const preferred =
    spanish.find((v) => /natural|neural|google|microsoft|paulina|monica|helena|jorge/i.test(v.name)) ??
    spanish.find((v) => /es[-_](ec|419|us|mx|es)/i.test(v.lang)) ??
    spanish[0];

  return preferred;
}

export default function ReadAloudButton({
  targetSelector = '#contenido-principal',
}: ReadAloudButtonProps) {
  const [state, setState] = useState<SpeechState>('idle');
  const [supported, setSupported] = useState(true);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const activeRunIdRef = useRef<number>(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    const stopOnHide = () => {
      if (document.hidden) {
        activeRunIdRef.current += 1;
        window.speechSynthesis.cancel();
        utteranceRef.current = null;
        setState('idle');
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        activeRunIdRef.current += 1;
        window.speechSynthesis.cancel();
        utteranceRef.current = null;
        setState('idle');
      }
    };

    window.addEventListener('keydown', handleEscape);
    document.addEventListener('visibilitychange', stopOnHide);

    return () => {
      activeRunIdRef.current += 1;
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.removeEventListener('keydown', handleEscape);
      document.removeEventListener('visibilitychange', stopOnHide);
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, []);

  const speakChunk = (index: number, runId: number) => {
    if (runId !== activeRunIdRef.current) return;

    const chunks = chunksRef.current;
    if (index >= chunks.length) {
      utteranceRef.current = null;
      chunkIndexRef.current = 0;
      setState('idle');
      return;
    }

    chunkIndexRef.current = index;
    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    const availableVoices =
      voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
    const voice = pickSpanishVoice(availableVoices);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-ES';
    }
    utterance.rate = 1.0;

    // Keep strong reference to prevent mobile GC from dropping onend callbacks
    utteranceRef.current = utterance;

    utterance.onstart = () => {
      if (runId === activeRunIdRef.current) setState('speaking');
    };

    utterance.onend = () => {
      if (runId !== activeRunIdRef.current) return;
      speakChunk(index + 1, runId);
    };

    utterance.onerror = (event) => {
      if (runId !== activeRunIdRef.current) return;
      // Ignore intentional cancel/interrupted errors
      if (event.error === 'canceled' || event.error === 'interrupted') return;
      utteranceRef.current = null;
      setState('idle');
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = () => {
    if (!supported) return;

    // Custom chunk-based pause/resume (works reliably on Android Chrome & iOS Safari)
    if (state === 'speaking') {
      activeRunIdRef.current += 1;
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setState('paused');
      return;
    }

    if (state === 'paused' && chunksRef.current.length > 0) {
      const runId = ++activeRunIdRef.current;
      setState('speaking');
      speakChunk(chunkIndexRef.current, runId);
      return;
    }

    const cleanText = extractCleanSpeechText(targetSelector);
    if (!cleanText) return;

    chunksRef.current = splitIntoChunks(cleanText, 200);
    chunkIndexRef.current = 0;
    const runId = ++activeRunIdRef.current;

    // Avoid calling cancel() when idle — on Android/iOS it can cancel the immediately following speak()
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }

    setState('speaking');
    speakChunk(0, runId);
  };

  const handleStop = () => {
    if (!supported) return;
    activeRunIdRef.current += 1;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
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
