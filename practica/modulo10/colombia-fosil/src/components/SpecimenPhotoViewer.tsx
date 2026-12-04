import React, { useState, useEffect } from 'react';
import { Episode } from '../types';
import { PaleoIllustration } from './InteractivePaleoIllustrations';

interface SpecimenPhotoViewerProps {
  episode: Episode;
  className?: string;
  allowToggleView?: boolean;
  aspectRatioClass?: string;
}

export const SpecimenPhotoViewer: React.FC<SpecimenPhotoViewerProps> = ({
  episode,
  className = '',
  allowToggleView = true,
  aspectRatioClass = 'h-64 sm:h-72'
}) => {
  const [viewMode, setViewMode] = useState<'real' | 'art'>('real');
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [showUploadInput, setShowUploadInput] = useState(false);
  const [inputUrl, setInputUrl] = useState('');

  // Check for locally saved user photo for this episode
  useEffect(() => {
    const saved = localStorage.getItem(`custom_fossil_photo_${episode.id}`);
    if (saved) {
      setCustomPhotoUrl(saved);
    } else {
      setCustomPhotoUrl(null);
    }
    setImageError(false);
    setIsLoading(true);
  }, [episode.id]);

  const activePhotoUrl = customPhotoUrl || episode.realPhoto.url;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          localStorage.setItem(`custom_fossil_photo_${episode.id}`, result);
          setCustomPhotoUrl(result);
          setImageError(false);
          setShowUploadInput(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveCustomUrl = () => {
    if (inputUrl.trim()) {
      localStorage.setItem(`custom_fossil_photo_${episode.id}`, inputUrl.trim());
      setCustomPhotoUrl(inputUrl.trim());
      setImageError(false);
      setShowUploadInput(false);
      setInputUrl('');
    }
  };

  const handleResetToDefault = () => {
    localStorage.removeItem(`custom_fossil_photo_${episode.id}`);
    setCustomPhotoUrl(null);
    setImageError(false);
    setShowUploadInput(false);
  };

  return (
    <div className={`relative bg-stone-900 rounded-lg overflow-hidden border border-stone-800 ${className}`}>
      {/* Top Bar Switcher: Real Photo vs Paleoart */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        {allowToggleView ? (
          <div className="bg-stone-950/80 backdrop-blur-md rounded-md p-1 border border-stone-800/80 pointer-events-auto flex items-center gap-1 shadow-sm">
            <button
              onClick={() => setViewMode('real')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Foto Real Documentada
            </button>
            <button
              onClick={() => setViewMode('art')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                viewMode === 'art'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Reconstrucción
            </button>
          </div>
        ) : (
          <div className="bg-stone-950/80 backdrop-blur-md rounded px-2.5 py-1 text-[10px] font-mono text-amber-400 border border-stone-800">
            FOTOGRAFÍA REAL DOCUMENTADA
          </div>
        )}

        {/* Action controls (Zoom & Upload) */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          {viewMode === 'real' && (
            <button
              onClick={() => setShowUploadInput(!showUploadInput)}
              className="bg-stone-950/80 hover:bg-stone-800 backdrop-blur-md text-stone-300 hover:text-white px-2 py-1 rounded text-[11px] border border-stone-800 transition-colors cursor-pointer"
              title="Cargar tu propia fotografía del fósil o yacimiento"
            >
              {customPhotoUrl ? 'Cambiar foto' : 'Subir foto'}
            </button>
          )}

          <button
            onClick={() => setIsZoomOpen(true)}
            className="bg-stone-950/80 hover:bg-stone-800 backdrop-blur-md text-stone-300 hover:text-white px-2 py-1 rounded text-[11px] border border-stone-800 transition-colors cursor-pointer"
            title="Ver imagen en pantalla completa"
          >
            Zoom
          </button>
        </div>
      </div>

      {/* Upload Drawer if activated */}
      {showUploadInput && (
        <div className="absolute top-14 left-3 right-3 z-30 bg-stone-950 p-4 rounded-lg border border-amber-500/40 shadow-xl text-xs space-y-3">
          <div className="flex items-center justify-between text-stone-200 font-medium">
            <span>Cargar fotografía propia del espécimen o campo</span>
            <button
              onClick={() => setShowUploadInput(false)}
              className="text-stone-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            <div>
              <label className="block text-[11px] text-stone-400 mb-1">
                Desde tu dispositivo (JPG, PNG):
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="w-full text-xs text-stone-300 file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:bg-stone-800 file:text-stone-200 hover:file:bg-stone-700 cursor-pointer"
              />
            </div>

            <div className="pt-2 border-t border-stone-800">
              <label className="block text-[11px] text-stone-400 mb-1">
                O ingresa un enlace web de imagen:
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="https://..."
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  className="flex-1 bg-stone-900 border border-stone-700 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={handleSaveCustomUrl}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded text-xs font-medium cursor-pointer"
                >
                  Guardar
                </button>
              </div>
            </div>

            {customPhotoUrl && (
              <div className="pt-2 border-t border-stone-800 flex justify-end">
                <button
                  onClick={handleResetToDefault}
                  className="text-[11px] text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Restablecer fotografía original de la colección
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Image Viewport */}
      <div className={`relative w-full ${aspectRatioClass} flex items-center justify-center overflow-hidden bg-stone-950`}>
        {viewMode === 'art' ? (
          <PaleoIllustration
            theme={episode.keyVisualTheme}
            title={episode.title}
            className="w-full h-full"
          />
        ) : (
          <>
            {/* Real Specimen Photo */}
            {!imageError ? (
              <img
                src={activePhotoUrl}
                alt={episode.realPhoto.caption}
                referrerPolicy="no-referrer"
                loading="lazy"
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setImageError(true);
                  setIsLoading(false);
                }}
                className={`w-full h-full object-cover transition-opacity duration-300 cursor-pointer ${
                  isLoading ? 'opacity-0' : 'opacity-100'
                }`}
                onClick={() => setIsZoomOpen(true)}
              />
            ) : (
              /* High-fidelity Fallback Plate with Specimen Accession Card */
              <div className="w-full h-full p-6 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 flex flex-col justify-between border-t border-stone-800 text-stone-200">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400 uppercase">
                    <span>REGISTRO DE ESPÉCIMEN REAL</span>
                    <span aria-hidden="true">·</span>
                    <span>{episode.realPhoto.specimenCode}</span>
                  </div>
                  <h4 className="text-base font-serif font-semibold text-stone-100">
                    {episode.featuredSpeciesOrConcept}
                  </h4>
                  <p className="text-xs text-stone-400 font-sans leading-relaxed">
                    {episode.realPhoto.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-[11px] font-mono text-stone-500">
                  <span>CUSTODIA: {episode.realPhoto.institution}</span>
                  <button
                    onClick={() => setShowUploadInput(true)}
                    className="text-amber-400 underline hover:text-amber-300"
                  >
                    Subir foto local
                  </button>
                </div>
              </div>
            )}

            {/* Gradient Scrim for caption legibility */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent p-4 pt-10 pointer-events-none" />

            {/* Specimen Caption Box on Bottom */}
            <div className="absolute bottom-3 left-4 right-4 z-10 flex items-end justify-between gap-4 pointer-events-none">
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400 uppercase mb-0.5">
                  <span>{episode.realPhoto.specimenCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{episode.realPhoto.institution}</span>
                </div>
                <p className="text-xs text-stone-200 line-clamp-1 font-sans">
                  {episode.realPhoto.caption}
                </p>
              </div>

              <div className="text-[10px] font-mono text-stone-400 shrink-0">
                {episode.realPhoto.license}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Full-Screen Zoom Lightbox */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-6 cursor-zoom-out"
          onClick={() => setIsZoomOpen(false)}
        >
          <div className="flex items-center justify-between text-white border-b border-stone-800 pb-3" onClick={(e) => e.stopPropagation()}>
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase block mb-1">
                {episode.realPhoto.specimenCode} · {episode.realPhoto.institution}
              </span>
              <h3 className="text-lg font-serif font-bold text-white">
                {episode.title}
              </h3>
            </div>
            <button
              onClick={() => setIsZoomOpen(false)}
              className="px-3 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded text-xs cursor-pointer"
            >
              Cerrar (Esc)
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center py-4" onClick={(e) => e.stopPropagation()}>
            {viewMode === 'real' && !imageError ? (
              <img
                src={activePhotoUrl}
                alt={episode.realPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-[90vw] object-contain rounded shadow-2xl"
              />
            ) : (
              <div className="w-full max-w-2xl">
                <PaleoIllustration
                  theme={episode.keyVisualTheme}
                  title={episode.title}
                  className="w-full h-96 rounded"
                />
              </div>
            )}
          </div>

          <div className="text-center text-xs text-stone-400 border-t border-stone-800 pt-3" onClick={(e) => e.stopPropagation()}>
            <p className="max-w-2xl mx-auto text-stone-300 mb-1">
              {episode.realPhoto.caption}
            </p>
            <span className="font-mono text-[11px] text-stone-500">
              Fuente: {episode.realPhoto.photographerOrSource} · {episode.realPhoto.license}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
