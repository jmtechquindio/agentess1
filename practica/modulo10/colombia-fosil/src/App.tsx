import React, { useState, useMemo } from 'react';
import { EPISODES_DATA } from './data/episodes';
import { Episode, EpochCategory } from './types';
import { TopBar } from './components/TopBar';
import { EpisodeCard } from './components/EpisodeCard';
import { EpisodeDetail } from './components/EpisodeDetail';
import { ProductionStudio } from './components/ProductionStudio';
import { PaleoTimeline } from './components/PaleoTimeline';
import { CuratorGuide } from './components/CuratorGuide';
import { TeleprompterModal } from './components/TeleprompterModal';
import { RealFossilsGallery } from './components/RealFossilsGallery';
import { BlogEditorial } from './components/BlogEditorial';

export default function App() {
  const [activeView, setActiveView] = useState<'catalog' | 'real-fossils' | 'production' | 'timeline' | 'curator' | 'blog'>('catalog');
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isTeleprompterOpen, setIsTeleprompterOpen] = useState(false);
  const [teleprompterEpisodeId, setTeleprompterEpisodeId] = useState<number>(1);

  // Filter episodes
  const filteredEpisodes = useMemo(() => {
    return EPISODES_DATA.filter((ep) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        ep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.narrativeSpanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.formation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.featuredSpeciesOrConcept.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' ||
        ep.category === selectedCategory ||
        (selectedCategory === 'provisional' &&
          (ep.verificationLevel === 'provisional' || ep.verificationLevel === 'fragmentario'));

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleOpenTeleprompter = (episode?: Episode) => {
    if (episode) {
      setTeleprompterEpisodeId(episode.id);
    } else if (selectedEpisode) {
      setTeleprompterEpisodeId(selectedEpisode.id);
    } else {
      setTeleprompterEpisodeId(1);
    }
    setIsTeleprompterOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Strict 3-Zone Top Bar */}
      <TopBar
        activeView={activeView}
        onViewChange={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenTeleprompter={() => handleOpenTeleprompter()}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 sm:py-10">
        {/* VIEW 1: CATALOG OF 20 EPISODES */}
        {activeView === 'catalog' && (
          <div className="space-y-8">
            {/* If an episode is selected, show its full detail inspection view first */}
            {selectedEpisode ? (
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedEpisode(null)}
                    className="text-xs font-medium text-stone-600 hover:text-stone-900 flex items-center gap-1.5 cursor-pointer bg-white px-3 py-1.5 rounded border border-stone-200 shadow-xs"
                  >
                    ← Volver a la lista de 20 guiones
                  </button>

                  <div className="text-xs text-stone-500 font-mono">
                    Episodio {selectedEpisode.id} de {EPISODES_DATA.length}
                  </div>
                </div>

                <EpisodeDetail
                  episode={selectedEpisode}
                  onSelectEpisode={(ep) => setSelectedEpisode(ep)}
                  allEpisodes={EPISODES_DATA}
                  onOpenTeleprompterForEpisode={(ep) => handleOpenTeleprompter(ep)}
                />
              </div>
            ) : (
              <>
                {/* Institutional Hero Marquee */}
                <section className="bg-stone-900 text-white rounded-lg p-8 sm:p-12 relative overflow-hidden border border-stone-800 shadow-md">
                  <div className="max-w-3xl relative z-10">
                    <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-amber-400 uppercase mb-3">
                      <span>SERIE DOCUMENTAL</span>
                      <span aria-hidden="true">·</span>
                      <span>20 EPISODIOS</span>
                      <span aria-hidden="true">·</span>
                      <span>DURACIÓN: 25–35s POR VIDEO</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white mb-4 [text-wrap:balance]">
                      COLOMBIA FÓSIL
                    </h1>

                    <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-serif mb-6 [text-wrap:balance]">
                      Guiones, ideas visuales, alertas científicas y desglose de 4 clips para producir la serie de microdocumentales sobre el pasado geológico y biológico de Colombia.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <button
                        onClick={() => setActiveView('real-fossils')}
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-md transition-colors shadow-sm cursor-pointer"
                      >
                        Ver Galería de Fósiles Reales (20 Especímenes)
                      </button>
                      <button
                        onClick={() => setActiveView('production')}
                        className="px-4 py-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
                      >
                        Planilla de Producción (80 Clips)
                      </button>
                    </div>

                    {/* Operational ribbon */}
                    <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-400 font-mono">
                      <div>
                        <span className="text-stone-500">FORMATO: </span>
                        <span className="text-stone-200">4 Clips (5–8s)</span>
                      </div>
                      <span aria-hidden="true">·</span>
                      <div>
                        <span className="text-stone-500">FOTOS REALES: </span>
                        <span className="text-amber-400">20 Documentadas</span>
                      </div>
                      <span aria-hidden="true">·</span>
                      <div>
                        <span className="text-stone-500">VALIDACIÓN: </span>
                        <span className="text-stone-200">SGC / STRI / UNAL</span>
                      </div>
                    </div>
                  </div>

                  {/* Subtle background strata texture */}
                  <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 pointer-events-none hidden lg:block">
                    <svg viewBox="0 0 300 400" className="w-full h-full object-cover">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <line
                          key={i}
                          x1="0"
                          y1={i * 20}
                          x2="300"
                          y2={i * 20 + 30}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                      ))}
                    </svg>
                  </div>
                </section>

                {/* Filter and Search Bar */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Search Input */}
                    <div className="relative w-full md:w-80">
                      <input
                        type="text"
                        placeholder="Buscar por reptil, fósil, yacimiento..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-md px-3.5 py-2 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-600 transition-colors shadow-xs"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700 cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* Quick Stats */}
                    <div className="text-xs text-stone-500 font-mono">
                      Mostrando <span className="text-stone-900 font-bold tabular-nums">{filteredEpisodes.length}</span> de 20 episodios
                    </div>
                  </div>

                  {/* Category Filter Tabs */}
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
                    {[
                      { id: 'all', label: 'Todos (20)' },
                      { id: 'Paleoceno', label: 'Paleoceno' },
                      { id: 'Cretácico', label: 'Cretácico' },
                      { id: 'Mioceno', label: 'Mioceno' },
                      { id: 'Devónico', label: 'Devónico' },
                      { id: 'Geología & Orogenia', label: 'Geología' },
                      { id: 'Metodología & Tafonomía', label: 'Método & Tafonomía' },
                      { id: 'provisional', label: 'Atribuciones "cf."' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setSelectedCategory(tab.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                          selectedCategory === tab.id
                            ? 'bg-stone-900 text-white shadow-xs'
                            : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 20 Episodes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEpisodes.map((ep) => (
                    <EpisodeCard
                      key={ep.id}
                      episode={ep}
                      isSelected={false}
                      onSelect={(episode) => {
                        setSelectedEpisode(episode);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  ))}
                </div>

                {filteredEpisodes.length === 0 && (
                  <div className="text-center py-16 bg-white rounded-lg border border-stone-200 p-8">
                    <p className="font-serif text-lg text-stone-800 mb-2">
                      No se encontraron guiones con ese criterio de búsqueda
                    </p>
                    <p className="text-xs text-stone-500 mb-4">
                      Intenta buscar por fósiles como "Titanoboa", "Monquirasaurus", "Ammonite" o localidades como "Boyacá" o "Huila".
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="px-4 py-2 bg-stone-900 text-white text-xs rounded-md cursor-pointer"
                    >
                      Restablecer filtros
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* VIEW 2: REAL FOSSILS & SPECIMEN EVIDENCE GALLERY */}
        {activeView === 'real-fossils' && (
          <RealFossilsGallery
            episodes={EPISODES_DATA}
            onSelectEpisode={(ep) => {
              setSelectedEpisode(ep);
              setActiveView('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 3: PRODUCTION STUDIO */}
        {activeView === 'production' && (
          <ProductionStudio
            episodes={EPISODES_DATA}
            onSelectEpisode={(ep) => {
              setSelectedEpisode(ep);
              setActiveView('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 3: GEOLOGICAL TIMELINE */}
        {activeView === 'timeline' && (
          <PaleoTimeline
            episodes={EPISODES_DATA}
            onSelectEpisode={(ep) => {
              setSelectedEpisode(ep);
              setActiveView('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'blog' && <BlogEditorial />}

        {/* VIEW 4: SCIENTIFIC CURATOR GUIDE & SGC */}
        {activeView === 'curator' && (
          <CuratorGuide
            episodes={EPISODES_DATA}
            onSelectEpisode={(ep) => {
              setSelectedEpisode(ep);
              setActiveView('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Full-Screen Recording Teleprompter Modal */}
      <TeleprompterModal
        isOpen={isTeleprompterOpen}
        onClose={() => setIsTeleprompterOpen(false)}
        episodes={EPISODES_DATA}
        initialEpisodeId={teleprompterEpisodeId}
      />

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-stone-200 bg-[#F7F4EE] mt-16 py-8 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-stone-900">COLOMBIA FÓSIL</span>
            <span aria-hidden="true">·</span>
            <span>Un viaje a través del tiempo</span>
            <span aria-hidden="true">·</span>
            <span>20 Guiones y Storyboards</span>
          </div>

          <div className="text-center sm:text-right text-[11px] text-stone-400">
            Basado en registros del Servicio Geológico Colombiano e instituciones aliadas.
          </div>
        </div>
      </footer>
    </div>
  );
}
