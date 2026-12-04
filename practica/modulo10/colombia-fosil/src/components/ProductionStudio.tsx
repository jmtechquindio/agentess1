import React, { useState } from 'react';
import { Episode } from '../types';

interface ProductionStudioProps {
  episodes: Episode[];
  onSelectEpisode: (episode: Episode) => void;
}

export const ProductionStudio: React.FC<ProductionStudioProps> = ({
  episodes,
  onSelectEpisode
}) => {
  const [selectedEpForSocial, setSelectedEpForSocial] = useState<number>(1);
  const [copiedBatch, setCopiedBatch] = useState<string | null>(null);

  const currentEp = episodes.find((e) => e.id === selectedEpForSocial) || episodes[0];

  // Markdown export of the complete series
  const handleExportMarkdown = () => {
    let md = `# COLOMBIA FÓSIL: GUION DE PRODUCCIÓN Y STORYBOARDS\n`;
    md += `*Serie de 20 microdocumentales de divulgación científica sobre la paleontología y geología de Colombia*\n\n`;
    md += `Estructura estándar de video (25-35 segundos por episodio):\n`;
    md += `- Clip 1: Gancho visual impactante (5-8s)\n`;
    md += `- Clip 2: Fósil, organismo o paisaje (5-8s)\n`;
    md += `- Clip 3: Explicación visual (5-8s)\n`;
    md += `- Clip 4: Evidencia real y cierre de COLOMBIA FÓSIL (5-8s)\n\n`;
    md += `---\n\n`;

    episodes.forEach((ep) => {
      md += `## Episodio ${ep.id < 10 ? '0' + ep.id : ep.id}: ${ep.title}\n`;
      md += `**Época:** ${ep.epoch} (${ep.approxAge}) | **Localidad:** ${ep.locality} | **Formación:** ${ep.formation}\n\n`;
      md += `### Narración (~${ep.audioDurationSeconds}s):\n`;
      md += `> "${ep.narrativeSpanish}"\n\n`;
      md += `### Criterio y Cautela Editorial:\n`;
      md += `${ep.editorialCaution}\n\n`;
      md += `### Desglose de 4 Clips:\n`;
      ep.clips.forEach((c) => {
        md += `#### Clip ${c.clipNumber}: ${c.title} (${c.durationSeconds}s)\n`;
        md += `- **Acción visual:** ${c.visualAction}\n`;
        md += `- **Cámara:** ${c.cameraMovement}\n`;
        md += `- **Texto en pantalla:** "${c.onScreenText}"\n`;
        md += `- **Prompt de IA (Kling / Runway):** \`${c.aiVideoPrompt}\`\n\n`;
      });
      md += `**Referencias:**\n`;
      ep.scientificCitations.forEach((cite) => {
        md += `- ${cite}\n`;
      });
      md += `\n---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Colombia_Fosil_Guion_Completo.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV export
  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Titulo',
      'Epoca',
      'Localidad',
      'Formacion',
      'Duracion_Segundos',
      'Narracion',
      'Clip1_Titulo',
      'Clip1_Prompt',
      'Clip2_Titulo',
      'Clip2_Prompt',
      'Clip3_Titulo',
      'Clip3_Prompt',
      'Clip4_Titulo',
      'Clip4_Prompt',
      'Precaucion_Editorial'
    ];

    const rows = episodes.map((ep) => [
      ep.id,
      `"${ep.title.replace(/"/g, '""')}"`,
      `"${ep.epoch}"`,
      `"${ep.locality.replace(/"/g, '""')}"`,
      `"${ep.formation.replace(/"/g, '""')}"`,
      ep.audioDurationSeconds,
      `"${ep.narrativeSpanish.replace(/"/g, '""')}"`,
      `"${ep.clips[0].title.replace(/"/g, '""')}"`,
      `"${ep.clips[0].aiVideoPrompt.replace(/"/g, '""')}"`,
      `"${ep.clips[1].title.replace(/"/g, '""')}"`,
      `"${ep.clips[1].aiVideoPrompt.replace(/"/g, '""')}"`,
      `"${ep.clips[2].title.replace(/"/g, '""')}"`,
      `"${ep.clips[2].aiVideoPrompt.replace(/"/g, '""')}"`,
      `"${ep.clips[3].title.replace(/"/g, '""')}"`,
      `"${ep.clips[3].aiVideoPrompt.replace(/"/g, '""')}"`,
      `"${ep.editorialCaution.replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Colombia_Fosil_Plan_Produccion.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Social caption text
  const generateSocialCaption = (ep: Episode) => {
    return `🇨🇴 ${ep.title.toUpperCase()} · COLOMBIA FÓSIL Ep. ${ep.id < 10 ? '0' + ep.id : ep.id}\n\n` +
      `¿Sabías que ${ep.locality.split(',')[0]} guarda uno de los registros más asombrosos del pasado geológico del planeta?\n\n` +
      `🎙️ "${ep.narrativeSpanish}"\n\n` +
      `🔬 Fuente: ${ep.scientificCitations[0].split('.')[0]}.\n` +
      `⚠️ Las reconstrucciones corresponden a representaciones científicas basadas en fósiles documentados.\n\n` +
      `#ColombiaFósil #PaleontologíaColombia #GeologíaColombia #CienciaColombia #Fósiles #${ep.epoch} #HistoriaNatural`;
  };

  const handleCopySocialCaption = () => {
    navigator.clipboard.writeText(generateSocialCaption(currentEp));
    setCopiedBatch('social');
    setTimeout(() => setCopiedBatch(null), 2000);
  };

  const handleCopyAllPromptsForEpisode = (ep: Episode) => {
    const text = ep.clips
      .map(
        (c) =>
          `CLIP ${c.clipNumber} (${c.durationSeconds}s) - ${c.title}:\nAcción: ${c.visualAction}\nPrompt: ${c.aiVideoPrompt}\nTexto: "${c.onScreenText}"`
      )
      .join('\n\n');
    navigator.clipboard.writeText(text);
    setCopiedBatch(`ep-${ep.id}`);
    setTimeout(() => setCopiedBatch(null), 2000);
  };

  return (
    <div className="space-y-10">
      {/* Editorial Production Framework Guide */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl mb-8">
          <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-2">
            METODOLOGÍA DE RODAJE Y GENERACIÓN
          </span>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-3">
            Cómo producirlos sin perder tiempo ni créditos
          </h2>
          <p className="text-stone-600 leading-relaxed text-sm">
            Para cada guion de 25 a 35 segundos, la clave de eficiencia consiste en no intentar generar un video continuo de un solo tiro. En su lugar, produce 4 clips modulares de 5 a 8 segundos y únelos en tu editor (CapCut, Premiere o DaVinci):
          </p>
        </div>

        {/* The 4 Clips Blueprint */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-2">
              <span className="text-amber-800 font-semibold">CLIP 1</span>
              <span>5–8 seg</span>
            </div>
            <h3 className="font-serif font-semibold text-sm text-stone-900 mb-1">
              Gancho visual impactante
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Inicia con el misterio: el agua del pantano que se agita, la niebla sobre los estratos o la concha en la roca andina.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-2">
              <span className="text-amber-800 font-semibold">CLIP 2</span>
              <span>5–8 seg</span>
            </div>
            <h3 className="font-serif font-semibold text-sm text-stone-900 mb-1">
              Fósil, organismo o paisaje
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Muestra al ser vivo en movimiento pausado o el fósil in situ, con fidelidad anatómica comprobada en la literatura.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-2">
              <span className="text-amber-800 font-semibold">CLIP 3</span>
              <span>5–8 seg</span>
            </div>
            <h3 className="font-serif font-semibold text-sm text-stone-900 mb-1">
              Explicación visual
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Gráficos de sedimentación, capas geológicas, variaciones climáticas o comparación morfológica con animales actuales.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-2">
              <span className="text-amber-800 font-semibold">CLIP 4</span>
              <span>5–8 seg</span>
            </div>
            <h3 className="font-serif font-semibold text-sm text-stone-900 mb-1">
              Evidencia real & Cierre
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Fotografía o video del fósil en museo o colección real bajo custodia, y cierre con la placa oficial de COLOMBIA FÓSIL.
            </p>
          </div>
        </div>

        {/* Global Action Export Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100">
          <button
            onClick={handleExportMarkdown}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium rounded-md transition-colors cursor-pointer"
          >
            Descargar Guion Completo (.MD)
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2 border border-stone-300 hover:bg-stone-50 text-stone-700 text-xs font-medium rounded-md transition-colors cursor-pointer"
          >
            Exportar Planilla de Producción (.CSV)
          </button>
        </div>
      </section>

      {/* Social Media Copy & Hashtag Generator */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-1">
              DISTRIBUCIÓN EN REDES SOCIALES
            </span>
            <h3 className="text-xl font-serif font-bold text-stone-900">
              Generador de Copys para TikTok, Reels y Shorts
            </h3>
          </div>

          {/* Episode selector */}
          <select
            value={selectedEpForSocial}
            onChange={(e) => setSelectedEpForSocial(Number(e.target.value))}
            className="text-xs bg-stone-50 border border-stone-200 rounded px-3 py-1.5 font-medium text-stone-800"
          >
            {episodes.map((e) => (
              <option key={e.id} value={e.id}>
                Episodio {e.id < 10 ? '0' + e.id : e.id}: {e.title}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-stone-50 rounded-lg p-5 border border-stone-200 font-mono text-xs text-stone-700 whitespace-pre-wrap leading-relaxed relative">
          {generateSocialCaption(currentEp)}

          <div className="mt-4 pt-4 border-t border-stone-200 flex justify-end">
            <button
              onClick={handleCopySocialCaption}
              className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white text-xs font-sans font-medium rounded transition-colors cursor-pointer"
            >
              {copiedBatch === 'social' ? 'Copiado al portapapeles' : 'Copiar Texto para Publicación'}
            </button>
          </div>
        </div>
      </section>

      {/* Batch Prompts Matrix for all 20 Episodes */}
      <section className="bg-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-amber-800 font-mono block mb-1">
            BIBLIOTECA DE PROMPTS DE IA
          </span>
          <h3 className="text-xl font-serif font-bold text-stone-900 mb-1">
            Matriz de Generación de Video (80 Clips)
          </h3>
          <p className="text-xs text-stone-500">
            Copia los 4 prompts listos para cada episodio y pégalos en tu motor de IA de preferencia (Runway Gen-3 Alpha, Kling 1.5, Luma Ray 2 o Midjourney v6).
          </p>
        </div>

        <div className="space-y-4">
          {episodes.map((ep) => (
            <div
              key={ep.id}
              className="border border-stone-200 rounded-lg p-4 hover:border-stone-300 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-amber-800">
                    EP {ep.id < 10 ? '0' + ep.id : ep.id}
                  </span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span className="font-serif font-semibold text-sm text-stone-900">
                    {ep.title}
                  </span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span className="text-xs text-stone-500">{ep.epoch}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyAllPromptsForEpisode(ep)}
                    className="text-xs text-amber-800 hover:text-amber-950 font-medium px-2 py-1 rounded bg-amber-50 hover:bg-amber-100/60 transition-colors cursor-pointer"
                  >
                    {copiedBatch === `ep-${ep.id}` ? 'Copiados 4 clips' : 'Copiar los 4 prompts'}
                  </button>
                  <button
                    onClick={() => onSelectEpisode(ep)}
                    className="text-xs text-stone-600 hover:text-stone-900 underline px-2 py-1 cursor-pointer"
                  >
                    Ver detalle
                  </button>
                </div>
              </div>

              {/* Mini 4-clip preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] font-mono text-stone-600">
                {ep.clips.map((c) => (
                  <div key={c.clipNumber} className="bg-stone-50 p-2 rounded">
                    <span className="text-stone-400 block mb-1">
                      C0{c.clipNumber} ({c.durationSeconds}s): {c.title}
                    </span>
                    <p className="line-clamp-2 text-stone-700">{c.aiVideoPrompt}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
