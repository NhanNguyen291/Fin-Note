/* FinNote VN — Logic giao diện */
const $ = (s) => document.querySelector(s);
const state = {
  tab: 'modules',
  q: '',
  module: 'all',
  pillar: 'all',
  group: 'all',
  candleGroup: 'all',
  candleSignal: 'all'
};

/* ---------- Tiện ích ---------- */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const match = (...fields) => !state.q || fields.some((f) => norm(String(f)).includes(norm(state.q)));
const hl = (text) => {
  if (!state.q) return text;
  const esc = state.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(${esc})`, 'gi'), '<mark>$1</mark>');
};
const chips = (el, items, current, onPick) => {
  el.innerHTML = [['all', 'Tất cả'], ...items.map((i) => Array.isArray(i) ? i : [i, i])]
    .map(([v, l]) => `<button class="chip ${current === v ? 'active' : ''}" data-v="${v}">${l}</button>`).join('');
  el.querySelectorAll('.chip').forEach((b) => (b.onclick = () => onPick(b.dataset.v)));
};
const setEmpty = (n) => $('#emptyState').classList.toggle('hidden', n > 0);

/* ---------- Tab 1: Chuyên đề ---------- */
function renderModules() {
  chips($('#moduleFilter'), LEARNING_MODULES.map((m) => m.name), state.module, (v) => { state.module = v; renderModules(); });
  let count = 0;
  $('#moduleList').innerHTML = LEARNING_MODULES.filter((m) => state.module === 'all' || m.name === state.module).map((m) => {
    const lessons = m.lessons.filter((l) => match(l.title, l.summary, l.practicalNote, ...l.keyPoints));
    count += lessons.length;
    if (!lessons.length) return '';
    return `<div><h2 class="font-serif text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-400">${m.name}</h2>
      <div class="grid md:grid-cols-2 gap-4">${lessons.map((l) => `
        <article class="note-card prose-note">
          <h3 class="font-semibold text-lg mb-1">${hl(l.title)}</h3>
          <p class="text-slate-600 dark:text-slate-300 mb-3">${hl(l.summary)}</p>
          <ul class="list-disc pl-5 mb-3 space-y-1">${l.keyPoints.map((k) => `<li>${hl(k)}</li>`).join('')}</ul>
          <div class="practical text-sm"><strong>Lưu ý thực tế:</strong> ${hl(l.practicalNote)}</div>
        </article>`).join('')}</div></div>`;
  }).join('');
  setEmpty(count);
}

/* ---------- Tab 2: Từ điển ---------- */
function renderGlossary() {
  chips($('#glossaryFilter'), GLOSSARY_PILLARS, state.pillar, (v) => { state.pillar = v; renderGlossary(); });
  const list = GLOSSARY_TERMS.filter((t) => (state.pillar === 'all' || t.pillar === state.pillar) && match(t.term, t.english, t.definition, t.marketImpact));
  $('#glossaryList').innerHTML = list.map((t) => `
    <article class="note-card">
      <span class="badge">${t.pillar}</span>
      <h3 class="font-semibold text-lg mt-2">${hl(t.term)}</h3>
      <p class="text-sm italic text-slate-500 mb-2">${hl(t.english)}</p>
      <p class="mb-3">${hl(t.definition)}</p>
      <div class="practical text-sm"><strong>Tác động thị trường:</strong> ${hl(t.marketImpact)}</div>
    </article>`).join('');
  setEmpty(list.length);
}

/* ---------- Tab 3: Chỉ số ---------- */
function renderRatios() {
  chips($('#ratioFilter'), RATIO_GROUPS, state.group, (v) => { state.group = v; renderRatios(); });
  const list = FINANCIAL_RATIOS.filter((r) => (state.group === 'all' || r.group === state.group) && match(r.name, r.formula, r.meaning, r.warning));
  $('#ratioList').innerHTML = list.map((r) => `
    <article class="note-card">
      <div class="flex justify-between items-center mb-2"><h3 class="font-semibold text-lg">${hl(r.name)}</h3><span class="badge">${r.group}</span></div>
      <p class="formula mb-3">${hl(r.formula)}</p>
      <p class="mb-3">${hl(r.meaning)}</p>
      <p class="text-sm text-amber-700 dark:text-amber-400"><strong>Bẫy thường gặp:</strong> ${hl(r.warning)}</p>
    </article>`).join('');
  setEmpty(list.length);
}

/* ---------- Tab 4: Mô hình Nến Nhật (Vẽ SVG có bối cảnh xu hướng) ---------- */
function buildCandleSVGMarkup(p, width = 128, height = 104) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain rounded-lg">`;
  }

  // Tạo 2 nến dẫn xu hướng mờ phía trước để dễ hình dung bối cảnh
  const lead = p.trend === 'down'
    ? [{ o: 14, h: 10, l: 38, c: 34, ghost: true }, { o: 32, h: 28, l: 58, c: 54, ghost: true }]
    : p.trend === 'up'
      ? [{ o: 88, h: 62, l: 92, c: 66, ghost: true }, { o: 68, h: 42, l: 72, c: 46, ghost: true }]
      : [];

  const all = [...lead, ...p.candles];
  const n = all.length;
  const w = 128, h = 104;
  const step = w / (n + 1);
  const bodyW = Math.min(13, Math.max(6.5, step * 0.54));

  // Vẽ đường hỗ trợ hoặc kháng cự nét đứt nếu có
  let levelLine = '';
  if (p.level === 'support') {
    const maxL = Math.max(...p.candles.map((c) => c.l));
    levelLine = `<line x1="6" y1="${Math.min(97, maxL + 2)}" x2="${w - 6}" y2="${Math.min(97, maxL + 2)}" stroke="#10B981" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.75" />`;
  } else if (p.level === 'resistance') {
    const minH = Math.min(...p.candles.map((c) => c.h));
    levelLine = `<line x1="6" y1="${Math.max(7, minH - 2)}" x2="${w - 6}" y2="${Math.max(7, minH - 2)}" stroke="#EF4444" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.75" />`;
  }

  // Khung bao nhẹ quanh cụm nến chính để phân biệt với nến dẫn xu hướng
  let highlightBox = '';
  if (lead.length > 0) {
    const startX = step * (lead.length + 0.45);
    const endX = step * (n + 0.55);
    const minY = Math.max(4, Math.min(...p.candles.map((c) => c.h)) - 5);
    const maxY = Math.min(100, Math.max(...p.candles.map((c) => c.l)) + 5);
    highlightBox = `<rect x="${startX}" y="${minY}" width="${endX - startX}" height="${maxY - minY}" rx="4" fill="#10B981" fill-opacity="0.07" stroke="#10B981" stroke-opacity="0.28" stroke-width="1" />`;
  }

  const shapes = all.map((c, idx) => {
    const cx = step * (idx + 1);
    const isBull = c.c < c.o;
    const isDoji = Math.abs(c.c - c.o) <= 2;
    const color = isDoji ? '#94A3B8' : isBull ? '#10B981' : '#EF4444';
    const top = Math.min(c.o, c.c);
    const bodyH = Math.max(2.5, Math.abs(c.c - c.o));
    const opacity = c.ghost ? '0.32' : '1';

    return `
      <g opacity="${opacity}">
        <line x1="${cx}" y1="${c.h}" x2="${cx}" y2="${c.l}" stroke="${color}" stroke-width="1.7" stroke-linecap="round" />
        <rect x="${cx - bodyW / 2}" y="${top}" width="${bodyW}" height="${bodyH}" rx="1.5" fill="${color}" />
      </g>
    `;
  }).join('');

  return `<svg viewBox="0 0 ${w} ${h}" width="${width}" height="${height}">${levelLine}${highlightBox}${shapes}</svg>`;
}

function openCandleModal(idx) {
  const p = CANDLESTICK_PATTERNS[idx];
  if (!p) return;
  let modal = $('#candleModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'candleModal';
    modal.className = 'fixed inset-0 z-50 bg-black/65 backdrop-blur-sm hidden items-center justify-center p-4';
    modal.innerHTML = `
      <div class="note-card max-w-lg w-full relative shadow-2xl">
        <button id="closeCandleModal" class="absolute top-3 right-3 w-8 h-8 rounded-lg border border-emerald-100 dark:border-line hover:bg-emerald-50 dark:hover:bg-emerald-950/40">✕</button>
        <div id="candleModalBody"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal || e.target.id === 'closeCandleModal') modal.classList.add('hidden'); };
  }

  $('#candleModalBody').innerHTML = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2">
      <span class="badge">${p.group}</span>
      <span class="badge badge-${p.signal}">${p.signalLabel}</span>
    </div>
    <h3 class="font-serif text-2xl font-semibold">${p.name}</h3>
    <p class="text-sm italic text-slate-500 mb-4">${p.english}</p>
    <div class="w-full h-52 rounded-xl border border-emerald-100 dark:border-line bg-paper dark:bg-night grid place-items-center mb-4 p-2">
      ${buildCandleSVGMarkup(p, 260, 190)}
    </div>
    <p class="text-sm mb-2"><strong>Tâm lý & Nhận diện:</strong> ${p.psychology}</p>
    <p class="text-sm text-slate-600 dark:text-slate-300 mb-3"><strong>Bối cảnh xuất hiện:</strong> ${p.context}</p>
    <div class="practical text-sm"><strong>Ý tưởng giao dịch:</strong> ${p.tradeIdea}</div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderCandles() {
  chips($('#candleGroupFilter'), CANDLE_GROUPS, state.candleGroup, (v) => { state.candleGroup = v; renderCandles(); });
  chips($('#candleSignalFilter'), [
    ['bullish', 'Tín hiệu Tăng'],
    ['bearish', 'Tín hiệu Giảm'],
    ['neutral', 'Lưỡng lự / Mạnh']
  ], state.candleSignal, (v) => { state.candleSignal = v; renderCandles(); });

  const list = CANDLESTICK_PATTERNS
    .map((p, rawIdx) => ({ ...p, rawIdx }))
    .filter((p) =>
      (state.candleGroup === 'all' || p.group === state.candleGroup) &&
      (state.candleSignal === 'all' || p.signal === state.candleSignal) &&
      match(p.name, p.english, p.psychology, p.context, p.tradeIdea)
    );

  $('#candleList').innerHTML = list.map((p) => `
    <article class="note-card flex flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-3 mb-3">
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span class="badge">${p.group}</span>
              <span class="badge badge-${p.signal}">${p.signalLabel}</span>
            </div>
            <h3 class="font-semibold text-lg leading-snug">${hl(p.name)}</h3>
            <p class="text-sm italic text-slate-500">${hl(p.english)}</p>
          </div>
          <button type="button" onclick="openCandleModal(${p.rawIdx})" title="Bấm để phóng to hình minh họa"
            class="candle-box hover:border-emerald-500 transition-colors cursor-zoom-in">
            ${buildCandleSVGMarkup(p, 120, 96)}
          </button>
        </div>

        <p class="text-sm mb-2.5"><strong>Tâm lý & Nhận diện:</strong> ${hl(p.psychology)}</p>
        <p class="text-sm text-slate-600 dark:text-slate-300 mb-3"><strong>Bối cảnh xuất hiện:</strong> ${hl(p.context)}</p>
      </div>

      <div class="practical text-sm"><strong>Ý tưởng giao dịch:</strong> ${hl(p.tradeIdea)}</div>
    </article>
  `).join('');

  setEmpty(list.length);
}

/* ---------- Điều phối tab, tìm kiếm, theme ---------- */
function render() {
  ({
    modules: renderModules,
    glossary: renderGlossary,
    ratios: renderRatios,
    candles: renderCandles
  })[state.tab]();
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'tab-' + tab));
  location.hash = tab;
  render();
}

function initTheme() {
  const btn = $('#themeToggle');
  const sync = () => (btn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙');
  btn.onclick = () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('finnote-theme', dark ? 'dark' : 'light');
    sync();
  };
  sync();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab-btn').forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));
  $('#search').addEventListener('input', (e) => { state.q = e.target.value.trim(); render(); });
  initTheme();
  const start = location.hash.slice(1);
  switchTab(['modules', 'glossary', 'ratios', 'candles'].includes(start) ? start : 'modules');
});