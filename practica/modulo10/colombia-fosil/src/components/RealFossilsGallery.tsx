import React, { useState } from 'react';
import { Episode } from '../types';
import { SpecimenPhotoViewer } from './SpecimenPhotoViewer';

interface RealFossilsGalleryProps {
  episodes: Episode[];
  onSelectEpisode: (episode: Episode) => void;
}

export const RealFossilsGallery: React.FC<RealFossilsGalleryProps> = ({
  episodes,
  onSelectEpisode
}) => {
  const [filterEpoch, setFilterEpoch] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filtered = episodes.filter((ep) => {
    const matchesEpoch = filterEpoch === 'all' || ep.epoch.includes(filterEpoch) || ep.category === filterEpoch;
    const matchesSearch =
      searchTerm.trim() === '' ||
      ep.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.realPhoto.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.realPhoto.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.realPhoto.specimenCode.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesEpoch && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Editorial Header */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-2">
            ARCHIVO FOTOGRÁFICO Y COLECCIÓN CIENTÍFICA
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mb-3 [text-wrap:balance]">
            Galería de Evidencia Real: Especímenes y Yacimientos
          </h2>
          <p className="text-stone-700 text-sm leading-relaxed mb-4">
            Cada uno de los 20 episodios de COLOMBIA FÓSIL cuenta con respaldo fotográfico de fósiles auténticos custodiados en museos, colecciones institucionales o afloramientos in situ.
          </p>
          <div className="p-3 bg-stone-50 rounded border border-stone-200 text-xs text-stone-600 space-y-1">
            <span className="font-semibold text-stone-900 block mb-0.5">
              Protocolo para la producción de video:
            </span>
            <p>
              En el <strong>Clip 4</strong> de cada guion, utiliza estas fotografías documentadas para mostrar la evidencia real al espectador. Puedes alternar entre la foto real y la reconstrucción paleoartística, o subir tus propias fotos tomadas en museos o trabajo de campo.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-stone-100">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'Todos los especímenes (20)' },
              { id: 'Paleoceno', label: 'Cerrejón / Paleoceno' },
              { id: 'Cretácico', label: 'Boyacá / Cretácico' },
              { id: 'Mioceno', label: 'La Venta / Mioceno' },
              { id: 'Geología & Orogenia', label: 'Estratos & Montañas' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterEpoch(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  filterEpoch === tab.id
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 hover:text-stone-900 border border-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <input
              type="text"
              placeholder="Buscar por espécimen, museo o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded px-3 py-1.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-600"
            />
          </div>
        </div>
      </section>

      {/* Grid of the 20 Specimen Photographic Plates */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filtered.map((ep) => (
          <div
            key={ep.id}
            className="bg-white rounded-lg border border-stone-200 overflow-hidden shadow-xs hover:border-stone-300 transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Specimen Viewer with Real Photo */}
              <SpecimenPhotoViewer
                episode={ep}
                allowToggleView={true}
                aspectRatioClass="h-72"
              />

              <div className="p-6">
                {/* Unboxed Metadata */}
                <div className="flex items-center gap-2 text-xs font-mono text-stone-500 mb-2">
                  <span className="font-semibold text-amber-800">EP {ep.id < 10 ? '0' + ep.id : ep.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ep.realPhoto.specimenCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ep.epoch}</span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 mb-2 leading-snug">
                  {ep.title}
                </h3>

                {/* Real Photo Caption */}
                <p className="text-xs text-stone-700 leading-relaxed mb-4 font-sans bg-stone-50 p-3 rounded border border-stone-100">
                  <span className="font-semibold text-stone-900 block mb-0.5">Evidencia documentada:</span>
                  {ep.realPhoto.caption}
                </p>

                {/* Provenance Definition Details */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-stone-600 pt-2 border-t border-stone-100">
                  <div>
                    <dt className="text-stone-400 font-mono text-[10px] uppercase">Custodia / Museo:</dt>
                    <dd className="font-medium text-stone-800 truncate">{ep.realPhoto.institution}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400 font-mono text-[10px] uppercase">Localidad y Estrato:</dt>
                    <dd className="font-medium text-stone-800 truncate">{ep.formation}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-6 py-3 bg-stone-50/80 border-t border-stone-100 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-stone-400">
                Licencia: {ep.realPhoto.license}
              </span>

              <button
                onClick={() => onSelectEpisode(ep)}
                className="text-amber-800 hover:text-amber-950 font-medium cursor-pointer"
              >
                Ver guion y 4 clips →
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
