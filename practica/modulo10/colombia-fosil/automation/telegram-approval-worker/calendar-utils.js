function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function statusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('publicado') || s === 'published') return '✅';
  if (s === 'approved' || s.includes('aprobado')) return '🟢';
  if (s === 'ready' || s.includes('listo')) return '⏳';
  if (s === 'in_review' || s.includes('revisión') || s.includes('revision')) return '📋';
  if (s.includes('pausado') || s === 'paused') return '⏸️';
  return '🗓️';
}

function isPublishedStatus(status) {
  const s = String(status || '').toLowerCase();
  return s === 'published' || s.includes('publicado');
}

function isReadyOrApproved(status) {
  const s = String(status || '').toLowerCase();
  return s === 'ready' || s === 'approved' || s.includes('listo') || s.includes('aprobado');
}

function buildProgressBar(done, total, width = 20) {
  if (!total || total <= 0) return '░'.repeat(width);
  const filled = Math.min(width, Math.max(0, Math.round((done / total) * width)));
  return '█'.repeat(filled) + '░'.repeat(width - filled);
}

/**
 * Formats live /progreso output from CALENDARIO_EDITORIAL_GEOLOGICO.json and/or CALENDARIO_EDITORIAL.md rows.
 */
export function formatProgressMessage(geoEntries = [], mdRows = []) {
  const items = Array.isArray(geoEntries) && geoEntries.length > 0
    ? geoEntries.map((e) => ({
        label: `Sem ${String(e.week || '?').padStart(2, '0')}`,
        episodeId: e.episode_id,
        title: e.title,
        status: e.status || 'planned',
        era: e.geological_era || '',
      }))
    : (mdRows || []).map((r) => ({
        label: `Ep ${r.epNum || '?'}`,
        episodeId: r.episodeId,
        title: r.title,
        status: r.status || 'planned',
        era: r.date || '',
      }));

  if (items.length === 0) {
    return '⚠️ No se pudieron leer los registros del calendario editorial en GitHub.';
  }

  const total = items.length;
  const published = items.filter((i) => isPublishedStatus(i.status));
  const ready = items.filter((i) => isReadyOrApproved(i.status));
  const inReview = items.filter((i) => {
    const s = String(i.status || '').toLowerCase();
    return s === 'in_review' || s.includes('revisión') || s.includes('revision');
  });

  const pct = Math.round((published.length / total) * 100);
  const bar = buildProgressBar(published.length, total, 20);

  const lines = [
    '📊 <b>PROGRESO EDITORIAL — COLOMBIA FÓSIL</b>',
    '',
    `<code>[${bar}]</code> <b>${published.length} de ${total} episodios (${pct}%)</b>`,
    `✅ Publicados: <b>${published.length}</b> · ⏳ Listos: <b>${ready.length}</b> · 📋 En revisión: <b>${inReview.length}</b>`,
    '',
  ];

  // Show recent published (up to 3) + ready/in_review (up to 5)
  const previewItems = [
    ...published.slice(-3),
    ...ready.slice(0, 4),
    ...inReview.slice(0, 3),
  ];
  const seen = new Set();
  for (const item of previewItems) {
    if (seen.has(item.episodeId)) continue;
    seen.add(item.episodeId);
    lines.push(
      `${statusBadge(item.status)} <b>${escapeHtml(item.label)}:</b> ${escapeHtml(item.title)} <i>(${escapeHtml(item.status)})</i>`
    );
  }

  if (ready.length > 0) {
    lines.push('', `<i>Usa /adelantar para publicar de inmediato <code>${escapeHtml(ready[0].episodeId)}</code> o elegir canal.</i>`);
  } else {
    lines.push('', '<i>Usa /fosil para revisar un registro o /semana para ver el próximo episodio.</i>');
  }

  return lines.join('\n');
}

/**
 * Formats /adelantar with live ready/approved episodes and per-channel selection buttons.
 */
export function formatAdelantarMessage(geoEntries = [], mdRows = []) {
  const candidates = [];
  const seen = new Set();

  for (const e of geoEntries || []) {
    if (!e.episode_id || seen.has(e.episode_id)) continue;
    if (isReadyOrApproved(e.status)) {
      seen.add(e.episode_id);
      candidates.push({
        episodeId: e.episode_id,
        title: e.title,
        status: e.status,
        meta: `Sem ${e.week} · ${e.geological_period || e.geological_era || ''}`,
      });
    }
  }

  for (const r of mdRows || []) {
    if (!r.episodeId || seen.has(r.episodeId)) continue;
    if (isReadyOrApproved(r.status)) {
      seen.add(r.episodeId);
      candidates.push({
        episodeId: r.episodeId,
        title: r.title,
        status: r.status,
        meta: r.date || `Ep ${r.epNum}`,
      });
    }
  }

  if (candidates.length === 0) {
    return {
      html: '🎬 <b>Publicación Adelantada On-Demand</b>\n\nNo hay episodios en estado <code>ready</code> o <code>approved</code> en este momento.\nUsa <code>/fosil</code> para aprobar un fósil o <code>/calendario</code> para revisar el estado actual.',
      replyMarkup: {
        inline_keyboard: [
          [{ text: '🦴 Ver fósiles (/fosil)', callback_data: 'ERA::ALL' }],
        ],
      },
    };
  }

  const primary = candidates[0];
  const lines = [
    '🎬 <b>Publicación Adelantada On-Demand</b>',
    '',
    `Hay <b>${candidates.length}</b> episodio(s) listo(s) para publicar:`,
    ...candidates.slice(0, 4).map((c) => `• <b>${escapeHtml(c.episodeId)}</b> — ${escapeHtml(c.title)} <i>(${escapeHtml(c.meta)})</i>`),
    '',
    `Selecciona los canales para <code>${escapeHtml(primary.episodeId)}</code>:`,
  ];

  const inlineKeyboard = [
    [
      { text: `🚀 Publicar en TODOS (${primary.episodeId})`, callback_data: `CONFIRM_PUB::all::${primary.episodeId}` },
    ],
    [
      { text: '🎵 Solo TikTok', callback_data: `CONFIRM_PUB::tiktok::${primary.episodeId}` },
      { text: '▶️ Solo YouTube', callback_data: `CONFIRM_PUB::youtube_shorts::${primary.episodeId}` },
    ],
    [
      { text: '📝 Solo Blogger', callback_data: `CONFIRM_PUB::blogger::${primary.episodeId}` },
      { text: '📅 Mantener calendario', callback_data: `KEEP_SCHEDULED::${primary.episodeId}` },
    ],
  ];

  if (candidates.length > 1) {
    for (const extra of candidates.slice(1, 3)) {
      inlineKeyboard.push([
        { text: `🚀 También listo: ${extra.episodeId}`, callback_data: `CONFIRM_PUB::all::${extra.episodeId}` },
      ]);
    }
  }

  return {
    html: lines.join('\n'),
    replyMarkup: { inline_keyboard: inlineKeyboard },
  };
}

/**
 * Formats /semana: next non-published episode in CALENDARIO_EDITORIAL_GEOLOGICO.json.
 */
export function formatSemanaMessage(geoEntries = []) {
  if (!Array.isArray(geoEntries) || geoEntries.length === 0) {
    return {
      html: '⚠️ No pude cargar el calendario geológico desde GitHub.',
      replyMarkup: undefined,
    };
  }

  const next =
    geoEntries.find((e) => isReadyOrApproved(e.status)) ||
    geoEntries.find((e) => !isPublishedStatus(e.status)) ||
    geoEntries[0];

  const html = [
    `📅 <b>Episodio de la Semana — Semana ${escapeHtml(next.week)}</b>`,
    '',
    `🦴 <b>${escapeHtml(next.title)}</b>`,
    `🆔 <code>${escapeHtml(next.episode_id)}</code>`,
    `🌍 <b>Era:</b> ${escapeHtml(next.geological_era)} · <b>Periodo:</b> ${escapeHtml(next.geological_period)} (${escapeHtml(next.geological_epoch || '')})`,
    `⏳ <b>Edad:</b> ${escapeHtml(next.age_ma_older)} – ${escapeHtml(next.age_ma_younger)} Ma`,
    `🪨 <b>Formación:</b> ${escapeHtml(next.formation)} · <b>Localidad:</b> ${escapeHtml(next.locality)}`,
    `📌 <b>Estado:</b> ${statusBadge(next.status)} <code>${escapeHtml(next.status)}</code> (${escapeHtml(next.publish_day || 'Monday')} ${escapeHtml(next.publish_time_bogota || '08:00')} Bog)`,
    '',
    escapeHtml(next.short_description || ''),
  ].join('\n');

  const keyboard = [
    [{ text: '🦴 Vista previa del fósil', callback_data: `PREVIEW_FOSSIL::${next.episode_id}` }],
  ];
  if (isReadyOrApproved(next.status)) {
    keyboard.push([
      { text: '🚀 Publicar ahora (todos)', callback_data: `PUBLISH_NOW::${next.episode_id}` },
    ]);
  }

  return { html, replyMarkup: { inline_keyboard: keyboard } };
}

/**
 * Formats /eras main menu.
 */
export function formatErasMenu(geoEntries = []) {
  const eras = ['Paleozoico', 'Mesozoico', 'Cenozoico'];
  const counts = {};
  for (const era of eras) counts[era] = { total: 0, published: 0 };

  for (const e of geoEntries || []) {
    const era = e.geological_era;
    if (!counts[era]) counts[era] = { total: 0, published: 0 };
    counts[era].total += 1;
    if (isPublishedStatus(e.status)) counts[era].published += 1;
  }

  const lines = [
    '🧭 <b>Cronología Geológica de Colombia Fósil</b>',
    '',
    'Selecciona una era geológica para explorar sus episodios:',
    ...eras.map((era) => {
      const c = counts[era] || { total: 0, published: 0 };
      return `• <b>${era}:</b> ${c.total} episodios (${c.published} publicados)`;
    }),
  ];

  return {
    html: lines.join('\n'),
    replyMarkup: {
      inline_keyboard: [
        [
          { text: ` trilobite Paleozoico (${counts.Paleozoico.total})`.replace(' trilobite ', '🐚 '), callback_data: 'ERA::Paleozoico' },
          { text: `🦖 Mesozoico (${counts.Mesozoico.total})`, callback_data: 'ERA::Mesozoico' },
        ],
        [
          { text: `🐊 Cenozoico (${counts.Cenozoico.total})`, callback_data: 'ERA::Cenozoico' },
        ],
      ],
    },
  };
}

/**
 * Formats detail list for a specific geological era.
 */
export function formatEraDetail(geoEntries = [], era) {
  const target = String(era || '').trim();
  if (!target || target.toUpperCase() === 'ALL') {
    return formatErasMenu(geoEntries);
  }

  const filtered = (geoEntries || []).filter(
    (e) => String(e.geological_era || '').toLowerCase() === target.toLowerCase()
  );

  if (filtered.length === 0) {
    return {
      html: `⚠️ No hay episodios registrados para la era <b>${escapeHtml(target)}</b>.`,
      replyMarkup: {
        inline_keyboard: [[{ text: '⬅️ Todas las eras', callback_data: 'ERA::ALL' }]],
      },
    };
  }

  const lines = [
    `🧭 <b>Era ${escapeHtml(target)}</b> (${filtered.length} episodios)`,
    '',
    ...filtered.map(
      (e) =>
        `${statusBadge(e.status)} <b>Sem ${e.week}:</b> ${escapeHtml(e.title)}\n   <i>${escapeHtml(e.geological_period)} · ${escapeHtml(e.age_ma_older)}–${escapeHtml(e.age_ma_younger)} Ma · ${escapeHtml(e.locality)}</i>`
    ),
    '',
    '<i>Toca un episodio para abrir su vista previa de fósil:</i>',
  ];

  const buttons = filtered.slice(0, 8).map((e) => [
    { text: `🦴 Sem ${e.week}: ${e.episode_id}`, callback_data: `PREVIEW_FOSSIL::${e.episode_id}` },
  ]);
  buttons.push([{ text: '⬅️ Todas las eras', callback_data: 'ERA::ALL' }]);

  return {
    html: lines.join('\n'),
    replyMarkup: { inline_keyboard: buttons },
  };
}

function shortFossilLabel(recordOrId) {
  const id = typeof recordOrId === 'string' ? recordOrId : recordOrId.id;
  const status = typeof recordOrId === 'string' ? '' : String(recordOrId.editorialStatus || '').toLowerCase();
  const icon = status === 'verified' ? '✅' : status === 'in_review' ? '📋' : '🦴';
  const epMatch = String(id).match(/^ep-(\d+)/i);
  const epLabel = epMatch ? `Ep ${epMatch[1]}` : '';
  const rawTitle =
    typeof recordOrId === 'object' && recordOrId.title
      ? String(recordOrId.title).split('—')[0].split('(')[0].trim()
      : String(id).replace(/^ep-\d+-/, '').replace(/-/g, ' ');
  const compact = rawTitle.length > 18 ? `${rawTitle.slice(0, 17).trim()}…` : rawTitle;
  return `${icon} ${epLabel ? `${epLabel} · ` : ''}${compact}`.trim();
}

/**
 * Formats /fosil menu with readable 2-column buttons and status filters.
 */
export function formatFossilMenu(recordsOrIds = [], filter = 'all') {
  const normalized = (recordsOrIds || []).map((item) =>
    typeof item === 'string' ? { id: item, editorialStatus: 'unknown', title: '' } : item
  );

  const verifiedCount = normalized.filter((r) => String(r.editorialStatus).toLowerCase() === 'verified').length;
  const reviewCount = normalized.filter((r) => String(r.editorialStatus).toLowerCase() === 'in_review').length;

  const filtered =
    filter === 'verified'
      ? normalized.filter((r) => String(r.editorialStatus).toLowerCase() === 'verified')
      : filter === 'in_review'
      ? normalized.filter((r) => String(r.editorialStatus).toLowerCase() === 'in_review')
      : normalized;

  const filterRow = [
    { text: `${filter === 'all' ? '• ' : ''}📚 Todos (${normalized.length})`, callback_data: 'FOSSIL_MENU::all' },
    { text: `${filter === 'in_review' ? '• ' : ''}📋 Revisión (${reviewCount})`, callback_data: 'FOSSIL_MENU::in_review' },
    { text: `${filter === 'verified' ? '• ' : ''}✅ Verif. (${verifiedCount})`, callback_data: 'FOSSIL_MENU::verified' },
  ];

  const rows = [filterRow];
  for (let i = 0; i < filtered.length; i += 2) {
    const pair = filtered.slice(i, i + 2).map((item) => ({
      text: shortFossilLabel(item),
      callback_data: `PREVIEW_FOSSIL::${item.id}`,
    }));
    rows.push(pair);
  }

  const filterLabel =
    filter === 'in_review' ? 'en revisión' : filter === 'verified' ? 'verificados' : 'disponibles';

  return {
    html: [
      `🦴 <b>Catálogo de Fósiles (${filtered.length} ${filterLabel})</b>`,
      ``,
      `✅ Verificado · 📋 En revisión · Toca un episodio para ver primero el hueso hallado, la ilustración debajo y aprobarlo:`,
    ].join('\n'),
    replyMarkup: { inline_keyboard: rows },
  };
}
