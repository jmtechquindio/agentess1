import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { resolveMediaPhotoUrl } from '../telegram-approval-worker/fossil-preview.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key.startsWith('--')) {
      const name = key.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[name] = true;
      } else {
        args[name] = next;
        i += 1;
      }
    }
  }
  return args;
}

function sanitizeDrawtext(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/:/g, '\\:')
    .replace(/'/g, "\\'")
    .replace(/%/g, '\\%')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function wrapText(text, maxChars = 34, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines.join(' / ');
}

export function resolveProvenanceLabel(media) {
  const role = String(media?.role || media?.kind || '').toLowerCase();
  if (
    role.includes('artistic') ||
    role.includes('reconstruction') ||
    role.includes('contextual') ||
    role.includes('ilustracion')
  ) {
    return 'RECONSTRUCCION ARTISTICA';
  }
  return 'FOTOGRAFIA VERIFICADA';
}

export function extractNarrationSegments(pkgMarkdown, record = {}) {
  const segments = [];
  if (pkgMarkdown) {
    for (const line of pkgMarkdown.split(/\r?\n/)) {
      const m = line.match(/[-*]\s*\*\*Voz en off:\*\*\s*(.+)$/i);
      if (m) {
        const cleaned = m[1]
          .replace(/[*_`]/g, '')
          .replace(/^["'«“]+|["'»”]+$/g, '')
          .trim();
        if (cleaned) segments.push(cleaned);
      }
    }
  }

  if (segments.length === 0) {
    if (record.summary) segments.push(String(record.summary).trim());
    if (Array.isArray(record.claims) && record.claims[0]?.text) {
      segments.push(String(record.claims[0].text).trim());
    }
    if (segments.length === 0) {
      segments.push(`${record.title || record.id || 'Colombia Fósil'}. Registro paleontológico verificado de Colombia.`);
    }
  }
  return segments;
}

function formatSrtTime(seconds) {
  const msTotal = Math.max(0, Math.round(seconds * 1000));
  const hrs = Math.floor(msTotal / 3600000);
  const mins = Math.floor((msTotal % 3600000) / 60000);
  const secs = Math.floor((msTotal % 60000) / 1000);
  const ms = msTotal % 1000;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

export function buildFallbackSrt(segments, totalDurationSeconds) {
  const list = segments.length > 0 ? segments : ['Colombia Fósil'];
  const totalWords = list.reduce((acc, s) => acc + Math.max(1, s.split(/\s+/).length), 0);
  let cursor = 0;
  const blocks = [];
  for (let i = 0; i < list.length; i += 1) {
    const words = Math.max(1, list[i].split(/\s+/).length);
    const dur = (words / totalWords) * totalDurationSeconds;
    const start = cursor;
    const end = i === list.length - 1 ? totalDurationSeconds : cursor + dur;
    cursor = end;
    blocks.push(`${i + 1}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${list[i]}\n`);
  }
  return blocks.join('\n');
}

function probeAudioDuration(audioPath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', audioPath],
    { encoding: 'utf8' }
  ).trim();
  const parsed = Number.parseFloat(out);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

async function downloadImage(url, destPath) {
  const res = await fetch(url, {
    headers: {
      'user-agent': 'ColombiaFosilBot/1.0 (https://github.com/jmtechquindio/colombia-fosil)',
    },
    redirect: 'follow',
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) {
    throw new Error(`Unexpected content-type ${contentType} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return destPath;
}

function buildSlideFilter({ width, height, durationSeconds, provenanceLabel, titleLine, taxonLine, geoLine }) {
  const isVertical = height > width;
  const frames = Math.max(30, Math.round(durationSeconds * 30));
  const topBoxH = isVertical ? 260 : 165;
  const botBoxY = isVertical ? 1560 : 870;
  const botBoxH = height - botBoxY;

  const drawFilters = [
    `drawbox=x=0:y=0:w=${width}:h=${topBoxH}:color=black@0.68:t=fill`,
    `drawbox=x=0:y=${botBoxY}:w=${width}:h=${botBoxH}:color=black@0.72:t=fill`,
    `drawtext=text='COLOMBIA FOSIL':fontcolor=#FBBF24:fontsize=${isVertical ? 36 : 30}:x=(w-text_w)/2:y=${isVertical ? 45 : 22}`,
    `drawtext=text='${titleLine}':fontcolor=white:fontsize=${isVertical ? 40 : 34}:x=(w-text_w)/2:y=${isVertical ? 102 : 64}`,
    taxonLine
      ? `drawtext=text='${taxonLine}':fontcolor=#A7F3D0:fontsize=${isVertical ? 30 : 26}:x=(w-text_w)/2:y=${isVertical ? 170 : 112}`
      : null,
    `drawtext=text='${sanitizeDrawtext(provenanceLabel)}':fontcolor=#FDE68A:fontsize=${isVertical ? 28 : 24}:x=(w-text_w)/2:y=${botBoxY + (isVertical ? 32 : 20)}`,
    geoLine
      ? `drawtext=text='${geoLine}':fontcolor=white:fontsize=${isVertical ? 26 : 22}:x=(w-text_w)/2:y=${botBoxY + (isVertical ? 88 : 58)}`
      : null,
    `drawtext=text='Fuente cientifica verificada - Colombia Fosil':fontcolor=#CBD5E1:fontsize=${isVertical ? 22 : 18}:x=(w-text_w)/2:y=${botBoxY + (isVertical ? 142 : 98)}`,
  ]
    .filter(Boolean)
    .join(',');

  // Gentle Ken Burns zoompan over scaled/cropped canvas
  return `scale=${width * 2}:${height * 2}:force_original_aspect_ratio=increase,crop=${width * 2}:${height * 2},zoompan=z='min(zoom+0.0005,1.08)':d=${frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${width}x${height}:fps=30,setsar=1,${drawFilters}`;
}

export async function renderEpisodeVideo({
  episodeId,
  repoRoot = process.cwd(),
  outDir = path.join(repoRoot, 'output'),
  audioPath = null,
  srtPath = null,
  formats = ['9:16', '16:9'],
  durationSeconds = 12,
}) {
  const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
  if (!fs.existsSync(recordPath)) {
    throw new Error(`Knowledge record not found: ${recordPath}`);
  }

  const record = JSON.parse(fs.readFileSync(recordPath, 'utf8'));
  const pkgPath = path.join(repoRoot, 'docs', 'paquetes', `pkg-${episodeId}.md`);
  const pkgMarkdown = fs.existsSync(pkgPath) ? fs.readFileSync(pkgPath, 'utf8') : '';
  const narrationSegments = extractNarrationSegments(pkgMarkdown, record);

  fs.mkdirSync(outDir, { recursive: true });
  const tempDir = fs.mkdtempSync(path.join(outDir, 'render-'));

  const slides = [];
  const mediaList = Array.isArray(record.mediaEvidence) ? record.mediaEvidence : [];
  for (let i = 0; i < mediaList.length; i += 1) {
    const media = mediaList[i];
    const url = resolveMediaPhotoUrl(media);
    if (!url) continue;
    try {
      const ext = url.toLowerCase().includes('.png') ? '.png' : '.jpg';
      const candidatePath = path.join(tempDir, `slide-${i}${ext}`);
      await downloadImage(url, candidatePath);
      slides.push({
        imagePath: candidatePath,
        provenanceLabel: resolveProvenanceLabel(media),
      });
    } catch (err) {
      console.warn(`Could not fetch media ${url}: ${err.message}`);
    }
  }

  if (slides.length === 0) {
    slides.push({ imagePath: null, provenanceLabel: 'FOTOGRAFIA VERIFICADA' });
  }

  const hasAudio = audioPath && fs.existsSync(audioPath);
  const totalDuration = hasAudio
    ? (probeAudioDuration(audioPath) || durationSeconds) + 0.5
    : Math.max(durationSeconds, narrationSegments.length * 4);

  let effectiveSrtPath = srtPath && fs.existsSync(srtPath) ? srtPath : null;
  if (!effectiveSrtPath) {
    effectiveSrtPath = path.join(tempDir, 'auto-subtitles.srt');
    fs.writeFileSync(effectiveSrtPath, buildFallbackSrt(narrationSegments, totalDuration), 'utf8');
  }

  const titleLine = sanitizeDrawtext(wrapText(record.title || episodeId, 34, 2));
  const taxonLine = sanitizeDrawtext(record.scientificName || record.taxon || '');
  const ageStr = record.geologicalAge
    ? `${record.geologicalAge.olderMa ?? ''}–${record.geologicalAge.youngerMa ?? ''} Ma`
    : record.ageMa
    ? `${record.ageMa} Ma`
    : '';
  const geoLine = sanitizeDrawtext(
    [
      record.geologicalAge?.period || record.period,
      ageStr,
      record.locality?.department || record.locality?.site || (typeof record.locality === 'string' ? record.locality : ''),
    ]
      .filter(Boolean)
      .join(' | ')
  );

  const perSlideDuration = totalDuration / slides.length;
  const outputs = {};

  for (const fmt of formats) {
    const isVertical = fmt === '9:16';
    const width = isVertical ? 1080 : 1920;
    const height = isVertical ? 1920 : 1080;
    const tag = isVertical ? '9x16' : '16x9';
    const outputPath = path.join(outDir, `${episodeId}-${tag}.mp4`);

    const ffmpegArgs = ['-y'];
    for (const s of slides) {
      if (s.imagePath) {
        ffmpegArgs.push('-loop', '1', '-t', perSlideDuration.toFixed(2), '-i', s.imagePath);
      } else {
        ffmpegArgs.push('-f', 'lavfi', '-i', `color=c=#0f172a:s=${width}x${height}:d=${perSlideDuration.toFixed(2)}`);
      }
    }

    if (hasAudio) {
      ffmpegArgs.push('-i', audioPath);
    } else {
      ffmpegArgs.push('-f', 'lavfi', '-t', totalDuration.toFixed(2), '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100');
    }

    const filterParts = slides.map((s, idx) => {
      const chain = buildSlideFilter({
        width,
        height,
        durationSeconds: perSlideDuration,
        provenanceLabel: s.provenanceLabel,
        titleLine,
        taxonLine,
        geoLine,
      });
      return `[${idx}:v]${chain}[v${idx}]`;
    });

    const concatInputs = slides.map((_, idx) => `[v${idx}]`).join('');
    const srtEscaped = effectiveSrtPath.replace(/\\/g, '/').replace(/:/g, '\\:');
    const marginV = isVertical ? 390 : 150;
    const fontSize = isVertical ? 14 : 18;

    filterParts.push(`${concatInputs}concat=n=${slides.length}:v=1:a=0[vcat]`);
    filterParts.push(
      `[vcat]subtitles='${srtEscaped}':force_style='FontName=DejaVu Sans,FontSize=${fontSize},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BackColour=&H80000000,BorderStyle=3,Outline=1,MarginV=${marginV},Alignment=2'[vout]`
    );

    const audioInputIdx = slides.length;
    ffmpegArgs.push(
      '-filter_complex',
      filterParts.join(';'),
      '-map',
      '[vout]',
      '-map',
      `${audioInputIdx}:a`,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-r',
      '30',
      '-c:a',
      'aac',
      '-shortest',
      '-movflags',
      '+faststart',
      outputPath
    );

    execFileSync('ffmpeg', ffmpegArgs, { stdio: 'inherit' });
    outputs[fmt] = outputPath;
  }

  fs.rmSync(tempDir, { recursive: true, force: true });

  return {
    episodeId,
    outputPath: outputs['9:16'] || Object.values(outputs)[0],
    outputs,
    slidesCount: slides.length,
    provenanceLabels: slides.map((s) => s.provenanceLabel),
    narrationSegments,
  };
}

async function sendVideoForApproval({ episodeId, outputPath, provenanceLabels, botToken, chatId }) {
  const bytes = fs.readFileSync(outputPath);
  const form = new FormData();
  form.append('chat_id', String(chatId));
  form.append('video', new Blob([bytes], { type: 'video/mp4' }), path.basename(outputPath));
  form.append(
    'caption',
    [
      `🎬 <b>Video vertical 9:16 listo para revisión</b>`,
      `🆔 <code>${episodeId}</code>`,
      `🎙️ Audio: Voz en off neural en español + subtítulos`,
      `🏷️ Etiquetas visuales: <code>${[...new Set(provenanceLabels)].join(' · ')}</code>`,
      ``,
      `Aprueba o desaprueba este video antes de pasar a publicación:`,
    ].join('\n')
  );
  form.append('parse_mode', 'HTML');
  form.append(
    'reply_markup',
    JSON.stringify({
      inline_keyboard: [
        [
          { text: '✅ Aprobar video para publicación', callback_data: `APPROVE_VIDEO::${episodeId}` },
        ],
        [
          { text: '❌ Desaprobar video', callback_data: `REJECT_VIDEO::${episodeId}` },
        ],
      ],
    })
  );

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendVideo`, {
    method: 'POST',
    body: form,
  });
  const payload = await res.json();
  if (!res.ok || !payload.ok) {
    throw new Error(`Telegram sendVideo failed: ${JSON.stringify(payload)}`);
  }
  return payload;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv);
  const episodeId = args.episode || process.env.EPISODE_ID;
  if (!episodeId) {
    console.error('Missing --episode <episode_id> or EPISODE_ID');
    process.exit(1);
  }

  if (args['print-narration']) {
    const repoRoot = process.cwd();
    const recordPath = path.join(repoRoot, 'docs', 'registros', `${episodeId}.json`);
    const record = fs.existsSync(recordPath) ? JSON.parse(fs.readFileSync(recordPath, 'utf8')) : { id: episodeId };
    const pkgPath = path.join(repoRoot, 'docs', 'paquetes', `pkg-${episodeId}.md`);
    const pkgMarkdown = fs.existsSync(pkgPath) ? fs.readFileSync(pkgPath, 'utf8') : '';
    const segments = extractNarrationSegments(pkgMarkdown, record);
    fs.mkdirSync(path.dirname(args['print-narration']), { recursive: true });
    fs.writeFileSync(args['print-narration'], segments.join('\n'), 'utf8');
    console.log(`Wrote ${segments.length} narration segments to ${args['print-narration']}`);
    process.exit(0);
  }

  const formats = args.formats ? String(args.formats).split(',').map((s) => s.trim()) : ['9:16', '16:9'];
  const result = await renderEpisodeVideo({
    episodeId,
    outDir: args['out-dir'] || path.join(process.cwd(), 'output'),
    audioPath: args.audio || null,
    srtPath: args.srt || null,
    formats,
  });
  console.log('Rendered video:', JSON.stringify(result));

  if ((args['send-telegram'] || process.env.SEND_TELEGRAM === 'true') && process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    await sendVideoForApproval({
      episodeId,
      outputPath: result.outputPath,
      provenanceLabels: result.provenanceLabels,
      botToken: process.env.TELEGRAM_BOT_TOKEN,
      chatId: process.env.TELEGRAM_CHAT_ID,
    });
    console.log('Sent rendered video to Telegram for approval.');
  }
}
