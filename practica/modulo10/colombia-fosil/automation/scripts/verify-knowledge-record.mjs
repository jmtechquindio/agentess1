/**
 * Marks a knowledge record (`docs/registros/<episode_id>.json`) as `verified`
 * after explicit human approval in Telegram, updating `review` metadata and
 * `docs/CALENDARIO_EDITORIAL_GEOLOGICO.json` if present.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

export async function verifyKnowledgeRecord({
  repoRoot = process.cwd(),
  episodeId,
  reviewer = 'Jorge (aprobado vía Telegram)',
  notes = 'Aprobado explícitamente desde la vista previa del fósil en Telegram.',
}) {
  if (!episodeId) throw new Error('Missing episodeId');
  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));

  if (!Array.isArray(record.sources) || record.sources.length === 0) {
    throw new Error(`No se puede verificar ${episodeId}: faltan fuentes primarias en sources.`);
  }
  if (!Array.isArray(record.claims) || record.claims.length === 0) {
    throw new Error(`No se puede verificar ${episodeId}: faltan afirmaciones en claims.`);
  }

  const nowIso = new Date().toISOString();
  record.editorialStatus = 'verified';
  record.updatedAt = nowIso;
  record.review = {
    reviewer,
    reviewedAt: nowIso.slice(0, 10),
    decisionNotes: notes,
    conflicts: Array.isArray(record.review?.conflicts) ? record.review.conflicts : [],
  };

  await fs.writeFile(recordPath, `${JSON.stringify(record, null, 2)}\n`, 'utf8');

  const geoPath = path.join(repoRoot, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json');
  try {
    const geoList = JSON.parse(await fs.readFile(geoPath, 'utf8'));
    const idx = geoList.findIndex((item) => item.episode_id === episodeId);
    if (idx !== -1 && geoList[idx].status === 'in_review') {
      geoList[idx].status = 'ready';
      await fs.writeFile(geoPath, `${JSON.stringify(geoList, null, 2)}\n`, 'utf8');
    }
  } catch {
    // Optional if calendar file is absent in isolated test fixtures
  }

  return {
    episodeId,
    editorialStatus: record.editorialStatus,
    reviewedAt: record.review.reviewedAt,
    recordPath,
  };
}

function getArg(argv, flag) {
  const idx = argv.indexOf(flag);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : '';
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('verify-knowledge-record.mjs')) {
  const argv = process.argv.slice(2);
  const res = await verifyKnowledgeRecord({
    episodeId: getArg(argv, '--episode') || process.env.EPISODE_ID || '',
    reviewer: getArg(argv, '--reviewer') || process.env.REVIEWER || 'Jorge (aprobado vía Telegram)',
  });
  console.log(JSON.stringify(res, null, 2));
}
