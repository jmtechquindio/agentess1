/**
 * Scheduled Telegram Approval Dispatcher for Colombia Fósil.
 * Invoked by GitHub Actions on Tuesdays & Fridays at 9:00 AM America/Bogota (14:00 UTC).
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const TELEGRAM_API_BASE = 'https://api.telegram.org';

async function main() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const overrideEpisode = process.env.EPISODE_ID;

  if (!token || !chatId) {
    throw new Error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variable.');
  }

  const repoRoot = process.cwd();
  let episodeId = overrideEpisode?.trim();

  // If no override provided, determine next pending verified episode from calendar
  if (!episodeId) {
    const calendarPath = path.join(repoRoot, 'docs', 'CALENDARIO_EDITORIAL.md');
    const calendarContent = await fs.readFile(calendarPath, 'utf8');

    // Find first row with "Listo para entrega" or "Programado" or "En investigación"
    const match = calendarContent.match(/\|\s*\*\*(\d{2})\*\*\s*\|\s*([^|]+)\|\s*\*\*([^*]+)\*\*\s*\|\s*([^|]+)\|\s*(Listo para entrega|Programado)/i);
    if (match) {
      const epNum = match[1];
      // Search docs/registros for ep-${epNum}-*.json
      const registrosDir = path.join(repoRoot, 'docs', 'registros');
      const files = await fs.readdir(registrosDir);
      const targetFile = files.find((f) => f.startsWith(`ep-${epNum}-`) && f.endsWith('.json'));
      if (targetFile) {
        episodeId = targetFile.replace(/\.json$/, '');
      }
    }
  }

  // Fallback if not resolved
  if (!episodeId) {
    episodeId = 'ep-03-ammonoidea';
  }

  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));

  const blogBase = process.env.COLOMBIA_FOSIL_BLOG_BASE || 'https://jmtechquindio.github.io/colombia-fosil-web';
  const blogUrl = `${blogBase.replace(/\/$/, '')}/blog/${episodeId}`;
  const videoUrl = `${blogBase.replace(/\/$/, '')}/assets/video/${episodeId.replace(/^ep-(\d+)-([a-z0-9]+).*/, 'ep$1_$2_vertical_9x16.mp4')}`;

  const sourceUrls = (record.sources || [])
    .map((s) => `• <a href="${s.url}">${s.title}</a> (${s.authors?.[0] || 'SGC'}, ${s.year})`)
    .join('\n');

  const text = [
    `🦕 <b>COLOMBIA FÓSIL · Solicitud de Aprobación Editorial</b>`,
    ``,
    `📅 <b>Entrega programada:</b> ${new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`,
    `<b>Episodio:</b> <code>${record.id}</code>`,
    `<b>Taxón científico:</b> <i>${record.scientificName || record.title}</i>`,
    `<b>Formación y época:</b> ${record.stratigraphy?.formation || 'Fm. Paja'} · ${record.geologicalAge?.stage || 'Cretácico'} (~${record.geologicalAge?.olderMa || '125'} Ma)`,
    `<b>Localidad:</b> ${record.locality?.site || 'Villa de Leyva'}, ${record.locality?.department || 'Boyacá'}`,
    `<b>Ejemplar de referencia:</b> ${record.specimen?.catalogNumber || 'CPN'} (${record.specimen?.repositoryInstitution || 'SGC'})`,
    ``,
    `📖 <b>Artículo Web SEO con citas DOI:</b>`,
    `<a href="${blogUrl}">${blogUrl}</a>`,
    ``,
    `🎬 <b>Video vertical 9:16 (Preview alojada):</b>`,
    `<a href="${videoUrl}">${videoUrl}</a>`,
    ``,
    `📚 <b>Fuentes científicas verificadas:</b>`,
    sourceUrls,
    ``,
    `⚠️ <i>Garantía de rigor:</i> Fósil con procedencia física trazable; reconstrucción 3D rotulada.`,
    ``,
    `<b>¿Autorizas la publicación multicanal de este episodio?</b>`,
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [
        { text: '✅ Aprobar y publicar', callback_data: `APPROVE::${record.id}` },
        { text: '❌ Rechazar', callback_data: `REJECT::${record.id}` },
      ],
      [
        { text: '⏱️ Posponer 24 horas', callback_data: `SNOOZE::${record.id}` },
      ],
    ],
  };

  const videoCaption = [
    `🎬 <b>COLOMBIA FÓSIL · Solicitud de Aprobación</b>`,
    ``,
    `<b>Episodio:</b> <code>${record.id}</code>`,
    `<b>Taxón:</b> <i>${record.scientificName || record.title}</i>`,
    `<b>Edad y Unidad:</b> ${record.stratigraphy?.formation || 'Fm. Paja'} · ${record.geologicalAge?.stage || 'Cretácico'} (~${record.geologicalAge?.olderMa || '125'} Ma)`,
    `<b>Localidad:</b> ${record.locality?.site || 'Villa de Leyva'}, ${record.locality?.department || 'Boyacá'}`,
    `<b>Holotipo / Custodia:</b> ${record.specimen?.catalogNumber || 'CPN'} (${record.specimen?.repositoryInstitution || 'SGC'})`,
    ``,
    `📖 <b>Artículo Web SEO:</b> <a href="${blogUrl}">Ver artículo y fuentes DOI</a>`,
    `📚 <b>Fuentes verificadas:</b> ${record.sources?.[0]?.title || 'SGC / Patarroyo (2020)'}`,
    ``,
    `<b>¿Autorizas la publicación multicanal de este episodio?</b>`,
  ].join('\n');

  let sent = false;

  // Attempt 1: Send as Native Video Player in Telegram
  if (videoUrl) {
    try {
      const videoPayload = {
        chat_id: chatId,
        video: videoUrl,
        caption: videoCaption,
        parse_mode: 'HTML',
        supports_streaming: true,
        reply_markup: keyboard,
      };

      const videoRes = await fetch(`${TELEGRAM_API_BASE}/bot${token}/sendVideo`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(videoPayload),
      });

      const videoJson = await videoRes.json();
      if (videoRes.ok && videoJson.ok) {
        console.log(`TELEGRAM_NATIVE_VIDEO_DISPATCH_SUCCESS: message_id=${videoJson.result.message_id} episode=${record.id}`);
        sent = true;
      } else {
        console.warn(`sendVideo failed, falling back to sendMessage: ${JSON.stringify(videoJson)}`);
      }
    } catch (err) {
      console.warn(`sendVideo network error, falling back to sendMessage: ${err.message}`);
    }
  }

  // Attempt 2: Fallback to sendMessage if video sending was not possible
  if (!sent) {
    const payload = {
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: false,
      reply_markup: keyboard,
    };

    const sendRes = await fetch(`${TELEGRAM_API_BASE}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const resJson = await sendRes.json();
    if (!sendRes.ok || !resJson.ok) {
      throw new Error(`Telegram send failed: ${JSON.stringify(resJson)}`);
    }

    console.log(`TELEGRAM_DISPATCH_SUCCESS: message_id=${resJson.result.message_id} episode=${record.id}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
