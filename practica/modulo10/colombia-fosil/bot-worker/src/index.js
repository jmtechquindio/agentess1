// bot-worker/src/index.js
// Bot interactivo de Telegram para Colombia Fósil desplegado en Cloudflare Workers (webhook mode).
// Incluye todas las eras y periodos geológicos donde se han hallado fósiles en Colombia.

const CALENDAR = [
  {
    week: 1,
    episode_id: "ep-05-pterygotus-cf-bolivianus",
    geological_era: "Paleozoico",
    geological_period: "Devónico",
    geological_epoch: "Eifeliense",
    age_ma_older: 393.3,
    age_ma_younger: 387.7,
    title: "Pterygotus cf. P. bolivianus — Euriptérido del Devónico",
    formation: "Formación Cuche",
    locality: "Boyacá",
    status: "published",
    short_description: "Escorpión marino gigante del Devónico, hallado en la Formación Cuche de Boyacá. Uno de los artrópodos más grandes del registro fósil colombiano.",
    fun_fact: "Los euriptéridos como Pterygotus fueron depredadores acuáticos anteriores a los dinosaurios. Sus restos en Boyacá ayudan a reconstruir los mares devónicos de Gondwana."
  },
  {
    week: 10,
    episode_id: "ep-10-ordovicico-trilobites",
    geological_era: "Paleozoico",
    geological_period: "Ordovícico",
    geological_epoch: "Ordovícico Inferior-Medio",
    age_ma_older: 485.4,
    age_ma_younger: 458.4,
    title: "Trilobites y graptolitos del Ordovícico colombiano",
    formation: "Formación Guejar / Quetame",
    locality: "Serranía de la Macarena y Cordillera Oriental",
    status: "not_started",
    short_description: "Algunos de los fósiles animales más antiguos de Colombia: trilobites y graptolitos marinos que habitaron el margen occidental de Gondwana.",
    fun_fact: "En el Ordovícico Colombia estaba sumergida bajo un mar paleozoico; los graptolitos flotaban en colonias planctónicas y hoy sirven para datar esas rocas antiguas."
  },
  {
    week: 11,
    episode_id: "ep-11-carbonifero-permico",
    geological_era: "Paleozoico",
    geological_period: "Carbonífero-Pérmico",
    geological_epoch: "Misisípico-Cisuraliano",
    age_ma_older: 358.9,
    age_ma_younger: 272.3,
    title: "Braquiópodos y crinoideos del Carbonífero y Pérmico",
    formation: "Formación Diamante / Río Palmar",
    locality: "Santander, Boyacá y Serranía del Perijá",
    status: "not_started",
    short_description: "Fauna marina de mares someros del Paleozoico tardío en Colombia, con abundantes braquiópodos, briozoos y crinoideos antes de la gran extinción del Pérmico.",
    fun_fact: "Los crinoideos o 'lirios de mar' no eran plantas sino animales parientes de las estrellas de mar; sus tallos en forma de anillos son comunes en calizas de Santander y Perijá."
  },
  {
    week: 12,
    episode_id: "ep-12-triasico-payande",
    geological_era: "Mesozoico",
    geological_period: "Triásico",
    geological_epoch: "Triásico Superior",
    age_ma_older: 237.0,
    age_ma_younger: 201.3,
    title: "Amonitas y bivalvos marinos del Triásico (Payandé)",
    formation: "Formación Payandé",
    locality: "Payandé, Tolima",
    status: "not_started",
    short_description: "Primeros registros marinos del Mesozoico en Colombia tras la fragmentación de Pangea, con bivalvos como Monotis y amonitas triásicos.",
    fun_fact: "Las calizas de Payandé en el Tolima conservan bivalvos marinos del Triásico Superior que demuestran cómo el antiguo océano Pantalásico bañaba la actual cordillera Central."
  },
  {
    week: 13,
    episode_id: "ep-13-jurasico-colombia",
    geological_era: "Mesozoico",
    geological_period: "Jurásico",
    geological_epoch: "Jurásico Inferior-Superior",
    age_ma_older: 201.3,
    age_ma_younger: 145.0,
    title: "Flora fósil y huellas del Jurásico en Colombia",
    formation: "Formación Saldaña / La Quinta / Girón",
    locality: "Tolima, Santander y Serranía del Perijá",
    status: "not_started",
    short_description: "Registros continentales y volcánico-sedimentarios del Jurásico colombiano, con plantas fósiles, bivalvos de agua dulce y huellas de dinosaurios.",
    fun_fact: "Durante el Jurásico hubo intensa actividad volcánica en los Andes colombianos; entre las capas de ceniza y sedimentos quedaron preservadas plantas y rastros de dinosaurios."
  },
  {
    week: 2,
    episode_id: "ep-06-pterosauria-rosablanca",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Inferior",
    geological_epoch: "Valanginiano",
    age_ma_older: 139.8,
    age_ma_younger: 132.9,
    title: "Pterosauria — Formación Rosablanca (Santander)",
    formation: "Formación Rosablanca",
    locality: "Zapatoca, Santander",
    status: "published",
    short_description: "Reptiles voladores del Cretácico Inferior encontrados en la Formación Rosablanca de Santander. Evidencia de la diversidad de pterosaurios en Colombia.",
    fun_fact: "Los pterosaurios no eran dinosaurios, sino reptiles voladores con huesos huecos y ligeros; su hallazgo en Zapatoca es clave para entender los ecosistemas costeros del Cretácico temprano."
  },
  {
    week: 3,
    episode_id: "ep-02-monquirasaurus-boyacensis",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Inferior",
    geological_epoch: "Hauteriviano-Barremiano",
    age_ma_older: 134.0,
    age_ma_younger: 125.0,
    title: "Monquirasaurus boyacensis — Pliosaurio de Villa de Leyva",
    formation: "Formación Paja",
    locality: "Villa de Leyva, Boyacá",
    status: "published",
    short_description: "Pliosaurio marino del Cretácico descubierto en Villa de Leyva, uno de los reptiles marinos más emblemáticos de Colombia.",
    fun_fact: "Conocido tradicionalmente como 'El Kronosaurio de Villa de Leyva', fue reclasificado como un género propio colombiano: Monquirasaurus boyacensis, en honor a la vereda Monquirá."
  },
  {
    week: 4,
    episode_id: "ep-07-padillasaurus-leivaensis",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Inferior",
    geological_epoch: "Barremiano",
    age_ma_older: 129.4,
    age_ma_younger: 125.0,
    title: "Padillasaurus leivaensis — Primer saurópodo de Colombia",
    formation: "Formación Paja",
    locality: "Villa de Leyva, Boyacá",
    status: "pending_approval",
    short_description: "El primer dinosaurio saurópodo registrado oficialmente en Colombia, descubierto en la Formación Paja de Villa de Leyva, Boyacá.",
    fun_fact: "Padillasaurus pertenece al grupo de los braquiosáuridos. Sus vértebras fueron arrastradas hacia el antiguo mar cretácico de Villa de Leyva, preservándose junto a fauna marina."
  },
  {
    week: 5,
    episode_id: "ep-04-formacion-paja",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Inferior",
    geological_epoch: "Barremiano",
    age_ma_older: 130.0,
    age_ma_younger: 125.0,
    title: "Formación Paja — El mar cretácico de Villa de Leyva",
    formation: "Formación Paja",
    locality: "Villa de Leyva, Boyacá",
    status: "published",
    short_description: "Unidad estratigráfica del Cretácico Inferior con la mayor diversidad de fauna marina del Mesozoico colombiano: plesiosaurios, ictiosaurios y moluscos.",
    fun_fact: "Hace unos 125 millones de años, lo que hoy es la cordillera Oriental en Boyacá estaba cubierto por un mar tropical poco profundo lleno de vida."
  },
  {
    week: 6,
    episode_id: "ep-03-ammonoidea",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Inferior",
    geological_epoch: "Barremiano-Aptiano",
    age_ma_older: 130.0,
    age_ma_younger: 113.0,
    title: "Ammonoidea — Cefalópodos bioestratigráficos del Cretácico",
    formation: "Formación Paja",
    locality: "Villa de Leyva y regiones cretácicas de Colombia",
    status: "published",
    short_description: "Los ammonites son los fósiles índice por excelencia del Cretácico colombiano, usados para fechar estratos en toda la cordillera Oriental.",
    fun_fact: "Sus conchas en espiral con suturas complejas evolucionaron tan rápido que permiten datar rocas con gran precisión en milímetros de historia geológica."
  },
  {
    week: 7,
    episode_id: "ep-08-TBD",
    geological_era: "Mesozoico",
    geological_period: "Cretácico Superior",
    geological_epoch: "Turoniano-Maastrichtiano",
    age_ma_older: 93.9,
    age_ma_younger: 66.0,
    title: "Mosasaurios y fauna del Cretácico Superior colombiano",
    formation: "Formación Villeta / Grupo Guadalupe",
    locality: "Cundinamarca, Tolima y Huila",
    status: "not_started",
    short_description: "Episodio en investigación sobre reptiles marinos y peces del Cretácico Superior en los mares tardíos de Colombia.",
    fun_fact: "En el Cretácico Superior los grandes pliosaurios dieron paso a los mosasaurios, enormes lagartos marinos emparentados con los varanos actuales."
  },
  {
    week: 8,
    episode_id: "ep-01-titanoboa-cerrejonensis",
    geological_era: "Cenozoico",
    geological_period: "Paleoceno",
    geological_epoch: "Thanetiano",
    age_ma_older: 60.0,
    age_ma_younger: 56.0,
    title: "Titanoboa cerrejonensis — La serpiente gigante de Cerrejón",
    formation: "Formación Cerrejón",
    locality: "La Guajira",
    status: "published",
    short_description: "La serpiente más grande que ha existido, descubierta en la mina de Cerrejón, La Guajira. Medía hasta 13 metros y pesaba más de una tonelada.",
    fun_fact: "Titanoboa vivió en una selva tropical muy cálida tras la extinción de los dinosaurios; su enorme tamaño indica que el clima del Paleoceno en La Guajira era mucho más caliente que el actual."
  },
  {
    week: 14,
    episode_id: "ep-14-eoceno-oligoceno",
    geological_era: "Cenozoico",
    geological_period: "Eoceno-Oligoceno",
    geological_epoch: "Eoceno Medio-Oligoceno",
    age_ma_older: 48.0,
    age_ma_younger: 23.0,
    title: "Mamíferos arcaicos y reptiles del Eoceno–Oligoceno",
    formation: "Formación Mugrosa / Esmeraldas / Gualanday",
    locality: "Valle Medio del Magdalena y Tolima",
    status: "not_started",
    short_description: "Testigos de la diversificación de mamíferos nativos sudamericanos, tortugas y cocodrilos antes del levantamiento principal de los Andes.",
    fun_fact: "Durante el Eoceno y Oligoceno Sudamérica estuvo aislada como una isla-continente, lo que permitió la evolución de ungulados y marsupiales únicos en el mundo."
  },
  {
    week: 9,
    episode_id: "ep-09-purussaurus-neivensis",
    geological_era: "Cenozoico",
    geological_period: "Mioceno Medio",
    geological_epoch: "Serravaliano",
    age_ma_older: 13.65,
    age_ma_younger: 11.63,
    title: "Purussaurus neivensis — Caimán gigante de La Venta (Huila)",
    formation: "Formación Honda (La Venta)",
    locality: "La Venta, Huila",
    status: "published",
    short_description: "El caimán más grande del Mioceno colombiano, hallado en La Venta. Con más de 8 metros, dominó los ríos tropicales del norte de Sudamérica.",
    fun_fact: "El cráneo de Purussaurus tenía una fuerza de mordida estimada entre las más potentes de cualquier vertebrado terrestre o semiacuático conocido."
  },
  {
    week: 15,
    episode_id: "ep-15-pleistoceno-megafauna",
    geological_era: "Cenozoico",
    geological_period: "Pleistoceno (Cuaternario)",
    geological_epoch: "Pleistoceno Tardío",
    age_ma_older: 0.129,
    age_ma_younger: 0.0117,
    title: "Megafauna del Pleistoceno — Mastodontes y perezosos gigantes",
    formation: "Formación Sabana / Depósitos cuaternarios",
    locality: "Sabana de Bogotá, Pubenza (Cundinamarca) y Villa de Leyva",
    status: "not_started",
    short_description: "Los últimos gigantes de la Edad de Hielo en Colombia: mastodontes (Notiomastodon), perezosos gigantes (Eremotherium) y gliptodontes.",
    fun_fact: "En lugares como Pubenza (Tocaima) y la Sabana de Bogotá se han encontrado restos de mastodontes junto a evidencias de presencia humana temprana hace más de 12.000 años."
  }
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function getCurrentWeekNumber() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now - start) / 86400000);
  return Math.ceil((days + start.getDay() + 1) / 7);
}

function findMatches(q) {
  const lq = q.trim().toLowerCase();
  return CALENDAR.filter(e =>
    (e.geological_era && e.geological_era.toLowerCase().includes(lq)) ||
    (e.geological_period && e.geological_period.toLowerCase().includes(lq)) ||
    (e.geological_epoch && e.geological_epoch.toLowerCase().includes(lq)) ||
    (e.title && e.title.toLowerCase().includes(lq)) ||
    (e.locality && e.locality.toLowerCase().includes(lq)) ||
    (e.formation && e.formation.toLowerCase().includes(lq))
  );
}

function getByEpisodeId(id) {
  return CALENDAR.find(e => e.episode_id === id);
}

function getWeeklyEntry() {
  const w = getCurrentWeekNumber();
  return CALENDAR.find(e => e.week === w) ||
         CALENDAR.find(e => e.status === 'pending_approval') ||
         CALENDAR.find(e => e.status !== 'published') ||
         CALENDAR[0];
}

function esc(t) {
  if (t == null) return '';
  return String(t).replace(/([_*[\]()~`>#+\-=|{}.!\\])/g, '\\$1');
}

function formatEntry(e) {
  const edad = (e.age_ma_older != null && e.age_ma_younger != null)
    ? `${esc(String(e.age_ma_older))}–${esc(String(e.age_ma_younger))} Ma`
    : 'Edad por determinar';
  const statusMap = {
    published: '✅ Publicado',
    pending_approval: '⏳ Pendiente de aprobación',
    not_started: '🔬 Por investigar / En planeación'
  };
  const statusText = statusMap[e.status] || `📋 ${e.status}`;

  return (
    `🦕 *${esc(e.title)}*\n\n` +
    `🌍 *Era geológica:* ${esc(e.geological_era)}\n` +
    `🕰️ *Periodo:* ${esc(e.geological_period)} \\(${esc(e.geological_epoch)}\\)\n` +
    `⏳ *Edad:* ${edad}\n` +
    `🗺️ *Localidad:* ${esc(e.locality)}\n` +
    `🪨 *Formación:* ${esc(e.formation)}\n` +
    `🗓️ *Semana del calendario:* ${esc(String(e.week))}\n\n` +
    `📄 ${esc(e.short_description)}\n\n` +
    `${esc(statusText)}`
  );
}

function eraMenuKeyboard() {
  const eras = [
    { name: 'Paleozoico', label: '🦂 Paleozoico (Ordovícico–Pérmico)' },
    { name: 'Mesozoico',  label: '🦖 Mesozoico (Triásico–Cretácico)' },
    { name: 'Cenozoico',  label: '🐍 Cenozoico (Paleoceno–Pleistoceno)' }
  ];
  const eraRows = eras.map(era => {
    const count = CALENDAR.filter(e => e.geological_era === era.name).length;
    return [{
      text: `${era.label} · ${count}`,
      callback_data: `era:${era.name}`
    }];
  });
  return {
    inline_keyboard: [
      ...eraRows,
      [{ text: '📅 Fósil de esta semana', callback_data: 'weekly' }]
    ]
  };
}

function fossilListKeyboard(entries) {
  const rows = entries.map(e => [{
    text: `${e.geological_period}: ${e.title.split('—')[0].trim()}`,
    callback_data: `fossil:${e.episode_id}`
  }]);
  rows.push([{ text: '⬅️ Elegir otra era', callback_data: 'eras' }]);
  return { inline_keyboard: rows };
}

function fossilActionsKeyboard(e) {
  return {
    inline_keyboard: [
      [{ text: '💡 Dato curioso', callback_data: `fact:${e.episode_id}` }],
      [
        { text: `🌍 Más de ${e.geological_era}`, callback_data: `era:${e.geological_era}` },
        { text: '🧭 Todas las eras', callback_data: 'eras' }
      ]
    ]
  };
}

async function callTelegram(token, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

async function sendMessage(token, chatId, text, replyMarkup = null) {
  const payload = { chat_id: chatId, text, parse_mode: 'MarkdownV2' };
  if (replyMarkup) payload.reply_markup = replyMarkup;
  return callTelegram(token, 'sendMessage', payload);
}

async function sendEraSelection(token, chatId) {
  await sendMessage(
    token,
    chatId,
    `🌍 *Eras geológicas con registro fósil en Colombia*\n\nSelecciona una era para explorar todos sus periodos y fósiles:`,
    eraMenuKeyboard()
  );
}

async function sendEraFossils(token, chatId, era) {
  const entries = CALENDAR.filter(e => e.geological_era.toLowerCase() === era.toLowerCase());
  if (entries.length === 0) {
    await sendMessage(token, chatId, `No encontré fósiles en la era *${esc(era)}*\\.`, eraMenuKeyboard());
    return;
  }
  if (entries.length === 1) {
    await sendMessage(token, chatId, formatEntry(entries[0]), fossilActionsKeyboard(entries[0]));
    return;
  }
  await sendMessage(
    token,
    chatId,
    `🌍 *Era ${esc(entries[0].geological_era)}* \\(${entries.length} registros en el calendario\\)\n\nElige un periodo o fósil para ver su ficha:`,
    fossilListKeyboard(entries)
  );
}

// ── Handler principal ─────────────────────────────────────────────────────────
async function handleUpdate(update, token) {
  if (update.callback_query) {
    const cq = update.callback_query;
    const chatId = cq.message.chat.id;
    const data = cq.data || '';

    await callTelegram(token, 'answerCallbackQuery', { callback_query_id: cq.id });

    if (data === 'eras') {
      await sendEraSelection(token, chatId);
      return;
    }
    if (data === 'weekly') {
      const entry = getWeeklyEntry();
      await sendMessage(token, chatId, formatEntry(entry), fossilActionsKeyboard(entry));
      return;
    }
    if (data.startsWith('era:')) {
      await sendEraFossils(token, chatId, data.slice(4));
      return;
    }
    if (data.startsWith('fossil:')) {
      const entry = getByEpisodeId(data.slice(7));
      if (entry) {
        await sendMessage(token, chatId, formatEntry(entry), fossilActionsKeyboard(entry));
      }
      return;
    }
    if (data.startsWith('fact:')) {
      const entry = getByEpisodeId(data.slice(5));
      if (entry) {
        await sendMessage(
          token,
          chatId,
          `💡 *Dato curioso — ${esc(entry.title.split('—')[0].trim())}*\n\n${esc(entry.fun_fact)}`,
          fossilActionsKeyboard(entry)
        );
      }
      return;
    }
    return;
  }

  const msg = update.message || update.edited_message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const cmd = text.split(/\s+/)[0].split('@')[0].toLowerCase();

  if (cmd === '/start' || cmd === '/ayuda') {
    await sendMessage(
      token,
      chatId,
      `🦴 *Bienvenido a Colombia Fósil* 🦕\n\n` +
      `Explora todas las eras geológicas con fósiles hallados en Colombia\\.\n\n` +
      `*Comandos:*\n` +
      `/eras – elegir era geológica con botones\n` +
      `/semana – fósil de esta semana\n` +
      `/fosil \\<era, periodo o nombre\\> – buscar fósiles\n` +
      `/ayuda – ver esta ayuda\n\n` +
      `👇 *Elige una era para empezar:*`,
      eraMenuKeyboard()
    );
    return;
  }

  if (cmd === '/eras') {
    await sendEraSelection(token, chatId);
    return;
  }

  if (cmd === '/semana') {
    const entry = getWeeklyEntry();
    await sendMessage(token, chatId, formatEntry(entry), fossilActionsKeyboard(entry));
    return;
  }

  if (cmd === '/fosil') {
    const arg = text.replace(/^\/fosil(@\S+)?/i, '').trim();
    if (!arg) {
      await sendEraSelection(token, chatId);
      return;
    }
    const matches = findMatches(arg);
    if (matches.length === 0) {
      await sendMessage(
        token,
        chatId,
        `No encontré fósiles para "*${esc(arg)}*"\\.\n\nElige una era geológica:`,
        eraMenuKeyboard()
      );
      return;
    }
    if (matches.length === 1) {
      await sendMessage(token, chatId, formatEntry(matches[0]), fossilActionsKeyboard(matches[0]));
      return;
    }
    await sendMessage(
      token,
      chatId,
      `🔎 Encontré *${matches.length} fósiles* para "*${esc(arg)}*":`,
      fossilListKeyboard(matches)
    );
    return;
  }

  // Texto libre
  const matches = findMatches(text);
  if (matches.length === 1) {
    await sendMessage(token, chatId, formatEntry(matches[0]), fossilActionsKeyboard(matches[0]));
    return;
  }
  if (matches.length > 1) {
    await sendMessage(
      token,
      chatId,
      `🔎 Encontré *${matches.length} fósiles* relacionados con "*${esc(text)}*":`,
      fossilListKeyboard(matches)
    );
    return;
  }

  await sendMessage(
    token,
    chatId,
    `No encontré una coincidencia exacta para "*${esc(text)}*"\\. Elige una *era geológica* para explorar:`,
    eraMenuKeyboard()
  );
}

// ── Worker fetch handler ───────────────────────────────────────────────────────
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('Colombia Fósil Bot - OK', { status: 200 });
    }

    const secret = request.headers.get('X-Telegram-Bot-Api-Secret-Token');
    if (env.WEBHOOK_SECRET && secret !== env.WEBHOOK_SECRET) {
      return new Response('Unauthorized', { status: 403 });
    }

    try {
      const update = await request.json();
      await handleUpdate(update, env.TELEGRAM_BOT_TOKEN);
    } catch (err) {
      console.error('Error handling update:', err);
    }

    return new Response('OK', { status: 200 });
  }
};
