import React, { useState, useEffect, useRef } from 'react';
import { Episode } from '../types';

interface TeleprompterModalProps {
  isOpen: boolean;
  onClose: () => void;
  episodes: Episode[];
  initialEpisodeId?: number;
}

export const TeleprompterModal: React.FC<TeleprompterModalProps> = ({
  isOpen,
  onClose,
  episodes,
  initialEpisodeId
}) => {
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number>(initialEpisodeId || 1);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollSpeed, setScrollSpeed] = useState<number>(2); // 1-5
  const [fontSize, setFontSize] = useState<number>(36); // px
  const [isFlipped, setIsFlipped] = useState<boolean>(false); // mirror mode
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeEpisode = episodes.find((e) => e.id === selectedEpisodeId) || episodes[0];

  useEffect(() => {
    if (initialEpisodeId) {
      setSelectedEpisodeId(initialEpisodeId);
    }
  }, [initialEpisodeId]);

  // Handle auto-scroll loop
  useEffect(() => {
    let animationFrameId: number;
    const scrollStep = () => {
      if (isScrolling && scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop += scrollSpeed * 0.7;
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    };

    if (isScrolling) {
      animationFrameId = requestAnimationFrame(scrollStep);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isScrolling, scrollSpeed]);

  // Keyboard shortcut: Space toggles scroll, Escape closes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsScrolling((prev) => !prev);
      } else if (e.code === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col text-white">
      {/* Top Teleprompter Toolbar */}
      <div className="h-16 px-6 bg-stone-900 border-b border-stone-800 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            TELEPRÓNTER COLOMBIA FÓSIL
          </span>
          <select
            value={selectedEpisodeId}
            onChange={(e) => {
              setSelectedEpisodeId(Number(e.target.value));
              if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = 0;
              }
              setIsScrolling(false);
            }}
            className="bg-stone-800 text-stone-200 text-xs px-3 py-1.5 rounded border border-stone-700 focus:outline-none focus:border-amber-500"
          >
            {episodes.map((ep) => (
              <option key={ep.id} value={ep.id}>
                {ep.id < 10 ? `0${ep.id}` : ep.id}. {ep.title} (~{ep.audioDurationSeconds}s)
              </option>
            ))}
          </select>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 text-xs">
          {/* Scroll Toggle */}
          <button
            onClick={() => setIsScrolling(!isScrolling)}
            className={`px-4 py-1.5 rounded font-medium transition-colors cursor-pointer ${
              isScrolling
                ? 'bg-amber-600 text-white'
                : 'bg-stone-800 text-stone-200 hover:bg-stone-700'
            }`}
          >
            {isScrolling ? 'Pausar (Espacio)' : 'Iniciar (Espacio)'}
          </button>

          {/* Speed */}
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Velocidad:</span>
            <input
              type="range"
              min="1"
              max="6"
              value={scrollSpeed}
              onChange={(e) => setScrollSpeed(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
            <span className="font-mono">{scrollSpeed}x</span>
          </div>

          {/* Font Size */}
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Tamaño:</span>
            <button
              onClick={() => setFontSize((s) => Math.max(22, s - 4))}
              className="px-2 py-1 bg-stone-800 hover:bg-stone-700 rounded text-stone-300"
            >
              A-
            </button>
            <span className="font-mono">{fontSize}px</span>
            <button
              onClick={() => setFontSize((s) => Math.min(60, s + 4))}
              className="px-2 py-1 bg-stone-800 hover:bg-stone-700 rounded text-stone-300"
            >
              A+
            </button>
          </div>

          {/* Mirror / Flip for teleprompter glass */}
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
              isFlipped
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            Modo Espejo
          </button>

          {/* Close */}
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded cursor-pointer"
          >
            Cerrar (Esc)
          </button>
        </div>
      </div>

      {/* Prompter Visual Guide Eye-Line Marker */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 border-t border-amber-500/25 pointer-events-none z-10 flex justify-between px-4">
        <span className="text-[10px] font-mono text-amber-500/60 uppercase">Línea de mirada</span>
        <span className="text-[10px] font-mono text-amber-500/60 uppercase">Duración: ~{activeEpisode.audioDurationSeconds}s</span>
      </div>

      {/* Teleprompter Scroll Container */}
      <div
        ref={scrollContainerRef}
        className={`flex-1 overflow-y-auto px-8 sm:px-16 py-32 text-center transition-transform ${
          isFlipped ? 'scale-x-[-1]' : ''
        }`}
        style={{ scrollBehavior: 'smooth' }}
      >
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Episode Intro Kicker */}
          <div className="text-amber-400 font-mono tracking-widest text-sm uppercase">
            COLOMBIA FÓSIL · EPISODIO {activeEpisode.id < 10 ? `0${activeEpisode.id}` : activeEpisode.id}
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif text-stone-400">
            {activeEpisode.title}
          </h2>

          {/* Prompter Narration Text */}
          <div
            className="font-serif leading-relaxed text-stone-100 tracking-wide select-none"
            style={{ fontSize: `${fontSize}px` }}
          >
            "{activeEpisode.narrativeSpanish}"
          </div>

          {/* Outro Cue */}
          <div className="pt-16 border-t border-stone-800 text-stone-500 font-mono text-sm">
            [CIERRE VISUAL: LOGOTIPO COLOMBIA FÓSIL & CRÉDITO CIENTÍFICO SGC]
          </div>
        </div>
      </div>
    </div>
  );
};
