import React from 'react';
import { Episode } from '../types';
import { SpecimenPhotoViewer } from './SpecimenPhotoViewer';

interface EpisodeCardProps {
  episode: Episode;
  isSelected: boolean;
  onSelect: (episode: Episode) => void;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({
  episode,
  isSelected,
  onSelect
}) => {
  return (
    <article
      className={`group bg-white rounded-lg border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
        isSelected
          ? 'border-amber-600 shadow-md ring-1 ring-amber-600/20'
          : 'border-stone-200 hover:border-stone-400 shadow-sm'
      }`}
    >
      <div>
        {/* Real Specimen Photo or Paleoart Viewer */}
        <SpecimenPhotoViewer
          episode={episode}
          allowToggleView={true}
          aspectRatioClass="h-48"
        />

        <div className="p-5 cursor-pointer" onClick={() => onSelect(episode)}>
          {/* Quiet 1-line text kicker without pill boxes */}
          <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5 font-mono">
            <span className="font-semibold text-amber-800">{episode.id < 10 ? `0${episode.id}` : episode.id}</span>
            <span aria-hidden="true">·</span>
            <span>{episode.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{episode.epoch}</span>
          </div>

          {/* Primary Title */}
          <h3 className="text-lg font-serif font-semibold text-stone-900 group-hover:text-amber-800 transition-colors leading-snug mb-2.5 [text-wrap:balance]">
            {episode.title}
          </h3>

          {/* Clean Narration Excerpt */}
          <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed mb-4">
            {episode.narrativeSpanish}
          </p>
        </div>
      </div>

      {/* Footer Metadata with unboxed typographic separators */}
      <div className="px-5 py-3.5 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
        <div className="flex items-center gap-2">
          <span>{episode.locality.split(',')[0]}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{episode.audioDurationSeconds}s</span>
        </div>

        <span className="text-amber-800 font-medium group-hover:translate-x-0.5 transition-transform">
          Ver guion & clips →
        </span>
      </div>
    </article>
  );
};
