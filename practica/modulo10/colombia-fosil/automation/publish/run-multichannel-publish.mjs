/**
 * Multichannel publication runner for Colombia Fósil.
 * Enforces editorial verification (`editorialStatus === "verified"`), explicit
 * human approval (`decision === "approved"`), and fail-closed secret checks per channel.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const META_GRAPH = 'https://graph.facebook.com/v22.0';

function parseCliArgs(argv) {
  const out = { dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') out.dryRun = true;
    else if (arg === '--episode' && argv[i + 1]) out.episodeId = argv[++i];
    else if (arg === '--decision' && argv[i + 1]) out.decision = argv[++i];
    else if (arg === '--video-url' && argv[i + 1]) out.videoUrl = argv[++i];
    else if (arg === '--report-path' && argv[i + 1]) out.reportPath = argv[++i];
    else if (arg === '--channels' && argv[i + 1]) out.channels = argv[++i];
  }
  return out;
}

async function fetchJson(url, options = {}) {
  const res = await fetch(url, options);
  const text = await res.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}: ${text.slice(0, 400)}`);
  }
  return parsed;
}

function buildCaption(record, blogUrl) {
  const sources = (record.sources || []).map((s) => `${s.authors?.[0] || s.title} (${s.year}) ${s.url}`).join(' | ');
  const credits = (record.mediaEvidence || [])
    .filter((m) => ['verified_open', 'permission_granted'].includes(m.rightsStatus))
    .map((m) => `${m.creditLine} (${m.license})`)
    .join(', ');
  return [
    `${record.title}`,
    '',
    record.summary,
    '',
    'Nota científica: toda escena animada es una reconstrucción artística; los datos provienen de registros verificados.',
    blogUrl ? `Artículo y fuentes: ${blogUrl}` : '',
    sources ? `Fuentes: ${sources}` : '',
    credits ? `Créditos: ${credits}` : '',
    '#ColombiaFosil #PaleontologiaColombia #CienciaConEvidencia',
  ]
    .filter(Boolean)
    .join('\n');
}

function hasEnv(keys, env) {
  return keys.every((k) => {
    const val = typeof env[k] === 'string' ? env[k].trim() : '';
    return val.length > 0 && val.toUpperCase() !== 'PENDING';
  });
}

async function publishWebDispatch({ record, env, dryRun }) {
  const req = ['WEB_REPO_DISPATCH_TOKEN'];
  if (!hasEnv(req, env)) return { status: 'skipped_missing_secrets', missing: req };
  if (dryRun) return { status: 'dry_run_ready', target: 'jmtechquindio/colombia-fosil-web' };

  await fetchJson('https://api.github.com/repos/jmtechquindio/colombia-fosil-web/dispatches', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.WEB_REPO_DISPATCH_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'colombia-fosil-publisher/1.0',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      event_type: 'colombia-fosil-publish-episode',
      client_payload: { episode_id: record.id, title: record.title },
    }),
  });
  return { status: 'dispatched', target: 'jmtechquindio/colombia-fosil-web' };
}

async function publishFacebookReel({ caption, videoUrl, env, dryRun }) {
  const req = ['FB_PAGE_ID', 'FB_PAGE_ACCESS_TOKEN'];
  if (!hasEnv(req, env)) return { status: 'skipped_missing_secrets', missing: req };
  if (!videoUrl) return { status: 'skipped_missing_video_url' };
  if (dryRun) return { status: 'dry_run_ready', pageId: env.FB_PAGE_ID };

  const startRes = await fetchJson(`${META_GRAPH}/${env.FB_PAGE_ID}/video_reels`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ upload_phase: 'start', access_token: env.FB_PAGE_ACCESS_TOKEN }),
  });

  await fetchJson(startRes.upload_url, {
    method: 'POST',
    headers: {
      authorization: `OAuth ${env.FB_PAGE_ACCESS_TOKEN}`,
      file_url: videoUrl,
    },
  });

  const finishRes = await fetchJson(`${META_GRAPH}/${env.FB_PAGE_ID}/video_reels`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      upload_phase: 'finish',
      video_id: startRes.video_id,
      video_state: 'PUBLISHED',
      description: caption,
      access_token: env.FB_PAGE_ACCESS_TOKEN,
    }),
  });

  return {
    status: finishRes.success ? 'published' : 'pending_processing',
    id: startRes.video_id,
    url: `https://facebook.com/reel/${startRes.video_id}/`,
  };
}

async function publishInstagramReel({ caption, videoUrl, env, dryRun }) {
  const req = ['IG_USER_ID', 'IG_ACCESS_TOKEN'];
  if (!hasEnv(req, env)) return { status: 'skipped_missing_secrets', missing: req };
  if (!videoUrl) return { status: 'skipped_missing_video_url' };
  if (dryRun) return { status: 'dry_run_ready', igUserId: env.IG_USER_ID };

  const container = await fetchJson(`${META_GRAPH}/${env.IG_USER_ID}/media`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      media_type: 'REELS',
      video_url: videoUrl,
      caption,
      share_to_feed: true,
      access_token: env.IG_ACCESS_TOKEN,
    }),
  });

  // Instagram Graph API processes Reels asynchronously; poll until FINISHED before media_publish
  const maxAttempts = Number(env.IG_POLL_MAX_ATTEMPTS || 24);
  const pollMs = Number(env.IG_POLL_INTERVAL_MS || 4000);
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const statusRes = await fetchJson(
      `${META_GRAPH}/${container.id}?fields=status_code,status&access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`
    );
    if (statusRes.status_code === 'FINISHED') break;
    if (statusRes.status_code === 'ERROR' || statusRes.status_code === 'EXPIRED') {
      throw new Error(`Instagram media processing failed (${statusRes.status_code}): ${statusRes.status || 'unknown'}`);
    }
    if (attempt < maxAttempts - 1) {
      await new Promise((r) => setTimeout(r, pollMs));
    }
  }

  const published = await fetchJson(`${META_GRAPH}/${env.IG_USER_ID}/media_publish`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      creation_id: container.id,
      access_token: env.IG_ACCESS_TOKEN,
    }),
  });
  let permalink = '';
  try {
    const info = await fetchJson(
      `${META_GRAPH}/${published.id}?fields=permalink&access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`
    );
    permalink = info.permalink || '';
  } catch {
    // Non-fatal if permalink lookup fails
  }
  return { status: 'published', id: published.id, ...(permalink ? { url: permalink } : {}) };
}

async function publishYouTubeShort({ record, caption, videoUrl, env, dryRun }) {
  const req = ['YT_CLIENT_ID', 'YT_CLIENT_SECRET', 'YT_REFRESH_TOKEN'];
  if (!hasEnv(req, env)) return { status: 'skipped_missing_secrets', missing: req };
  if (!videoUrl) return { status: 'skipped_missing_video_url' };
  if (dryRun) return { status: 'dry_run_ready', title: `${record.title} #Shorts` };

  const tokenData = await fetchJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.YT_CLIENT_ID,
      client_secret: env.YT_CLIENT_SECRET,
      refresh_token: env.YT_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });

  const videoRes = await fetch(videoUrl);
  if (!videoRes.ok) throw new Error(`Unable to fetch videoUrl for YouTube: HTTP ${videoRes.status}`);
  const videoBytes = await videoRes.arrayBuffer();

  const initRes = await fetch(
    'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    {
      method: 'POST',
      headers: {
        authorization: `Bearer ${tokenData.access_token}`,
        'content-type': 'application/json; charset=UTF-8',
        'x-upload-content-length': String(videoBytes.byteLength),
        'x-upload-content-type': 'video/mp4',
      },
      body: JSON.stringify({
        snippet: {
          title: `${record.scientificName || record.title} | Colombia Fósil #Shorts`.slice(0, 100),
          description: caption,
          categoryId: '28',
        },
        status: { privacyStatus: 'public' },
      }),
    }
  );
  if (!initRes.ok) {
    const errText = await initRes.text();
    throw new Error(`YouTube init upload failed: ${initRes.status} ${errText.slice(0, 300)}`);
  }
  const uploadLocation = initRes.headers.get('location');
  const uploaded = await fetchJson(uploadLocation, {
    method: 'PUT',
    headers: { 'content-type': 'video/mp4' },
    body: videoBytes,
  });

  return {
    status: 'published',
    id: uploaded.id,
    url: `https://youtube.com/shorts/${uploaded.id}`,
  };
}

async function refreshTikTokToken(env) {
  const res = await fetchJson('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'cache-control': 'no-cache',
    },
    body: new URLSearchParams({
      client_key: env.TIKTOK_CLIENT_KEY,
      client_secret: env.TIKTOK_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: env.TIKTOK_REFRESH_TOKEN,
    }),
  });
  if (!res?.access_token) {
    throw new Error(`TikTok token refresh failed: ${JSON.stringify(res)}`);
  }
  if (env.TIKTOK_ROTATED_ENV_FILE) {
    const lines = [`TIKTOK_ACCESS_TOKEN=${res.access_token}`];
    if (res.refresh_token) lines.push(`TIKTOK_REFRESH_TOKEN=${res.refresh_token}`);
    await fs.writeFile(env.TIKTOK_ROTATED_ENV_FILE, `${lines.join('\n')}\n`, { mode: 0o600 });
  }
  return res.access_token;
}

async function initTikTokFileUpload({
  accessToken,
  title,
  videoSize,
  chunkSize,
  totalChunkCount,
  privacyLevel,
  inbox = false,
}) {
  const endpoint = inbox
    ? 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/'
    : 'https://open.tiktokapis.com/v2/post/publish/video/init/';
  const payload = {
    source_info: {
      source: 'FILE_UPLOAD',
      video_size: videoSize,
      chunk_size: chunkSize,
      total_chunk_count: totalChunkCount,
    },
  };
  if (!inbox) {
    payload.post_info = {
      title: title.slice(0, 2200),
      privacy_level: privacyLevel,
    };
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${accessToken}`,
      'content-type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = { raw: text };
  }
  return { ok: res.ok, status: res.status, parsed, text };
}

async function publishTikTok({ record, caption, videoUrl, env, dryRun }) {
  const hasRefresh = hasEnv(['TIKTOK_CLIENT_KEY', 'TIKTOK_CLIENT_SECRET', 'TIKTOK_REFRESH_TOKEN'], env);
  const hasAccess = hasEnv(['TIKTOK_ACCESS_TOKEN'], env);
  if (!hasRefresh && !hasAccess) {
    return {
      status: 'skipped_missing_secrets',
      missing: ['TIKTOK_REFRESH_TOKEN (or TIKTOK_ACCESS_TOKEN)'],
    };
  }
  if (!videoUrl) return { status: 'skipped_missing_video_url' };
  if (dryRun) {
    return {
      status: 'dry_run_ready',
      title: record.title,
      authMode: hasRefresh ? 'refresh_token' : 'access_token',
    };
  }

  const accessToken = hasRefresh ? await refreshTikTokToken(env) : env.TIKTOK_ACCESS_TOKEN;

  const videoRes = await fetch(videoUrl);
  if (!videoRes.ok) throw new Error(`Unable to fetch videoUrl for TikTok: HTTP ${videoRes.status}`);
  const videoBytes = Buffer.from(await videoRes.arrayBuffer());
  const videoSize = videoBytes.byteLength;

  // TikTok FILE_UPLOAD requires chunks of 5 MB..64 MB, or a single chunk if <= 64 MB
  const MAX_SINGLE_CHUNK = 64 * 1024 * 1024;
  const CHUNK_SIZE = 10 * 1024 * 1024;
  const totalChunkCount = videoSize <= MAX_SINGLE_CHUNK ? 1 : Math.floor(videoSize / CHUNK_SIZE);
  const nominalChunkSize = videoSize <= MAX_SINGLE_CHUNK ? videoSize : CHUNK_SIZE;

  let privacyLevel = (env.TIKTOK_PRIVACY_LEVEL || 'PUBLIC_TO_EVERYONE').trim();
  let initRes = await initTikTokFileUpload({
    accessToken,
    title: caption,
    videoSize,
    chunkSize: nominalChunkSize,
    totalChunkCount,
    privacyLevel,
  });

  // Unaudited / Draft TikTok apps only allow SELF_ONLY on private accounts;
  // fallback to SELF_ONLY and then to Inbox Draft (`video.upload`) for public creator accounts.
  let uploadMode = 'direct_post';
  let errCode = initRes.parsed?.error?.code || '';
  if (!initRes.ok && privacyLevel !== 'SELF_ONLY' && errCode === 'unaudited_client_can_only_post_to_private_accounts') {
    privacyLevel = 'SELF_ONLY';
    initRes = await initTikTokFileUpload({
      accessToken,
      title: caption,
      videoSize,
      chunkSize: nominalChunkSize,
      totalChunkCount,
      privacyLevel,
    });
    errCode = initRes.parsed?.error?.code || '';
  }

  if (!initRes.ok && errCode === 'unaudited_client_can_only_post_to_private_accounts') {
    uploadMode = 'inbox_draft';
    initRes = await initTikTokFileUpload({
      accessToken,
      title: caption,
      videoSize,
      chunkSize: nominalChunkSize,
      totalChunkCount,
      privacyLevel,
      inbox: true,
    });
  }

  if (!initRes.ok || !initRes.parsed?.data?.upload_url) {
    throw new Error(`HTTP ${initRes.status} from TikTok video/init: ${initRes.text.slice(0, 400)}`);
  }

  const { upload_url: uploadUrl, publish_id: publishId } = initRes.parsed.data;

  for (let i = 0; i < totalChunkCount; i += 1) {
    const start = i * nominalChunkSize;
    const end = i === totalChunkCount - 1 ? videoSize - 1 : (i + 1) * nominalChunkSize - 1;
    const chunk = videoBytes.subarray(start, end + 1);
    const putRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'content-type': 'video/mp4',
        'content-length': String(chunk.byteLength),
        'content-range': `bytes ${start}-${end}/${videoSize}`,
      },
      body: chunk,
    });
    if (!putRes.ok) {
      const putErr = await putRes.text();
      throw new Error(`TikTok chunk ${i + 1}/${totalChunkCount} upload failed (HTTP ${putRes.status}): ${putErr.slice(0, 300)}`);
    }
  }

  return {
    status: 'submitted',
    publish_id: publishId || null,
    mode: uploadMode,
    privacy_level: uploadMode === 'inbox_draft' ? 'INBOX_DRAFT' : privacyLevel,
  };
}

const BLOG_SLUG_MAP = {
  'ep-01-titanoboa-cerrejonensis': 'titanoboa-cerrejonensis-la-guajira-paleoceno',
  'ep-02-monquirasaurus-boyacensis': 'monquirasaurus-boyacensis-villa-de-leyva',
  'ep-03-ammonoidea': 'ammonoidea-ammonites-cretacico-colombia',
  'ep-04-formacion-paja': 'formacion-paja-mar-cretacico-villa-de-leyva',
  'ep-05-pterygotus-cf-bolivianus': 'ep-05-pterygotus-cf-bolivianus',
  'ep-06-pterosauria-rosablanca': 'ep-06-pterosauria-rosablanca',
  'ep-07-padillasaurus-leivaensis': 'ep-07-padillasaurus-leivaensis',
  'ep-09-purussaurus-neivensis': 'ep-09-purussaurus-neivensis',
};

function buildArticleHtmlFromRecord(record, blogUrl, videoUrl) {
  const esc = (s = '') =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const lines = [`<p><strong>${esc(record.summary)}</strong></p>`];
  lines.push('<h2>Ficha técnica verificada</h2><ul>');
  if (record.scientificName) lines.push(`<li><strong>Taxón:</strong> ${esc(record.scientificName)}</li>`);
  if (record.geologicalAge?.stage || record.geologicalAge?.period) {
    lines.push(`<li><strong>Edad geológica:</strong> ${esc(record.geologicalAge.stage || record.geologicalAge.period)}</li>`);
  }
  if (record.stratigraphy?.formation) lines.push(`<li><strong>Formación:</strong> ${esc(record.stratigraphy.formation)}</li>`);
  if (record.locality?.department) {
    lines.push(`<li><strong>Localidad:</strong> ${esc([record.locality.site, record.locality.municipality, record.locality.department].filter(Boolean).join(', '))}</li>`);
  }
  if (record.specimen?.catalogNumber) lines.push(`<li><strong>Ejemplar de referencia:</strong> ${esc(record.specimen.catalogNumber)}</li>`);
  lines.push('</ul>');
  const supportedClaims = (record.claims || []).filter((c) => c.status === 'supported');
  if (supportedClaims.length > 0) {
    lines.push('<h2>Evidencia científica</h2><ul>');
    for (const c of supportedClaims) lines.push(`<li>${esc(c.text)}</li>`);
    lines.push('</ul>');
  }
  if (videoUrl) {
    lines.push(`<h2>Video divulgativo</h2><p>Mira el video del episodio en <a href="${esc(blogUrl)}">${esc(blogUrl)}</a>.</p>`);
  }
  if ((record.sources || []).length > 0) {
    lines.push('<h2>Fuentes primarias y DOI</h2><ul>');
    for (const s of record.sources) lines.push(`<li><a href="${esc(s.url)}">${esc(s.title)} (${esc(s.year)})</a></li>`);
    lines.push('</ul>');
  }
  lines.push(`<hr /><p><em>Artículo original en <a href="${esc(blogUrl)}">COLOMBIA FÓSIL</a>.</em></p>`);
  return lines.join('\n');
}

async function resolveArticleHtml({ record, blogUrl, videoUrl, env }) {
  const baseWeb = (env.COLOMBIA_FOSIL_BLOG_BASE || 'https://jmtechquindio.github.io/colombia-fosil-web').replace(/\/$/, '');
  const slug = BLOG_SLUG_MAP[record.id] || record.id;
  try {
    const res = await fetch(`${baseWeb}/articulos/${slug}.html`);
    if (res.ok) {
      const html = await res.text();
      const match = html.match(/<article>([\s\S]*?)<\/article>/i);
      if (match?.[1]) return match[1].trim();
    }
  } catch {
    // Fallback to record-generated HTML
  }
  return buildArticleHtmlFromRecord(record, blogUrl, videoUrl);
}

async function publishBloggerPost({ record, blogUrl, videoUrl, env, dryRun }) {
  const clientId = env.BLOGGER_CLIENT_ID || env.YT_CLIENT_ID || env.YOUTUBE_CLIENT_ID;
  const clientSecret = env.BLOGGER_CLIENT_SECRET || env.YT_CLIENT_SECRET || env.YOUTUBE_CLIENT_SECRET;
  const refreshToken = env.BLOGGER_REFRESH_TOKEN;
  const blogId = env.BLOGGER_BLOG_ID;
  const missing = [];
  if (!blogId || blogId === 'PENDING') missing.push('BLOGGER_BLOG_ID');
  if (!refreshToken || refreshToken === 'PENDING') missing.push('BLOGGER_REFRESH_TOKEN');
  if (!clientId || clientId === 'PENDING') missing.push('BLOGGER_CLIENT_ID');
  if (!clientSecret || clientSecret === 'PENDING') missing.push('BLOGGER_CLIENT_SECRET');
  if (missing.length > 0) return { status: 'skipped_missing_secrets', missing };
  if (dryRun) return { status: 'dry_run_ready', blogId, title: record.title };

  const tokenData = await fetchJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  const content = await resolveArticleHtml({ record, blogUrl, videoUrl, env });
  const labels = ['Colombia Fósil', 'Paleontología', record.locality?.department, record.geologicalAge?.period].filter(Boolean);
  const posted = await fetchJson(`https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(blogId)}/posts/`, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${tokenData.access_token}`,
      'content-type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({
      kind: 'blogger#post',
      title: record.title,
      content,
      labels,
    }),
  });
  return { status: 'published', id: posted.id, url: posted.url };
}

async function publishMediumPost({ record, blogUrl, videoUrl, env, dryRun }) {
  const req = ['MEDIUM_INTEGRATION_TOKEN'];
  if (!hasEnv(req, env)) return { status: 'skipped_missing_secrets', missing: req };
  if (dryRun) return { status: 'dry_run_ready', title: record.title, canonicalUrl: blogUrl };

  const me = await fetchJson('https://api.medium.com/v1/me', {
    headers: {
      authorization: `Bearer ${env.MEDIUM_INTEGRATION_TOKEN}`,
      accept: 'application/json',
    },
  });
  const authorId = env.MEDIUM_AUTHOR_ID || me?.data?.id;
  if (!authorId) throw new Error('Unable to resolve Medium authorId from /v1/me');

  const content = await resolveArticleHtml({ record, blogUrl, videoUrl, env });
  const tags = ['Paleontologia', 'Colombia', 'Fosiles', 'Ciencia', record.locality?.department].filter(Boolean).slice(0, 5);
  const posted = await fetchJson(`https://api.medium.com/v1/users/${encodeURIComponent(authorId)}/posts`, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.MEDIUM_INTEGRATION_TOKEN}`,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      title: record.title,
      contentFormat: 'html',
      content,
      canonicalUrl: blogUrl,
      tags,
      publishStatus: 'public',
    }),
  });
  return { status: 'published', id: posted?.data?.id, url: posted?.data?.url };
}

const CHANNEL_HANDLERS = [
  ['web', publishWebDispatch],
  ['blogger', publishBloggerPost],
  ['medium', publishMediumPost],
  ['facebook', publishFacebookReel],
  ['instagram', publishInstagramReel],
  ['youtube_shorts', publishYouTubeShort],
  ['tiktok', publishTikTok],
];

export async function runPublish({
  episodeId,
  decision,
  videoUrl = '',
  dryRun = false,
  channelsFilter = '',
  repoRoot = process.cwd(),
  env = process.env,
}) {
  if (!episodeId) throw new Error('Missing --episode <episode_id>');
  if (decision !== 'approved') {
    return {
      episodeId,
      decision: decision || 'missing',
      halted: true,
      reason: 'Publication halted: explicit human approval (decision=approved) was not granted.',
      channels: {},
    };
  }

  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  const record = JSON.parse(await fs.readFile(recordPath, 'utf8'));
  if (record.editorialStatus !== 'verified') {
    throw new Error(
      `Scientific gate blocked ${episodeId}: editorialStatus is '${record.editorialStatus}' (requires 'verified').`
    );
  }

  const blogUrl = env.COLOMBIA_FOSIL_BLOG_BASE
    ? `${env.COLOMBIA_FOSIL_BLOG_BASE.replace(/\/$/, '')}/blog/${episodeId}`
    : `https://jmtechquindio.github.io/colombia-fosil-web/blog/${episodeId}`;
  const caption = buildCaption(record, blogUrl);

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
  const baseWeb = (env.COLOMBIA_FOSIL_BLOG_BASE || 'https://jmtechquindio.github.io/colombia-fosil-web').replace(/\/$/, '');
  const epPart = VIDEO_FILENAME_MAP[episodeId] || episodeId.replace(/^ep-(\d+)-([a-z0-9]+).*/, 'ep$1_$2_vertical_9x16.mp4');
  const resolvedVideoUrl = videoUrl && videoUrl.trim().length > 0
    ? videoUrl.trim()
    : `${baseWeb}/assets/video/${epPart}`;

  const rawFilter = (channelsFilter || env.TARGET_CHANNELS || 'all').trim().toLowerCase();
  const allowedChannels = rawFilter && rawFilter !== 'all'
    ? new Set(rawFilter.split(',').map((s) => s.trim()).filter(Boolean))
    : null;

  const channels = {};
  for (const [name, handler] of CHANNEL_HANDLERS) {
    if (allowedChannels && !allowedChannels.has(name)) {
      continue;
    }
    try {
      channels[name] = await handler({ record, caption, videoUrl: resolvedVideoUrl, env, dryRun });
    } catch (err) {
      channels[name] = { status: 'error', message: err.message };
    }
  }

  return {
    episodeId,
    decision,
    dryRun,
    verifiedAt: new Date().toISOString(),
    channels,
  };
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('run-multichannel-publish.mjs')) {
  const args = parseCliArgs(process.argv.slice(2));
  const env = process.env;
  const result = await runPublish({
    episodeId: args.episodeId || env.EPISODE_ID,
    decision: args.decision || env.APPROVAL_DECISION,
    videoUrl: args.videoUrl || env.VIDEO_URL || '',
    dryRun: args.dryRun || env.DRY_RUN === 'true',
    channelsFilter: args.channels || env.TARGET_CHANNELS || 'all',
    env,
  });

  const outJson = JSON.stringify(result, null, 2);
  if (args.reportPath) {
    await fs.writeFile(args.reportPath, outJson, 'utf8');
  }

  // Telegram notification to approver: Success report or Error alert
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID && !result.dryRun) {
    try {
      const channelEntries = Object.entries(result.channels || {});
      const hasErrors = channelEntries.some(([, val]) => val.status === 'error');
      const isApproved = result.decision === 'approved';

      const channelStatusFormat = (name, val) => {
        const labels = {
          web: '🌐 Blog Web Oficial',
          youtube_shorts: '▶️ YouTube Shorts',
          tiktok: '🎵 TikTok',
          facebook: '📘 Facebook Reel',
          instagram: '📸 Instagram Reel',
          blogger: '📝 Blogger',
        };
        const title = labels[name] || name;
        if (val.status === 'published' || val.status === 'dispatched' || val.status === 'submitted') {
          return `• <b>${title}:</b> ✅ Publicado${val.url ? ` (<a href="${val.url}">Ver enlace</a>)` : ''}`;
        }
        if (val.status === 'skipped_missing_secrets') {
          return `• <b>${title}:</b> ⏸️ En pausa (credenciales de API no configuradas)`;
        }
        if (val.status === 'skipped_missing_video_url') {
          return `• <b>${title}:</b> ⚠️ Omitido (video no disponible)`;
        }
        if (val.status === 'error') {
          return `• <b>${title}:</b> ❌ Error: <code>${val.message}</code>`;
        }
        return `• <b>${title}:</b> ${val.status}`;
      };

      let headline = '';
      if (!isApproved) {
        headline = `🛑 <b>PUBLICACIÓN CANCELADA · Colombia Fósil</b>\n\nHas rechazado la publicación del episodio <code>${result.episodeId}</code>. No se difundió en ningún canal.`;
      } else if (hasErrors) {
        headline = `⚠️ <b>AVISO DE PUBLICACIÓN CON ERRORES · Colombia Fósil</b>\n\nSe procesó el episodio <code>${result.episodeId}</code>, pero algunos canales presentaron incidencias técnicas.`;
      } else {
        headline = `🎉 <b>¡PUBLICACIÓN COMPLETADA CON ÉXITO! · Colombia Fósil</b>\n\nEl episodio <code>${result.episodeId}</code> ya se encuentra disponible para el público.`;
      }

      const blogLink = env.COLOMBIA_FOSIL_BLOG_BASE
        ? `${env.COLOMBIA_FOSIL_BLOG_BASE.replace(/\/$/, '')}/blog/${result.episodeId}`
        : `https://jmtechquindio.github.io/colombia-fosil-web/blog/${result.episodeId}`;

      const channelSummary = channelEntries.length > 0
        ? channelEntries.map(([ch, val]) => channelStatusFormat(ch, val)).join('\n')
        : '• Ningún canal ejecutado.';

      const tgMsg = [
        headline,
        ``,
        `📖 <b>Artículo en Blog Web:</b>`,
        `<a href="${blogLink}">${blogLink}</a>`,
        ``,
        `📊 <b>Estado por canal de difusión:</b>`,
        channelSummary,
        ``,
        hasErrors
          ? `⚠️ <i>Nota:</i> Revisa los canales marcados con ❌. Los canales exitosos ya están al aire.`
          : `✨ <i>Todo en orden. Gracias por tu supervisión editorial.</i>`,
      ].join('\n');

      await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: tgMsg,
          parse_mode: 'HTML',
          disable_web_page_preview: false,
        }),
      });
    } catch (tgErr) {
      console.warn('Telegram audit feedback notice:', tgErr.message);
    }
  }

  console.log(outJson);
}
