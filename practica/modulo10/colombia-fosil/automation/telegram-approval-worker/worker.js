/**
 * Cloudflare Worker: Telegram Bot API approval webhook for Colombia Fósil.
 * Verifies authorized Telegram chat ID before dispatching GitHub Actions
 * workflow `.github/workflows/multichannel-publish.yml`.
 */

import { buildFossilPreviewPayload } from './fossil-preview.js';
import {
  formatProgressMessage,
  formatAdelantarMessage,
  formatSemanaMessage,
  formatErasMenu,
  formatEraDetail,
  formatFossilMenu,
} from './calendar-utils.js';
import { answerFromRepositoryData, answerWithGeminiGrounded } from './repo-qa.js';

const GITHUB_API_BASE = 'https://api.github.com';
const TELEGRAM_API_BASE = 'https://api.telegram.org';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export function parseTelegramCallback(callbackData) {
  if (typeof callbackData !== 'string') return null;

  const chMatch = callbackData.match(/^PUB_CH::(all|tiktok|youtube_shorts|blogger)::([a-z0-9-]+)$/);
  if (chMatch) {
    return {
      action: 'PUB_CH',
      decision: 'approved',
      channels: chMatch[1],
      episodeId: chMatch[2],
    };
  }

  const confirmPubMatch = callbackData.match(/^CONFIRM_PUB::(all|tiktok|youtube_shorts|blogger)::([a-z0-9-]+)$/);
  if (confirmPubMatch) {
    return {
      action: 'CONFIRM_PUB',
      decision: 'confirm_pub',
      channels: confirmPubMatch[1],
      episodeId: confirmPubMatch[2],
    };
  }

  const cancelPubMatch = callbackData.match(/^CANCEL_PUB::([a-z0-9-]+)$/);
  if (cancelPubMatch) {
    return {
      action: 'CANCEL_PUB',
      decision: 'cancel_pub',
      episodeId: cancelPubMatch[1],
    };
  }

  const fossilMenuMatch = callbackData.match(/^FOSSIL_MENU::(all|in_review|verified)$/);
  if (fossilMenuMatch) {
    return {
      action: 'FOSSIL_MENU',
      decision: 'fossil_menu',
      filter: fossilMenuMatch[1],
      episodeId: 'catalog',
    };
  }

  const eraMatch = callbackData.match(/^ERA::(Paleozoico|Mesozoico|Cenozoico|ALL)$/i);
  if (eraMatch) {
    return {
      action: 'ERA',
      decision: 'era_view',
      era: eraMatch[1],
      episodeId: 'calendar',
    };
  }

  const queryMatch = callbackData.match(/^QUERY::(.+)$/);
  if (queryMatch) {
    return {
      action: 'QUERY',
      decision: 'repo_query',
      query: queryMatch[1],
      episodeId: 'repo-qa',
    };
  }

  const match = callbackData.match(
    /^(APPROVE|REJECT|SNOOZE|PUBLISH_NOW|KEEP_SCHEDULED|APPROVE_FOSSIL|REJECT_FOSSIL|PREVIEW_FOSSIL|PREVIEW_SCRIPT|APPROVE_SCRIPT|REJECT_SCRIPT|AUTO_SCRIPT|MANUAL_SCRIPT_HELP|APPROVE_VIDEO|REJECT_VIDEO|CAL_EDIT_HELP|CAL_ADD_HELP|CAL_SHIFT_TUE|CAL_SHIFT_FRI|CAL_READY|CAL_PAUSE)::([a-z0-9-]+)$/
  );
  if (!match) return null;
  const decisionMap = {
    APPROVE: 'approved',
    REJECT: 'rejected',
    SNOOZE: 'snoozed',
    KEEP_SCHEDULED: 'keep_scheduled',
    PUBLISH_NOW: 'approved',
    APPROVE_FOSSIL: 'fossil_approved',
    REJECT_FOSSIL: 'fossil_rejected',
    PREVIEW_FOSSIL: 'preview_fossil',
    PREVIEW_SCRIPT: 'preview_script',
    APPROVE_SCRIPT: 'script_approved',
    REJECT_SCRIPT: 'script_rejected',
    AUTO_SCRIPT: 'script_auto_adjust',
    MANUAL_SCRIPT_HELP: 'script_manual_help',
    APPROVE_VIDEO: 'video_approved',
    REJECT_VIDEO: 'video_rejected',
    CAL_EDIT_HELP: 'cal_edit_help',
    CAL_ADD_HELP: 'cal_add_help',
    CAL_SHIFT_TUE: 'cal_shift_tue',
    CAL_SHIFT_FRI: 'cal_shift_fri',
    CAL_READY: 'cal_ready',
    CAL_PAUSE: 'cal_pause',
  };

  return {
    action: match[1],
    decision: decisionMap[match[1]] || 'approved',
    episodeId: match[2],
  };
}

export function parseTelegramTextCommand(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^(APROBAR|RECHAZAR)\s+([a-z0-9-]+)$/i);
  if (!match) return null;
  return {
    decision: match[1].toUpperCase() === 'APROBAR' ? 'approved' : 'rejected',
    episodeId: match[2].toLowerCase(),
  };
}

export function parseCalendarEditCommand(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^\/(?:editar_calendario|reprogramar)(?:@\S+)?\s+(.+)$/i);
  if (!match) return null;
  const parts = match[1].split('|').map((p) => p.trim());
  if (!parts[0]) return null;
  return {
    action: 'update_episode',
    episode: parts[0],
    date: parts[1] || '',
    status: parts[2] || '',
    topic: parts[3] || '',
    region: parts[4] || '',
    era: parts[5] || '',
  };
}

export function parseManualTopicCommand(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^\/(?:nuevo_tema|tema)(?:@\S+)?\s+(.+)$/i);
  if (!match) return null;
  const parts = match[1].split('|').map((p) => p.trim());
  if (!parts[0]) return null;
  return {
    action: 'add_topic',
    topic: parts[0],
    date: parts[1] || '',
    region: parts[2] || '',
    era: parts[3] || '',
    episode: parts[4] || '',
    status: 'En investigación',
  };
}

export function parseScriptEditCommand(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^\/(?:editar_guion|ajustar_guion)(?:@\S+)?\s+([^\s|]+)\s*\|\s*([\s\S]+)$/i);
  if (!match) return null;
  const episode = match[1].trim();
  const scriptText = match[2].trim();
  if (!episode || !scriptText) return null;
  return {
    episode,
    mode: 'manual',
    scriptText,
  };
}

async function sendTelegramMessage(botToken, chatId, text, replyMarkup = null) {
  const url = `${TELEGRAM_API_BASE}/bot${botToken}/sendMessage`;
  const body = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: false,
  };
  if (replyMarkup) body.reply_markup = replyMarkup;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

async function sendTelegramPhoto(botToken, chatId, photoUrl, caption) {
  const url = `${TELEGRAM_API_BASE}/bot${botToken}/sendPhoto`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      photo: photoUrl,
      caption,
      parse_mode: 'HTML',
    }),
  });
  return res.json();
}

async function listKnowledgeRecords(env) {
  if (!env.GH_DISPATCH_TOKEN) return [];
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const res = await fetch(`${GITHUB_API_BASE}/repos/${ownerRepo}/contents/docs/registros?ref=main`, {
    headers: {
      authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'colombia-fosil-telegram-webhook/1.0',
    },
  });
  if (!res.ok) return [];
  const items = await res.json();
  if (!Array.isArray(items)) return [];
  return items
    .filter((it) => it.name && it.name.endsWith('.json'))
    .map((it) => it.name.replace(/\.json$/, ''))
    .sort();
}

async function fetchKnowledgeRecord(env, query) {
  if (!env.GH_DISPATCH_TOKEN) return null;
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const clean = String(query || '').trim().toLowerCase();
  let targetId = clean;
  if (!clean.startsWith('ep-') || !clean.includes('-', 3)) {
    const numMatch = clean.match(/^(?:ep-?)?0?(\d+)/);
    const list = await listKnowledgeRecords(env);
    if (numMatch) {
      const prefix = `ep-${numMatch[1].padStart(2, '0')}-`;
      targetId = list.find((id) => id.startsWith(prefix)) || clean;
    } else {
      targetId = list.find((id) => id.includes(clean)) || clean;
    }
  }
  const res = await fetch(
    `${GITHUB_API_BASE}/repos/${ownerRepo}/contents/docs/registros/${encodeURIComponent(targetId)}.json?ref=main`,
    {
      headers: {
        authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
        accept: 'application/vnd.github.raw+json',
        'user-agent': 'colombia-fosil-telegram-webhook/1.0',
      },
    }
  );
  if (!res.ok) return null;
  return res.json();
}

async function sendFossilPreviewToChat(botToken, chatId, env, episodeQuery) {
  const record = await fetchKnowledgeRecord(env, episodeQuery);
  if (!record) {
    if (env.GH_DISPATCH_TOKEN && /^ep-\d+-[a-z0-9-]+$/i.test(episodeQuery)) {
      await dispatchGitHubWorkflow(env, 'send-fossil-preview.yml', { episode_id: episodeQuery });
      await sendTelegramMessage(
        botToken,
        chatId,
        `🦴 Buscando la vista previa de <code>${episodeQuery}</code>... Te llegará en unos segundos.`
      );
      return true;
    }
    await sendTelegramMessage(
      botToken,
      chatId,
      `⚠️ No encontré un registro de fósil para <code>${episodeQuery}</code>. Usa <code>/fosil</code> para ver la lista disponible.`
    );
    return false;
  }

  const preview = buildFossilPreviewPayload(record);
  const photosToSend =
    Array.isArray(preview.photos) && preview.photos.length > 0
      ? preview.photos
      : preview.photoUrl
      ? [{ url: preview.photoUrl, caption: preview.photoCaption }]
      : [];

  for (const photo of photosToSend) {
    try {
      await sendTelegramPhoto(botToken, chatId, photo.url, photo.caption);
    } catch {
      // Fallback if one image fails to fetch from Telegram
    }
  }
  await sendTelegramMessage(botToken, chatId, preview.detailsHtml, preview.replyMarkup);
  return true;
}

async function answerTelegramCallback(botToken, callbackQueryId, text = '', showAlert = false) {
  const url = `${TELEGRAM_API_BASE}/bot${botToken}/answerCallbackQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      callback_query_id: callbackQueryId,
      text,
      show_alert: showAlert,
    }),
  });
  return res.json();
}

async function dispatchGitHubWorkflow(env, workflowFile, inputs) {
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const url = `${GITHUB_API_BASE}/repos/${ownerRepo}/actions/workflows/${workflowFile}/dispatches`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'colombia-fosil-telegram-webhook/1.0',
      'x-github-api-version': '2022-11-28',
      'content-type': 'application/json',
    },
    body: JSON.stringify({ ref: 'main', inputs }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub dispatch failed (HTTP ${res.status}): ${errText}`);
  }
  return true;
}

async function dispatchGitHubPublish(env, { episodeId, decision, messageId, chatId, channels = 'all' }) {
  return dispatchGitHubWorkflow(env, env.GITHUB_WORKFLOW || 'multichannel-publish.yml', {
    episode_id: episodeId,
    decision,
    whatsapp_message_id: messageId ? String(messageId) : '',
    approver_phone: chatId ? String(chatId) : '',
    channels: channels || 'all',
  });
}

async function fetchGeologicalCalendar(env) {
  if (!env.GH_DISPATCH_TOKEN) return [];
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const res = await fetch(`${GITHUB_API_BASE}/repos/${ownerRepo}/contents/docs/CALENDARIO_EDITORIAL_GEOLOGICO.json?ref=main`, {
    headers: {
      authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github.raw+json',
      'user-agent': 'colombia-fosil-telegram-webhook/1.0',
    },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

async function fetchAllKnowledgeRecords(env) {
  const ids = await listKnowledgeRecords(env);
  if (ids.length === 0) return [];
  const fetched = await Promise.all(ids.map((id) => fetchKnowledgeRecord(env, id).catch(() => null)));
  return fetched.filter(Boolean);
}

async function fetchLiveCalendarRows(env) {
  if (!env.GH_DISPATCH_TOKEN) return [];
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const res = await fetch(`${GITHUB_API_BASE}/repos/${ownerRepo}/contents/docs/CALENDARIO_EDITORIAL.md?ref=main`, {
    headers: {
      authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github.raw+json',
      'user-agent': 'colombia-fosil-telegram-webhook/1.0',
    },
  });
  if (!res.ok) return [];
  const md = await res.text();
  const rows = [];
  for (const line of md.split(/\r?\n/)) {
    const m = line.match(/^\|\s*\*\*(\d{2})\*\*\s*\|\s*([^|]+?)\s*\|\s*\*\*([^*]+?)\*\*\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (m) {
      rows.push({
        epNum: m[1],
        date: m[2].replace(/\*/g, '').trim(),
        topic: m[3].trim(),
        region: m[4].trim(),
        status: m[5].trim(),
      });
    }
  }
  return rows;
}

const EDIT_CALENDAR_HELP = [
  `✏️ <b>Cómo editar el calendario desde Telegram</b>`,
  ``,
  `Envía un mensaje con este formato (usa <code>|</code> para separar campos):`,
  `<code>/editar_calendario &lt;ep&gt; | &lt;fecha&gt; | &lt;estado&gt; | &lt;tema opcional&gt; | &lt;región opcional&gt;</code>`,
  ``,
  `<b>Ejemplos:</b>`,
  `• <code>/editar_calendario 04 | Lun 07 Dic 2026 | Listo para entrega ✅</code>`,
  `• <code>/editar_calendario 07 | Vie 11 Dic 2026 | Programado | Padillasaurus leivaensis | Villa de Leyva · Fm. Paja</code>`,
].join('\n');

const ADD_TOPIC_HELP = [
  `➕ <b>Cómo agregar un tema manual al calendario</b>`,
  ``,
  `Envía un mensaje con este formato:`,
  `<code>/nuevo_tema &lt;título del tema&gt; | &lt;fecha opcional&gt; | &lt;región/formación opcional&gt; | &lt;era/periodo opcional&gt;</code>`,
  ``,
  `<b>Ejemplos:</b>`,
  `• <code>/nuevo_tema Plesiosaurios de Leiva | Vie 18 Dic 2026 | Villa de Leyva · Fm. Paja | Cretácico Inferior</code>`,
  `• <code>/nuevo_tema Megafauna de Pubenza</code>`,
  ``,
  `<i>El tema se agrega al calendario y crea un registro base en estado <code>pending</code> para verificación científica.</i>`,
].join('\n');

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check endpoint
    if (request.method === 'GET') {
      return jsonResponse({
        service: 'colombia-fosil-telegram-webhook',
        status: 'online',
        time: new Date().toISOString(),
      });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    // Optional Telegram secret token check
    if (env.TELEGRAM_SECRET_TOKEN) {
      const headerToken = request.headers.get('x-telegram-bot-api-secret-token');
      if (headerToken !== env.TELEGRAM_SECRET_TOKEN) {
        return jsonResponse({ error: 'Unauthorized secret token' }, 403);
      }
    }

    let update;
    try {
      update = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400);
    }

    const botToken = env.TELEGRAM_BOT_TOKEN;
    const allowedChatId = String(env.TELEGRAM_CHAT_ID || '5408914897');

    // Case 1: Callback Query from inline button
    if (update.callback_query) {
      const cq = update.callback_query;
      const fromId = String(cq.from?.id);
      const parsed = parseTelegramCallback(cq.data);

      if (fromId !== allowedChatId) {
        await answerTelegramCallback(botToken, cq.id, '⛔ No tienes autorización para aprobar publicaciones.', true);
        return jsonResponse({ status: 'ignored_unauthorized_user', fromId }, 200);
      }

      if (!parsed) {
        await answerTelegramCallback(botToken, cq.id, 'Formato de acción no reconocido.');
        return jsonResponse({ status: 'unrecognized_callback_data', data: cq.data }, 200);
      }

      const { decision, episodeId } = parsed;

      // Case A: Snoozed for 24h
      if (decision === 'snoozed') {
        await answerTelegramCallback(botToken, cq.id, '⏱️ Notificación pospuesta por 24 horas.');
        await sendTelegramMessage(
          botToken,
          fromId,
          `⏱️ <b>Entrega pospuesta por 24 horas</b>\n\nHas aplazado la revisión de <code>${episodeId}</code>. Mañana a las 9:00 AM volveré a enviarte la ficha y el video para tu decisión.`
        );
        return jsonResponse({ status: 'snoozed', episodeId, fromId });
      }

      // Case B: Keep scheduled on calendar
      if (parsed.action === 'KEEP_SCHEDULED') {
        await answerTelegramCallback(botToken, cq.id, '📅 Guardado en calendario oficial.');
        await sendTelegramMessage(
          botToken,
          fromId,
          `📅 <b>Programación confirmada:</b> El episodio <code>${episodeId}</code> se mantiene en su fecha del calendario oficial.`
        );
        return jsonResponse({ status: 'keep_scheduled', episodeId, fromId });
      }

      // Case B1: Fossil preview & pre-script approval/rejection
      if (parsed.action === 'PREVIEW_FOSSIL') {
        await answerTelegramCallback(botToken, cq.id, `🦴 Cargando vista previa de ${episodeId}...`);
        await sendFossilPreviewToChat(botToken, fromId, env, episodeId);
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (parsed.action === 'APPROVE_FOSSIL' || parsed.action === 'REJECT_FOSSIL') {
        const fossilOk = parsed.action === 'APPROVE_FOSSIL';
        await answerTelegramCallback(
          botToken,
          cq.id,
          fossilOk ? `✅ Fósil aprobado (${episodeId}).` : `❌ Fósil detenido para más evidencia.`
        );
        if (fossilOk) {
          if (env.GH_DISPATCH_TOKEN) {
            try {
              await dispatchGitHubWorkflow(env, 'verify-record.yml', {
                episode_id: episodeId,
                reviewer: 'telegram_human_approval',
              });
            } catch (err) {
              await sendTelegramMessage(
                botToken,
                fromId,
                `⚠️ Error marcando registro como verified: <code>${err.message}</code>`
              );
            }
          }
          await sendTelegramMessage(
            botToken,
            fromId,
            `✅ <b>Fósil y evidencia aprobados:</b> <code>${episodeId}</code> (pasando registro a <code>verified</code>).\n\nPuedes revisar ahora el borrador del guion o solicitar ajustes:`,
            {
              inline_keyboard: [
                [{ text: '📝 Enviar borrador de guion ahora', callback_data: `PREVIEW_SCRIPT::${episodeId}` }],
              ],
            }
          );
        } else {
          await sendTelegramMessage(
            botToken,
            fromId,
            `🛑 <b>Fósil en pausa documental:</b> Se solicitó más evidencia científica o visual para <code>${episodeId}</code> antes de redactar guion.`
          );
        }
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (parsed.action === 'PREVIEW_SCRIPT') {
        await answerTelegramCallback(botToken, cq.id, `📝 Enviando borrador de guion...`);
        await sendTelegramMessage(
          botToken,
          fromId,
          `📝 <b>Enviando borrador de guion</b> de <code>${episodeId}</code>... Te llegará en unos segundos para aprobar o ajustar.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'send-script-approval.yml', { episode_id: episodeId });
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error enviando guion: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      // Case B2: Script approval / rejection / auto-adjust / manual-edit (pre-production gate)
      if (parsed.action === 'APPROVE_SCRIPT' || parsed.action === 'REJECT_SCRIPT') {
        const scriptOk = parsed.action === 'APPROVE_SCRIPT';
        await answerTelegramCallback(
          botToken,
          cq.id,
          scriptOk ? `✅ Guion aprobado para ${episodeId}.` : `✏️ Elige cómo ajustar el guion (${episodeId}).`
        );
        if (scriptOk && env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'render-episode-video.yml', {
              episode_id: episodeId,
              send_telegram: 'true',
            });
          } catch (err) {
            await sendTelegramMessage(
              botToken,
              fromId,
              `⚠️ Error iniciando render de video 9:16: <code>${err.message}</code>`
            );
          }
        }
        await sendTelegramMessage(
          botToken,
          fromId,
          scriptOk
            ? `✅ <b>Guion aprobado:</b> <code>${episodeId}</code>.\n\n🎬 Renderizando video vertical 9:16 en GitHub Actions... En ~1 minuto recibirás el MP4 aquí mismo para aprobar o desaprobar.`
            : `✏️ <b>Ajuste de guion para <code>${episodeId}</code>:</b>\n\nElige si quieres un <b>ajuste automático</b> (regenerado desde el registro científico) o un <b>ajuste manual</b> (escrito por ti):`,
          scriptOk
            ? null
            : {
                inline_keyboard: [
                  [
                    { text: '🤖 Ajuste automático', callback_data: `AUTO_SCRIPT::${episodeId}` },
                    { text: '✍️ Ajuste manual', callback_data: `MANUAL_SCRIPT_HELP::${episodeId}` },
                  ],
                ],
              }
        );
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (parsed.action === 'AUTO_SCRIPT') {
        await answerTelegramCallback(botToken, cq.id, `🤖 Ajustando guion automáticamente...`);
        await sendTelegramMessage(
          botToken,
          fromId,
          `🤖 <b>Ajuste automático en curso</b> para <code>${episodeId}</code>... Sincronizando datos verificados y reenviando el guion actualizado en unos segundos.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'update-script.yml', {
              episode_id: episodeId,
              mode: 'auto',
              script_text: '',
            });
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error ajustando guion: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (parsed.action === 'MANUAL_SCRIPT_HELP') {
        await answerTelegramCallback(botToken, cq.id, `✍️ Responde con texto o archivo (.pdf / .txt / .md)`);
        await sendTelegramMessage(
          botToken,
          fromId,
          [
            `✍️ <b>Ajuste manual del guion</b> <code>[ep:${episodeId}]</code>`,
            ``,
            `Responde directamente a este mensaje escribiendo el texto del nuevo guion <b>o adjuntando un archivo</b> (<code>.pdf</code>, <code>.txt</code> o <code>.md</code>).`,
            ``,
            `<i>También puedes usar: <code>/editar_guion ${episodeId} | texto...</code> o enviar el PDF/TXT con el comentario <code>/editar_guion ${episodeId}</code>.</i>`,
          ].join('\n'),
          {
            force_reply: true,
            input_field_placeholder: 'Escribe el guion o adjunta un PDF/TXT...',
          }
        );
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      // Case B3: Video QA approval / disapproval (post-render gate)
      if (parsed.action === 'APPROVE_VIDEO' || parsed.action === 'REJECT_VIDEO') {
        const videoOk = parsed.action === 'APPROVE_VIDEO';
        await answerTelegramCallback(
          botToken,
          cq.id,
          videoOk ? `✅ Video aprobado para ${episodeId}.` : `❌ Video desaprobado (${episodeId}).`
        );
        if (videoOk) {
          await sendTelegramMessage(
            botToken,
            fromId,
            `✅ <b>Video aprobado en QA:</b> <code>${episodeId}</code> superó tu revisión.\n\n¿Deseas publicarlo ahora (todos o un canal específico) o dejarlo en el calendario oficial?`,
            {
              inline_keyboard: [
                [{ text: '🚀 Publicar en TODOS los canales', callback_data: `CONFIRM_PUB::all::${episodeId}` }],
                [
                  { text: '🎵 Solo TikTok', callback_data: `CONFIRM_PUB::tiktok::${episodeId}` },
                  { text: '▶️ Solo YouTube', callback_data: `CONFIRM_PUB::youtube_shorts::${episodeId}` },
                ],
                [{ text: '📅 Dejar para el calendario', callback_data: `KEEP_SCHEDULED::${episodeId}` }],
              ],
            }
          );
        } else {
          await sendTelegramMessage(
            botToken,
            fromId,
            `🛑 <b>Video desaprobado:</b> Has rechazado el video de <code>${episodeId}</code>. Queda detenido para corrección y re-render antes de publicar en ningún canal.`
          );
        }
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      // Case B4: Editorial calendar quick actions & guides
      if (parsed.action === 'CAL_EDIT_HELP' || parsed.action === 'CAL_ADD_HELP') {
        const isEdit = parsed.action === 'CAL_EDIT_HELP';
        await answerTelegramCallback(botToken, cq.id, isEdit ? '✏️ Instrucciones de edición' : '➕ Instrucciones para tema manual');
        await sendTelegramMessage(botToken, fromId, isEdit ? EDIT_CALENDAR_HELP : ADD_TOPIC_HELP);
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (['CAL_SHIFT_TUE', 'CAL_SHIFT_FRI', 'CAL_READY', 'CAL_PAUSE'].includes(parsed.action)) {
        const calInputMap = {
          CAL_SHIFT_TUE: { action: 'shift_next_tuesday', episode: episodeId, status: '' },
          CAL_SHIFT_FRI: { action: 'shift_next_friday', episode: episodeId, status: '' },
          CAL_READY: { action: 'update_episode', episode: episodeId, status: 'Listo para entrega ✅' },
          CAL_PAUSE: { action: 'update_episode', episode: episodeId, status: 'En pausa' },
        };
        const calInputs = calInputMap[parsed.action];
        await answerTelegramCallback(botToken, cq.id, `📅 Actualizando episodio ${episodeId}...`);
        await sendTelegramMessage(
          botToken,
          fromId,
          `📅 <b>Actualizando calendario</b> para el episodio <code>${episodeId}</code>... Te confirmaré aquí en unos segundos.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'edit-editorial-calendar.yml', calInputs);
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error actualizando calendario: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ status: decision, episodeId, fromId });
      }

      if (parsed.action === 'ERA') {
        await answerTelegramCallback(botToken, cq.id, `🧭 Cargando era ${parsed.era}...`);
        const geoEntries = await fetchGeologicalCalendar(env).catch(() => []);
        const detail = formatEraDetail(geoEntries, parsed.era);
        await sendTelegramMessage(botToken, fromId, detail.html, detail.replyMarkup);
        return jsonResponse({ status: 'era_view', era: parsed.era, fromId });
      }

      if (parsed.action === 'QUERY') {
        await answerTelegramCallback(botToken, cq.id, `🔍 Consultando repositorio...`);
        const [records, geoEntries] = await Promise.all([
          fetchAllKnowledgeRecords(env).catch(() => []),
          fetchGeologicalCalendar(env).catch(() => []),
        ]);
        const result = answerFromRepositoryData(parsed.query, records, geoEntries);
        await sendTelegramMessage(botToken, fromId, result.html, result.replyMarkup);
        return jsonResponse({ status: 'repo_query', query: parsed.query, found: result.found, fromId });
      }

      if (parsed.action === 'FOSSIL_MENU') {
        await answerTelegramCallback(botToken, cq.id, `🦴 Cargando catálogo...`);
        const records = await fetchAllKnowledgeRecords(env).catch(() => []);
        const fallbackIds = [
          'ep-01-titanoboa-cerrejonensis',
          'ep-02-monquirasaurus-boyacensis',
          'ep-03-ammonoidea',
          'ep-04-formacion-paja',
          'ep-05-pterygotus-cf-bolivianus',
          'ep-06-pterosauria-rosablanca',
          'ep-07-padillasaurus-leivaensis',
          'ep-08-mosasaurios-cretacico-superior',
          'ep-09-purussaurus-neivensis',
          'ep-10-ordovicico-trilobites',
          'ep-11-carbonifero-permico',
          'ep-12-triasico-payande',
          'ep-13-jurasico-colombia',
          'ep-14-eoceno-oligoceno',
          'ep-15-pleistoceno-megafauna',
        ];
        const menu = formatFossilMenu(records.length > 0 ? records : fallbackIds, parsed.filter);
        await sendTelegramMessage(botToken, fromId, menu.html, menu.replyMarkup);
        return jsonResponse({ status: 'fossil_menu_sent', filter: parsed.filter, fromId });
      }

      if (parsed.action === 'CONFIRM_PUB') {
        const ch = parsed.channels || 'all';
        const chText =
          ch === 'tiktok'
            ? 'TikTok'
            : ch === 'youtube_shorts'
            ? 'YouTube Shorts'
            : ch === 'blogger'
            ? 'Blogger'
            : 'TODOS los canales (YouTube, TikTok, Blogger, Facebook e Instagram)';
        await answerTelegramCallback(botToken, cq.id, `⚠️ Confirma la publicación`);
        await sendTelegramMessage(
          botToken,
          fromId,
          `⚠️ <b>Confirmar publicación</b>\n\nVas a publicar <code>${episodeId}</code> en: <b>${chText}</b>.\n\n¿Confirmas el envío ahora?`,
          {
            inline_keyboard: [
              [
                { text: '✅ Sí, publicar ahora', callback_data: `PUB_CH::${ch}::${episodeId}` },
                { text: '❌ Cancelar', callback_data: `CANCEL_PUB::${episodeId}` },
              ],
            ],
          }
        );
        return jsonResponse({ status: 'confirm_pub_sent', channels: ch, episodeId, fromId });
      }

      if (parsed.action === 'CANCEL_PUB') {
        await answerTelegramCallback(botToken, cq.id, `Publicación cancelada.`);
        await sendTelegramMessage(
          botToken,
          fromId,
          `🛑 <b>Publicación cancelada:</b> <code>${episodeId}</code> no se envió a ningún canal.`
        );
        return jsonResponse({ status: 'cancel_pub', episodeId, fromId });
      }

      // Case C: Publish now (instant, per-channel, or approved)
      const isInstant = parsed.action === 'PUBLISH_NOW' || parsed.action === 'PUB_CH';
      const channels = parsed.channels || 'all';
      const channelLabel =
        channels === 'tiktok'
          ? 'solo TikTok'
          : channels === 'youtube_shorts'
          ? 'solo YouTube Shorts'
          : channels === 'blogger'
          ? 'solo Blogger'
          : 'todos los canales';

      await answerTelegramCallback(
        botToken,
        cq.id,
        isInstant ? `🚀 Publicando ${episodeId} (${channelLabel})...` : decision === 'approved' ? `✅ Publicando ${episodeId}...` : `❌ ${episodeId} rechazado.`
      );

      // Send feedback message in chat
      if (decision === 'approved') {
        const headline = isInstant
          ? `🚀 <b>¡Publicación adelantada iniciada (${channelLabel})!</b>\n\nHas decidido publicar <code>${episodeId}</code> de inmediato sin esperar al calendario oficial.`
          : `🚀 <b>Aprobación confirmada:</b> Has autorizado la publicación de <code>${episodeId}</code>.`;
        await sendTelegramMessage(
          botToken,
          fromId,
          `${headline}\n\nIniciando despliegue en GitHub Actions (<code>channels=${channels}</code>)...`
        );
      } else {
        await sendTelegramMessage(
          botToken,
          fromId,
          `🛑 <b>Publicación detenida:</b> Has rechazado la publicación de <code>${episodeId}</code>. No se enviará a ningún canal.`
        );
      }

      // Dispatch GitHub Actions workflow
      if (env.GH_DISPATCH_TOKEN) {
        try {
          await dispatchGitHubPublish(env, {
            episodeId,
            decision,
            messageId: cq.message?.message_id,
            chatId: fromId,
            channels,
          });
        } catch (err) {
          await sendTelegramMessage(
            botToken,
            fromId,
            `⚠️ Error despachando GitHub Actions: <code>${err.message}</code>`
          );
        }
      }

      return jsonResponse({ status: 'dispatched', decision, episodeId, fromId });
    }

    // Case 2a: Incoming document (.pdf, .txt, .md) for script upload
    if (update.message && update.message.document) {
      const msg = update.message;
      const fromId = String(msg.from?.id);
      if (fromId !== allowedChatId) {
        return jsonResponse({ status: 'ignored_unauthorized_user', fromId }, 200);
      }

      const doc = msg.document;
      const fileName = String(doc.file_name || 'guion');
      const mimeType = String(doc.mime_type || '');
      const lowerName = fileName.toLowerCase();
      const isSupported =
        lowerName.endsWith('.pdf') ||
        lowerName.endsWith('.txt') ||
        lowerName.endsWith('.md') ||
        mimeType === 'application/pdf' ||
        mimeType === 'text/plain' ||
        mimeType === 'text/markdown';

      if (!isSupported) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `⚠️ Formato no soportado para guion (<code>${fileName}</code>). Envía un archivo <code>.pdf</code>, <code>.txt</code> o <code>.md</code>, o escribe el texto directamente.`
        );
        return jsonResponse({ status: 'unsupported_document_type', fileName });
      }

      if (doc.file_size && doc.file_size > 10 * 1024 * 1024) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `⚠️ El archivo <code>${fileName}</code> supera el límite de 10 MB.`
        );
        return jsonResponse({ status: 'document_too_large', fileName });
      }

      let targetEpisodeId = '';
      const replyEpMatch = msg.reply_to_message?.text?.match(/\[ep:([a-z0-9-]+)\]/i);
      if (replyEpMatch) {
        targetEpisodeId = replyEpMatch[1];
      } else if (msg.caption) {
        const capMatch = msg.caption
          .trim()
          .match(/^(?:\/(?:editar_guion|ajustar_guion|guion|subir_guion)(?:@\S+)?\s+)?(ep-\d+(?:-[a-z0-9-]+)?|\d{1,2})\b/i);
        if (capMatch) {
          targetEpisodeId = capMatch[1];
        }
      }

      if (!targetEpisodeId) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `📎 Recibí <code>${fileName}</code>, pero necesito saber a qué episodio corresponde.\n\nResponde al botón <b>✍️ Ajuste manual</b> o reenvía el archivo con el comentario:\n<code>/editar_guion 08</code>`
        );
        return jsonResponse({ status: 'document_missing_episode', fileName });
      }

      if (!targetEpisodeId.startsWith('ep-') || !targetEpisodeId.includes('-', 3)) {
        const rec = await fetchKnowledgeRecord(env, targetEpisodeId);
        if (rec?.id) targetEpisodeId = rec.id;
      }

      await sendTelegramMessage(
        botToken,
        fromId,
        `📄 <b>Archivo de guion recibido:</b> <code>${fileName}</code> para <code>${targetEpisodeId}</code>.\nExtrayendo texto, guardando el borrador y reenviando la vista previa en segundos...`
      );

      if (env.GH_DISPATCH_TOKEN) {
        try {
          await dispatchGitHubWorkflow(env, 'update-script.yml', {
            episode_id: targetEpisodeId,
            mode: 'telegram_file',
            script_text: '',
            telegram_file_id: doc.file_id,
            file_name: fileName,
            mime_type: mimeType,
          });
        } catch (err) {
          await sendTelegramMessage(botToken, fromId, `⚠️ Error procesando archivo de guion: <code>${err.message}</code>`);
        }
      }
      return jsonResponse({ status: 'document_script_dispatched', episodeId: targetEpisodeId, fileName });
    }

    // Case 2: Regular incoming text message
    if (update.message && update.message.text) {
      const msg = update.message;
      const fromId = String(msg.from?.id);
      const text = msg.text.trim();

      if (fromId !== allowedChatId) {
        return jsonResponse({ status: 'ignored_unauthorized_user', fromId }, 200);
      }

      if (msg.reply_to_message?.text && !text.startsWith('/')) {
        const replyEpMatch = msg.reply_to_message.text.match(/\[ep:([a-z0-9-]+)\]/i);
        if (replyEpMatch) {
          const targetEpisodeId = replyEpMatch[1];
          await sendTelegramMessage(
            botToken,
            fromId,
            `✍️ <b>Aplicando ajuste manual al guion</b> de <code>${targetEpisodeId}</code>... Guardando y reenviando el borrador actualizado en segundos.`
          );
          if (env.GH_DISPATCH_TOKEN) {
            try {
              await dispatchGitHubWorkflow(env, 'update-script.yml', {
                episode_id: targetEpisodeId,
                mode: 'manual',
                script_text: text,
              });
            } catch (err) {
              await sendTelegramMessage(botToken, fromId, `⚠️ Error aplicando ajuste manual: <code>${err.message}</code>`);
            }
          }
          return jsonResponse({ status: 'manual_script_dispatched', episodeId: targetEpisodeId });
        }
      }

      if (text === '/start' || text === '/help' || text === '/ayuda') {
        await sendTelegramMessage(
          botToken,
          fromId,
          `👋 <b>¡Hola, Jorge!</b>\n\nSoy el bot oficial del flujo de publicación de <b>Colombia Fósil</b>.\n\n• <b>Flujo paso a paso:</b>\n  1️⃣ <b>Vista previa del fósil:</b> /fosil (foto, descripción y características)\n  2️⃣ <b>Guion:</b> aprobar, ajuste automático o ajuste manual (/editar_guion)\n  3️⃣ <b>Video:</b> render 9:16 automático al aprobar guion, para aprobar o desaprobar\n  4️⃣ <b>Publicación:</b> todos los canales o canal específico (/adelantar)\n• <b>Comandos disponibles:</b>\n  /fosil [ep] — Vista previa del fósil hallado\n  /consultar [pregunta] — Consultar solo con datos del repositorio\n  /semana — Episodio destacado de la semana\n  /eras — Explorar por era geológica\n  /progreso — Avance editorial en vivo\n  /adelantar — Publicar ya (todos o por canal)\n  /calendario — Ver y editar el cronograma en vivo\n  /editar_calendario — Cambiar fecha, estado o tema\n  /nuevo_tema — Colocar un tema nuevo manualmente\n  /editar_guion — Ajustar guion (texto o archivo .pdf/.txt/.md)\n\n💬 <i>También puedes escribir cualquier pregunta directamente sin usar comandos y responderé solo con datos del repositorio.</i>`
        );
        return jsonResponse({ status: 'start_sent' });
      }

      const queryCmdMatch = text.match(/^\/(?:consultar|datos|preguntar)(?:@\S+)?(?:\s+([\s\S]+))?$/i);
      if (queryCmdMatch) {
        const question = (queryCmdMatch[1] || '').trim();
        const [records, geoEntries] = question
          ? await Promise.all([
              fetchAllKnowledgeRecords(env).catch(() => []),
              fetchGeologicalCalendar(env).catch(() => []),
            ])
          : [[], []];
        const result = await answerWithGeminiGrounded({
          query: question,
          records,
          geoEntries,
          apiKey: env.GEMINI_API_KEY,
          model: env.GEMINI_MODEL || 'gemini-2.5-flash',
        });
        await sendTelegramMessage(botToken, fromId, result.html, result.replyMarkup);
        return jsonResponse({ status: 'repo_query', query: question, found: result.found });
      }

      const fossilMatch = text.match(/^\/(?:fosil|vista_previa)(?:@\S+)?(?:\s+([a-z0-9-]+))?$/i);
      if (fossilMatch) {
        const arg = fossilMatch[1];
        if (!arg) {
          const records = await fetchAllKnowledgeRecords(env).catch(() => []);
          const fallbackIds = [
            'ep-01-titanoboa-cerrejonensis',
            'ep-02-monquirasaurus-boyacensis',
            'ep-03-ammonoidea',
            'ep-04-formacion-paja',
            'ep-05-pterygotus-cf-bolivianus',
            'ep-06-pterosauria-rosablanca',
            'ep-07-padillasaurus-leivaensis',
            'ep-08-mosasaurios-cretacico-superior',
            'ep-09-purussaurus-neivensis',
            'ep-10-ordovicico-trilobites',
            'ep-11-carbonifero-permico',
            'ep-12-triasico-payande',
            'ep-13-jurasico-colombia',
            'ep-14-eoceno-oligoceno',
            'ep-15-pleistoceno-megafauna',
          ];
          const menu = formatFossilMenu(records.length > 0 ? records : fallbackIds, 'all');
          await sendTelegramMessage(botToken, fromId, menu.html, menu.replyMarkup);
          return jsonResponse({ status: 'fossil_menu_sent' });
        }
        await sendFossilPreviewToChat(botToken, fromId, env, arg);
        return jsonResponse({ status: 'fossil_preview_sent', episodeId: arg });
      }

      if (text === '/progreso') {
        const [geoEntries, mdRows] = await Promise.all([
          fetchGeologicalCalendar(env).catch(() => []),
          fetchLiveCalendarRows(env).catch(() => []),
        ]);
        const html = formatProgressMessage(geoEntries, mdRows);
        await sendTelegramMessage(botToken, fromId, html);
        return jsonResponse({ status: 'progress_sent' });
      }

      if (text === '/adelantar' || text === '/publicar_ya' || text === '/videos') {
        const [geoEntries, mdRows] = await Promise.all([
          fetchGeologicalCalendar(env).catch(() => []),
          fetchLiveCalendarRows(env).catch(() => []),
        ]);
        const payload = formatAdelantarMessage(geoEntries, mdRows);
        await sendTelegramMessage(botToken, fromId, payload.html, payload.replyMarkup);
        return jsonResponse({ status: 'on_demand_menu_sent' });
      }

      if (text === '/semana') {
        const geoEntries = await fetchGeologicalCalendar(env).catch(() => []);
        const payload = formatSemanaMessage(geoEntries);
        await sendTelegramMessage(botToken, fromId, payload.html, payload.replyMarkup);
        return jsonResponse({ status: 'semana_sent' });
      }

      if (text === '/eras') {
        const geoEntries = await fetchGeologicalCalendar(env).catch(() => []);
        const payload = formatErasMenu(geoEntries);
        await sendTelegramMessage(botToken, fromId, payload.html, payload.replyMarkup);
        return jsonResponse({ status: 'eras_menu_sent' });
      }

      if (text === '/calendario' || text === '/status') {
        let rows = [];
        try {
          rows = await fetchLiveCalendarRows(env);
        } catch {
          rows = [];
        }
        const pendingRow = rows.find((r) => /listo|programado|investig|pausa/i.test(r.status)) || rows[3];
        const summaryLines = rows.length > 0
          ? rows.slice(0, 12).map((r) => `• <b>Ep ${r.epNum}</b> (${r.date}): <i>${r.topic}</i> — ${r.status}`)
          : [
              `• <b>Ep 01:</b> <i>Titanoboa cerrejonensis</i> (Aprobado ✅)`,
              `• <b>Ep 02:</b> <i>Monquirasaurus boyacensis</i> (Aprobado ✅)`,
              `• <b>Ep 03:</b> <i>Ammonoidea</i> (Publicado con éxito ✅)`,
              `• <b>Ep 04:</b> <i>Formación Paja</i> · Vie 04 Dic 2026 (Listo para entrega ✅)`,
            ];
        const nextEp = pendingRow?.epNum || '04';
        await sendTelegramMessage(
          botToken,
          fromId,
          `📅 <b>Calendario Editorial — Colombia Fósil</b>\n\n${summaryLines.join('\n')}${rows.length > 12 ? `\n<i>... y ${rows.length - 12} más en docs/CALENDARIO_EDITORIAL.md</i>` : ''}`,
          {
            inline_keyboard: [
              [
                { text: '✏️ Editar episodio', callback_data: 'CAL_EDIT_HELP::all' },
                { text: '➕ Agregar tema manual', callback_data: 'CAL_ADD_HELP::all' },
              ],
              [
                { text: `📅 Mover Ep ${nextEp} → Martes`, callback_data: `CAL_SHIFT_TUE::${nextEp}` },
                { text: `📅 Mover Ep ${nextEp} → Viernes`, callback_data: `CAL_SHIFT_FRI::${nextEp}` },
              ],
              [
                { text: `✅ Ep ${nextEp} Listo`, callback_data: `CAL_READY::${nextEp}` },
                { text: `⏸️ Pausar Ep ${nextEp}`, callback_data: `CAL_PAUSE::${nextEp}` },
              ],
            ],
          }
        );
        return jsonResponse({ status: 'status_sent' });
      }

      if (/^\/(?:editar_guion|ajustar_guion)(?:@\S+)?$/i.test(text)) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `✍️ <b>Ajuste manual de guion</b>\n\nUsa:\n<code>/editar_guion &lt;ep&gt; | &lt;texto del guion&gt;</code>\n\nEjemplo:\n<code>/editar_guion 08 | Escena 1: Hace 90 millones de años...</code>`
        );
        return jsonResponse({ status: 'manual_script_help_sent' });
      }

      const scriptEditCmd = parseScriptEditCommand(text);
      if (scriptEditCmd) {
        let resolvedEpisodeId = scriptEditCmd.episode;
        if (!resolvedEpisodeId.startsWith('ep-') || !resolvedEpisodeId.includes('-', 3)) {
          const rec = await fetchKnowledgeRecord(env, resolvedEpisodeId);
          if (rec?.id) resolvedEpisodeId = rec.id;
        }
        await sendTelegramMessage(
          botToken,
          fromId,
          `✍️ <b>Aplicando ajuste manual al guion</b> de <code>${resolvedEpisodeId}</code>... Guardando y reenviando el borrador actualizado en unos segundos.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'update-script.yml', {
              episode_id: resolvedEpisodeId,
              mode: 'manual',
              script_text: scriptEditCmd.scriptText,
            });
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error aplicando ajuste manual: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ status: 'manual_script_dispatched', episodeId: resolvedEpisodeId });
      }

      if (/^\/(?:editar_calendario|reprogramar)(?:@\S+)?$/i.test(text)) {
        await sendTelegramMessage(botToken, fromId, EDIT_CALENDAR_HELP);
        return jsonResponse({ status: 'calendar_edit_help_sent' });
      }

      if (/^\/(?:nuevo_tema|tema)(?:@\S+)?$/i.test(text)) {
        await sendTelegramMessage(botToken, fromId, ADD_TOPIC_HELP);
        return jsonResponse({ status: 'manual_topic_help_sent' });
      }

      const calEditCmd = parseCalendarEditCommand(text);
      if (calEditCmd) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `📅 <b>Editando calendario:</b> episodio <code>${calEditCmd.episode}</code>... Guardando cambios en GitHub y confirmando aquí en segundos.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'edit-editorial-calendar.yml', calEditCmd);
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error editando calendario: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ ...calEditCmd, calendarStatus: calEditCmd.status, status: 'calendar_edit_dispatched' });
      }

      const manualTopicCmd = parseManualTopicCommand(text);
      if (manualTopicCmd) {
        await sendTelegramMessage(
          botToken,
          fromId,
          `➕ <b>Agregando tema manual:</b> <i>${manualTopicCmd.topic}</i>... Guardando en el calendario y creando registro base en estado <code>pending</code>.`
        );
        if (env.GH_DISPATCH_TOKEN) {
          try {
            await dispatchGitHubWorkflow(env, 'edit-editorial-calendar.yml', manualTopicCmd);
          } catch (err) {
            await sendTelegramMessage(botToken, fromId, `⚠️ Error agregando tema: <code>${err.message}</code>`);
          }
        }
        return jsonResponse({ ...manualTopicCmd, calendarStatus: manualTopicCmd.status, status: 'manual_topic_dispatched' });
      }

      const textCommand = parseTelegramTextCommand(text);
      if (textCommand) {
        const { decision, episodeId } = textCommand;
        if (decision === 'approved') {
          await sendTelegramMessage(
            botToken,
            fromId,
            `🚀 <b>Comando de aprobación recibido:</b> <code>${episodeId}</code>.`
          );
        } else {
          await sendTelegramMessage(
            botToken,
            fromId,
            `🛑 <b>Comando de rechazo recibido:</b> <code>${episodeId}</code>.`
          );
        }

        if (env.GH_DISPATCH_TOKEN) {
          await dispatchGitHubPublish(env, {
            episodeId,
            decision,
            messageId: msg.message_id,
            chatId: fromId,
          });
        }
        return jsonResponse({ status: 'command_processed', decision, episodeId });
      }

      // Grounded repository Q&A for free-text messages (non-slash commands)
      if (!text.startsWith('/')) {
        const [records, geoEntries] = await Promise.all([
          fetchAllKnowledgeRecords(env).catch(() => []),
          fetchGeologicalCalendar(env).catch(() => []),
        ]);
        const result = await answerWithGeminiGrounded({
          query: text,
          records,
          geoEntries,
          apiKey: env.GEMINI_API_KEY,
          model: env.GEMINI_MODEL || 'gemini-2.5-flash',
        });
        await sendTelegramMessage(botToken, fromId, result.html, result.replyMarkup);
        return jsonResponse({ status: 'repo_query', query: text, found: result.found });
      }

      // Default response for unknown slash commands
      await sendTelegramMessage(
        botToken,
        fromId,
        `💡 Comando no reconocido. Usa <code>/consultar &lt;pregunta&gt;</code> para preguntar sobre el repositorio, o <code>/ayuda</code> para ver los comandos.`
      );
      return jsonResponse({ status: 'help_sent' });
    }

    return jsonResponse({ status: 'ignored_update_type' }, 200);
  },
};
