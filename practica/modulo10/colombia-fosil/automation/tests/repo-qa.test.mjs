import test from 'node:test';
import assert from 'node:assert/strict';

import { answerFromRepositoryData, answerWithGeminiGrounded } from '../telegram-approval-worker/repo-qa.js';
import worker, { parseTelegramCallback } from '../telegram-approval-worker/worker.js';

const sampleRecords = [
  {
    id: 'ep-01-titanoboa-cerrejonensis',
    title: 'Titanoboa cerrejonensis',
    scientificName: 'Titanoboa cerrejonensis Head et al., 2009',
    editorialStatus: 'verified',
    summary: 'Serpiente boida gigante del Paleoceno de La Guajira.',
    geologicalAge: { era: 'Cenozoico', period: 'Paleoceno', stage: 'Thanetiano', olderMa: 60, youngerMa: 58 },
    stratigraphy: { formation: 'Formación Cerrejón' },
    locality: { site: 'Cerrejón', department: 'La Guajira' },
    specimen: { catalogNumber: 'UF/IGM 1', repositoryInstitution: 'SGC / UF' },
    claims: [{ text: 'Longitud estimada ~12.8 m según vértebras precloacales.' }],
    sources: [{ title: 'Head et al. Nature', year: 2009, url: 'https://doi.org/10.1038/nature07671' }],
  },
  {
    id: 'ep-08-mosasaurios-cretacico-superior',
    title: 'Mosasaurios del Cretácico Superior',
    scientificName: 'Yaguarasaurus columbianus',
    editorialStatus: 'in_review',
    summary: 'Reptiles marinos escamosos del Huila y Tolima.',
    geologicalAge: { era: 'Mesozoico', period: 'Cretácico Superior', olderMa: 93.9, youngerMa: 72.1 },
    stratigraphy: { formation: 'Grupo Villeta' },
    locality: { site: 'Yaguará', department: 'Huila' },
    claims: [{ text: 'Yaguarasaurus columbianus corresponde al Turoniano de Huila.' }],
    sources: [{ title: 'Páramo-Fonseca 2000', year: 2000, url: 'https://doi.org/10.1080/10292380009380560' }],
  },
];

const sampleGeo = [
  { week: 8, episode_id: 'ep-01-titanoboa-cerrejonensis', status: 'published' },
  { week: 7, episode_id: 'ep-08-mosasaurios-cretacico-superior', status: 'in_review' },
];

test('answerFromRepositoryData answers strictly from repository records and refuses unknown topics', () => {
  const menu = answerFromRepositoryData('', sampleRecords, sampleGeo);
  assert.equal(menu.found, false);
  assert.equal(menu.replyMarkup.inline_keyboard[0][0].callback_data, 'QUERY::Boyaca');

  const byTaxon = answerFromRepositoryData('¿Cuál es la formación de Titanoboa?', sampleRecords, sampleGeo);
  assert.equal(byTaxon.found, true);
  assert.match(byTaxon.html, /Formación Cerrejón/);
  assert.match(byTaxon.html, /docs\/registros\/ep-01-titanoboa-cerrejonensis\.json/);

  const byEp = answerFromRepositoryData('fuentes de ep-08', sampleRecords, sampleGeo);
  assert.equal(byEp.found, true);
  assert.match(byEp.html, /Páramo-Fonseca 2000/);

  const verifiedList = answerFromRepositoryData('verified', sampleRecords, sampleGeo);
  assert.equal(verifiedList.found, true);
  assert.match(verifiedList.html, /ep-01-titanoboa-cerrejonensis/);

  const combined = answerFromRepositoryData('fósiles verified en La Guajira', sampleRecords, sampleGeo);
  assert.equal(combined.found, true);
  assert.match(combined.html, /Titanoboa cerrejonensis/);
  assert.equal(combined.replyMarkup.inline_keyboard[0][0].callback_data, 'PREVIEW_FOSSIL::ep-01-titanoboa-cerrejonensis');

  const scheduleQ = answerFromRepositoryData('¿qué toca el viernes?', sampleRecords, sampleGeo);
  assert.equal(scheduleQ.found, true);
  assert.match(scheduleQ.html, /ep-08-mosasaurios-cretacico-superior/);

  const unknown = answerFromRepositoryData('Tyrannosaurus rex en Europa', sampleRecords, sampleGeo);
  assert.equal(unknown.found, false);
  assert.match(unknown.html, /Sin coincidencias en el repositorio/);
});

test('worker supports CONFIRM_PUB 2-step confirmation and ForceReply manual script without pipes', async () => {
  const calls = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    calls.push({ url: String(url), body: opts.body ? JSON.parse(opts.body) : null });
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };

  try {
    const env = {
      TELEGRAM_BOT_TOKEN: 'bot-token',
      TELEGRAM_ALLOWED_CHAT_ID: '5408914897',
      GH_DISPATCH_TOKEN: 'gh-token',
    };

    const confirmRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_conf',
            from: { id: 5408914897 },
            data: 'CONFIRM_PUB::tiktok::ep-08-mosasaurios-cretacico-superior',
          },
        }),
      }),
      env
    );
    assert.equal(confirmRes.status, 200);
    assert.equal(calls[1].body.reply_markup.inline_keyboard[0][0].callback_data, 'PUB_CH::tiktok::ep-08-mosasaurios-cretacico-superior');

    calls.length = 0;
    const replyRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: {
            from: { id: 5408914897 },
            text: 'Escena 1: Nuevo guion limpio sin barras.',
            reply_to_message: {
              text: '✍️ Ajuste manual del guion [ep:ep-08-mosasaurios-cretacico-superior]',
            },
          },
        }),
      }),
      env
    );
    assert.equal(replyRes.status, 200);
    assert.match(calls[1].url, /\/actions\/workflows\/update-script\.yml\/dispatches$/);
    assert.equal(calls[1].body.inputs.episode_id, 'ep-08-mosasaurios-cretacico-superior');
    assert.equal(calls[1].body.inputs.mode, 'manual');

    // PDF document reply to ForceReply
    calls.length = 0;
    const pdfReplyRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: {
            from: { id: 5408914897 },
            document: {
              file_id: 'BQACAgEAAxkBAA_pdf',
              file_name: 'guion_mosasaurio.pdf',
              mime_type: 'application/pdf',
              file_size: 20480,
            },
            reply_to_message: {
              text: '✍️ Ajuste manual del guion [ep:ep-08-mosasaurios-cretacico-superior]',
            },
          },
        }),
      }),
      env
    );
    assert.equal(pdfReplyRes.status, 200);
    const pdfJson = await pdfReplyRes.json();
    assert.equal(pdfJson.status, 'document_script_dispatched');
    assert.match(calls[1].url, /\/actions\/workflows\/update-script\.yml\/dispatches$/);
    assert.equal(calls[1].body.inputs.mode, 'telegram_file');
    assert.equal(calls[1].body.inputs.telegram_file_id, 'BQACAgEAAxkBAA_pdf');
    assert.equal(calls[1].body.inputs.file_name, 'guion_mosasaurio.pdf');

    // Unsupported document type rejected cleanly
    calls.length = 0;
    const badDocRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: {
            from: { id: 5408914897 },
            document: {
              file_id: 'BQACAgEAAxkBAA_img',
              file_name: 'foto.png',
              mime_type: 'image/png',
              file_size: 1024,
            },
          },
        }),
      }),
      env
    );
    assert.equal(badDocRes.status, 200);
    const badDocJson = await badDocRes.json();
    assert.equal(badDocJson.status, 'unsupported_document_type');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('parseTelegramCallback parses QUERY callbacks and worker handles free-text repo questions', async () => {
  assert.deepEqual(parseTelegramCallback('QUERY::Boyaca'), {
    action: 'QUERY',
    decision: 'repo_query',
    query: 'Boyaca',
    episodeId: 'repo-qa',
  });

  const sentMessages = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (u.includes('/sendMessage')) {
      sentMessages.push(JSON.parse(opts.body));
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }
    if (u.includes('/contents/docs/registros?ref=main')) {
      return new Response(JSON.stringify([{ name: 'ep-01-titanoboa-cerrejonensis.json' }]), { status: 200 });
    }
    if (u.includes('/contents/docs/registros/ep-01-titanoboa-cerrejonensis.json')) {
      return new Response(JSON.stringify(sampleRecords[0]), { status: 200 });
    }
    if (u.includes('/contents/docs/CALENDARIO_EDITORIAL_GEOLOGICO.json')) {
      return new Response(JSON.stringify(sampleGeo), { status: 200 });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };

  try {
    const res = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: {
            from: { id: 5408914897 },
            text: '¿Dónde se encontró Titanoboa?',
          },
        }),
      }),
      {
        TELEGRAM_BOT_TOKEN: 'bot-token',
        TELEGRAM_ALLOWED_CHAT_ID: '5408914897',
        GH_DISPATCH_TOKEN: 'gh-token',
      }
    );
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'repo_query');
    assert.equal(data.found, true);
    assert.match(sentMessages[0].text, /Formación Cerrejón/);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('answerWithGeminiGrounded uses Gemini API with repo context and falls back cleanly on error', async () => {
  const okRes = await answerWithGeminiGrounded({
    query: 'Cuéntame sobre Titanoboa en lenguaje sencillo',
    records: sampleRecords,
    geoEntries: sampleGeo,
    apiKey: 'fake-gemini-key',
    fetchImpl: async (url, opts) => {
      assert.match(String(url), /generativelanguage\.googleapis\.com/);
      const body = JSON.parse(opts.body);
      assert.match(body.contents[0].parts[0].text, /Titanoboa cerrejonensis/);
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: '<b>Titanoboa</b> (<code>ep-01-titanoboa-cerrejonensis</code>, estado <code>verified</code>) vivió en el Paleoceno de La Guajira.',
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 }
      );
    },
  });
  assert.equal(okRes.aiPowered, true);
  assert.equal(okRes.found, true);
  assert.match(okRes.html, /Respuesta generada con Gemini sobre datos reales del repositorio/);

  const fallbackRes = await answerWithGeminiGrounded({
    query: 'Titanoboa',
    records: sampleRecords,
    geoEntries: sampleGeo,
    apiKey: 'fake-gemini-key',
    fetchImpl: async () => new Response('error', { status: 500 }),
  });
  assert.equal(fallbackRes.aiPowered, undefined);
  assert.equal(fallbackRes.found, true);
  assert.match(fallbackRes.html, /Formación Cerrejón/);
});
