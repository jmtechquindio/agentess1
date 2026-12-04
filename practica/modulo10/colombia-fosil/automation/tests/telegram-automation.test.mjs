import test from 'node:test';
import assert from 'node:assert/strict';
import worker, {
  parseTelegramCallback,
  parseTelegramTextCommand,
  parseCalendarEditCommand,
  parseManualTopicCommand,
  parseScriptEditCommand,
} from '../telegram-approval-worker/worker.js';
import { buildFossilPreviewPayload } from '../telegram-approval-worker/fossil-preview.js';

test('Telegram parser correctly extracts APPROVE, REJECT, SNOOZE, PUBLISH_NOW and KEEP_SCHEDULED callback data', () => {
  assert.deepEqual(parseTelegramCallback('APPROVE::ep-03-ammonoidea'), {
    action: 'APPROVE',
    decision: 'approved',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramCallback('REJECT::ep-03-ammonoidea'), {
    action: 'REJECT',
    decision: 'rejected',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramCallback('SNOOZE::ep-03-ammonoidea'), {
    action: 'SNOOZE',
    decision: 'snoozed',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramCallback('PUBLISH_NOW::ep-03-ammonoidea'), {
    action: 'PUBLISH_NOW',
    decision: 'approved',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramCallback('KEEP_SCHEDULED::ep-03-ammonoidea'), {
    action: 'KEEP_SCHEDULED',
    decision: 'keep_scheduled',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramCallback('APPROVE_SCRIPT::ep-05-pterygotus-cf-bolivianus'), {
    action: 'APPROVE_SCRIPT',
    decision: 'script_approved',
    episodeId: 'ep-05-pterygotus-cf-bolivianus',
  });
  assert.deepEqual(parseTelegramCallback('REJECT_SCRIPT::ep-05-pterygotus-cf-bolivianus'), {
    action: 'REJECT_SCRIPT',
    decision: 'script_rejected',
    episodeId: 'ep-05-pterygotus-cf-bolivianus',
  });
  assert.deepEqual(parseTelegramCallback('APPROVE_VIDEO::ep-07-padillasaurus-leivaensis'), {
    action: 'APPROVE_VIDEO',
    decision: 'video_approved',
    episodeId: 'ep-07-padillasaurus-leivaensis',
  });
  assert.deepEqual(parseTelegramCallback('REJECT_VIDEO::ep-07-padillasaurus-leivaensis'), {
    action: 'REJECT_VIDEO',
    decision: 'video_rejected',
    episodeId: 'ep-07-padillasaurus-leivaensis',
  });
  assert.deepEqual(parseTelegramCallback('APPROVE_FOSSIL::ep-07-padillasaurus-leivaensis'), {
    action: 'APPROVE_FOSSIL',
    decision: 'fossil_approved',
    episodeId: 'ep-07-padillasaurus-leivaensis',
  });
  assert.deepEqual(parseTelegramCallback('PREVIEW_FOSSIL::ep-07-padillasaurus-leivaensis'), {
    action: 'PREVIEW_FOSSIL',
    decision: 'preview_fossil',
    episodeId: 'ep-07-padillasaurus-leivaensis',
  });
  assert.deepEqual(parseTelegramCallback('AUTO_SCRIPT::ep-08-mosasaurios-cretacico-superior'), {
    action: 'AUTO_SCRIPT',
    decision: 'script_auto_adjust',
    episodeId: 'ep-08-mosasaurios-cretacico-superior',
  });
  assert.deepEqual(parseTelegramCallback('MANUAL_SCRIPT_HELP::ep-08-mosasaurios-cretacico-superior'), {
    action: 'MANUAL_SCRIPT_HELP',
    decision: 'script_manual_help',
    episodeId: 'ep-08-mosasaurios-cretacico-superior',
  });
  assert.equal(parseTelegramCallback('INVALID_CALLBACK'), null);
});

test('Telegram parser correctly extracts text commands', () => {
  assert.deepEqual(parseTelegramTextCommand('APROBAR ep-03-ammonoidea'), {
    decision: 'approved',
    episodeId: 'ep-03-ammonoidea',
  });
  assert.deepEqual(parseTelegramTextCommand('RECHAZAR ep-01-titanoboa-cerrejonensis'), {
    decision: 'rejected',
    episodeId: 'ep-01-titanoboa-cerrejonensis',
  });
  assert.equal(parseTelegramTextCommand('hola que tal'), null);
});

test('Telegram calendar edit and manual topic command parsers work accurately', () => {
  assert.deepEqual(
    parseCalendarEditCommand('/editar_calendario 04 | Vie 11 Dic 2026 | Listo para entrega ✅ | Formación Paja | Boyacá'),
    {
      action: 'update_episode',
      episode: '04',
      date: 'Vie 11 Dic 2026',
      status: 'Listo para entrega ✅',
      topic: 'Formación Paja',
      region: 'Boyacá',
      era: '',
    }
  );
  assert.deepEqual(
    parseManualTopicCommand('/nuevo_tema Plesiosaurios de Leiva | Vie 18 Dic 2026 | Villa de Leyva · Fm. Paja | Cretácico Inferior'),
    {
      action: 'add_topic',
      topic: 'Plesiosaurios de Leiva',
      date: 'Vie 18 Dic 2026',
      region: 'Villa de Leyva · Fm. Paja',
      era: 'Cretácico Inferior',
      episode: '',
      status: 'En investigación',
    }
  );
  assert.equal(parseCalendarEditCommand('/editar_calendario'), null);
  assert.equal(parseManualTopicCommand('/nuevo_tema'), null);
  assert.deepEqual(
    parseScriptEditCommand('/editar_guion ep-08-mosasaurios-cretacico-superior | Escena 1: Apertura.'),
    {
      episode: 'ep-08-mosasaurios-cretacico-superior',
      mode: 'manual',
      scriptText: 'Escena 1: Apertura.',
    }
  );
  assert.equal(parseScriptEditCommand('/editar_guion'), null);
});

test('Telegram worker blocks unauthorized users and dispatches authorized callbacks', async () => {
  const env = {
    TELEGRAM_BOT_TOKEN: 'test_bot_token',
    TELEGRAM_CHAT_ID: '5408914897',
    GH_DISPATCH_TOKEN: 'ghp_test',
  };

  const calls = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: init?.body ? JSON.parse(init.body) : null });
    return new Response(JSON.stringify({ ok: true, result: {} }), { status: 200 });
  };

  try {
    // 1. Unauthorized user
    const unauthUpdate = {
      callback_query: {
        id: 'cq_unauth',
        from: { id: 999999999 },
        data: 'APPROVE::ep-03-ammonoidea',
      },
    };
    const unauthRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(unauthUpdate),
      }),
      env
    );
    assert.equal(unauthRes.status, 200);
    const unauthData = await unauthRes.json();
    assert.equal(unauthData.status, 'ignored_unauthorized_user');

    // 2. Authorized user callback
    calls.length = 0;
    const authUpdate = {
      callback_query: {
        id: 'cq_auth',
        from: { id: 5408914897 },
        data: 'APPROVE::ep-03-ammonoidea',
        message: { message_id: 12345 },
      },
    };
    const authRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(authUpdate),
      }),
      env
    );
    assert.equal(authRes.status, 200);
    const authData = await authRes.json();
    assert.equal(authData.status, 'dispatched');
    assert.equal(authData.decision, 'approved');
    assert.equal(authData.episodeId, 'ep-03-ammonoidea');

    // Verifying calls to Telegram answerCallbackQuery, sendMessage, and GitHub dispatches
    assert.equal(calls.length, 3);
    assert.match(calls[0].url, /answerCallbackQuery$/);
    assert.match(calls[1].url, /sendMessage$/);
    assert.match(calls[2].url, /\/actions\/workflows\/multichannel-publish\.yml\/dispatches$/);
    assert.equal(calls[2].body.inputs.decision, 'approved');
    assert.equal(calls[2].body.inputs.episode_id, 'ep-03-ammonoidea');

    // 3. Video QA approval sends follow-up publish/schedule keyboard without dispatching yet
    calls.length = 0;
    const approveVideoRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_vid_ok',
            from: { id: 5408914897 },
            data: 'APPROVE_VIDEO::ep-07-padillasaurus-leivaensis',
          },
        }),
      }),
      env
    );
    assert.equal(approveVideoRes.status, 200);
    const approveVideoData = await approveVideoRes.json();
    assert.equal(approveVideoData.status, 'video_approved');
    assert.equal(calls.length, 2);
    assert.match(calls[1].url, /sendMessage$/);
    assert.equal(calls[1].body.reply_markup.inline_keyboard[0][0].callback_data, 'CONFIRM_PUB::all::ep-07-padillasaurus-leivaensis');

    // 4. Video QA disapproval stops flow cleanly
    calls.length = 0;
    const rejectVideoRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_vid_no',
            from: { id: 5408914897 },
            data: 'REJECT_VIDEO::ep-07-padillasaurus-leivaensis',
          },
        }),
      }),
      env
    );
    assert.equal(rejectVideoRes.status, 200);
    const rejectVideoData = await rejectVideoRes.json();
    assert.equal(rejectVideoData.status, 'video_rejected');
    assert.equal(calls.length, 2);
    assert.match(calls[1].body.text, /Video desaprobado/);

    // 5. Manual topic command via Telegram dispatches edit-editorial-calendar.yml
    calls.length = 0;
    const topicRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: {
            message_id: 777,
            from: { id: 5408914897 },
            text: '/nuevo_tema Plesiosaurios de Leiva | Vie 18 Dic 2026 | Villa de Leyva · Fm. Paja | Cretácico Inferior',
          },
        }),
      }),
      env
    );
    assert.equal(topicRes.status, 200);
    const topicData = await topicRes.json();
    assert.equal(topicData.status, 'manual_topic_dispatched');
    assert.equal(calls.length, 2);
    assert.match(calls[1].url, /\/actions\/workflows\/edit-editorial-calendar\.yml\/dispatches$/);
    assert.equal(calls[1].body.inputs.action, 'add_topic');
    assert.equal(calls[1].body.inputs.topic, 'Plesiosaurios de Leiva');

    // 6. Calendar quick-shift callback dispatches edit-editorial-calendar.yml
    calls.length = 0;
    const shiftRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_shift',
            from: { id: 5408914897 },
            data: 'CAL_SHIFT_FRI::04',
          },
        }),
      }),
      env
    );
    assert.equal(shiftRes.status, 200);
    const shiftData = await shiftRes.json();
    assert.equal(shiftData.status, 'cal_shift_fri');
    assert.equal(calls.length, 3);
    assert.match(calls[2].url, /\/actions\/workflows\/edit-editorial-calendar\.yml\/dispatches$/);
    assert.equal(calls[2].body.inputs.action, 'shift_next_friday');
    assert.equal(calls[2].body.inputs.episode, '04');

    // 7. Fossil approval offers script preview button, and PREVIEW_SCRIPT dispatches script workflow
    calls.length = 0;
    const approveFossilRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_fos_ok',
            from: { id: 5408914897 },
            data: 'APPROVE_FOSSIL::ep-07-padillasaurus-leivaensis',
          },
        }),
      }),
      env
    );
    assert.equal(approveFossilRes.status, 200);
    const approveFossilData = await approveFossilRes.json();
    assert.equal(approveFossilData.status, 'fossil_approved');
    assert.match(calls[1].url, /\/actions\/workflows\/verify-record\.yml\/dispatches$/);
    assert.equal(calls[1].body.inputs.episode_id, 'ep-07-padillasaurus-leivaensis');
    assert.equal(calls[2].body.reply_markup.inline_keyboard[0][0].callback_data, 'PREVIEW_SCRIPT::ep-07-padillasaurus-leivaensis');

    calls.length = 0;
    const previewScriptRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_script_prev',
            from: { id: 5408914897 },
            data: 'PREVIEW_SCRIPT::ep-07-padillasaurus-leivaensis',
          },
        }),
      }),
      env
    );
    assert.equal(previewScriptRes.status, 200);
    assert.match(calls[2].url, /\/actions\/workflows\/send-script-approval\.yml\/dispatches$/);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('buildFossilPreviewPayload formats photo, description, characteristics, and approval buttons', () => {
  const payload = buildFossilPreviewPayload({
    id: 'ep-07-padillasaurus-leivaensis',
    title: 'Padillasaurus leivaensis',
    scientificName: 'Padillasaurus leivaensis Carballido et al., 2015',
    summary: 'Primer saurópodo descrito formalmente para Colombia.',
    editorialStatus: 'verified',
    geologicalAge: { era: 'Mesozoico', period: 'Cretácico', stage: 'Barremiano', olderMa: 129.4, youngerMa: 125 },
    stratigraphy: { formation: 'Formación Paja' },
    locality: { site: 'Villa de Leyva', department: 'Boyacá', country: 'Colombia' },
    specimen: { catalogNumber: 'JACVM 0001', repositoryInstitution: 'CIP' },
    claims: [{ text: 'Holotipo compuesto por vértebras caudales 1–8.' }],
    mediaEvidence: [{ imageUrl: 'https://example.com/fossil.jpg', kind: 'artistic_reconstruction', creditLine: 'Wikimedia' }],
    sources: [{ title: 'Carballido et al.', year: 2015, url: 'https://doi.org/10.1080/14772019.2014.998981' }],
  });
  assert.equal(payload.photoUrl, 'https://example.com/fossil.jpg');
  assert.match(payload.detailsHtml, /Primer saurópodo descrito/);
  assert.match(payload.detailsHtml, /vértebras caudales 1–8/);
  assert.equal(payload.replyMarkup.inline_keyboard[0][0].callback_data, 'APPROVE_FOSSIL::ep-07-padillasaurus-leivaensis');

  const wikiPayload = buildFossilPreviewPayload({
    id: 'ep-01-titanoboa-cerrejonensis',
    title: 'Titanoboa',
    summary: 'Serpiente gigante.',
    mediaEvidence: [
      {
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Titanoboa_paratype_precloacal_vertebra_UF-IGM_2.jpg',
        role: 'documentary_evidence',
        creditLine: 'Anfecaro vía Wikimedia Commons',
      },
    ],
  });
  assert.equal(
    wikiPayload.photoUrl,
    'https://commons.wikimedia.org/wiki/Special:FilePath/Titanoboa_paratype_precloacal_vertebra_UF-IGM_2.jpg?width=1200'
  );
  assert.match(wikiPayload.photoCaption, /HUESO \/ FÓSIL HALLADO/);

  const orderedPayload = buildFossilPreviewPayload({
    id: 'ep-08-mosasaurios-cretacico-superior',
    title: 'Mosasaurios',
    summary: 'Reptiles marinos.',
    mediaEvidence: [
      {
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yaguarasaurus.jpg',
        role: 'artistic_reconstruction',
        creditLine: 'Columbianus',
      },
      {
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yaguarasaurus_columbianus_skull.jpg',
        role: 'documentary_evidence',
        creditLine: 'Rextron',
      },
    ],
  });
  assert.equal(orderedPayload.photos.length, 2);
  assert.equal(orderedPayload.photos[0].isContextual, false);
  assert.match(orderedPayload.photos[0].url, /Yaguarasaurus_columbianus_skull\.jpg/);
  assert.equal(orderedPayload.photos[1].isContextual, true);
  assert.match(orderedPayload.photos[1].url, /FilePath\/Yaguarasaurus\.jpg/);
});

test('parseTelegramCallback supports PUB_CH and ERA callbacks', () => {
  const ch = parseTelegramCallback('PUB_CH::tiktok::ep-08-mosasaurios-cretacico-superior');
  assert.deepEqual(ch, {
    action: 'PUB_CH',
    decision: 'approved',
    channels: 'tiktok',
    episodeId: 'ep-08-mosasaurios-cretacico-superior',
  });

  const era = parseTelegramCallback('ERA::Mesozoico');
  assert.deepEqual(era, {
    action: 'ERA',
    decision: 'era_view',
    era: 'Mesozoico',
    episodeId: 'calendar',
  });
});

test('worker enforces TELEGRAM_SECRET_TOKEN and dispatches render-episode-video & channel publish', async () => {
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
      TELEGRAM_SECRET_TOKEN: 'secret-xyz',
      GH_DISPATCH_TOKEN: 'gh-token',
      GITHUB_REPO: 'jmtechquindio/colombia-fosil',
    };

    // Missing secret token -> 403
    const unauth = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: { from: { id: 5408914897 }, text: '/start' } }),
      }),
      env
    );
    assert.equal(unauth.status, 403);

    // APPROVE_SCRIPT with valid secret dispatches render-episode-video.yml
    calls.length = 0;
    const scriptApproveRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret-xyz',
        },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_script_ok',
            from: { id: 5408914897 },
            data: 'APPROVE_SCRIPT::ep-08-mosasaurios-cretacico-superior',
          },
        }),
      }),
      env
    );
    assert.equal(scriptApproveRes.status, 200);
    assert.match(calls[1].url, /\/actions\/workflows\/render-episode-video\.yml\/dispatches$/);
    assert.equal(calls[1].body.inputs.episode_id, 'ep-08-mosasaurios-cretacico-superior');

    // PUB_CH::tiktok dispatches multichannel-publish.yml with channels='tiktok'
    calls.length = 0;
    const pubChRes = await worker.fetch(
      new Request('https://example.workers.dev/', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret-xyz',
        },
        body: JSON.stringify({
          callback_query: {
            id: 'cq_pub_tt',
            from: { id: 5408914897 },
            data: 'PUB_CH::tiktok::ep-08-mosasaurios-cretacico-superior',
          },
        }),
      }),
      env
    );
    assert.equal(pubChRes.status, 200);
    assert.match(calls[2].url, /\/actions\/workflows\/multichannel-publish\.yml\/dispatches$/);
    assert.equal(calls[2].body.inputs.channels, 'tiktok');
  } finally {
    globalThis.fetch = origFetch;
  }
});
