import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { applyScriptUpdate } from '../scripts/update-script.mjs';

test('applyScriptUpdate supports auto and manual modes on existing or new packages', async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'cf-script-'));
  try {
    await fs.mkdir(path.join(tmp, 'docs', 'registros'), { recursive: true });
    await fs.mkdir(path.join(tmp, 'docs', 'paquetes'), { recursive: true });

    await fs.writeFile(
      path.join(tmp, 'docs', 'registros', 'ep-08-test.json'),
      JSON.stringify({
        id: 'ep-08-test',
        title: 'Yaguarasaurus columbianus',
        scientificName: 'Yaguarasaurus columbianus',
        editorialStatus: 'in_review',
        summary: 'Mosasaurio del Turoniano de Colombia.',
        geologicalAge: { period: 'Cretácico', stage: 'Turoniano' },
        stratigraphy: { formation: 'Grupo Villeta' },
        locality: { site: 'Yaguará', department: 'Huila' },
        specimen: { repositoryInstitution: 'SGC Bogotá' },
        claims: [{ text: 'Descrito por Páramo-Fonseca (2000).' }],
        sources: [{ title: 'Historical Biology', year: 2000, doi: '10.1080/10292380009380560', url: 'https://doi.org/10.1080/10292380009380560' }],
        mediaEvidence: [{ role: 'documentary_evidence', creditLine: 'Rextron · CC BY-SA 4.0' }],
      }),
      'utf8'
    );

    const autoRes = await applyScriptUpdate({ repoRoot: tmp, episodeId: 'ep-08-test', mode: 'auto' });
    const autoMd = await fs.readFile(autoRes.pkgPath, 'utf8');
    assert.match(autoMd, /Ajuste automático desde registro verificado/);
    assert.match(autoMd, /Mosasaurio del Turoniano de Colombia/);

    const manualRes = await applyScriptUpdate({
      repoRoot: tmp,
      episodeId: 'ep-08-test',
      mode: 'manual',
      scriptText: 'Escena 1: Guion escrito manualmente por Jorge.',
    });
    const manualMd = await fs.readFile(manualRes.pkgPath, 'utf8');
    assert.match(manualMd, /Ajuste manual/);
    assert.match(manualMd, /Escena 1: Guion escrito manualmente por Jorge\./);

    // Telegram .txt file mode
    const mockFetchTxt = async (url) => {
      if (url.includes('getFile')) {
        return new Response(JSON.stringify({ ok: true, result: { file_path: 'documents/guion.txt' } }), { status: 200 });
      }
      return new Response('Escena 1: Guion cargado desde archivo TXT.', { status: 200 });
    };
    await applyScriptUpdate({
      repoRoot: tmp,
      episodeId: 'ep-08-test',
      mode: 'telegram_file',
      telegramBotToken: 'bot-token',
      telegramFileId: 'file-txt-1',
      fileName: 'guion.txt',
      mimeType: 'text/plain',
      fetchImpl: mockFetchTxt,
    });
    const txtMd = await fs.readFile(path.join(tmp, 'docs', 'paquetes', 'pkg-ep-08-test.md'), 'utf8');
    assert.match(txtMd, /Guion cargado desde archivo TXT\./);

    // Telegram .pdf file mode
    const mockFetchPdf = async (url) => {
      if (url.includes('getFile')) {
        return new Response(JSON.stringify({ ok: true, result: { file_path: 'documents/guion.pdf' } }), { status: 200 });
      }
      return new Response(Buffer.from('%PDF-1.4 fake'), { status: 200 });
    };
    await applyScriptUpdate({
      repoRoot: tmp,
      episodeId: 'ep-08-test',
      mode: 'telegram_file',
      telegramBotToken: 'bot-token',
      telegramFileId: 'file-pdf-1',
      fileName: 'guion.pdf',
      mimeType: 'application/pdf',
      fetchImpl: mockFetchPdf,
      pdfExtractor: async () => 'Escena 1: Guion extraido de PDF.',
    });
    const pdfMd = await fs.readFile(path.join(tmp, 'docs', 'paquetes', 'pkg-ep-08-test.md'), 'utf8');
    assert.match(pdfMd, /Guion extraido de PDF\./);
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
});
