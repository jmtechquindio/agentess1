import React, { useMemo, useState } from 'react';

type Article = {
  id: string; title: string; category: string; period: string; region: string;
  summary: string; status: 'Guía editorial' | 'Pendiente de verificación';
  sources: { label: string; url: string }[];
};

const ARTICLES: Article[] = [
  {
    id: 'escudo-guayanes', title: 'El Escudo Guayanés: una ventana a la Tierra antigua',
    category: 'Geología', period: 'Precámbrico', region: 'Amazonia y Orinoquia',
    summary: 'Una introducción a las rocas antiguas, los paisajes y las preguntas geológicas del oriente colombiano. La versión publicable debe incorporar localidades, edades y referencias verificadas.',
    status: 'Pendiente de verificación',
    sources: [{ label: 'Servicio Geológico Colombiano', url: 'https://www.sgc.gov.co/' }]
  },
  {
    id: 'mar-cretacico', title: 'Cuando el mar cubría parte de lo que hoy es Colombia',
    category: 'Paleontología', period: 'Cretácico', region: 'Cordillera Oriental',
    summary: 'Panorama divulgativo para explorar ambientes marinos cretácicos y el registro fósil de la región. Los taxones, formaciones y edades deben confirmarse con bibliografía y fichas de colección antes de publicar.',
    status: 'Pendiente de verificación',
    sources: [{ label: 'Museo Geológico Nacional', url: 'https://www.sgc.gov.co/museo-geologico-nacional' }]
  },
  {
    id: 'floresta-devonico', title: 'Floresta y el registro del Devónico',
    category: 'Regiones', period: 'Devónico', region: 'Boyacá',
    summary: 'Una ruta de lectura para comprender el valor paleontológico de Floresta y su contexto geológico. La ficha final debe precisar localidades, unidades estratigráficas y citas primarias.',
    status: 'Pendiente de verificación',
    sources: [{ label: 'Servicio Geológico Colombiano', url: 'https://www.sgc.gov.co/' }]
  },
  {
    id: 'patrimonio-fosil', title: '¿Qué información debe acompañar a un fósil?',
    category: 'Aula', period: 'Métodos', region: 'Colombia',
    summary: 'Guía educativa sobre procedencia, contexto geológico, identificación, conservación y trazabilidad. No sustituye los protocolos institucionales ni la autorización de recolección.',
    status: 'Guía editorial',
    sources: [{ label: 'Museo Geológico Nacional', url: 'https://www.sgc.gov.co/museo-geologico-nacional' }]
  }
];

const CATEGORIES = ['Todos', 'Paleontología', 'Geología', 'Regiones', 'Aula'];

export const BlogEditorial: React.FC = () => {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Article | null>(null);

  const visible = useMemo(() => ARTICLES.filter((article) => {
    const matchesCategory = category === 'Todos' || article.category === category;
    const text = [article.title, article.summary, article.region, article.period].join(' ').toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase().trim());
  }), [category, query]);

  if (selected) return (
    <article className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => setSelected(null)} className="text-sm text-stone-600 hover:text-stone-900">← Volver al blog</button>
      <div className="text-xs uppercase tracking-widest text-amber-700">{selected.category} · {selected.period} · {selected.region}</div>
      <h1 className="font-serif text-3xl md:text-5xl text-stone-900">{selected.title}</h1>
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <strong>{selected.status}.</strong> Este contenido es una ficha inicial de trabajo, no un artículo científico terminado. Antes de publicarlo se deben comprobar edades, localidades, identificaciones y bibliografía.
      </div>
      <p className="text-lg leading-8 text-stone-700">{selected.summary}</p>
      <section className="border-t border-stone-200 pt-5">
        <h2 className="font-serif text-xl mb-3">Fuentes para desarrollar el artículo</h2>
        <ul className="list-disc pl-5 space-y-2">{selected.sources.map(source => <li key={source.url}><a className="text-amber-800 underline" href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul>
      </section>
      <p className="text-xs text-stone-500">Colombia Fósil · Divulgación basada en evidencia · Revisión editorial pendiente</p>
    </article>
  );

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-stone-900 text-white p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-300 mb-4">Blog · Ciencia · Territorio</div>
          <h1 className="font-serif text-4xl md:text-6xl mb-5">La historia profunda de Colombia</h1>
          <p className="text-stone-300 text-base md:text-lg leading-relaxed">Un espacio de divulgación sobre fósiles, geología, regiones y patrimonio natural. Cada publicación debe distinguir los datos confirmados de las hipótesis y enlazar sus fuentes.</p>
        </div>
        <div className="absolute -right-12 -bottom-24 w-72 h-72 rounded-full border border-amber-300/20" />
        <div className="absolute -right-2 -bottom-14 w-52 h-52 rounded-full border border-amber-300/20" />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          ['Regiones y yacimientos', 'Explora el registro geológico por territorios y localidades.'],
          ['Aula y divulgación', 'Recursos para docentes, estudiantes y público general.'],
          ['Biblioteca científica', 'Fuentes institucionales, artículos y referencias trazables.']
        ].map(([title, description]) => <div key={title} className="bg-white border border-stone-200 rounded-xl p-5"><h2 className="font-serif text-xl mb-2">{title}</h2><p className="text-sm text-stone-600 leading-6">{description}</p></div>)}
      </section>

      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div><div className="text-xs uppercase tracking-widest text-amber-700 mb-2">Explorar contenidos</div><h2 className="font-serif text-3xl">Artículos y guías</h2></div>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar tema, periodo o región..." className="w-full md:w-80 border border-stone-300 bg-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-amber-600" />
        </div>
        <div className="flex flex-wrap gap-2">{CATEGORIES.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs border ${category === item ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}`}>{item}</button>)}</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map(article => <article key={article.id} className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3"><span className="text-xs uppercase tracking-wider text-amber-800">{article.category} · {article.period}</span><span className="text-[10px] text-stone-500 border border-stone-200 rounded-full px-2 py-1">{article.status}</span></div>
            <div><h3 className="font-serif text-2xl leading-snug mb-3">{article.title}</h3><p className="text-sm text-stone-600 leading-6">{article.summary}</p></div>
            <div className="text-xs text-stone-500 mt-auto">{article.region}</div>
            <button onClick={() => setSelected(article)} className="self-start text-sm font-semibold text-amber-800 hover:text-amber-950">Leer ficha editorial →</button>
          </article>)}
        </div>
        {visible.length === 0 && <p className="text-center text-sm text-stone-500 py-10">No hay contenidos para esa búsqueda.</p>}
      </section>

      <section className="rounded-xl border border-stone-200 bg-[#F7F4EE] p-6 md:p-8">
        <h2 className="font-serif text-2xl mb-3">Criterio editorial y fuentes</h2>
        <p className="text-sm leading-6 text-stone-700 mb-4">El blog prioriza registros verificables, procedencia documentada y referencias consultables. Los borradores automáticos no se publican directamente: requieren revisión editorial y científica.</p>
        <div className="flex flex-wrap gap-4 text-sm"><a className="underline text-amber-800" href="https://www.sgc.gov.co/" target="_blank" rel="noreferrer">Servicio Geológico Colombiano</a><a className="underline text-amber-800" href="https://www.sgc.gov.co/museo-geologico-nacional" target="_blank" rel="noreferrer">Museo Geológico Nacional</a><a className="underline text-amber-800" href="https://www.stri.si.edu/" target="_blank" rel="noreferrer">Smithsonian Tropical Research Institute</a><a className="underline text-amber-800" href="https://www.unal.edu.co/" target="_blank" rel="noreferrer">Universidad Nacional de Colombia</a></div>
      </section>
    </div>
  );
};
