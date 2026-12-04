/**
 * Updates `docs/paquetes/pkg-<episode_id>.md` using either:
 *   - `mode = "auto"`: regenerates/syncs scientific facts, sources, media credits,
 *     and structured draft script strictly from `docs/registros/<episode_id>.json`.
 *   - `mode = "manual"`: replaces the `## 2. Guion Maestro` section with user-provided text.
 */

import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export async function extractPdfTextFromBuffer(buffer) {
  const tmpPath = path.join(os.tmpdir(), `cf-script-${Date.now()}-${Math.random().toString(36).slice(2)}.pdf`);
  try {
    await fs.writeFile(tmpPath, buffer);
    const { stdout } = await execFileAsync('pdftotext', ['-layout', '-enc', 'UTF-8', tmpPath, '-']);
    return String(stdout || '').trim();
  } finally {
    await fs.rm(tmpPath, { force: true }).catch(() => {});
  }
}

export async function downloadAndExtractTelegramScript({
  botToken,
  fileId,
  fileName = '',
  mimeType = '',
  fetchImpl = fetch,
  pdfExtractor = extractPdfTextFromBuffer,
}) {
  if (!botToken) throw new Error('Missing TELEGRAM_BOT_TOKEN for telegram_file mode');
  if (!fileId) throw new Error('Missing TELEGRAM_FILE_ID for telegram_file mode');

  const metaRes = await fetchImpl(
    `https://api.telegram.org/bot${botToken}/getFile?file_id=${encodeURIComponent(fileId)}`
  );
  if (!metaRes.ok) {
    throw new Error(`Telegram getFile HTTP ${metaRes.status}`);
  }
  const metaJson = await metaRes.json();
  const filePath = metaJson?.result?.file_path;
  if (!metaJson?.ok || !filePath) {
    throw new Error('Telegram getFile did not return a valid file_path');
  }

  const fileRes = await fetchImpl(`https://api.telegram.org/file/bot${botToken}/${filePath}`);
  if (!fileRes.ok) {
    throw new Error(`Telegram file download HTTP ${fileRes.status}`);
  }
  const buffer = Buffer.from(await fileRes.arrayBuffer());
  const isPdf =
    String(fileName).toLowerCase().endsWith('.pdf') ||
    String(filePath).toLowerCase().endsWith('.pdf') ||
    String(mimeType).toLowerCase() === 'application/pdf';

  const extracted = isPdf ? await pdfExtractor(buffer) : buffer.toString('utf8');
  const cleanText = String(extracted || '').trim();
  if (!cleanText) {
    throw new Error('El archivo enviado no contiene texto legible para el guion.');
  }
  return cleanText;
}

function buildAutoMasterScript(record) {
  const taxon = record.scientificName || record.title;
  const formation = record.stratigraphy?.formation || 'Unidad por confirmar';
  const stage = record.geologicalAge?.stage || record.geologicalAge?.period || 'Edad por confirmar';
  const locality = [record.locality?.site, record.locality?.municipality, record.locality?.department]
    .filter(Boolean)
    .join(', ') || 'Colombia';
  const specimen = record.specimen?.catalogNumber
    ? `${record.specimen.catalogNumber} (${record.specimen.repositoryInstitution || 'colección registrada'})`
    : record.specimen?.repositoryInstitution || 'Material registrado en fuente primaria';
  const firstClaim = record.claims?.[0]?.text || record.summary || '';
  const secondClaim = record.claims?.[1]?.text || '';
  const firstMedia = record.mediaEvidence?.[0];
  const credit = firstMedia?.creditLine || 'Archivo científico verificado';
  const isReconstruction =
    firstMedia && (firstMedia.role === 'artistic_reconstruction' || firstMedia.role === 'contextual');
  const visualTag = isReconstruction ? 'RECONSTRUCCIÓN ARTÍSTICA' : 'FOTOGRAFÍA VERIFICADA DEL FÓSIL';
  const firstSource = record.sources?.[0];
  const sourceLabel = firstSource ? `${firstSource.authors?.[0] || firstSource.title} (${firstSource.year || ''})` : 'Fuente primaria verificada';

  return [
    `## 2. Guion Maestro (Vertical 9:16 · Ajuste automático desde registro verificado)`,
    ``,
    `### Escena 1 · Apertura`,
    `- **Visual:** ${visualTag} · ${credit}`,
    `- **Texto en pantalla:** \`${record.title}\` · \`${formation} · ${stage}\``,
    `- **Voz en off:** *"${record.summary || firstClaim}"*`,
    ``,
    `### Escena 2 · Evidencia y localidad`,
    `- **Visual:** Ficha técnica (${locality} · ${sourceLabel})`,
    `- **Voz en off:** *"${firstClaim}${secondClaim ? ` ${secondClaim}` : ''}"*`,
    ``,
    `### Escena 3 · Espécimen y custodia`,
    `- **Visual:** Tarjeta técnica · \`${specimen}\``,
    `- **Voz en off:** *"El material de referencia (${specimen}) permite documentar este hallazgo en ${locality} sin extrapolar datos fuera de la evidencia."*`,
    ``,
    `### Escena 4 · Cierre`,
    `- **Visual:** Cierre Colombia Fósil + fuentes primarias`,
    `- **Voz en off:** *"Ciencia colombiana con evidencia verificable. Consulta las fuentes en Colombia Fósil."*`,
  ].join('\n');
}

function buildSkeletonPackage(record, masterScriptSection) {
  const sourcesList = (record.sources || [])
    .map((s) => `  - ${s.authors?.[0] || s.title} (${s.year || ''}). *${s.publisherOrJournal || s.title}*. ${s.doi ? `DOI: \`${s.doi}\`` : s.url}`)
    .join('\n');

  return [
    `# Paquete de Producción Audiovisual — ${record.title}`,
    ``,
    `- **ID del Registro:** \`${record.id}\``,
    `- **Estado del Paquete:** \`guion_borrador\``,
    `- **Estado Editorial del Registro:** \`${record.editorialStatus || 'in_review'}\``,
    `- **Taxón:** *${record.scientificName || record.title}*`,
    `- **Unidad Geológica:** ${record.stratigraphy?.formation || 'Por confirmar'}`,
    `- **Marco temporal:** ${[record.geologicalAge?.epoch, record.geologicalAge?.stage].filter(Boolean).join(', ') || 'Por confirmar'}`,
    `- **Localidad:** ${[record.locality?.site, record.locality?.department].filter(Boolean).join(', ') || 'Colombia'}`,
    `- **Fuentes primarias:**`,
    sourcesList || '  - Pendiente de fuentes',
    ``,
    `---`,
    ``,
    `## 1. Qué NO debemos afirmar (Límites Científicos Obligatorios)`,
    ``,
    `1. **Ceñirse estrictamente al registro \`${record.id}\`:** no extrapolar morfología, medidas o edades no documentadas en las fuentes primarias.`,
    `2. **Rotular reconstrucciones:** toda reconstrucción generativa o contextual lleva rótulo explícito \`RECONSTRUCCIÓN ARTÍSTICA\`.`,
    ``,
    `---`,
    ``,
    masterScriptSection,
    ``,
  ].join('\n');
}

function replaceMasterScriptSection(pkgContent, newSection, eol = '\n') {
  const normalized = pkgContent.replace(/\r\n/g, '\n');
  const sectionRegex = /## 2\.\s*Guion Maestro[\s\S]*?(?=\n---\n|\n## 3\.|$)/i;
  let updated;
  if (sectionRegex.test(normalized)) {
    updated = normalized.replace(sectionRegex, newSection.trimEnd() + '\n');
  } else {
    updated = `${normalized.trimEnd()}\n\n---\n\n${newSection.trimEnd()}\n`;
  }
  return eol === '\r\n' ? updated.replace(/\n/g, '\r\n') : updated;
}

export async function applyScriptUpdate({
  repoRoot = process.cwd(),
  episodeId,
  mode = 'auto',
  scriptText = '',
  telegramBotToken = '',
  telegramFileId = '',
  fileName = '',
  mimeType = '',
  fetchImpl = fetch,
  pdfExtractor = extractPdfTextFromBuffer,
}) {
  if (!episodeId) throw new Error('Missing episodeId');
  const pkgPath = path.join(repoRoot, 'docs', 'paquetes', `pkg-${episodeId}.md`);
  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));

  let existingPkg = null;
  try {
    existingPkg = await fs.readFile(pkgPath, 'utf8');
  } catch {
    existingPkg = null;
  }

  let newSection;
  if (mode === 'manual' || mode === 'telegram_file') {
    const resolvedText =
      mode === 'telegram_file' && !String(scriptText || '').trim()
        ? await downloadAndExtractTelegramScript({
            botToken: telegramBotToken,
            fileId: telegramFileId,
            fileName,
            mimeType,
            fetchImpl,
            pdfExtractor,
          })
        : String(scriptText || '').trim();

    if (!resolvedText) {
      throw new Error('Debes proporcionar el texto del guion para el ajuste manual.');
    }
    newSection = resolvedText.startsWith('## 2.')
      ? resolvedText
      : `## 2. Guion Maestro (Vertical 9:16 · Ajuste manual)\n\n${resolvedText}`;
  } else {
    newSection = buildAutoMasterScript(record);
  }

  const eol = existingPkg?.includes('\r\n') ? '\r\n' : '\n';
  const finalContent = existingPkg
    ? replaceMasterScriptSection(existingPkg, newSection, eol)
    : buildSkeletonPackage(record, newSection);

  await fs.mkdir(path.dirname(pkgPath), { recursive: true });
  await fs.writeFile(pkgPath, finalContent, 'utf8');

  return {
    episodeId,
    mode,
    pkgPath,
    updatedAt: new Date().toISOString(),
  };
}

function getArg(argv, flag) {
  const idx = argv.indexOf(flag);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : '';
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('update-script.mjs')) {
  const argv = process.argv.slice(2);
  const res = await applyScriptUpdate({
    episodeId: getArg(argv, '--episode') || process.env.EPISODE_ID || '',
    mode: getArg(argv, '--mode') || process.env.SCRIPT_MODE || 'auto',
    scriptText: getArg(argv, '--text') || process.env.SCRIPT_TEXT || '',
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
    telegramFileId: getArg(argv, '--file-id') || process.env.TELEGRAM_FILE_ID || '',
    fileName: getArg(argv, '--file-name') || process.env.SCRIPT_FILE_NAME || '',
    mimeType: getArg(argv, '--mime-type') || process.env.SCRIPT_MIME_TYPE || '',
  });
  console.log(JSON.stringify(res, null, 2));
}
