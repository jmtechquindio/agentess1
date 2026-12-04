import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import worker from '../whatsapp-approval-worker/worker.js';
import { runPublish } from '../publish/run-multichannel-publish.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');

test('WhatsApp webhook verifies subscribe challenge only with matching token', async () => {
  const env = { WHATSAPP_VERIFY_TOKEN: 'verify-secret-123' };
  const okRes = await worker.fetch(
    new Request('https://example.workers.dev/webhook?hub.mode=subscribe&hub.verify_token=verify-secret-123&hub.challenge=999888'),
    env
  );
  assert.equal(okRes.status, 200);
  assert.equal(await okRes.text(), '999888');

  const badRes = await worker.fetch(
    new Request('https://example.workers.dev/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=999888'),
    env
  );
  assert.equal(badRes.status, 403);
});

test('WhatsApp webhook enforces HMAC signature and allowlisted phone before GitHub dispatch', async () => {
  const appSecret = 'meta-app-secret-xyz';
  const env = {
    META_APP_SECRET: appSecret,
    ALLOWED_APPROVER_PHONE: '+57 300 123 4567',
    GH_DISPATCH_TOKEN: 'ghp_test',
    WHATSAPP_TOKEN: 'wa_test',
    WHATSAPP_PHONE_NUMBER_ID: '123456',
  };

  const payload = JSON.stringify({
    entry: [{
      changes: [{
        value: {
          messages: [
            { id: 'wamid.unauthorized', from: '573999999999', interactive: { button_reply: { id: 'APPROVE::ep-01-titanoboa-cerrejonensis' } } },
            { id: 'wamid.approved', from: '573001234567', interactive: { button_reply: { id: 'APPROVE::ep-01-titanoboa-cerrejonensis' } } },
          ],
        },
      }],
    }],
  });

  const unauth = await worker.fetch(
    new Request('https://example.workers.dev/webhook', {
      method: 'POST',
      headers: { 'x-hub-signature-256': 'sha256=' + '0'.repeat(64) },
      body: payload,
    }),
    env
  );
  assert.equal(unauth.status, 401);

  const validSig = 'sha256=' + crypto.createHmac('sha256', appSecret).update(payload).digest('hex');
  const calls = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: init?.body ? JSON.parse(init.body) : null });
    return new Response(null, { status: 204 });
  };
  try {
    const ok = await worker.fetch(
      new Request('https://example.workers.dev/webhook', {
        method: 'POST',
        headers: { 'x-hub-signature-256': validSig },
        body: payload,
      }),
      env
    );
    assert.equal(ok.status, 200);
    const out = await ok.json();
    assert.equal(out.processed[0].status, 'ignored_unauthorized_sender');
    assert.equal(out.processed[1].status, 'dispatched');
    assert.equal(out.processed[1].decision, 'approved');
    assert.equal(out.processed[1].episodeId, 'ep-01-titanoboa-cerrejonensis');
    assert.equal(calls.length, 2);
    assert.match(calls[0].url, /\/actions\/workflows\/multichannel-publish\.yml\/dispatches$/);
    assert.equal(calls[0].body.inputs.decision, 'approved');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Multichannel publisher enforces rejected halt, verified record gate, and secret checks', async () => {
  const rejected = await runPublish({
    episodeId: 'ep-01-titanoboa-cerrejonensis',
    decision: 'rejected',
    repoRoot,
    env: {},
  });
  assert.equal(rejected.halted, true);
  assert.deepEqual(rejected.channels, {});

  const os = await import('node:os');
  const fs = await import('node:fs/promises');
  const tmpGate = await fs.mkdtemp(path.join(os.tmpdir(), 'cf-gate-'));
  try {
    await fs.mkdir(path.join(tmpGate, 'docs', 'registros'), { recursive: true });
    await fs.writeFile(
      path.join(tmpGate, 'docs', 'registros', 'ep-99-pending-test.json'),
      JSON.stringify({ id: 'ep-99-pending-test', title: 'Test', editorialStatus: 'in_review' }),
      'utf8'
    );
    await assert.rejects(
      () => runPublish({ episodeId: 'ep-99-pending-test', decision: 'approved', repoRoot: tmpGate, dryRun: true, env: {} }),
      /editorialStatus is 'in_review'/
    );
  } finally {
    await fs.rm(tmpGate, { recursive: true, force: true });
  }

  const tiktokOnly = await runPublish({
    episodeId: 'ep-07-padillasaurus-leivaensis',
    decision: 'approved',
    videoUrl: 'https://example.com/ep07.mp4',
    channelsFilter: 'tiktok',
    repoRoot,
    dryRun: true,
    env: { TIKTOK_REFRESH_TOKEN: 'rt', TIKTOK_CLIENT_KEY: 'ck', TIKTOK_CLIENT_SECRET: 'cs' },
  });
  assert.deepEqual(Object.keys(tiktokOnly.channels), ['tiktok']);
  assert.equal(tiktokOnly.channels.tiktok.status, 'dry_run_ready');

  const missingSecrets = await runPublish({
    episodeId: 'ep-01-titanoboa-cerrejonensis',
    decision: 'approved',
    videoUrl: 'https://example.com/ep01.mp4',
    repoRoot,
    dryRun: true,
    env: {},
  });
  for (const ch of ['web', 'blogger', 'medium', 'facebook', 'instagram', 'youtube_shorts', 'tiktok']) {
    assert.equal(missingSecrets.channels[ch].status, 'skipped_missing_secrets');
  }

  const ready = await runPublish({
    episodeId: 'ep-01-titanoboa-cerrejonensis',
    decision: 'approved',
    videoUrl: 'https://example.com/ep01.mp4',
    repoRoot,
    dryRun: true,
    env: {
      COLOMBIA_FOSIL_BLOG_BASE: 'https://jmtechquindio.github.io/colombia-fosil-web',
      WEB_REPO_DISPATCH_TOKEN: 't',
      FB_PAGE_ID: '1429868206882110',
      FB_PAGE_ACCESS_TOKEN: 't',
      IG_USER_ID: 'ig1',
      IG_ACCESS_TOKEN: 't',
      YT_CLIENT_ID: 'c',
      YT_CLIENT_SECRET: 's',
      YT_REFRESH_TOKEN: 'r',
      TIKTOK_ACCESS_TOKEN: 't',
      BLOGGER_BLOG_ID: 'b1',
      BLOGGER_REFRESH_TOKEN: 'br',
      MEDIUM_INTEGRATION_TOKEN: 'mt',
    },
  });
  for (const ch of ['web', 'blogger', 'medium', 'facebook', 'instagram', 'youtube_shorts', 'tiktok']) {
    assert.equal(ready.channels[ch].status, 'dry_run_ready');
  }
});

test('TikTok publisher supports refresh_token OAuth, FILE_UPLOAD, and SELF_ONLY fallback', async () => {
  const readyRefresh = await runPublish({
    episodeId: 'ep-01-titanoboa-cerrejonensis',
    decision: 'approved',
    videoUrl: 'https://example.com/ep01.mp4',
    repoRoot,
    dryRun: true,
    env: {
      TIKTOK_CLIENT_KEY: 'ck',
      TIKTOK_CLIENT_SECRET: 'cs',
      TIKTOK_REFRESH_TOKEN: 'rt',
    },
  });
  assert.equal(readyRefresh.channels.tiktok.status, 'dry_run_ready');
  assert.equal(readyRefresh.channels.tiktok.authMode, 'refresh_token');

  const calls = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method || 'GET', body: init.body });
    if (String(url).includes('/v2/oauth/token/')) {
      return new Response(JSON.stringify({ access_token: 'tt_acc_1', refresh_token: 'tt_ref_2' }), { status: 200 });
    }
    if (String(url) === 'https://example.com/ep01.mp4') {
      return new Response(new Uint8Array([1, 2, 3, 4]), { status: 200 });
    }
    if (String(url).includes('/v2/post/publish/video/init/')) {
      const payload = JSON.parse(init.body);
      if (payload.post_info.privacy_level === 'PUBLIC_TO_EVERYONE') {
        return new Response(JSON.stringify({ error: { code: 'unaudited_client_can_only_post_to_private_accounts' } }), { status: 403 });
      }
      return new Response(JSON.stringify({ data: { publish_id: 'pub_123', upload_url: 'https://upload.tiktok.test/put' } }), { status: 200 });
    }
    if (String(url) === 'https://upload.tiktok.test/put') {
      return new Response('', { status: 201 });
    }
    return new Response('{}', { status: 404 });
  };

  try {
    const out = await runPublish({
      episodeId: 'ep-01-titanoboa-cerrejonensis',
      decision: 'approved',
      videoUrl: 'https://example.com/ep01.mp4',
      repoRoot,
      dryRun: false,
      env: {
        TIKTOK_CLIENT_KEY: 'ck',
        TIKTOK_CLIENT_SECRET: 'cs',
        TIKTOK_REFRESH_TOKEN: 'rt',
      },
    });
    assert.equal(out.channels.tiktok.status, 'submitted');
    assert.equal(out.channels.tiktok.publish_id, 'pub_123');
    assert.equal(out.channels.tiktok.privacy_level, 'SELF_ONLY');
    assert.equal(calls.some((c) => c.method === 'PUT' && c.url === 'https://upload.tiktok.test/put'), true);
  } finally {
    globalThis.fetch = origFetch;
  }
});
