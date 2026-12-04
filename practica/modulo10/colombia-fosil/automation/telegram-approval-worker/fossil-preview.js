/**
 * Shared fossil preview formatter for Colombia Fósil Telegram bot & scripts.
 * Builds photo caption, detailed scientific description/characteristics card,
 * and pre-script approval keyboard from a knowledge record JSON.
 */

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function resolveMediaPhotoUrl(media) {
  if (!media) return null;
  if (media.imageUrl && /^https?:\/\//i.test(media.imageUrl)) return media.imageUrl;
  const src = media.sourceUrl || '';
  const wikiMatch = src.match(/^https?:\/\/commons\.wikimedia\.org\/wiki\/File:(.+)$/i);
  if (wikiMatch) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${wikiMatch[1]}?width=1200`;
  }
  if (/\.(?:jpe?g|png|webp)(?:\?.*)?$/i.test(src)) return src;
  return null;
}

export function isContextualMedia(media) {
  if (!media) return false;
  return (
    media.role === 'artistic_reconstruction' ||
    media.role === 'contextual' ||
    media.kind === 'artistic_reconstruction' ||
    /contextual|reconstrucci[oó]n|ilustraci[oó]n/i.test(
      `${media.role || ''} ${media.kind || ''} ${media.title || ''} ${media.creditLine || ''}`
    )
  );
}

function buildPhotoCaption(episodeId, record, media, isContextual) {
  const visualTag = isContextual
    ? '🎨 <b>FIGURA ILUSTRATIVA / RECONSTRUCCIÓN ARTÍSTICA</b>'
    : '📸 <b>HUESO / FÓSIL HALLADO · Fotografía verificada</b>';
  return [
    `🦴 <b>VISTA PREVIA DEL FÓSIL · Colombia Fósil</b>`,
    `<b>Episodio:</b> <code>${escapeHtml(episodeId)}</code>`,
    `<b>Taxón / Tema:</b> <i>${escapeHtml(record.scientificName || record.title)}</i>`,
    ``,
    visualTag,
    media.creditLine ? `<b>Crédito:</b> ${escapeHtml(media.creditLine)}` : '',
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 1000);
}

export function buildFossilPreviewPayload(record) {
  const episodeId = record.id;
  const mediaWithUrls = (Array.isArray(record.mediaEvidence) ? record.mediaEvidence : [])
    .map((m) => ({ media: m, url: resolveMediaPhotoUrl(m), isContextual: isContextualMedia(m) }))
    .filter((item) => Boolean(item.url));

  const fossilPhotos = mediaWithUrls.filter((item) => !item.isContextual);
  const illustrativePhotos = mediaWithUrls.filter((item) => item.isContextual);

  const orderedMedia = [];
  if (fossilPhotos.length > 0) orderedMedia.push(fossilPhotos[0]);
  if (illustrativePhotos.length > 0) orderedMedia.push(illustrativePhotos[0]);

  const photos = orderedMedia.map((item) => ({
    url: item.url,
    isContextual: item.isContextual,
    caption: buildPhotoCaption(episodeId, record, item.media, item.isContextual),
  }));

  const primaryPhoto = photos[0] || null;
  const photoUrl = primaryPhoto ? primaryPhoto.url : null;
  const photoCaption = primaryPhoto ? primaryPhoto.caption : null;

  const ageParts = [
    record.geologicalAge?.era,
    record.geologicalAge?.period,
    record.geologicalAge?.stage,
  ].filter(Boolean);
  const maRange =
    record.geologicalAge?.olderMa != null && record.geologicalAge?.youngerMa != null
      ? `${record.geologicalAge.olderMa}–${record.geologicalAge.youngerMa} Ma`
      : null;

  const localityText = [
    record.locality?.site,
    record.locality?.municipality,
    record.locality?.department,
    record.locality?.country,
  ]
    .filter(Boolean)
    .join(', ');

  const taxonomyLine = [
    record.taxonomy?.class,
    record.taxonomy?.order,
    record.taxonomy?.family,
  ]
    .filter(Boolean)
    .join(' › ');

  const characteristics = (record.claims || [])
    .slice(0, 4)
    .map((c) => `• ${escapeHtml(c.text)}`)
    .join('\n');

  const sourcesText = (record.sources || [])
    .slice(0, 3)
    .map((s) => `• <a href="${escapeHtml(s.url)}">${escapeHtml(s.title)}</a> (${escapeHtml(s.year || '')})`)
    .join('\n');

  const detailsLines = [
    `🦴 <b>FICHA PREVIA DEL FÓSIL HALLADO · Colombia Fósil</b>`,
    `<i>Paso previo antes de revisar guion o producir video</i>`,
    ``,
    `<b>Episodio:</b> <code>${escapeHtml(episodeId)}</code> · Estado: <code>${escapeHtml(record.editorialStatus || 'pending')}</code>`,
    `<b>Nombre científico / Tema:</b> <i>${escapeHtml(record.scientificName || record.title)}</i>`,
    record.commonNames?.length ? `<b>Nombres comunes:</b> ${escapeHtml(record.commonNames.join(', '))}` : '',
    taxonomyLine ? `<b>Taxonomía:</b> ${escapeHtml(taxonomyLine)}` : '',
    ``,
    `📖 <b>Descripción:</b>`,
    escapeHtml(record.summary || 'Sin descripción registrada aún.'),
    ``,
    `🧬 <b>Características y evidencia documentada:</b>`,
    characteristics || '• Pendiente de documentar características desde fuentes primarias.',
    ``,
    `⏳ <b>Edad geológica:</b> ${escapeHtml(ageParts.join(' · ') || 'Por definir')}${maRange ? ` (${escapeHtml(maRange)})` : ''}`,
    record.stratigraphy?.formation
      ? `🪨 <b>Formación:</b> ${escapeHtml(record.stratigraphy.formation)}${record.stratigraphy.member ? ` (${escapeHtml(record.stratigraphy.member)})` : ''}`
      : '',
    localityText ? `📍 <b>Localidad:</b> ${escapeHtml(localityText)}` : '',
    record.specimen?.catalogNumber
      ? `🏛️ <b>Espécimen y custodia:</b> <code>${escapeHtml(record.specimen.catalogNumber)}</code> · ${escapeHtml(record.specimen.repositoryInstitution || '')}${record.specimen.material ? ` (${escapeHtml(record.specimen.material)})` : ''}`
      : '',
    sourcesText ? `\n📚 <b>Fuentes primarias:</b>\n${sourcesText}` : '',
    ``,
    `<b>¿Apruebas este fósil y sus datos para pasar a revisión del guion?</b>`,
  ].filter(Boolean);

  const detailsHtml = detailsLines.join('\n').slice(0, 4050);

  const replyMarkup = {
    inline_keyboard: [
      [
        { text: '✅ Aprobar fósil y pasar a guion', callback_data: `APPROVE_FOSSIL::${episodeId}` },
      ],
      [
        { text: '❌ Pedir más evidencia', callback_data: `REJECT_FOSSIL::${episodeId}` },
        { text: '📝 Ver borrador de guion', callback_data: `PREVIEW_SCRIPT::${episodeId}` },
      ],
      [
        { text: '⬅️ Ver todos los fósiles', callback_data: 'FOSSIL_MENU::all' },
      ],
    ],
  };

  return {
    episodeId,
    photoUrl,
    photoCaption,
    photos,
    detailsHtml,
    replyMarkup,
  };
}
