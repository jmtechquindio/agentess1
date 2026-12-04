const STOPWORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al', 'a', 'en', 'y', 'o',
  'que', 'qué', 'cual', 'cuál', 'cuales', 'cuáles', 'como', 'cómo', 'donde', 'dónde', 'cuando', 'cuándo',
  'quien', 'quién', 'por', 'para', 'con', 'sin', 'sobre', 'entre', 'hay', 'tiene', 'tienen', 'esta',
  'está', 'estan', 'están', 'son', 'es', 'fue', 'fueron', 'se', 'su', 'sus', 'me', 'te', 'le', 'lo',
  'datos', 'dato', 'info', 'informacion', 'información', 'dime', 'muestra', 'mostrar', 'buscar', 'busca',
  'repositorio', 'fosil', 'fósil', 'fosiles', 'fósiles', 'episodio', 'episodios',
]);

const STATUS_WORDS = new Set([
  'verified', 'verificado', 'verificados', 'aprobado', 'aprobados',
  'in_review', 'revision', 'revisión', 'pendiente', 'pendientes',
]);

export function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function tokenize(query) {
  const norm = normalizeText(query);
  return norm
    .split(/[^a-z0-9_]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function recordToSearchableText(record, geoEntry) {
  const parts = [
    record.id,
    record.title,
    record.scientificName,
    ...(record.commonNames || []),
    record.editorialStatus,
    record.summary,
    record.geologicalAge?.era,
    record.geologicalAge?.period,
    record.geologicalAge?.stage,
    record.stratigraphy?.formation,
    record.stratigraphy?.member,
    record.locality?.site,
    record.locality?.municipality,
    record.locality?.department,
    record.specimen?.catalogNumber,
    record.specimen?.repositoryInstitution,
    ...(record.claims || []).map((c) => c.text),
    ...(record.sources || []).map((s) => `${s.title} ${s.year || ''} ${s.url || ''}`),
    geoEntry?.geological_era,
    geoEntry?.geological_period,
    geoEntry?.formation,
    geoEntry?.locality,
    geoEntry?.status,
  ];
  return normalizeText(parts.filter(Boolean).join(' '));
}

function formatRecordAnswer(record, geoEntry, tokens) {
  const ageParts = [
    record.geologicalAge?.era,
    record.geologicalAge?.period,
    record.geologicalAge?.stage,
  ].filter(Boolean);
  const ma =
    record.geologicalAge?.olderMa != null && record.geologicalAge?.youngerMa != null
      ? ` (${record.geologicalAge.olderMa}–${record.geologicalAge.youngerMa} Ma)`
      : '';
  const locality = [
    record.locality?.site,
    record.locality?.municipality,
    record.locality?.department,
  ]
    .filter(Boolean)
    .join(', ');

  const lines = [
    `🦴 <b>${escapeHtml(record.title || record.id)}</b>`,
    `📄 <i>Fuente:</i> <code>docs/registros/${escapeHtml(record.id)}.json</code> · Estado: <code>${escapeHtml(record.editorialStatus || 'pending')}</code>`,
  ];

  if (record.scientificName) {
    lines.push(`• <b>Taxón:</b> <i>${escapeHtml(record.scientificName)}</i>`);
  }
  if (ageParts.length > 0 || ma) {
    lines.push(`• <b>Edad:</b> ${escapeHtml(ageParts.join(' · '))}${escapeHtml(ma)}`);
  }
  if (record.stratigraphy?.formation) {
    lines.push(`• <b>Formación:</b> ${escapeHtml(record.stratigraphy.formation)}`);
  }
  if (locality) {
    lines.push(`• <b>Localidad:</b> ${escapeHtml(locality)}`);
  }
  if (record.specimen?.catalogNumber) {
    lines.push(
      `• <b>Espécimen:</b> <code>${escapeHtml(record.specimen.catalogNumber)}</code> (${escapeHtml(record.specimen.repositoryInstitution || 'repositorio registrado')})`
    );
  }
  if (geoEntry?.status) {
    lines.push(`• <b>Calendario (Sem ${geoEntry.week}):</b> <code>${escapeHtml(geoEntry.status)}</code>`);
  }

  const claims = Array.isArray(record.claims) ? record.claims : [];
  const matchingClaims = claims.filter((c) => {
    const normClaim = normalizeText(c.text);
    return tokens.some((t) => normClaim.includes(t));
  });
  const chosenClaims = (matchingClaims.length > 0 ? matchingClaims : claims).slice(0, 2);
  for (const c of chosenClaims) {
    lines.push(`• <b>Dato:</b> ${escapeHtml(c.text)}`);
  }

  if (tokens.some((t) => ['fuente', 'fuentes', 'doi', 'articulo', 'estudio', 'referencia', 'referencias'].includes(t))) {
    const srcs = (record.sources || []).slice(0, 3);
    for (const s of srcs) {
      lines.push(`• <b>Referencia:</b> ${escapeHtml(s.title)} (${escapeHtml(s.year || '')}) ${s.url ? `— ${escapeHtml(s.url)}` : ''}`);
    }
  }

  return lines.join('\n');
}

function buildResultKeyboard(matchedRecords = []) {
  const buttons = matchedRecords.slice(0, 3).map((rec) => {
    const shortTitle = String(rec.title || rec.id).split('—')[0].slice(0, 26).trim();
    return [{ text: `🦴 Ver ficha: ${shortTitle}`, callback_data: `PREVIEW_FOSSIL::${rec.id}` }];
  });
  buttons.push([{ text: '📚 Ver todos los fósiles', callback_data: 'FOSSIL_MENU::all' }]);
  return { inline_keyboard: buttons };
}

/**
 * Answers a user question strictly using repository records and geological calendar entries.
 * Supports combined filters (status + era + locality/taxon) and schedule queries.
 */
export function answerFromRepositoryData(question, records = [], geoEntries = []) {
  const cleanQ = String(question || '').trim();
  if (!cleanQ) {
    return {
      found: false,
      html: [
        `💬 <b>Sesión de consulta al repositorio (solo datos verificados)</b>`,
        ``,
        `Escríbeme cualquier pregunta en texto libre o usa <code>/consultar &lt;pregunta&gt;</code>. Responderé <b>únicamente</b> con la información guardada en <code>docs/registros/</code> y <code>CALENDARIO_EDITORIAL_GEOLOGICO.json</code>.`,
        ``,
        `<b>Ejemplos combinados:</b>`,
        `• <i>¿Qué fósiles verified hay en Boyacá?</i>`,
        `• <i>¿Qué está in_review del Mesozoico?</i>`,
        `• <i>¿Qué fuentes tiene ep-08?</i>`,
        `• <i>¿Cuál es la formación y edad de Titanoboa?</i>`,
      ].join('\n'),
      replyMarkup: {
        inline_keyboard: [
          [
            { text: '📍 Fósiles en Boyacá', callback_data: 'QUERY::Boyaca' },
            { text: '⏳ Era Mesozoico', callback_data: 'QUERY::Mesozoico' },
          ],
          [
            { text: '✅ Registros verified', callback_data: 'QUERY::verified' },
            { text: '📋 Registros in_review', callback_data: 'QUERY::in_review' },
          ],
        ],
      },
    };
  }

  const geoById = new Map((geoEntries || []).map((g) => [g.episode_id, g]));
  const normQ = normalizeText(cleanQ);
  const allTokens = tokenize(cleanQ);

  // Detect optional status filter in combined queries
  let statusFilter = null;
  if (/\b(verified|verificados?|aprobados?)\b/.test(normQ)) statusFilter = 'verified';
  else if (/\b(in_review|revision|pendientes?)\b/.test(normQ)) statusFilter = 'in_review';

  const contentTokens = allTokens.filter((t) => !STATUS_WORDS.has(t));
  const candidateRecords = statusFilter
    ? records.filter((r) => String(r.editorialStatus || '').toLowerCase() === statusFilter)
    : records;

  // Schedule / next delivery query
  if (/\b(viernes|proximo|falta|publicar|calendario)\b/.test(normQ) && contentTokens.length <= 3 && !statusFilter) {
    const unpublished = (geoEntries || []).filter((g) => String(g.status || '').toLowerCase() !== 'published');
    if (unpublished.length > 0) {
      const next = unpublished[0];
      const nextRec = records.find((r) => r.id === next.episode_id);
      return {
        found: true,
        html: [
          `📅 <b>Próximos episodios pendientes en el calendario (${unpublished.length}):</b>`,
          '',
          ...unpublished.slice(0, 5).map(
            (g) => `• <b>Sem ${g.week}:</b> <code>${escapeHtml(g.episode_id)}</code> — ${escapeHtml(g.title)} <i>(${escapeHtml(g.status)})</i>`
          ),
          '',
          '<i>Fuente: <code>docs/CALENDARIO_EDITORIAL_GEOLOGICO.json</code></i>',
        ].join('\n'),
        replyMarkup: buildResultKeyboard(nextRec ? [nextRec] : []),
      };
    }
  }

  // Status-only query (no other content tokens)
  if (statusFilter && contentTokens.length === 0) {
    if (candidateRecords.length === 0) {
      return {
        found: false,
        html: `📭 No hay registros en estado <code>${statusFilter}</code> en <code>docs/registros/</code>.`,
        replyMarkup: { inline_keyboard: [[{ text: '📚 Ver todos los fósiles', callback_data: 'FOSSIL_MENU::all' }]] },
      };
    }
    const icon = statusFilter === 'verified' ? '✅' : '📋';
    return {
      found: true,
      html: [
        `${icon} <b>Registros en estado <code>${statusFilter}</code> (${candidateRecords.length}):</b>`,
        '',
        ...candidateRecords.map((r) => `• <code>${escapeHtml(r.id)}</code> — ${escapeHtml(r.title)}`),
        '',
        '<i>Fuente: <code>docs/registros/*.json</code></i>',
      ].join('\n'),
      replyMarkup: buildResultKeyboard(candidateRecords),
    };
  }

  // Direct episode number / ID lookup (e.g., ep-08, ep 8, episodio 08)
  const epNumMatch = normQ.match(/\b(?:ep|episodio)[\s-]*0?(\d{1,2})\b/);
  const targetPrefix = epNumMatch ? `ep-${epNumMatch[1].padStart(2, '0')}-` : null;

  const scored = [];
  for (const record of candidateRecords) {
    const geoEntry = geoById.get(record.id);
    if (targetPrefix && String(record.id).startsWith(targetPrefix)) {
      scored.push({ record, geoEntry, score: 100 });
      continue;
    }
    if (contentTokens.length === 0) continue;

    const hay = recordToSearchableText(record, geoEntry);
    const titleHay = normalizeText(`${record.id} ${record.title} ${record.scientificName || ''}`);
    let score = 0;
    for (const t of contentTokens) {
      if (titleHay.includes(t)) score += 3;
      else if (hay.includes(t)) score += 1;
    }
    if (score > 0) {
      scored.push({ record, geoEntry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      found: false,
      html: [
        `🔍 <b>Sin coincidencias en el repositorio</b> para: <i>"${escapeHtml(cleanQ)}"</i>`,
        ``,
        `Solo respondo con los datos guardados en <code>docs/registros/</code> y <code>CALENDARIO_EDITORIAL_GEOLOGICO.json</code>.`,
        `Prueba con un taxón (ej. <i>Titanoboa</i>, <i>Mosasaurios</i>), departamento (<i>Boyacá</i>, <i>Huila</i>), formación (<i>Formación Paja</i>) o episodio (<i>ep-08</i>).`,
      ].join('\n'),
      replyMarkup: { inline_keyboard: [[{ text: '📚 Ver todos los fósiles', callback_data: 'FOSSIL_MENU::all' }]] },
    };
  }

  const top = scored.slice(0, 3);
  const blocks = top.map(({ record, geoEntry }) => formatRecordAnswer(record, geoEntry, contentTokens));
  const extraNote =
    scored.length > 3
      ? `\n\n<i>Mostrando los 3 resultados más relevantes de ${scored.length} coincidencias${statusFilter ? ` (${statusFilter})` : ''} en el repositorio.</i>`
      : '';

  return {
    found: true,
    html: `${blocks.join('\n\n')}${extraNote}`.slice(0, 4050),
    replyMarkup: buildResultKeyboard(top.map((t) => t.record)),
  };
}

export function buildGroundedRepositoryContext(records = [], geoEntries = []) {
  const geoById = new Map((geoEntries || []).map((g) => [g.episode_id, g]));
  return (records || []).map((r) => {
    const geo = geoById.get(r.id);
    return {
      id: r.id,
      title: r.title,
      scientificName: r.scientificName || null,
      editorialStatus: r.editorialStatus || 'pending',
      calendarStatus: geo?.status || null,
      era: r.geologicalAge?.era || geo?.geological_era || null,
      period: r.geologicalAge?.period || geo?.geological_period || null,
      stage: r.geologicalAge?.stage || null,
      olderMa: r.geologicalAge?.olderMa ?? null,
      youngerMa: r.geologicalAge?.youngerMa ?? null,
      formation: r.stratigraphy?.formation || geo?.formation || null,
      locality: [r.locality?.site, r.locality?.municipality, r.locality?.department]
        .filter(Boolean)
        .join(', ') || geo?.locality || null,
      specimen: r.specimen?.catalogNumber || null,
      repositoryInstitution: r.specimen?.repositoryInstitution || null,
      summary: r.summary || null,
      claims: (r.claims || []).map((c) => ({ text: c.text, status: c.status })),
      sources: (r.sources || []).map((s) => ({ title: s.title, year: s.year, doi: s.doi || null })),
    };
  });
}

function sanitizeTelegramHtml(rawText) {
  const escaped = String(rawText || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  // Re-enable safe Telegram formatting tags only
  return escaped
    .replace(/&lt;(\/?(?:b|i|code|strong|em))&gt;/gi, '<$1>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .trim();
}

export async function answerWithGeminiGrounded({
  query,
  records = [],
  geoEntries = [],
  apiKey = '',
  model = 'gemini-2.5-flash',
  fetchImpl = fetch,
}) {
  const cleanQ = String(query || '').trim();
  const deterministic = answerFromRepositoryData(cleanQ, records, geoEntries);
  if (!cleanQ || !apiKey || (records || []).length === 0) {
    return deterministic;
  }

  const contextJson = JSON.stringify(buildGroundedRepositoryContext(records, geoEntries));
  const systemInstruction = [
    'Eres el asistente científico del proyecto Colombia Fósil.',
    'Responde en español claro, natural, amable y conciso usando ÚNICAMENTE los datos del JSON del repositorio proporcionado.',
    'REGLAS ESTRICTAS:',
    '1. Prohibido inventar taxones, edades, formaciones, localidades, códigos de museo, citas o estados.',
    '2. Si el usuario pregunta por un tema que NO está en el JSON, responde claramente que no está documentado en el repositorio actual.',
    '3. Menciona siempre el ID del episodio (ej. ep-01-titanoboa-cerrejonensis) y su estado (verified o in_review).',
    '4. Usa texto plano o etiquetas HTML simples compatibles con Telegram (<b>, <i>, <code>). No uses tablas Markdown.',
  ].join('\n');

  try {
    const res = await fetchImpl(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `CONTEXTO DEL REPOSITORIO (docs/registros/*.json):\n${contextJson}\n\nPREGUNTA DEL USUARIO:\n${cleanQ}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 700,
          },
        }),
      }
    );

    if (!res.ok) {
      return deterministic;
    }

    const data = await res.json();
    const rawAnswer = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
    if (!rawAnswer) {
      return deterministic;
    }

    const formatted = sanitizeTelegramHtml(rawAnswer);
    return {
      found: deterministic.found || !/no está documentado|no encontré|sin datos/i.test(formatted),
      aiPowered: true,
      html: `${formatted}\n\n<i>🤖 Respuesta generada con Gemini sobre datos reales del repositorio.</i>`.slice(0, 4050),
      replyMarkup: deterministic.replyMarkup,
    };
  } catch {
    return deterministic;
  }
}
