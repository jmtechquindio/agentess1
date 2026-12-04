// weekly_fossil_preview.js
// Genera un preview del fósil de la semana para el workflow de GitHub Actions.
// Si se define ERA como variable de entorno, busca por era o periodo geológico.
// Si se define PERIODO, busca por periodo geológico.
// Si no se define nada, usa el número de semana actual.

'use strict';
const fs = require('fs');
const path = require('path');

function getCurrentWeekNumber(date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date - start) / (24 * 60 * 60 * 1000));
  return Math.ceil((days + start.getDay() + 1) / 7);
}

const calendarPath = path.resolve(__dirname, '..', 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json');
const data = JSON.parse(fs.readFileSync(calendarPath, 'utf8'));

let entry;
const eraFilter = (process.env.ERA || '').trim().toLowerCase();

if (eraFilter) {
  entry = data.find(e =>
    (e.geological_era && e.geological_era.toLowerCase().includes(eraFilter)) ||
    (e.geological_period && e.geological_period.toLowerCase().includes(eraFilter))
  );
  if (!entry) {
    console.error(`No se encontró ningún fósil para la era/periodo "${process.env.ERA}"`);
    process.exit(1);
  }
} else {
  const today = new Date();
  const weekNum = getCurrentWeekNumber(today);
  entry = data.find(e => e.week === weekNum);
  if (!entry) entry = data.find(e => e.status !== 'published');
  if (!entry) {
    console.log('No hay fósiles próximos programados.');
    process.exit(0);
  }
}

function formatMarkdown(e) {
  const edad = (e.age_ma_older != null && e.age_ma_younger != null)
    ? `${e.age_ma_older}–${e.age_ma_younger} Ma`
    : 'Edad por determinar';

  return (
    `🦕 Fósil de la semana – ${e.title}\n` +
    `🌍 Era: ${e.geological_era || 'N/D'} | Periodo: ${e.geological_period}\n` +
    `📍 ${e.locality} – ${e.formation}\n` +
    `⏳ Edad: ${edad}\n` +
    `📄 ${e.short_description || 'Sin descripción disponible.'}`
  );
}

console.log(formatMarkdown(entry));
