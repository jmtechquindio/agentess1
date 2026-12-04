/**
 * Sends a draft script / audiovisual package to Telegram for human approval
 * before rendering video assets.
 *
 * Usage:
 *   node automation/scripts/send-script-approval-telegram.mjs --episode ep-05-pterygotus-cf-bolivianus
 */

import fs from 'node:fs/promises';
import path from 'node:path';

function parseEpisodeArg(argv) {
  const idx = argv.indexOf('--episode');
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1].trim() : '';
}

async function main() {
  const episodeId = parseEpisodeArg(process.argv.slice(2)) || process.env.EPISODE_ID || '';
  if (!episodeId) throw new Error('Missing --episode <episode_id>');

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || '5408914897';
  if (!token) throw new Error('Missing TELEGRAM_BOT_TOKEN');

  const pkgPath = path.join(process.cwd(), 'docs', 'paquetes', `pkg-${episodeId}.md`);
  let pkgRaw = '';
  try {
    pkgRaw = await fs.readFile(pkgPath, 'utf8');
  } catch {
    const recordPath = path.join(process.cwd(), 'docs', 'registros', `${episodeId}.json`);
    const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));
    const claimsText = (record.claims || []).slice(0, 3).map((c) => `- ${c.text}`).join('\n');
    pkgRaw = [
      `# Borrador de Guion — ${record.title || episodeId}`,
      ``,
      `## Escena 1 · Apertura`,
      `- Voz en off: "${record.summary || record.title}"`,
      ``,
      `## Escena 2 · Evidencia científica`,
      claimsText ? `- Voz en off: ${claimsText}` : `- Voz en off: Registro verificado en Colombia Fósil.`,
      ``,
      `## Escena 3 · Cierre`,
      `- Voz en off: "Consulta las fuentes científicas originales en Colombia Fósil."`,
    ].join('\n');
  }
  const preview = pkgRaw.slice(0, 2800).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const text = [
    `📝 <b>REVISIÓN DE GUION · Colombia Fósil</b>`,
    `<b>Episodio:</b> <code>${episodeId}</code>`,
    ``,
    `<pre>${preview}${pkgRaw.length > 2800 ? '\n... (resumen truncado)' : ''}</pre>`,
    ``,
    `<b>¿Apruebas este guion para pasar a producción del video?</b>`,
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [{ text: '✅ Aprobar guion', callback_data: `APPROVE_SCRIPT::${episodeId}` }],
          [
            { text: '🤖 Ajuste automático', callback_data: `AUTO_SCRIPT::${episodeId}` },
            { text: '✍️ Ajuste manual', callback_data: `MANUAL_SCRIPT_HELP::${episodeId}` },
          ],
        ],
      },
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(`Telegram sendMessage failed: ${JSON.stringify(data)}`);
  }
  console.log(`Script approval sent for ${episodeId}: message_id=${data.result.message_id}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
