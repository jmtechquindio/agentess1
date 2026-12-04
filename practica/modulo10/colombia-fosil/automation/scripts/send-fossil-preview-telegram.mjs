/**
 * Sends a rich fossil preview (photo + description + characteristics + specimen data)
 * to Telegram BEFORE script review or video rendering.
 *
 * Usage:
 *   node automation/scripts/send-fossil-preview-telegram.mjs --episode ep-07-padillasaurus-leivaensis
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { buildFossilPreviewPayload } from '../telegram-approval-worker/fossil-preview.js';

function parseEpisodeArg(argv) {
  const idx = argv.indexOf('--episode');
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1].trim() : '';
}

async function resolveDefaultEpisode(repoRoot) {
  const regDir = path.join(repoRoot, 'docs', 'registros');
  const files = (await fs.readdir(regDir)).filter((f) => f.endsWith('.json')).sort();
  for (const f of files) {
    const rec = JSON.parse(await fs.readFile(path.join(regDir, f), 'utf8'));
    if (rec.editorialStatus === 'in_review' || rec.editorialStatus === 'pending') {
      return rec.id;
    }
  }
  return files[0]?.replace(/\.json$/, '') || 'ep-01-titanoboa-cerrejonensis';
}

async function main() {
  const repoRoot = process.cwd();
  const episodeId =
    parseEpisodeArg(process.argv.slice(2)) ||
    process.env.EPISODE_ID?.trim() ||
    (await resolveDefaultEpisode(repoRoot));

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || '5408914897';
  if (!token) throw new Error('Missing TELEGRAM_BOT_TOKEN');

  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));
  const preview = buildFossilPreviewPayload(record);

  if (preview.photoUrl) {
    try {
      const photoRes = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          photo: preview.photoUrl,
          caption: preview.photoCaption,
          parse_mode: 'HTML',
        }),
      });
      const photoData = await photoRes.json();
      if (!photoRes.ok || !photoData.ok) {
        console.warn(`sendPhoto failed, continuing with text card: ${JSON.stringify(photoData)}`);
      }
    } catch (err) {
      console.warn(`sendPhoto network error: ${err.message}`);
    }
  }

  const msgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: preview.detailsHtml,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      reply_markup: preview.replyMarkup,
    }),
  });
  const msgData = await msgRes.json();
  if (!msgRes.ok || !msgData.ok) {
    throw new Error(`Telegram sendMessage failed: ${JSON.stringify(msgData)}`);
  }
  console.log(`Fossil preview sent for ${episodeId}: message_id=${msgData.result.message_id}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
