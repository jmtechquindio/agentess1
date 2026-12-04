import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { verifyKnowledgeRecord } from '../scripts/verify-knowledge-record.mjs';
import {
  formatProgressMessage,
  formatAdelantarMessage,
  formatSemanaMessage,
  formatErasMenu,
  formatEraDetail,
  formatFossilMenu,
} from '../telegram-approval-worker/calendar-utils.js';
import {
  extractNarrationSegments,
  buildFallbackSrt,
  resolveProvenanceLabel,
} from '../scripts/render-episode-video.mjs';

test('verifyKnowledgeRecord promotes in_review record to verified and updates geological calendar', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cf-verify-'));
  const registrosDir = path.join(tmpDir, 'docs', 'registros');
  fs.mkdirSync(registrosDir, { recursive: true });

  const epId = 'ep-08-mosasaurios-cretacico-superior';
  fs.writeFileSync(
    path.join(registrosDir, `${epId}.json`),
    JSON.stringify({
      id: epId,
      title: 'Mosasaurios del Cretácico Superior',
      editorialStatus: 'in_review',
      sources: [{ title: 'Páramo-Fonseca et al.', year: 2016, url: 'https://example.org' }],
      claims: [{ text: 'Registro del Cretácico Superior de Colombia.' }],
    })
  );
  fs.writeFileSync(
    path.join(tmpDir, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json'),
    JSON.stringify([
      { week: 8, episode_id: epId, status: 'in_review', title: 'Mosasaurios' },
    ])
  );

  const res = await verifyKnowledgeRecord({
    repoRoot: tmpDir,
    episodeId: epId,
    reviewer: 'telegram_human_approval',
  });
  assert.equal(res.editorialStatus, 'verified');

  const updatedRecord = JSON.parse(fs.readFileSync(path.join(registrosDir, `${epId}.json`), 'utf8'));
  assert.equal(updatedRecord.editorialStatus, 'verified');
  assert.equal(updatedRecord.review.reviewer, 'telegram_human_approval');

  const updatedCal = JSON.parse(
    fs.readFileSync(path.join(tmpDir, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json'), 'utf8')
  );
  assert.equal(updatedCal[0].status, 'ready');

  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('calendar-utils formats /progreso, /adelantar, /semana, and /eras dynamically', () => {
  const geo = [
    {
      week: 1,
      geological_era: 'Paleozoico',
      geological_period: 'Devónico',
      age_ma_older: 393.3,
      age_ma_younger: 387.7,
      episode_id: 'ep-05-pterygotus-cf-bolivianus',
      title: 'Pterygotus',
      formation: 'Fm. Cuche',
      locality: 'Boyacá',
      status: 'published',
    },
    {
      week: 5,
      geological_era: 'Mesozoico',
      geological_period: 'Cretácico Inferior',
      geological_epoch: 'Barremiano',
      age_ma_older: 130,
      age_ma_younger: 125,
      episode_id: 'ep-04-formacion-paja',
      title: 'Formación Paja',
      formation: 'Formación Paja',
      locality: 'Villa de Leyva',
      short_description: 'Mar cretácico.',
      status: 'ready',
      publish_day: 'Monday',
      publish_time_bogota: '08:00',
    },
  ];

  const progressHtml = formatProgressMessage(geo, []);
  assert.match(progressHtml, /1 de 2 episodios \(50%\)/);

  const adelantar = formatAdelantarMessage(geo, []);
  assert.match(adelantar.html, /ep-04-formacion-paja/);
  assert.equal(adelantar.replyMarkup.inline_keyboard[1][0].callback_data, 'CONFIRM_PUB::tiktok::ep-04-formacion-paja');

  const menu = formatFossilMenu([
    { id: 'ep-01-titanoboa-cerrejonensis', title: 'Titanoboa', editorialStatus: 'verified' },
    { id: 'ep-08-mosasaurios-cretacico-superior', title: 'Mosasaurios', editorialStatus: 'in_review' },
  ], 'in_review');
  assert.match(menu.html, /1 en revisión/);
  assert.equal(menu.replyMarkup.inline_keyboard[1][0].callback_data, 'PREVIEW_FOSSIL::ep-08-mosasaurios-cretacico-superior');

  const semana = formatSemanaMessage(geo);
  assert.match(semana.html, /Semana 5/);
  assert.match(semana.html, /Formación Paja/);

  const eras = formatErasMenu(geo);
  assert.match(eras.html, /Paleozoico:<\/b> 1 episodios \(1 publicados\)/);

  const detail = formatEraDetail(geo, 'Mesozoico');
  assert.match(detail.html, /Era Mesozoico/);
  assert.equal(detail.replyMarkup.inline_keyboard[0][0].callback_data, 'PREVIEW_FOSSIL::ep-04-formacion-paja');
});

test('render-episode-video extracts narration, builds SRT, and resolves provenance labels', () => {
  const pkg = [
    '### Escena 1',
    '- **Visual:** Cráneo real.',
    '- **Voz en off:** *"Hace millones de años, el Alto Magdalena era un mar tropical."*',
    '### Escena 2',
    '- **Voz en off:** *"Yaguarasaurus columbianus fue descrito en el Huila."*',
  ].join('\n');

  const segments = extractNarrationSegments(pkg, { title: 'Mosasaurios' });
  assert.deepEqual(segments, [
    'Hace millones de años, el Alto Magdalena era un mar tropical.',
    'Yaguarasaurus columbianus fue descrito en el Huila.',
  ]);

  const srt = buildFallbackSrt(segments, 10);
  assert.match(srt, /00:00:00,000 --> /);
  assert.match(srt, /--> 00:00:10,000/);

  assert.equal(resolveProvenanceLabel({ role: 'artistic_reconstruction' }), 'RECONSTRUCCION ARTISTICA');
  assert.equal(resolveProvenanceLabel({ role: 'documentary_evidence' }), 'FOTOGRAFIA VERIFICADA');
});
