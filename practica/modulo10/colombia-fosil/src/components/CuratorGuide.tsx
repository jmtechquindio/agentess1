import React from 'react';
import { Episode } from '../types';

interface CuratorGuideProps {
  episodes: Episode[];
  onSelectEpisode: (ep: Episode) => void;
}

export const CuratorGuide: React.FC<CuratorGuideProps> = ({
  episodes,
  onSelectEpisode
}) => {
  const verifiedEpisodes = episodes.filter((e) => e.verificationLevel === 'verificado');
  const provisionalEpisodes = episodes.filter(
    (e) => e.verificationLevel === 'provisional' || e.verificationLevel === 'fragmentario'
  );
  const methodologyEpisodes = episodes.filter((e) => e.verificationLevel === 'metodologico');

  return (
    <div className="space-y-10">
      {/* Manifesto Header */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-2">
          RIGOR CIENTÍFICO Y PROTOCOLO EDITORIAL
        </span>
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-3">
          Prioridad Editorial: Validación antes de publicar
        </h2>
        <p className="text-stone-700 text-sm leading-relaxed max-w-3xl mb-6">
          La divulgación científica en paleontología exige un compromiso innegociable con la evidencia. Las reconstrucciones artísticas y los guiones deben estar anclados en publicaciones arbitradas, ejemplares de museo documentados y el aval del Servicio Geológico Colombiano (SGC).
        </p>

        {/* 4 Golden Editorial Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-stone-100">
          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <span className="text-xs font-mono font-semibold text-amber-900 block mb-1">
              01. TAXONOMÍA VIGENTE
            </span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Verificar revisiones sistemáticas recientes (ej. Monquirasaurus en lugar de Kronosaurus boyacensis tras la revisión de Noè & Gómez-Pérez 2021).
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <span className="text-xs font-mono font-semibold text-amber-900 block mb-1">
              02. EL SIGNIFICADO DEL "cf."
            </span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Si un fósil se publica como "cf." (confer), como Pterygotus cf. bolivianus en Cuche, debe presentarse explícitamente como atribución provisional.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <span className="text-xs font-mono font-semibold text-amber-900 block mb-1">
              03. PRECISIÓN DE TAMAÑOS
            </span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Distinguir especies locales de sus congéneres (ej. Purussaurus neivensis de La Venta medía ~7.5-8.5 m, no los 10+ m de la especie amazónica).
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <span className="text-xs font-mono font-semibold text-amber-900 block mb-1">
              04. CONTEXTO ESTRATIGRÁFICO
            </span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Nunca mezclar ejemplares de distintas formaciones geológicas ni sugerir que toda Colombia estuvo sumergida de manera uniforme.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Matrix for all 20 scripts */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">
          Auditoría de Validación por Episodio
        </h3>
        <p className="text-xs text-stone-500 mb-6">
          Monitorea el nivel de certidumbre científica de cada guion antes de iniciar la renderización audiovisual.
        </p>

        <div className="space-y-6">
          {/* Provisional / Special Caution Section First */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h4 className="font-serif font-semibold text-stone-900 text-sm">
                Atribuciones Provisionales y Restos Fragmentarios ({provisionalEpisodes.length} episodios con máxima cautela)
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {provisionalEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => onSelectEpisode(ep)}
                  className="p-4 bg-amber-50/40 rounded-lg border border-amber-200 hover:border-amber-400 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-amber-800 font-semibold">
                      EP {ep.id < 10 ? '0' + ep.id : ep.id}: {ep.title}
                    </span>
                    <span className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                      {ep.verificationBadgeText}
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 mb-2 leading-relaxed">
                    <strong>Precaución:</strong> {ep.editorialCaution}
                  </p>
                  <span className="text-[11px] text-amber-900 font-medium">
                    Ver protocolo de este episodio →
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Fossils */}
          <div className="pt-4 border-t border-stone-100">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h4 className="font-serif font-semibold text-stone-900 text-sm">
                Fósiles y Yacimientos Formalmente Publicados ({verifiedEpisodes.length} episodios)
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {verifiedEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => onSelectEpisode(ep)}
                  className="p-3 bg-stone-50 hover:bg-white rounded-lg border border-stone-200 hover:border-stone-400 transition-colors cursor-pointer text-xs"
                >
                  <span className="font-mono text-[10px] text-stone-500 block mb-0.5">
                    EP {ep.id < 10 ? '0' + ep.id : ep.id} · {ep.epoch}
                  </span>
                  <span className="font-serif font-semibold text-stone-900 block truncate mb-1">
                    {ep.title}
                  </span>
                  <span className="text-stone-500 text-[11px] block truncate">
                    {ep.featuredSpeciesOrConcept}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Methodology & Geological Principles */}
          <div className="pt-4 border-t border-stone-100">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
              <h4 className="font-serif font-semibold text-stone-900 text-sm">
                Principios Geológicos, Tafonomía y Ética Patrimonial ({methodologyEpisodes.length} episodios)
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {methodologyEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => onSelectEpisode(ep)}
                  className="p-3 bg-stone-50 hover:bg-white rounded-lg border border-stone-200 hover:border-stone-400 transition-colors cursor-pointer text-xs"
                >
                  <span className="font-mono text-[10px] text-stone-500 block mb-0.5">
                    EP {ep.id < 10 ? '0' + ep.id : ep.id} · {ep.kicker}
                  </span>
                  <span className="font-serif font-semibold text-stone-900 block truncate mb-1">
                    {ep.title}
                  </span>
                  <span className="text-stone-500 text-[11px] block truncate">
                    {ep.featuredSpeciesOrConcept}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Official Scientific Institutions & Legal Framework in Colombia */}
      <section className="bg-stone-50 rounded-lg border border-stone-200 p-6 sm:p-8">
        <span className="text-xs uppercase tracking-widest text-stone-500 font-mono block mb-2">
          ENTIDADES OFICIALES Y MARCO LEGAL
        </span>
        <h3 className="text-lg font-serif font-bold text-stone-900 mb-3">
          Patrimonio Paleontológico de la Nación Colombiana
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-700 leading-relaxed">
          <div>
            <h4 className="font-serif font-semibold text-stone-900 text-sm mb-1.5">
              Marco Jurídico de Protección
            </h4>
            <p className="mb-2">
              Conforme a los artículos 63 y 72 de la Constitución Política de Colombia, la Ley 397 de 1997 y el Decreto 1353 de 2018, el patrimonio paleontológico es propiedad inalienable, inembargable e imprescriptible de la Nación.
            </p>
            <p>
              Está expresamente prohibida la comercialización, extracción furtiva o exportación no autorizada de especímenes fósiles en territorio colombiano.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-stone-900 text-sm mb-1.5">
              Instituciones de Consulta Obligatoria
            </h4>
            <ul className="space-y-1.5 list-disc list-inside text-stone-600">
              <li><strong>Servicio Geológico Colombiano (SGC):</strong> Entidad rectora de la geología y custodia del Museo Geológico Nacional José Royo y Gómez en Bogotá.</li>
              <li><strong>Instituto de Ciencias Naturales (UNAL):</strong> Principal colección biológica y paleontológica universitaria de Colombia.</li>
              <li><strong>Smithsonian Tropical Research Institute (STRI):</strong> Investigaciones clave en Cerrejón y La Venta.</li>
              <li><strong>Museos Comunitarios:</strong> Museo El Fósil (Monquirá, Boyacá) y Museo Paleontológico de Villavieja (Huila).</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
