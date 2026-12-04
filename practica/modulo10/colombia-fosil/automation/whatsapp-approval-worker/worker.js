/**
 * Cloudflare Worker: Meta WhatsApp Cloud API approval webhook for Colombia Fósil.
 * Verifies Meta X-Hub-Signature-256 + allowlisted approver phone before dispatching
 * GitHub Actions workflow `.github/workflows/multichannel-publish.yml`.
 */

const GITHUB_API_BASE = 'https://api.github.com';
const META_GRAPH_VERSION = 'v22.0';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

function timingSafeEqualHex(hexA, hexB) {
  if (!hexA || !hexB || hexA.length !== hexB.length) return false;
  let diff = 0;
  for (let i = 0; i < hexA.length; i += 1) {
    diff |= hexA.charCodeAt(i) ^ hexB.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!appSecret) return false;
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) return false;
  const receivedHex = signatureHeader.slice('sha256='.length).toLowerCase();

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(appSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(rawBody));
  const computedHex = [...new Uint8Array(sigBuf)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return timingSafeEqualHex(receivedHex, computedHex);
}

/**
 * Extracts APPROVE/REJECT decision and episode ID from a WhatsApp interactive button
 * or fallback text command (`APROBAR <id>` / `RECHAZAR <id>`).
 */
export function parseApprovalDecision(message) {
  const buttonId = message?.interactive?.button_reply?.id;
  if (typeof buttonId === 'string') {
    const match = buttonId.match(/^(APPROVE|REJECT)::([a-z0-9-]+)$/);
    if (match) {
      return {
        decision: match[1] === 'APPROVE' ? 'approved' : 'rejected',
        episodeId: match[2],
      };
    }
  }

  const textBody = message?.text?.body?.trim();
  if (typeof textBody === 'string') {
    const textMatch = textBody.match(/^(APROBAR|RECHAZAR)\s+([a-z0-9-]+)$/i);
    if (textMatch) {
      return {
        decision: textMatch[1].toUpperCase() === 'APROBAR' ? 'approved' : 'rejected',
        episodeId: textMatch[2].toLowerCase(),
      };
    }
  }
  return null;
}

async function dispatchGitHubPublish(env, { episodeId, decision, messageId, fromPhone }) {
  const ownerRepo = env.GITHUB_REPO || 'jmtechquindio/colombia-fosil';
  const workflowFile = env.GITHUB_WORKFLOW || 'multichannel-publish.yml';
  const url = `${GITHUB_API_BASE}/repos/${ownerRepo}/actions/workflows/${workflowFile}/dispatches`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'colombia-fosil-whatsapp-webhook/1.0',
      'x-github-api-version': '2022-11-28',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      ref: 'main',
      inputs: {
        episode_id: episodeId,
        decision,
        whatsapp_message_id: messageId || '',
        approver_phone: fromPhone,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub dispatch failed (${res.status}): ${errText}`);
  }
}

async function sendWhatsAppAck(env, toPhone, text) {
  if (!env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID) return;
  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.WHATSAPP_TOKEN}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: toPhone,
      type: 'text',
      text: { body: text },
    }),
  });
}

function handleWebhookVerification(url, env) {
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');
  if (mode === 'subscribe' && token && token === env.WHATSAPP_VERIFY_TOKEN && challenge) {
    return new Response(challenge, { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return jsonResponse({ ok: true, service: 'colombia-fosil-whatsapp-webhook' });
    }
    if (url.pathname !== '/webhook') {
      return jsonResponse({ error: 'Not found' }, 404);
    }

    if (request.method === 'GET') {
      return handleWebhookVerification(url, env);
    }
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    const rawBody = await request.text();
    const validSig = await verifyMetaSignature(
      rawBody,
      request.headers.get('x-hub-signature-256'),
      env.META_APP_SECRET
    );
    if (!validSig) {
      return jsonResponse({ error: 'Invalid webhook signature' }, 401);
    }

    const payload = JSON.parse(rawBody);
    const messages =
      payload?.entry?.flatMap((e) =>
        (e.changes || []).flatMap((c) => c.value?.messages || [])
      ) || [];

    const allowedDigits = (env.ALLOWED_APPROVER_PHONE || '').replace(/[^\d]/g, '');
    const results = [];

    for (const msg of messages) {
      const senderDigits = (msg.from || '').replace(/[^\d]/g, '');
      if (!allowedDigits || senderDigits !== allowedDigits) {
        results.push({ id: msg.id, status: 'ignored_unauthorized_sender' });
        continue;
      }

      const parsed = parseApprovalDecision(msg);
      if (!parsed) {
        results.push({ id: msg.id, status: 'ignored_non_command' });
        continue;
      }

      await dispatchGitHubPublish(env, {
        episodeId: parsed.episodeId,
        decision: parsed.decision,
        messageId: msg.id,
        fromPhone: senderDigits,
      });

      const ackText =
        parsed.decision === 'approved'
          ? `Aprobacion recibida para ${parsed.episodeId}. Publicacion multicanal iniciada en GitHub Actions.`
          : `Rechazo recibido para ${parsed.episodeId}. No se publicara en ningun canal.`;
      await sendWhatsAppAck(env, senderDigits, ackText);
      results.push({ id: msg.id, status: 'dispatched', ...parsed });
    }

    return jsonResponse({ ok: true, processed: results });
  },
};
