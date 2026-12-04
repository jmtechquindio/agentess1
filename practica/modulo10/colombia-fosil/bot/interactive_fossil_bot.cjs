// interactive_fossil_bot.js
// Bot de Telegram para Colombia Fósil.
// Comandos:
//   /fosil [era|nombre] – devuelve el fósil que coincida con la era geológica o el nombre.
//   /eras               – lista todas las eras disponibles en el calendario.
//   /semana             – muestra el fósil programado para la semana actual.
//   /ayuda              – muestra todos los comandos disponibles.
//   Texto libre         – busca por nombre o era, o muestra el fósil de la semana.

'use strict';
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

// ── Token ───────────────────────────────────────────────────────────────────
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error('❌ TELEGRAM_BOT_TOKEN no está definido en las variables de entorno.');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

// ── Calendario ───────────────────────────────────────────────────────────────
const calendarPath = path.resolve(__dirname, '..', 'docs', 'CALENDARIO_EDITORIAL_GEOLOGICO.json');
const calendar = JSON.parse(fs.readFileSync(calendarPath, 'utf8'));

// ── Utilidades ───────────────────────────────────────────────────────────────
function getCurrentWeekNumber(date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date - start) / (24 * 60 * 60 * 1000));
  return Math.ceil((days + start.getDay() + 1) / 7);
}

/** Busca por era geológica o título (coincidencia parcial). */
function findByEraOrName(query) {
  const q = query.trim().toLowerCase();
  return calendar.find(e =>
    (e.geological_era && e.geological_era.toLowerCase().includes(q)) ||
    (e.geological_period && e.geological_period.toLowerCase().includes(q)) ||
    (e.title && e.title.toLowerCase().includes(q))
  );
}

/** Devuelve el fósil de la semana actual o el primero no publicado. */
function getWeeklyEntry() {
  const today = new Date();
  const weekNum = getCurrentWeekNumber(today);
  return (
    calendar.find(e => e.week === weekNum) ||
    calendar.find(e => e.status !== 'published') ||
    null
  );
}

/** Escapa caracteres especiales para MarkdownV2. */
function escMd(text) {
  if (text == null) return '';
  return String(text).replace(/([_*[\]()~`>#+\-=|{}.!\\])/g, '\\$1');
}

/** Formatea una entrada como mensaje Markdown para Telegram. */
function formatEntry(e) {
  const edad = (e.age_ma_older && e.age_ma_younger)
    ? `${escMd(String(e.age_ma_older))}–${escMd(String(e.age_ma_younger))} Ma`
    : 'Edad por determinar';
  const statusEmoji = {
    published: '✅',
    pending_approval: '⏳',
    not_started: '🔬'
  }[e.status] || '📋';

  return (
    `🦕 *${escMd(e.title)}*\n` +
    `\n` +
    `🌍 *Era:* ${escMd(e.geological_era)} \\| *Periodo:* ${escMd(e.geological_period)}\n` +
    `📅 *Época:* ${escMd(e.geological_epoch)}\n` +
    `⏳ *Edad:* ${edad}\n` +
    `🗺️ *Localidad:* ${escMd(e.locality)}\n` +
    `🪨 *Formación:* ${escMd(e.formation)}\n` +
    `\n` +
    `📄 ${escMd(e.short_description || 'Sin descripción disponible\\.')}\n` +
    `\n` +
    `${statusEmoji} _Estado: ${escMd(e.status)}_`
  );
}

// ── Comandos ─────────────────────────────────────────────────────────────────
bot.setMyCommands([
  { command: 'fosil',  description: 'Buscar fósil por era o nombre, ej: /fosil Cretácico' },
  { command: 'semana', description: 'Ver el fósil programado para esta semana' },
  { command: 'eras',   description: 'Listar las eras geológicas disponibles' },
  { command: 'ayuda',  description: 'Mostrar todos los comandos disponibles' },
]);

// ── Manejador de mensajes ────────────────────────────────────────────────────
bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();

  try {
    // /ayuda
    if (text === '/ayuda' || text === '/start') {
      await bot.sendMessage(chatId,
        `🦴 *Bienvenido al bot de Colombia Fósil* 🦕\n\n` +
        `Puedo mostrarte los fósiles más increíbles de Colombia\\.\n\n` +
        `*Comandos disponibles:*\n` +
        `/fosil \\<era o nombre\\> – busca un fósil específico\n` +
        `/semana – fósil programado para esta semana\n` +
        `/eras – lista las eras geológicas\n` +
        `/ayuda – muestra esta ayuda\n\n` +
        `_Ejemplo: /fosil Paleozoico_`,
        { parse_mode: 'MarkdownV2' }
      );
      return;
    }

    // /eras
    if (text === '/eras') {
      const eras = [...new Set(calendar.map(e => e.geological_era).filter(Boolean))];
      const lista = eras.map(e => `• ${escMd(e)}`).join('\n');
      await bot.sendMessage(chatId,
        `🌎 *Eras geológicas en el calendario:*\n\n${lista}\n\n_Usa /fosil \\<era\\> para ver el fósil de esa era\\.`,
        { parse_mode: 'MarkdownV2' }
      );
      return;
    }

    // /semana
    if (text === '/semana') {
      const entry = getWeeklyEntry();
      if (!entry) {
        await bot.sendMessage(chatId, 'No hay fósil programado para esta semana.');
        return;
      }
      await bot.sendMessage(chatId, formatEntry(entry), { parse_mode: 'MarkdownV2' });
      return;
    }

    // /fosil [arg]
    if (text.startsWith('/fosil')) {
      const arg = text.replace('/fosil', '').trim();
      if (!arg) {
        await bot.sendMessage(chatId,
          `Uso: /fosil \\<era o nombre\\>\n_Ejemplo: /fosil Cenozoico_`,
          { parse_mode: 'MarkdownV2' }
        );
        return;
      }
      const entry = findByEraOrName(arg);
      if (!entry) {
        await bot.sendMessage(chatId,
          `No encontré ningún fósil para "*${escMd(arg)}*"\\.\n\nUsa /eras para ver las eras disponibles\\.`,
          { parse_mode: 'MarkdownV2' }
        );
        return;
      }
      await bot.sendMessage(chatId, formatEntry(entry), { parse_mode: 'MarkdownV2' });
      return;
    }

    // Texto libre: busca coincidencia o muestra el fósil de la semana
    const entry = findByEraOrName(text) || getWeeklyEntry();
    if (!entry) {
      await bot.sendMessage(chatId,
        'No encontré ningún fósil\\. Usa /ayuda para ver los comandos disponibles\\.',
        { parse_mode: 'MarkdownV2' }
      );
      return;
    }
    await bot.sendMessage(chatId, formatEntry(entry), { parse_mode: 'MarkdownV2' });

  } catch (err) {
    console.error('Error al procesar mensaje:', err.message);
    await bot.sendMessage(chatId, 'Ocurrió un error al procesar tu solicitud. Inténtalo de nuevo.');
  }
});

bot.on('polling_error', (err) => {
  console.error('Polling error:', err.message);
});

console.log('🦕 Bot interactivo de Colombia Fósil iniciado.');
