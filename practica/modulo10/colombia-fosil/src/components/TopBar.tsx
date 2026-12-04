import React from 'react';

interface TopBarProps {
  activeView: 'catalog' | 'real-fossils' | 'production' | 'timeline' | 'curator' | 'blog';
  onViewChange: (view: 'catalog' | 'real-fossils' | 'production' | 'timeline' | 'curator' | 'blog') => void;
  onOpenTeleprompter: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onViewChange,
  onOpenTeleprompter
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onViewChange('catalog')}
          className="text-lg font-serif font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-stone-700 transition-colors cursor-pointer text-left"
        >
          COLOMBIA FÓSIL
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          <button
            onClick={() => onViewChange('catalog')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'catalog'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Episodios
          </button>

          <button
            onClick={() => onViewChange('real-fossils')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'real-fossils'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Fósiles Reales
          </button>

          <button
            onClick={() => onViewChange('production')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'production'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Producción
          </button>

          <button
            onClick={() => onViewChange('timeline')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'timeline'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Línea de Tiempo
          </button>

          <button
            onClick={() => onViewChange('curator')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'curator'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Validación SGC
          </button>
          <button
            onClick={() => onViewChange('blog')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
              activeView === 'blog'
                ? 'text-stone-900 border-amber-600 font-semibold'
                : 'border-transparent hover:text-stone-900 hover:border-stone-300'
            }`}
          >
            Blog
          </button>

        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenTeleprompter}
            className="px-4 py-2 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>Modo Teleprónter</span>
          </button>
        </div>
      </div>
    </header>
  );
};
