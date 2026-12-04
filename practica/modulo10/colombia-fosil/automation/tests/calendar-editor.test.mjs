import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { applyCalendarEdit } from '../scripts/edit-editorial-calendar.mjs';

async function createTempCalendarRepo() {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'cf-cal-'));
  await fs.mkdir(path.join(tmp, 'docs', 'registros'), { recursive: true });

  await fs.writeFile(
    path.join(tmp, 'docs', 'CALENDARIO_EDITORIAL.md'),
    [
      '# Calendario',
      '',
      '| Ep. | Fecha de Entrega | Tema / Taxón | Región y Formación | Estado Actual |',
      '|:---:|:---:|:---|:---|:---:|',
      '| **04** | **Vie 04 Dic 2026** | **Formación Paja** | Villa de Leyva | Listo para entrega ✅ |',
      '',
    ].join('\n'),
    'utf8'
  );

  await fs.writeFile(
    path.join(tmp, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json'),
    JSON.stringify(
      [
        {
          week: 5,
          geological_era: 'Mesozoico',
          geological_period: 'Cretácico Inferior',
          episode_id: 'ep-04-formacion-paja',
          title: 'Formación Paja',
          formation: 'Formación Paja',
          locality: 'Villa de Leyva',
          status: 'published',
        },
      ],
      null,
      2
    ),
    'utf8'
  );

  return tmp;
}

test('applyCalendarEdit updates existing episode date and status', async () => {
  const tmp = await createTempCalendarRepo();
  try {
    const res = await applyCalendarEdit({
      repoRoot: tmp,
      action: 'update_episode',
      episode: '04',
      date: 'Mar 08 Dic 2026',
      status: 'En pausa',
    });
    assert.equal(res.episodeNumber, '04');
    assert.equal(res.date, 'Mar 08 Dic 2026');
    assert.equal(res.status, 'En pausa');

    const md = await fs.readFile(path.join(tmp, 'docs', 'CALENDARIO_EDITORIAL.md'), 'utf8');
    assert.match(md, /\*\*04\*\* \| \*\*Mar 08 Dic 2026\*\* \| \*\*Formación Paja\*\* \| Villa de Leyva \| En pausa/);

    const geo = JSON.parse(await fs.readFile(path.join(tmp, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json'), 'utf8'));
    assert.equal(geo[0].status, 'paused');
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
});

test('applyCalendarEdit adds manual topic with pending skeleton record', async () => {
  const tmp = await createTempCalendarRepo();
  try {
    const res = await applyCalendarEdit({
      repoRoot: tmp,
      action: 'add_topic',
      topic: 'Plesiosaurios de Leiva',
      date: 'Vie 18 Dic 2026',
      region: 'Villa de Leyva · Fm. Paja',
      era: 'Cretácico Inferior',
    });
    assert.equal(res.episodeNumber, '05');
    assert.equal(res.episodeId, 'ep-05-plesiosaurios-de-leiva');
    assert.ok(res.createdRecordPath);

    const rec = JSON.parse(await fs.readFile(res.createdRecordPath, 'utf8'));
    assert.equal(rec.editorialStatus, 'pending');
    assert.equal(rec.geologicalAge.era, 'Mesozoico');
    assert.equal(rec.title, 'Plesiosaurios de Leiva');

    const md = await fs.readFile(path.join(tmp, 'docs', 'CALENDARIO_EDITORIAL.md'), 'utf8');
    assert.match(md, /\*\*05\*\* \| \*\*Vie 18 Dic 2026\*\* \| \*\*Plesiosaurios de Leiva\*\*/);
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
});
