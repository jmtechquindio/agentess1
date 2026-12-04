/**
 * Sends a rendered episode video to Telegram for human QA approval/disapproval
 * before multichannel publication.
 *
 * Usage:
 *   node automation/scripts/send-video-approval-telegram.mjs --episode ep-07-padillasaurus-leivaensis
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const VIDEO_FILENAME_MAP = {
  'ep-01-titanoboa-cerrejonensis': 'ep01_titanoboa_vertical_9x16.mp4',
  'ep-02-monquirasaurus-boyacensis': 'ep02_monquirasaurus_vertical_9x16.mp4',
  'ep-03-ammonoidea': 'ep03_ammonoidea_vertical_9x16.mp4',
  'ep-04-formacion-paja': 'ep04_formacion_paja_vertical_9x16.mp4',
  'ep-05-pterygotus-cf-bolivianus': 'ep05_pterygotus_vertical_9x16.mp4',
  'ep-06-pterosauria-rosablanca': 'ep06_pterosauria_vertical_9x16.mp4',
  'ep-07-padillasaurus-leivaensis': 'ep07_padillasaurus_vertical_9x16.mp4',
  'ep-09-purussaurus-neivensis': 'ep09_purussaurus_vertical_9x16.mp4',
};

function parseCliArg(argv, flag) {
  const idx = argv.indexOf(flag);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1].trim() : '';
}

function resolveVideoUrl(episodeId, overrideUrl, blogBase) {
  if (overrideUrl) return overrideUrl;
  const base = (blogBase || 'https://jmtechquindio.github.io/colombia-fosil-web').replace(/\/$/, '');
  const filename =
    VIDEO_FILENAME_MAP[episodeId] ||
    episodeId.replace(/^ep-(\d+)-([a-z0-9]+).*/, 'ep$1_$2_vertical_9x16.mp4');
  return `${base}/assets/video/${filename}`;
}

async function main() {
  const argv = process.argv.slice(2);
  const episodeId = parseCliArg(argv, '--episode') || process.env.EPISODE_ID || '';
  if (!episodeId) throw new Error('Missing --episode <episode_id>');

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || '5408914897';
  if (!token) throw new Error('Missing TELEGRAM_BOT_TOKEN');

  const recordPath = path.join(process.cwd(), 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));
  const blogBase = process.env.COLOMBIA_FOSIL_BLOG_BASE || 'https://jmtechquindio.github.io/colombia-fosil-web';
  const videoUrl = resolveVideoUrl(episodeId, parseCliArg(argv, '--video-url') || process.env.VIDEO_URL || '', blogBase);

  const caption = [
    `🎬 <b>REVISIÓN DE VIDEO (QA) · Colombia Fósil</b>`,
    ``,
    `<b>Episodio:</b> <code>${episodeId}</code>`,
    `<b>Título:</b> ${record.title || episodeId}`,
    `<b>Estado científico:</b> <code>${record.editorialStatus || 'unknown'}</code>`,
    ``,
    `Revisa audio, subtítulos, créditos y rótulo de reconstrucción artística.`,
    `<b>¿Apruebas este video para publicación o deseas desaprobarlo para corregir?</b>`,
  ].join('\n');

  const replyMarkup = {
    inline_keyboard: [
      [
        { text: '✅ Aprobar video', callback_data: `APPROVE_VIDEO::${episodeId}` },
        { text: '❌ Desaprobar video', callback_data: `REJECT_VIDEO::${episodeId}` },
      ],
    ],
  };

  let sent = false;
  try {
    const videoRes = await fetch(`https://api.telegram.org/bot${token}/sendVideo`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        video: videoUrl,
        caption,
        parse_mode: 'HTML',
        supports_streaming: true,
        reply_markup: replyMarkup,
      }),
    });
    const videoData = await videoRes.json();
    if (videoRes.ok && videoData.ok) {
      console.log(`Video QA approval sent for ${episodeId}: message_id=${videoData.result.message_id}`);
      sent = true;
    } else {
      console.warn(`sendVideo failed, falling back to sendMessage: ${JSON.stringify(videoData)}`);
    }
  } catch (err) {
    console.warn(`sendVideo error, falling back to sendMessage: ${err.message}`);
  }

  if (!sent) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: `${caption}\n\n🎬 <b>Video:</b> <a href="${videoUrl}">${videoUrl}</a>`,
        parse_mode: 'HTML',
        disable_web_page_preview: false,
        reply_markup: replyMarkup,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(`Telegram sendMessage failed: ${JSON.stringify(data)}`);
    }
    console.log(`Video QA approval fallback sent for ${episodeId}: message_id=${data.result.message_id}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
