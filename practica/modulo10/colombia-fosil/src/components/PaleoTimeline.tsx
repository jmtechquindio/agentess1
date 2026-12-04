import React, { useState } from 'react';
import { Episode } from '../types';

interface PaleoTimelineProps {
  episodes: Episode[];
  onSelectEpisode: (ep: Episode) => void;
}

interface TimePeriod {
  id: string;
  name: string;
  ageSpan: string;
  color: string;
  bgLight: string;
  description: string;
  episodeIds: number[];
}

export const PaleoTimeline: React.FC<PaleoTimelineProps> = ({
  episodes,
  onSelectEpisode
}) => {
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('paleocene');

  const timePeriods: TimePeriod[] = [
    {
      id: 'devonian',
      name: 'Devónico Superior',
      ageSpan: '~375 Millones de años',
      color: 'border-emerald-700 text-emerald-900',
      bgLight: 'bg-emerald-50/50',
      description: 'Mares y costas primitivas del Paleozoico en lo que hoy es Boyacá. Aparición de los primeros artrópodos gigantes (euriptéridos) en la Formación Cuche.',
      episodeIds: [5]
    },
    {
      id: 'cretaceous',
      name: 'Cretácico Inferior',
      ageSpan: '~135 a 115 Millones de años',
      color: 'border-cyan-700 text-cyan-900',
      bgLight: 'bg-cyan-50/50',
      description: 'Gran inundación marina epicontinental sobre Boyacá, Santander y Cundinamarca. Pliosaurios nadadores, ammonites fósiles guía y reptiles voladores.',
      episodeIds: [2, 3, 4, 6]
    },
    {
      id: 'paleocene',
      name: 'Paleoceno',
      ageSpan: '~60 a 58 Millones de años',
      color: 'border-amber-700 text-amber-900',
      bgLight: 'bg-amber-50/50',
      description: 'Primeros millones de años tras la extinción masiva de los dinosaurios. La selva húmeda tropical más antigua de América del Sur en Cerrejón, hogar de Titanoboa.',
      episodeIds: [1, 7, 17]
    },
    {
      id: 'miocene',
      name: 'Mioceno Medio (Laventense)',
      ageSpan: '~13.5 a 11.8 Millones de años',
      color: 'border-orange-700 text-orange-900',
      bgLight: 'bg-orange-50/50',
      description: 'Suramérica como continente isla. Sistema de humedales y meandros fluviales tropicales en La Venta (Huila), con Purussaurus y mamíferos endémicos.',
      episodeIds: [8, 9, 19]
    },
    {
      id: 'orogeny',
      name: 'Orogenia Andina (Cenozoico Tardío)',
      ageSpan: '~10 Ma hasta el presente',
      color: 'border-stone-700 text-stone-900',
      bgLight: 'bg-stone-100',
      description: 'Compresión tectónica y ramificación de las tres cordilleras. Los antiguos fondos marinos cretácicos se pliegan y ascienden hasta convertirse en montañas.',
      episodeIds: [10, 16, 18]
    },
    {
      id: 'methodology',
      name: 'Método, Geología & Conservación',
      ageSpan: 'Principios universales & Actualidad',
      color: 'border-indigo-700 text-indigo-900',
      bgLight: 'bg-indigo-50/50',
      description: 'El rigor científico: cómo se lee un estrato de roca, cómo se diferencia un fósil de una concreción, la datación isotópica y la protección del patrimonio.',
      episodeIds: [11, 12, 13, 14, 15, 20]
    }
  ];

  const activePeriod = timePeriods.find((p) => p.id === selectedPeriodId) || timePeriods[2];
  const periodEpisodes = episodes.filter((ep) => activePeriod.episodeIds.includes(ep.id));

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-2">
          CRONOLOGÍA DEL TIEMPO PROFUNDO EN COLOMBIA
        </span>
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-2">
          De los mares paleozoicos a las cumbres andinas
        </h2>
        <p className="text-stone-600 text-sm max-w-3xl leading-relaxed">
          Navega a través de las grandes eras que forjaron el territorio colombiano. Cada época guarda formaciones rocosas únicas y capítulos trascendentales de la historia de la vida.
        </p>

        {/* Timeline Bar Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mt-6 pt-6 border-t border-stone-100">
          {timePeriods.map((period) => {
            const isSelected = period.id === selectedPeriodId;
            return (
              <button
                key={period.id}
                onClick={() => setSelectedPeriodId(period.id)}
                className={`p-3 text-left rounded-lg transition-all border cursor-pointer ${
                  isSelected
                    ? `${period.bgLight} ${period.color} border-current shadow-xs`
                    : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <span className="text-[10px] font-mono block opacity-75">{period.ageSpan}</span>
                <span className="font-serif font-semibold text-xs block leading-tight mt-1">
                  {period.name}
                </span>
                <span className="text-[11px] font-mono mt-2 block opacity-70">
                  {period.episodeIds.length} {period.episodeIds.length === 1 ? 'guion' : 'guiones'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Period Spotlight & Related Episodes */}
      <div className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-stone-500 mb-1">
            <span>ÉPOCA SELECCIONADA</span>
            <span aria-hidden="true">·</span>
            <span>{activePeriod.ageSpan}</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">
            {activePeriod.name}
          </h3>
          <p className="text-stone-600 text-sm leading-relaxed">
            {activePeriod.description}
          </p>
        </div>

        {/* Episode Cards Grid for this period */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-stone-100">
          {periodEpisodes.map((ep) => (
            <div
              key={ep.id}
              onClick={() => onSelectEpisode(ep)}
              className="group p-5 bg-stone-50/60 hover:bg-white rounded-lg border border-stone-200 hover:border-amber-700/60 transition-all cursor-pointer shadow-xs"
            >
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2 font-mono">
                <span className="text-amber-800 font-semibold">
                  EPISODIO {ep.id < 10 ? '0' + ep.id : ep.id}
                </span>
                <span>{ep.audioDurationSeconds}s</span>
              </div>

              <h4 className="font-serif font-semibold text-stone-900 group-hover:text-amber-800 transition-colors mb-2 text-base leading-snug">
                {ep.title}
              </h4>

              <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed mb-4">
                {ep.narrativeSpanish}
              </p>

              <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-500">
                <span className="truncate max-w-[180px]">{ep.locality.split(',')[0]}</span>
                <span className="text-amber-800 font-medium group-hover:translate-x-0.5 transition-transform">
                  Ver detalle →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
