import React, { useState, useEffect, useRef } from 'react';
import { Episode, ClipPlan } from '../types';
import { PaleoIllustration } from './InteractivePaleoIllustrations';
import { SpecimenPhotoViewer } from './SpecimenPhotoViewer';

interface EpisodeDetailProps {
  episode: Episode;
  onSelectEpisode: (ep: Episode) => void;
  allEpisodes: Episode[];
  onOpenTeleprompterForEpisode: (ep: Episode) => void;
}

export const EpisodeDetail: React.FC<EpisodeDetailProps> = ({
  episode,
  onSelectEpisode,
  allEpisodes,
  onOpenTeleprompterForEpisode
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [copiedPromptIndex, setCopiedPromptIndex] = useState<number | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Stop audio if episode changes
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  }, [episode.id]);

  const handlePlayVoice = () => {
    if (!('speechSynthesis' in window)) {
      alert('La síntesis de voz no está soportada en este navegador.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(episode.narrativeSpanish);
    utterance.lang = 'es-CO'; // Colombian Spanish fallback
    utterance.rate = speechRate;
    utterance.pitch = 0.95; // documentary authoritative pitch

    // Try finding a Spanish voice
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(
      (v) => v.lang.startsWith('es') || v.name.toLowerCase().includes('spanish')
    );
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    utterance.onend = () => {
      setIsPlayingAudio(false);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(episode.narrativeSpanish);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const handleCopyPrompt = (prompt: string, index: number) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptIndex(index);
    setTimeout(() => setCopiedPromptIndex(null), 2000);
  };

  const currentIndex = allEpisodes.findIndex((e) => e.id === episode.id);
  const prevEpisode = currentIndex > 0 ? allEpisodes[currentIndex - 1] : null;
  const nextEpisode = currentIndex < allEpisodes.length - 1 ? allEpisodes[currentIndex + 1] : null;

  return (
    <div className="space-y-10">
      {/* Editorial Header Section */}
      <section className="bg-white rounded-lg border border-stone-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Main Content (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Unboxed Metadata Header */}
              <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
                <span className="font-mono text-amber-800 font-semibold">
                  EPISODIO {episode.id < 10 ? `0${episode.id}` : episode.id}
                </span>
                <span aria-hidden="true">·</span>
                <span>{episode.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{episode.epoch}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{episode.approxAge}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-tight mb-4 [text-wrap:balance]">
                {episode.title}
              </h1>

              {/* Locality & Formation */}
              <div className="text-xs text-stone-600 mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans">
                <div>
                  <span className="text-stone-400">Yacimiento: </span>
                  <span className="font-medium text-stone-800">{episode.locality}</span>
                </div>
                <span aria-hidden="true">·</span>
                <div>
                  <span className="text-stone-400">Formación: </span>
                  <span className="font-medium text-stone-800">{episode.formation}</span>
                </div>
              </div>

              {/* Script Body in Editorial Reading Column */}
              <div className="relative mb-6">
                <p className="text-stone-800 font-serif text-lg leading-relaxed first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:text-amber-900">
                  {episode.narrativeSpanish}
                </p>
              </div>
            </div>

            {/* Audio Voiceover & Timing Bar */}
            <div className="pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePlayVoice}
                  className={`px-4 py-2 text-xs font-medium rounded-md transition-colors flex items-center gap-2 cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-amber-700 text-white'
                      : 'bg-stone-900 text-white hover:bg-stone-800'
                  }`}
                >
                  <span>{isPlayingAudio ? 'Pausar Narración' : 'Escuchar Locución'}</span>
                </button>

                {/* Speed Selector */}
                <div className="flex items-center gap-1 text-xs text-stone-600 bg-stone-100 rounded-md p-1">
                  {[0.85, 1.0, 1.15].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setSpeechRate(rate)}
                      className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
                        speechRate === rate
                          ? 'bg-white text-stone-900 font-semibold shadow-xs'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={handleCopyScript}
                  className="px-3 py-1.5 border border-stone-200 text-stone-700 hover:bg-stone-50 rounded-md transition-colors cursor-pointer"
                >
                  {copiedScript ? 'Copiado al portapapeles' : 'Copiar Guion'}
                </button>

                <button
                  onClick={() => onOpenTeleprompterForEpisode(episode)}
                  className="px-3 py-1.5 border border-amber-300 bg-amber-50/50 text-amber-900 hover:bg-amber-100/50 rounded-md transition-colors cursor-pointer font-medium"
                >
                  Teleprónter
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual Column (5 cols) with Real Specimen Photo */}
          <div className="lg:col-span-5 bg-stone-900 p-6 sm:p-8 flex flex-col justify-between text-white border-t lg:border-t-0 lg:border-l border-stone-800">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-mono block">
                  REGISTRO FOTOGRÁFICO REAL
                </span>
                <span className="text-[10px] font-mono text-stone-400">
                  {episode.realPhoto.specimenCode}
                </span>
              </div>

              {/* Real Photo Viewer with toggle and upload */}
              <SpecimenPhotoViewer
                episode={episode}
                allowToggleView={true}
                aspectRatioClass="h-64 sm:h-72"
                className="mb-4"
              />

              <div className="space-y-3 text-xs text-stone-300">
                <div className="bg-stone-950/60 p-3 rounded border border-stone-800">
                  <span className="text-stone-400 uppercase tracking-wider block font-mono text-[10px] mb-0.5">
                    Descripción del Espécimen Real
                  </span>
                  <p className="text-stone-200 text-xs leading-relaxed">
                    {episode.realPhoto.caption}
                  </p>
                  <div className="pt-2 mt-2 border-t border-stone-800/80 flex items-center justify-between text-[11px] font-mono text-stone-400">
                    <span>Custodia: {episode.realPhoto.institution}</span>
                    <span className="text-amber-400/90">{episode.realPhoto.license}</span>
                  </div>
                </div>

                <div>
                  <span className="text-stone-400 uppercase tracking-wider block font-mono text-[10px]">
                    Concepto / Taxón Clave
                  </span>
                  <span className="font-serif italic text-sm text-amber-200">
                    {episode.featuredSpeciesOrConcept}
                  </span>
                </div>

                <div>
                  <span className="text-stone-400 uppercase tracking-wider block font-mono text-[10px]">
                    Idea Visual para Producción de Video
                  </span>
                  <p className="text-stone-300 leading-relaxed">
                    {episode.visualSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* Duración Orientativa & Estatus */}
            <div className="pt-4 border-t border-stone-800 mt-6 flex items-center justify-between text-xs text-stone-400 font-mono">
              <span>DURACIÓN: ~{episode.audioDurationSeconds}s</span>
              <span className="text-amber-400">{episode.verificationBadgeText}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Clip Storyboard Production Grid (5–8s per clip) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900">
              Estructura Visual de 4 Clips (25–35s)
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Genera clips independientes de 5 a 8 segundos para optimizar créditos de IA y montaje final.
            </p>
          </div>

          <div className="text-xs font-mono text-stone-500">
            Total estimado: <span className="text-stone-900 font-bold tabular-nums">
              {episode.clips.reduce((acc, c) => acc + c.durationSeconds, 0)}s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {episode.clips.map((clip: ClipPlan, index: number) => (
            <div
              key={clip.clipNumber}
              className="bg-white rounded-lg border border-stone-200 p-5 flex flex-col justify-between shadow-xs hover:border-stone-300 transition-colors"
            >
              <div>
                {/* Clip Number and Duration Header */}
                <div className="flex items-center justify-between text-xs text-stone-500 mb-2 pb-2 border-b border-stone-100">
                  <span className="font-mono font-semibold text-amber-800">
                    CLIP 0{clip.clipNumber}
                  </span>
                  <span className="font-mono tabular-nums text-stone-600">
                    {clip.durationSeconds}s
                  </span>
                </div>

                <h3 className="font-serif font-semibold text-sm text-stone-900 mb-2">
                  {clip.title}
                </h3>

                {/* Visual Action */}
                <p className="text-xs text-stone-600 leading-relaxed mb-3">
                  {clip.visualAction}
                </p>

                {/* Camera Movement Note */}
                <div className="text-[11px] text-stone-500 bg-stone-50 p-2 rounded mb-3">
                  <span className="font-medium text-stone-700 block mb-0.5">Cámara:</span>
                  <span>{clip.cameraMovement}</span>
                </div>

                {/* On-screen Text Overlay */}
                <div className="text-[11px] text-amber-900 bg-amber-50/60 p-2 rounded mb-3 font-mono">
                  <span className="text-[10px] text-amber-700 uppercase tracking-wider block mb-0.5">
                    Texto en Pantalla:
                  </span>
                  <span>"{clip.onScreenText}"</span>
                </div>
              </div>

              {/* AI Video Generation Prompt Box */}
              <div className="pt-3 border-t border-stone-100 mt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400">
                    Prompt Kling / Runway
                  </span>
                  <button
                    onClick={() => handleCopyPrompt(clip.aiVideoPrompt, index)}
                    className="text-[11px] font-medium text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
                  >
                    {copiedPromptIndex === index ? 'Copiado' : 'Copiar prompt'}
                  </button>
                </div>

                <p className="text-[11px] font-mono text-stone-600 bg-stone-50 p-2 rounded leading-tight line-clamp-3">
                  {clip.aiVideoPrompt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scientific Validation Dossier & Editorial Caution */}
      <section className="bg-stone-50 rounded-lg border border-stone-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cautela Editorial & Validación (7 cols) */}
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-2">
              CRITERIO EDITORIAL Y CIENTÍFICO
            </span>
            <h3 className="text-lg font-serif font-bold text-stone-900 mb-3">
              Precauciones taxonómicas y verificación
            </h3>
            <p className="text-sm text-stone-700 leading-relaxed mb-4">
              {episode.editorialCaution}
            </p>

            <div className="p-3 bg-white rounded border border-stone-200 text-xs text-stone-600 space-y-1">
              <span className="font-semibold text-stone-900 block mb-1">
                Regla de Oro de COLOMBIA FÓSIL:
              </span>
              <p>
                Las imágenes generadas por IA deben identificarse en producción como reconstrucciones científicas hipotéticas; para ilustrar fósiles reales, utilizar fotografías de ejemplares documentados en colecciones registradas.
              </p>
            </div>
          </div>

          {/* Bibliografía & Referencias SGC (5 cols) */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-stone-200 lg:pl-8">
            <span className="text-xs uppercase tracking-widest text-stone-500 font-mono block mb-2">
              BIBLIOGRAFÍA Y COLECCIONES
            </span>
            <h3 className="text-sm font-serif font-semibold text-stone-900 mb-3">
              Publicaciones indexadas de respaldo
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-600">
              {episode.scientificCitations.map((citation, i) => (
                <li key={i} className="pl-3 border-l border-stone-300 font-sans italic leading-relaxed">
                  {citation}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Previous / Next Episode Navigation */}
      <div className="pt-6 border-t border-stone-200 flex items-center justify-between text-sm">
        {prevEpisode ? (
          <button
            onClick={() => onSelectEpisode(prevEpisode)}
            className="text-stone-600 hover:text-stone-900 font-serif flex items-center gap-2 cursor-pointer"
          >
            ← {prevEpisode.id < 10 ? `0${prevEpisode.id}` : prevEpisode.id}. {prevEpisode.title}
          </button>
        ) : (
          <div />
        )}

        {nextEpisode ? (
          <button
            onClick={() => onSelectEpisode(nextEpisode)}
            className="text-stone-600 hover:text-stone-900 font-serif flex items-center gap-2 cursor-pointer"
          >
            {nextEpisode.id < 10 ? `0${nextEpisode.id}` : nextEpisode.id}. {nextEpisode.title} →
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
