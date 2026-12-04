/**
 * Edits `docs/CALENDARIO_EDITORIAL.md` and `docs/CALENDARIO_EDITORIAL_GEOLOGICO.json`
 * to reschedule episodes, update status/topic/region, or insert a manual topic.
 *
 * Manual topics create a `pending` skeleton knowledge record in `docs/registros/`
 * (never `verified`) to preserve scientific gating rules.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const MONTHS_ES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export function slugifyTopic(text = '') {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'tema-manual';
}

export function normalizeEpisodeNumber(raw = '') {
  const m = String(raw).trim().match(/^(?:ep-?)?0?(\d+)/i);
  return m ? m[1].padStart(2, '0') : '';
}

export function formatNextEditorialSlot(targetWeekday /* 2=Tue, 5=Fri */, now = new Date()) {
  const bogotaNow = new Date(now.toLocaleString('en-US', { timeZone: 'America/Bogota' }));
  const currentDay = bogotaNow.getDay();
  let delta = (targetWeekday - currentDay + 7) % 7;
  if (delta === 0) delta = 7;
  const target = new Date(bogotaNow);
  target.setDate(bogotaNow.getDate() + delta);
  const dd = String(target.getDate()).padStart(2, '0');
  const mon = MONTHS_ES[target.getMonth()];
  const yyyy = target.getFullYear();
  return `${DAYS_ES[target.getDay()]} ${dd} ${mon} ${yyyy}`;
}

function parseMarkdownRows(mdContent) {
  const lines = mdContent.split(/\r?\n/);
  const rowRegex = /^\|\s*\*\*(\d{2})\*\*\s*\|\s*([^|]+?)\s*\|\s*\*\*([^*]+?)\*\*\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/;
  const parsed = [];
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(rowRegex);
    if (m) {
      parsed.push({
        lineIndex: i,
        epNum: m[1],
        date: m[2].trim(),
        topic: m[3].trim(),
        region: m[4].trim(),
        status: m[5].trim(),
      });
    }
  }
  return { lines, parsed };
}

function formatMarkdownRow({ epNum, date, topic, region, status }) {
  const dateFormatted = date.startsWith('*') || date.startsWith('**') ? date : `**${date}**`;
  return `| **${epNum}** | ${dateFormatted} | **${topic}** | ${region} | ${status} |`;
}

function mapMarkdownStatusToGeoStatus(mdStatus = '') {
  const s = mdStatus.toLowerCase();
  if (s.includes('publicado')) return 'published';
  if (s.includes('aprobado')) return 'approved';
  if (s.includes('listo')) return 'ready';
  if (s.includes('pausa')) return 'paused';
  return 'not_started';
}

function inferGeologicalEra(periodOrEra = '') {
  const p = String(periodOrEra)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (/ordov|silur|devon|carbon|perm|paleoz/.test(p)) return 'Paleozoico';
  if (/trias|juras|cretac|mesoz/.test(p)) return 'Mesozoico';
  if (/paleoc|eocen|oligoc|mioc|plioc|pleist|holoc|cuatern|cenoz/.test(p)) return 'Cenozoico';
  return 'Por definir';
}

export async function applyCalendarEdit({
  repoRoot = process.cwd(),
  action = 'update_episode',
  episode = '',
  date = '',
  topic = '',
  region = '',
  era = '',
  status = '',
}) {
  const mdPath = path.join(repoRoot, 'docs', 'CALENDARIO_EDITORIAL.md');
  const geoPath = path.join(repoRoot, 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json');

  const mdRaw = await fs.readFile(mdPath, 'utf8');
  const eol = mdRaw.includes('\r\n') ? '\r\n' : '\n';
  const { lines, parsed } = parseMarkdownRows(mdRaw);
  const geoList = JSON.parse(await fs.readFile(geoPath, 'utf8'));

  let resolvedEpNum = normalizeEpisodeNumber(episode);
  let resolvedEpisodeId = episode.startsWith('ep-') ? episode.trim() : '';
  let resolvedDate = date.trim();
  let resolvedTopic = topic.trim();
  let resolvedRegion = region.trim();
  let resolvedStatus = status.trim();
  let createdRecordPath = null;

  if (action === 'shift_next_tuesday') {
    resolvedDate = formatNextEditorialSlot(2);
    action = 'update_episode';
  } else if (action === 'shift_next_friday') {
    resolvedDate = formatNextEditorialSlot(5);
    action = 'update_episode';
  }

  if (action === 'add_topic') {
    if (!resolvedTopic) {
      throw new Error('Debes indicar el nombre del tema para agregarlo manualmente.');
    }
    const maxNum = parsed.reduce((acc, r) => Math.max(acc, Number.parseInt(r.epNum, 10)), 0);
    if (!resolvedEpNum) {
      resolvedEpNum = String(maxNum + 1).padStart(2, '0');
    }
    if (!resolvedDate) resolvedDate = formatNextEditorialSlot(2);
    if (!resolvedRegion) resolvedRegion = 'Colombia · Formación por confirmar';
    if (!resolvedStatus) resolvedStatus = 'En investigación';
    resolvedEpisodeId = `ep-${resolvedEpNum}-${slugifyTopic(resolvedTopic)}`;

    const newRow = {
      epNum: resolvedEpNum,
      date: resolvedDate,
      topic: resolvedTopic,
      region: resolvedRegion,
      status: resolvedStatus,
    };

    const existingIdx = parsed.findIndex((r) => r.epNum === resolvedEpNum);
    if (existingIdx !== -1) {
      lines[parsed[existingIdx].lineIndex] = formatMarkdownRow(newRow);
    } else {
      const lastRow = parsed[parsed.length - 1];
      const insertAt = lastRow ? lastRow.lineIndex + 1 : lines.length;
      lines.splice(insertAt, 0, formatMarkdownRow(newRow));
    }

    const periodText = era.trim() || 'Por definir';
    const maxWeek = geoList.reduce((acc, item) => Math.max(acc, Number(item.week) || 0), 0);
    const geoIdx = geoList.findIndex((g) => normalizeEpisodeNumber(g.episode_id) === resolvedEpNum);
    const geoEntry = {
      week: geoIdx !== -1 ? geoList[geoIdx].week : maxWeek + 1,
      geological_era: inferGeologicalEra(periodText),
      geological_period: periodText,
      geological_epoch: 'Por definir',
      age_ma_older: null,
      age_ma_younger: null,
      episode_id: resolvedEpisodeId,
      title: resolvedTopic,
      formation: resolvedRegion,
      locality: resolvedRegion,
      short_description: `Tema agregado manualmente al calendario editorial (${resolvedDate}). Pendiente de verificación documental y fuentes primarias.`,
      status: mapMarkdownStatusToGeoStatus(resolvedStatus),
      publish_day: resolvedDate.toLowerCase().startsWith('vie') ? 'Friday' : 'Monday',
      publish_time_bogota: '09:00',
    };

    if (geoIdx !== -1) {
      geoList[geoIdx] = { ...geoList[geoIdx], ...geoEntry };
    } else {
      geoList.push(geoEntry);
    }

    // Create a pending knowledge record skeleton if no record exists for this episode number
    const registrosDir = path.join(repoRoot, 'docs', 'registros');
    const regFiles = await fs.readdir(registrosDir);
    const alreadyExists = regFiles.some((f) => f.startsWith(`ep-${resolvedEpNum}-`));
    if (!alreadyExists) {
      const nowIso = new Date().toISOString();
      const skeleton = {
        id: resolvedEpisodeId,
        recordType: 'concept',
        title: resolvedTopic,
        scientificName: null,
        commonNames: [resolvedTopic],
        taxonomy: {
          kingdom: null,
          phylum: null,
          class: null,
          order: null,
          family: null,
          genus: null,
          species: null,
          determinationQualifier: 'indet.',
        },
        geologicalAge: {
          eon: 'Fanerozoico',
          era: inferGeologicalEra(periodText),
          period: periodText,
          epoch: null,
          stage: null,
          olderMa: null,
          youngerMa: null,
          ageBasis: 'Pendiente de revisión contra fuentes primarias',
          uncertainty: 'Tema propuesto manualmente; requiere verificación científica antes de producir o publicar.',
        },
        stratigraphy: {
          group: null,
          formation: resolvedRegion,
          member: null,
          source: null,
        },
        locality: {
          country: 'Colombia',
          department: null,
          municipality: null,
          site: resolvedRegion,
          precision: 'department',
          source: null,
        },
        specimen: {
          catalogNumber: null,
          repositoryInstitution: null,
          material: null,
          typeStatus: null,
          catalogUrl: null,
        },
        summary: `Tema editorial manual: ${resolvedTopic}. En cola de investigación para contrastar evidencia primaria.`,
        claims: [],
        sources: [],
        mediaEvidence: [],
        editorialStatus: 'pending',
        review: {
          reviewer: 'Propuesta manual vía Telegram',
          reviewedAt: nowIso.slice(0, 10),
          decisionNotes: 'Registro inicial creado en estado pending. Prohibido publicar hasta verificar fuentes primarias y aprobación humana.',
          conflicts: [],
        },
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      createdRecordPath = path.join(registrosDir, `${resolvedEpisodeId}.json`);
      await fs.writeFile(createdRecordPath, `${JSON.stringify(skeleton, null, 2)}\n`, 'utf8');
    }
  } else {
    if (!resolvedEpNum) {
      throw new Error('Debes indicar el número o ID de episodio (ej. 04 o ep-04-formacion-paja).');
    }
    const rowIdx = parsed.findIndex((r) => r.epNum === resolvedEpNum);
    if (rowIdx === -1) {
      throw new Error(`No se encontró el episodio ${resolvedEpNum} en CALENDARIO_EDITORIAL.md.`);
    }
    const current = parsed[rowIdx];
    const updated = {
      epNum: current.epNum,
      date: resolvedDate || current.date,
      topic: resolvedTopic || current.topic,
      region: resolvedRegion || current.region,
      status: resolvedStatus || current.status,
    };
    lines[current.lineIndex] = formatMarkdownRow(updated);
    resolvedDate = updated.date;
    resolvedTopic = updated.topic;
    resolvedRegion = updated.region;
    resolvedStatus = updated.status;

    const geoIdx = geoList.findIndex((g) => normalizeEpisodeNumber(g.episode_id) === resolvedEpNum);
    if (geoIdx !== -1) {
      resolvedEpisodeId = geoList[geoIdx].episode_id;
      if (topic.trim()) geoList[geoIdx].title = resolvedTopic;
      if (region.trim()) geoList[geoIdx].locality = resolvedRegion;
      if (era.trim()) {
        geoList[geoIdx].geological_period = era.trim();
        geoList[geoIdx].geological_era = inferGeologicalEra(era.trim());
      }
      if (status.trim()) geoList[geoIdx].status = mapMarkdownStatusToGeoStatus(resolvedStatus);
    }
  }

  await fs.writeFile(mdPath, lines.join(eol), 'utf8');
  await fs.writeFile(geoPath, `${JSON.stringify(geoList, null, 2)}\n`, 'utf8');

  return {
    action,
    episodeNumber: resolvedEpNum,
    episodeId: resolvedEpisodeId || `ep-${resolvedEpNum}`,
    date: resolvedDate,
    topic: resolvedTopic,
    region: resolvedRegion,
    status: resolvedStatus,
    createdRecordPath,
  };
}

function getCliArg(argv, flag) {
  const idx = argv.indexOf(flag);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : '';
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('edit-editorial-calendar.mjs')) {
  const argv = process.argv.slice(2);
  const res = await applyCalendarEdit({
    action: getCliArg(argv, '--action') || process.env.CALENDAR_ACTION || 'update_episode',
    episode: getCliArg(argv, '--episode') || process.env.CALENDAR_EPISODE || '',
    date: getCliArg(argv, '--date') || process.env.CALENDAR_DATE || '',
    topic: getCliArg(argv, '--topic') || process.env.CALENDAR_TOPIC || '',
    region: getCliArg(argv, '--region') || process.env.CALENDAR_REGION || '',
    era: getCliArg(argv, '--era') || process.env.CALENDAR_ERA || '',
    status: getCliArg(argv, '--status') || process.env.CALENDAR_STATUS || '',
  });
  console.log(JSON.stringify(res, null, 2));
}
