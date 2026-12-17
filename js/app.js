/*
 * 绿茵西语 · 统一应用引擎
 * 9 场景融合：先快速攒词 -> 读真实语篇 -> 点词看释义并入背诵
 * SRS 间隔重复 + 8 种题型 + 每日复习 + 错词本 + 掌握度
 */
(function () {
  'use strict';
  document.body.classList.add('js-active');

  const $ = (id) => document.getElementById(id);
  const STORE_KEY = 'lvyin_spanish_v2';
  const DAY = 86400000;
  const DAYS = [0, 1, 3, 7, 16, 35, 60];
  const MAX_LEVEL = DAYS.length - 1;

  // 数据可用性守卫
  if (typeof COURSES === 'undefined' || typeof ALL_ITEMS === 'undefined' ||
      typeof ALL_LESSONS === 'undefined' || typeof PASSAGES === 'undefined' ||
      typeof SCENES === 'undefined') {
    document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif;color:#c0392b">数据加载失败，请刷新页面重试。</div>';
    return;
  }

  // ---------- 工具 ----------
  function today() { return new Date().toISOString().slice(0, 10); }
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:'"¡!]/g, '').replace(/\s+/g, ' ');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function keyOfWord(w) { return norm(w); }

  // 西语音节拆分（近似规则）+ 重音音节标注。返回 [{s, stress}]。
  function syllabify(word) {
    const w = String(word || '').trim();
    if (!w) return [];
    const V = 'áéíóúüaieouAEIOUÁÉÍÓÚÜ';
    const isV = c => V.indexOf(c) >= 0;
    const isStressMark = c => 'áéíóúÁÉÍÓÚ'.indexOf(c) >= 0;
    const chars = w.split('');
    const groups = [];
    let cur = '';
    // 逐字符按“辅音串 + 元音核”归并
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (isV(c)) {
        cur += c;
        // 二合元音：弱元音(i/u)紧接强元音(a/e/o)或反之，尽量合并在同一音节
        const next = chars[i + 1];
        if (next && isV(next) && !isStressMark(c) && !isStressMark(next)) {
          const weak = ch => 'iuIU'.indexOf(ch) >= 0;
          const strong = ch => 'aeoAEÓáéíóú'.indexOf(ch) >= 0;
          if ((weak(c) && strong(next)) || (strong(c) && weak(next))) {
            // 合并下一弱/强元音（简化处理，不加过渡辅音）
          }
        }
        groups.push(cur);
        cur = '';
      } else {
        cur += c;
      }
    }
    if (cur) {
      if (groups.length) groups[groups.length - 1] += cur;
      else groups.push(cur);
    }
    const syll = groups.filter(Boolean);
    if (!syll.length) return [];
    // 判定重音音节：优先带重音符号的元音
    let stressIdx = -1;
    for (let i = 0; i < syll.length; i++) {
      for (const ch of syll[i]) if (isStressMark(ch)) { stressIdx = i; break; }
      if (stressIdx >= 0) break;
    }
    if (stressIdx < 0) {
      const plain = s => s.replace(/[áéíóúÁÉÍÓÚüÜ]/g, c => ({ á:'a',é:'e',í:'i',ó:'o',ú:'u',Á:'A',É:'E',Í:'I',Ó:'O',Ú:'U',ü:'u',Ü:'u' }[c] || c));
      const last = plain(syll[syll.length - 1]);
      const endsVowelNS = /[aeiou]$/i.test(last) || /[ns]$/i.test(last);
      stressIdx = endsVowelNS ? syll.length - 2 : syll.length - 1;
      if (stressIdx < 0) stressIdx = 0;
    }
    return syll.map((s, i) => ({ s, stress: i === stressIdx }));
  }
  function syllabifyHTML(word) {
    return syllabify(word).map(x => x.stress ? '<b>' + esc(x.s) + '</b>' : esc(x.s)).join('·');
  }

  // 无图标：全部改为纯文字/数字排版（用户偏好）
  const ICON = { back: '', chev: '', check: '已完', plus: '', speak: '', flame: '', star: '', link: '', book: '', layers: '' };

  // 我的主队：选项、队服主题色（选后全站强调色跟队服走）、队服渐变（语篇标签）
  const FAV_CLUBS = [
    { name: '皇马', short: '皇马', full: '皇家马德里', abbr: 'RMA', accent: '#1b3a8f', hover: '#152c6e', soft: '#e8ecf8', tint: '#f2f5fb', grad: ['#2b509f', '#1b3a8f', '#12275f'], glow: '27,58,143' },
    { name: '巴萨', short: '巴萨', full: '巴塞罗那', abbr: 'FCB', accent: '#9b1a4a', hover: '#7d143b', soft: '#f7e8ee', tint: '#fbf2f5', grad: ['#b02055', '#9b1a4a', '#6d1233'], glow: '155,26,74' },
    { name: '马竞', short: '马竞', full: '马德里竞技', abbr: 'ATM', accent: '#b52c25', hover: '#93231d', soft: '#f9eae8', tint: '#fcf4f3', grad: ['#d0322a', '#b52c25', '#8a1f1a'], glow: '181,44,37' }
  ];
  const DEFAULT_ACCENT = { accent: '#0b7a52', hover: '#096444', soft: '#e7f3ed', tint: '#f0f8f4', grad: ['#12875e', '#0b7a52', '#085f42'], glow: '11,122,82' };
  function favClubCfg() { return FAV_CLUBS.find(c => c.name === progress.favClub) || null; }
  function applyTheme() {
    const c = favClubCfg() || DEFAULT_ACCENT;
    const root = document.documentElement;
    root.style.setProperty('--accent', c.accent);
    root.style.setProperty('--accent-hover', c.hover);
    root.style.setProperty('--accent-soft', c.soft);
    root.style.setProperty('--accent-tint', c.tint);
    root.style.setProperty('--accent-glow', c.glow);
    root.style.setProperty('--accent-grad', 'linear-gradient(135deg,' + c.grad[0] + ' 0%,' + c.grad[1] + ' 52%,' + c.grad[2] + ' 100%)');
  }

  // 队徽：纯 SVG 盾形徽章，队服渐变色，不依赖外部图片、不碰俱乐部商标
  function crestSvg(cfg, cls) {
    if (!cfg) return '';
    const id = 'crest-' + cfg.abbr;
    return '<svg class="' + (cls || '') + '" viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(cfg.full) + '队徽">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + cfg.grad[0] + '"/><stop offset="0.52" stop-color="' + cfg.grad[1] + '"/><stop offset="1" stop-color="' + cfg.grad[2] + '"/>' +
      '</linearGradient></defs>' +
      '<path d="M32 3 L59 12 L59 41 Q59 61 32 74 Q5 61 5 41 L5 12 Z" fill="url(#' + id + ')" stroke="rgba(255,255,255,.9)" stroke-width="2.5"/>' +
      '<path d="M32 3 L59 12 L59 23 L32 15 L5 23 L5 12 Z" fill="rgba(255,255,255,.15)"/>' +
      '<path d="M10 43 L54 43" stroke="rgba(255,255,255,.35)" stroke-width="1.4"/>' +
      '<text x="32" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" letter-spacing="1">' + esc(cfg.abbr) + '</text>' +
      '<text x="32" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" opacity=".92">' + esc(cfg.short) + '</text>' +
      '</svg>';
  }

  function speak(text, rate) {
    if (!('speechSynthesis' in window)) { toast('当前浏览器不支持朗读'); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'es-ES'; u.rate = rate || 0.86;
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith('es'));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) { /* 朗读失败不影响主流程 */ }
  }

  let toastTimer = null;
  function toast(msg) {
    let t = $('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  // ---------- 进度存储 ----------
  function freshProgress() {
    return {
      srs: {}, learned: {}, wrongBook: {}, passageWords: {},
      streak: 0, lastStudy: '', todayDate: today(), todayReviewed: 0,
      passagesDone: {}, lessonDone: {},
      dayLog: {}, seenIntro: {}, favClub: ''
    };
  }
  // 规范化进度：确保字段齐全、类型正确（加载本地与导入转移码共用）
  function normalizeProgress(p) {
    if (!p || typeof p !== 'object' || Array.isArray(p)) return freshProgress();
    const obj = Object.assign(freshProgress(), p);
    ['srs', 'learned', 'wrongBook', 'passageWords', 'passagesDone', 'lessonDone', 'dayLog', 'seenIntro'].forEach(k => {
      obj[k] = (p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) ? p[k] : {};
    });
    obj.streak = Number.isFinite(p.streak) ? p.streak : 0;
    obj.todayReviewed = Number.isFinite(p.todayReviewed) ? p.todayReviewed : 0;
    obj.lastStudy = typeof p.lastStudy === 'string' ? p.lastStudy : '';
    obj.favClub = typeof p.favClub === 'string' && FAV_CLUBS.some(c => c.name === p.favClub) ? p.favClub : '';
    obj.todayDate = typeof p.todayDate === 'string' ? p.todayDate : today();
    if (obj.todayDate !== today()) { obj.todayDate = today(); obj.todayReviewed = 0; }
    return obj;
  }
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return normalizeProgress(JSON.parse(raw));
    } catch (e) {}
    return freshProgress();
  }
  // 数据转移码：LYXY1: + Base64(UTF-8 JSON)，含版本与来源校验
  function encodeTransfer(p) {
    const payload = JSON.stringify({ v: 1, app: 'lvyin-spanish', at: Date.now(), data: p });
    const bytes = new TextEncoder().encode(payload);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'LYXY1:' + btoa(bin);
  }
  function decodeTransfer(code) {
    const s = String(code || '').trim();
    if (s.indexOf('LYXY1:') !== 0) throw new Error('转移码格式不对');
    const bin = atob(s.slice(6));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || obj.app !== 'lvyin-spanish' || !obj.data || typeof obj.data !== 'object') throw new Error('转移码内容不完整');
    return normalizeProgress(obj.data);
  }
  // 记录当天学习足迹：type = 'word' | 'passage'
  function logToday(type, n) {
    const t = today();
    const d = progress.dayLog[t] || (progress.dayLog[t] = { words: 0, passages: 0 });
    d[type] = (d[type] || 0) + (n || 1);
  }
  let progress = loadProgress();
  function saveProgress() { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {} }

  // ---------- SRS 引擎 ----------
  function addWrong(k) { progress.wrongBook[k] = { count: (progress.wrongBook[k] && progress.wrongBook[k].count || 0) + 1, due: Date.now() }; }
  function removeWrong(k) { delete progress.wrongBook[k]; }
  function initNewWord(k, correct, meta) {
    if (!progress.learned[k]) logToday('words', 1);
    progress.learned[k] = true;
    if (meta) progress.passageWords[k] = meta;
    if (correct) { progress.srs[k] = { level: 1, interval: 1, due: Date.now() + DAY, reps: 1, lapses: 0 }; removeWrong(k); }
    else { progress.srs[k] = { level: 0, interval: 0, due: Date.now(), reps: 0, lapses: 1 }; addWrong(k); }
  }
  // 统一切换：已加入则撤回，未加入则加入。返回切换后是否在背诵库
  function toggleWord(k, meta) {
    if (progress.learned[k]) {
      delete progress.learned[k];
      delete progress.srs[k];
      delete progress.passageWords[k];
      delete progress.wrongBook[k];
      saveProgress();
      return false;
    }
    initNewWord(k, true, meta || { zh: '' });
    saveProgress();
    return true;
  }
  function reviewWord(k, correct) {
    const s = progress.srs[k] || { level: 0, interval: 0, due: Date.now(), reps: 0, lapses: 0 };
    if (correct) {
      s.level = clamp(s.level + 1, 0, MAX_LEVEL);
      s.interval = DAYS[s.level];
      s.due = Date.now() + s.interval * DAY;
      s.reps = (s.reps || 0) + 1;
      removeWrong(k);
    } else {
      s.level = Math.max(0, s.level - 2);
      s.interval = 0; s.due = Date.now() + 10 * 60000;
      s.lapses = (s.lapses || 0) + 1;
      addWrong(k);
    }
    progress.srs[k] = s;
    progress.learned[k] = true;
    progress.todayReviewed = (progress.todayReviewed || 0) + 1;
  }

  // 所有可复习词条：课程词 + 语篇词（语篇词统一成 {es, zh} 形式）
  function allReviewItems() {
    const map = {};
    ALL_ITEMS.forEach(it => { const k = keyOfWord(it.es); if (!map[k]) map[k] = { es: it.es, zh: it.zh, ex: it.ex, exZh: it.exZh, type: it.type, cat: it.cat }; });
    PASSAGES.forEach(p => (p.paras || []).forEach(pa => (pa.words || []).forEach(w => {
      const k = keyOfWord(w.w); if (!map[k]) map[k] = { es: w.w, zh: w.m, ex: '', exZh: '', type: 'word', cat: 'passage' };
    })));
    return Object.keys(map).map(k => Object.assign({ _k: k }, map[k]));
  }
  const REVIEW_ITEMS = allReviewItems();
  const ITEM_BY_KEY = {};
  REVIEW_ITEMS.forEach(it => { ITEM_BY_KEY[it._k] = it; });
  // 词典查询表：规范化(去冠词/重音) -> {w,m}，用于语篇里任意词点击加入背诵
  const DICT_LOOKUP = {};
  const DICT_STEMS = {}; // 词干 -> {w,m}，用于匹配变位词
  if (typeof DICT !== 'undefined') {
    Object.keys(DICT).forEach(w => {
      const bare = w.replace(/^(el|la|los|las|un|una)\s+/i, '');
      [w, bare].forEach(x => {
        const nk = keyOfWord(x);
        if (nk && !DICT_LOOKUP[nk]) DICT_LOOKUP[nk] = { w: x, m: DICT[w] };
      });
      // 单词（无空格、长度>=5）建词干索引
      if (!/\s/.test(bare) && bare.length >= 5) {
        const stem = keyOfWord(bare).slice(0, -2);
        if (stem.length >= 4 && !DICT_STEMS[stem]) DICT_STEMS[stem] = { w: bare, m: DICT[w] };
      }
    });
  }
  function lookupWord(raw) {
    const nk = keyOfWord(raw);
    if (DICT_LOOKUP[nk]) return DICT_LOOKUP[nk];
    // 词干匹配：正文变位词 -> 词典原形
    const stems = Object.keys(DICT_STEMS);
    for (let i = 0; i < stems.length; i++) {
      if (nk.indexOf(stems[i]) === 0 && nk.length - stems[i].length <= 3) return DICT_STEMS[stems[i]];
    }
    return null;
  }

  function dueItems() {
    const now = Date.now();
    return REVIEW_ITEMS.filter(it => { const s = progress.srs[it._k]; return s && s.due <= now; })
      .sort((a, b) => progress.srs[a._k].due - progress.srs[b._k].due);
  }
  function wrongItems() { return REVIEW_ITEMS.filter(it => progress.wrongBook[it._k]); }
  function learnedCount() { return Object.keys(progress.learned).length; }
  function masteryStats() {
    const b = { learning: 0, familiar: 0, mastered: 0 };
    REVIEW_ITEMS.forEach(it => {
      const s = progress.srs[it._k]; if (!s) return;
      if (s.level >= 5) b.mastered++; else if (s.level >= 3) b.familiar++; else b.learning++;
    });
    return b;
  }
  function totalWords() { return REVIEW_ITEMS.length; }

  // ---------- 视图切换 ----------
  const VIEWS = ['viewHome', 'viewScene', 'viewPassage', 'viewLesson', 'viewStudy', 'viewLibrary'];
  function showView(id) {
    VIEWS.forEach(v => { const el = $(v); if (el) el.classList.add('hidden'); });
    const el = $(id); if (el) el.classList.remove('hidden');
    window.scrollTo(0, 0);
  }

  // ---------- 我的主队选择 ----------
  function renderFavRow() {
    const row = $('favRow');
    if (!row) return;
    const cur = progress.favClub || '';
    const hint = $('favHint');
    if (hint) hint.textContent = cur
      ? '已选 ' + cur + '，语篇优先给你看主队，界面换成队服色。再点一次可取消'
      : '选一支，语篇优先给你看主队，界面也换成队服色';
    let html = '<button class="fav-btn' + (cur ? '' : ' active') + '" data-club="" style="--fav:var(--accent)">全部</button>';
    FAV_CLUBS.forEach(c => {
      html += '<button class="fav-btn' + (cur === c.name ? ' active' : '') + '" data-club="' + esc(c.name) + '" style="--fav:' + c.accent + '">' +
        '<span class="fav-dot" style="background:' + c.accent + '"></span>' + esc(c.short) + '</button>';
    });
    row.innerHTML = html;
    const box = $('favCrestBox');
    if (box) {
      const cfg = favClubCfg();
      if (cfg) {
        box.innerHTML = crestSvg(cfg, 'crest-badge') +
          '<div class="crest-meta"><span class="crest-kicker">我的主队</span>' +
          '<strong class="crest-name">' + esc(cfg.full) + '</strong>' +
          '<span class="crest-desc">语篇优先、队服配色都跟着它走</span></div>';
        box.hidden = false;
      } else {
        box.innerHTML = '';
        box.hidden = true;
      }
    }
    row.querySelectorAll('.fav-btn').forEach(b => b.addEventListener('click', () => {
      const next = b.dataset.club;
      progress.favClub = (next && progress.favClub !== next) ? next : '';
      saveProgress();
      applyTheme();
      renderFavRow();
      toast(progress.favClub ? '已设为你的主队：' + progress.favClub : '已取消主队，显示全部');
    }));
  }

  // ---------- 首页 ----------
  function renderHome() {
    showView('viewHome');
    applyTheme();
    $('statStreak').textContent = progress.streak || 0;
    renderFavRow();
    if ($('topLibVal')) $('topLibVal').textContent = learnedCount();
    const due = dueItems().length;

    // 今日三分钟主卡：明确告诉初学者今天要做什么、产出什么
    const taskEl = $('todayTask'), goEl = $('todayGo');
    if (taskEl) {
      if (due > 20) {
        taskEl.textContent = '有 ' + due + ' 个词欠着，今天先清最该记的 20 个';
        if (goEl) goEl.textContent = '开始清欠账（分批消化）';
      } else if (due > 0) {
        taskEl.textContent = '今天：复习 ' + due + ' 个到期的词';
        if (goEl) goEl.textContent = '开始今天的 3 分钟';
      } else if (learnedCount() === 0) {
        taskEl.textContent = '今天：学 8 个词 + 读 1 篇短文';
        if (goEl) goEl.textContent = '从第一场开始';
      } else {
        taskEl.textContent = '今天：读 1 篇语篇，攒几个新词';
        if (goEl) goEl.textContent = '去读真实语篇';
      }
    }
    renderWeekFootprint();

    const grid = $('sceneGrid');
    grid.innerHTML = '';
    SCENES.forEach(sc => {
      const lessons = resolveLessons(sc.lessons);
      const passageCount = PASSAGES.filter(p => (sc.cats || []).indexOf(p.cat) >= 0).length;
      const wordTotal = lessons.reduce((s, l) => s + l.items.length, 0) + scenePassageWords(sc).length;
      const wordLearned = lessons.reduce((s, l) => s + l.items.filter(it => progress.learned[keyOfWord(it.es)]).length, 0);
      const scPct = wordTotal ? Math.round(wordLearned / wordTotal * 100) : 0;
      const card = document.createElement('button');
      card.className = 'scene-card';
      card.style.setProperty('--sc-accent', sc.color);
      card.setAttribute('data-scene', sc.id);
      card.innerHTML =
        '<span class="glow" style="background:' + esc(sc.color) + '"></span>' +
        '<div class="sc-title">' + esc(sc.name) + '</div>' +
        '<div class="sc-sub">' + esc(sc.sub) + '</div>' +
        '<div class="sc-progress"><i style="width:' + scPct + '%;background:' + esc(sc.color) + '"></i></div>' +
        '<div class="sc-meta"><span class="sc-stat">' + wordTotal + ' 词 · ' + passageCount + ' 篇</span>' +
        '<span class="sc-go">进入 →</span></div>';
      card.addEventListener('click', () => openScene(sc.id));
      grid.appendChild(card);
    });
  }

  // 本周足迹：近 7 天新学词 / 精读篇 / 学习天数 + 日历点阵
  function renderWeekFootprint() {
    const days = [];
    const dow = ['日', '一', '二', '三', '四', '五', '六'];
    const todayStr = today();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * DAY);
      const key = d.toISOString().slice(0, 10);
      days.push({ key, num: d.getDate(), label: dow[d.getDay()], studied: !!progress.dayLog[key] && (progress.dayLog[key].words + progress.dayLog[key].passages) > 0, today: key === todayStr });
    }
    let weekWords = 0, weekPassages = 0, weekDays = 0;
    days.forEach(d => {
      const rec = progress.dayLog[d.key];
      if (rec) { weekWords += rec.words || 0; weekPassages += rec.passages || 0; if ((rec.words || 0) + (rec.passages || 0) > 0) weekDays++; }
    });
    if ($('weekWords')) $('weekWords').textContent = weekWords;
    if ($('weekPassages')) $('weekPassages').textContent = weekPassages;
    if ($('weekDays')) $('weekDays').textContent = weekDays;
    if ($('weekSub')) $('weekSub').textContent = weekDays >= 3 ? '这周很稳，继续保持' : '每天一点点，进步看得见';
    const cal = $('weekCalendar');
    if (cal) {
      cal.innerHTML = days.map(d =>
        '<div class="fp-day' + (d.studied ? ' studied' : '') + (d.today ? ' today' : '') + '">' +
        '<div class="fp-dot">' + (d.studied ? '<span class="fp-tick">✓</span>' : d.num) + '</div>' +
        '<div class="fp-label">' + (d.today ? '今天' : d.label) + '</div></div>'
      ).join('');
    }
  }

  function shade(hex, amt) {
    try {
      const n = parseInt(hex.replace('#', ''), 16);
      const r = clamp((n >> 16) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
      return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    } catch (e) { return hex; }
  }

  // 场景关联的课程（支持课程ID如 F1 或关卡ID如 F4-1）
  function resolveLessons(ids) {
    const out = [];
    (ids || []).forEach(id => {
      const course = COURSES.find(c => c.id === id);
      if (course) { course.lessons.forEach(l => out.push(Object.assign({ courseColor: course.color, courseTitle: course.title }, l))); return; }
      const lesson = ALL_LESSONS.find(l => l.id === id);
      if (lesson) out.push(Object.assign({ courseColor: lesson.course.color, courseTitle: lesson.course.title }, lesson));
    });
    return out;
  }
  // 场景涉及的语篇重点词（去重）
  function scenePassageWords(sc) {
    const map = {};
    PASSAGES.filter(p => (sc.cats || []).indexOf(p.cat) >= 0).forEach(p => (p.paras || []).forEach(pa => (pa.words || []).forEach(w => {
      const k = keyOfWord(w.w); if (!map[k]) map[k] = { es: w.w, zh: w.m, _k: k };
    })));
    return Object.keys(map).map(k => map[k]);
  }

  // ---------- 场景详情 ----------
  let curScene = null;
  let passageLevelFilter = 'all';
  function openScene(id) {
    const sc = SCENES.find(s => s.id === id);
    if (!sc) { toast('场景不存在'); return; }
    curScene = sc;
    passageLevelFilter = 'all';
    showView('viewScene');
    $('sceneTitle').textContent = sc.name;
    $('sceneSub').textContent = sc.sub;
    $('sceneDesc').textContent = sc.desc;
    renderSceneTab('words');
    window.scrollTo(0, 0);
  }
  function renderSceneTab(tab) {
    document.querySelectorAll('.seg').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    // 关键：同步切换两个内容面板的显示，否则语篇被填进隐藏面板导致“看不到”
    const pw = $('paneWords'), pp = $('panePassages');
    if (pw) pw.classList.toggle('hidden', tab !== 'words');
    if (pp) pp.classList.toggle('hidden', tab !== 'passages');
    if (tab === 'words') renderSceneWords(); else renderScenePassages();
  }
  function renderSceneWords() {
    const pane = $('paneWords'), lessons = resolveLessons(curScene.lessons);
    let html = '';
    // 攒词引导
    html += '<div class="word-intro"><div class="wi-txt"><b>先快速攒词，再读真实语篇</b>' +
      '<p>点开关卡先看词卡学习，再做题巩固。语篇里的重点词直接在文章中点词查看，不用在这里重复背。</p></div>' +
      '<button class="btn-primary" id="sceneStartAll" style="padding:11px 18px;font-size:13px">开始攒词</button></div>';
    // 课程关卡
    if (lessons.length) {
      html += '<div class="group-label">核心词汇关卡</div><div class="list-group">';
      lessons.forEach(l => {
        const total = l.items.length, done = l.items.filter(it => progress.learned[keyOfWord(it.es)]).length;
        const complete = done === total;
        html += '<button class="list-row" data-lesson="' + esc(l.id) + '">' +
          '<span class="lr-badge" style="background:linear-gradient(145deg,' + esc(l.courseColor) + ',' + shade(l.courseColor, -18) + ')">' + done + '/' + total + '</span>' +
          '<span class="lr-body"><span class="lr-title">' + esc(l.title) + '</span><span class="lr-sub">' + total + ' 个词</span></span>' +
          '<span class="lr-right">' + (complete ? '<span class="lr-done">已完成</span>' : '<span class="lr-go">学习 →</span>') + '</span></button>';
      });
      html += '</div>';
    }
    if (!lessons.length) html += emptyState('这个场景的词汇正在补充中');
    pane.innerHTML = html;
    pane.querySelectorAll('[data-lesson]').forEach(b => b.addEventListener('click', () => openStudy(b.dataset.lesson)));
    const startAll = $('sceneStartAll');
    if (startAll) startAll.addEventListener('click', () => {
      if (!lessons.length) { toast('这个场景暂无词汇关卡'); renderSceneTab('passages'); return; }
      openStudy(lessons[0].id);
    });
  }
  function renderScenePassages() {
    const pane = $('panePassages');
    // 难度筛选：只列出本场景里实际出现的难度，从易到难
    const sceneAll = PASSAGES.filter(p => (curScene.cats || []).indexOf(p.cat) >= 0);
    const levels = ['A2', 'B1', 'B2'].filter(l => sceneAll.some(p => p.level === l));
    const fav = progress.favClub || '';
    let html = '<div class="passage-filters"><span class="pf-label">难度</span>' +
      '<button class="pf-btn' + (passageLevelFilter === 'all' ? ' active' : '') + '" data-lv="all">全部</button>';
    levels.forEach(l => {
      html += '<button class="pf-btn' + (passageLevelFilter === l ? ' active' : '') + '" data-lv="' + l + '">' + l + '</button>';
    });
    html += '</div>';
    if (fav) html += '<div class="fav-note">已优先显示你支持的 ' + esc(fav) + ' 语篇</div>';

    let base = passageLevelFilter === 'all' ? sceneAll : sceneAll.filter(p => p.level === passageLevelFilter);
    // 真实原文优先；同组内按球队交错轮转，避免皇马扎堆
    const byReal = base.filter(p => p.real), byWritten = base.filter(p => !p.real);
    const interleave = arr => {
      const groups = {};
      arr.forEach(p => { const k = p.club || '综合'; (groups[k] = groups[k] || []).push(p); });
      // 主队排到最前，其余按原顺序
      const keys = Object.keys(groups).sort((a, b) => {
        if (a === fav) return -1;
        if (b === fav) return 1;
        return 0;
      });
      const out = [];
      let i = 0;
      while (out.length < arr.length) {
        keys.forEach(k => { if (groups[k][i]) out.push(groups[k][i]); });
        i++;
      }
      return out;
    };
    let list = interleave(byReal).concat(interleave(byWritten));
    // 主队整体提前（真实组里若有主队，把它提到最前）
    if (fav) {
      list = list.filter(p => p.club === fav).concat(list.filter(p => p.club !== fav));
    }
    if (!list.length) { pane.innerHTML = html + emptyState('文', '这个难度下暂时没有语篇，换个难度试试'); }
    else {
      html += '<div class="passage-list">';
      list.forEach(p => {
        const done = !!progress.passagesDone[p.id];
        const clubColor = clubColorOf(p.club);
        const badge = p.real
          ? '<span class="pc-real">官网原文</span>'
          : '<span class="pc-written">教学编写</span>';
        html += '<button class="passage-card" data-passage="' + esc(p.id) + '">' +
          '<div class="pc-top"><span class="pc-club" style="background:' + (fav && p.club === fav ? 'var(--accent)' : clubColor) + '">' + esc(p.club || '综合') + '</span>' +
          '<span class="pc-level">' + esc(p.level) + '</span>' + badge + (done ? '<span class="pc-done">已精读</span>' : '') + '</div>' +
          '<div class="pc-title">' + esc(p.title) + '</div>' +
          '<div class="pc-src">' + esc(p.source) + '</div>' +
          '<div class="pc-foot"><span>' + (p.paras || []).length + ' 段</span>' +
          '<span>' + (p.paras || []).reduce((s, x) => s + x.words.length, 0) + ' 词</span></div></button>';
      });
      html += '</div>';
      pane.innerHTML = html;
    }
    pane.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => {
      passageLevelFilter = b.dataset.lv;
      renderScenePassages();
    }));
    pane.querySelectorAll('[data-passage]').forEach(b => b.addEventListener('click', () => openPassage(b.dataset.passage)));
  }
  function clubColorOf(club) {
    if (club === '巴萨') return 'linear-gradient(145deg,#9b1a4a,#6d1233)';
    if (club === '马竞') return 'linear-gradient(145deg,#d0322a,#a0221c)';
    if (club === '皇马') return 'linear-gradient(145deg,#1b3a8f,#0f2560)';
    if (club === '塞维利亚') return 'linear-gradient(145deg,#c8102e,#8a0b20)';
    if (club === '贝蒂斯') return 'linear-gradient(145deg,#00954d,#006b38)';
    if (club === '瓦伦西亚') return 'linear-gradient(145deg,#ee8100,#b36000)';
    if (club === '毕尔巴鄂') return 'linear-gradient(145deg,#c0392b,#7d241b)';
    if (club === '皇家社会') return 'linear-gradient(145deg,#2b7fc4,#1b5a8f)';
    return 'linear-gradient(145deg,#34c77b,#0b7a52)';
  }
  function emptyState(a, b) {
    // 兼容两种调用：emptyState(text) 或 emptyState(icon, text)
    const text = (b === undefined) ? a : b;
    return '<div class="empty-state"><h3>暂无内容</h3><p>' + esc(text) + '</p></div>';
  }

  // ---------- 语篇阅读器 ----------
  let curPassage = null;
  let zhVisible = true, sentenceMode = false, onlyLearnedMode = false;
  function openPassage(id) {
    const p = PASSAGES.find(x => x.id === id);
    if (!p) { toast('语篇不存在'); return; }
    curPassage = p; zhVisible = true; sentenceMode = false; onlyLearnedMode = false;
    showView('viewPassage');
    const c = PASSAGE_CATS[p.cat] || { name: '语篇' };
    const tag = $('pdClubTag');
    tag.textContent = p.club || '综合';
    tag.style.background = clubColorOf(p.club || '皇马');
    $('pdTitle').textContent = p.title;
    $('pdLevel').textContent = '难度 ' + p.level;
    $('pdParas').textContent = (p.paras || []).length + ' 段';
    $('pdWords').textContent = (p.paras || []).reduce((s, x) => s + x.words.length, 0) + ' 重点词';
    $('pdContext').textContent = p.context || '';
    $('pdSource').textContent = p.source || '';
    const link = $('pdSourceLink');
    if (p.url) { link.href = p.url; link.classList.remove('hidden'); } else { link.classList.add('hidden'); }
    const toolZh = $('toolZh'); toolZh.textContent = '隐藏中文'; toolZh.classList.remove('on');
    const toolOnly = $('toolOnlyLearned'); if (toolOnly) { toolOnly.textContent = '只看已学词'; toolOnly.classList.remove('on'); }
    const toolSent = $('toolSentence'); if (toolSent) { toolSent.textContent = '逐句对照'; toolSent.classList.remove('on'); }
    // 预计阅读时长：按西语词数估算（约 130 词/分钟）
    const esWords = (p.paras || []).reduce((s, x) => s + String(x.es || '').split(/\s+/).filter(Boolean).length, 0);
    const minutes = Math.max(1, Math.round(esWords / 130));
    if ($('pdReadHint')) $('pdReadHint').textContent = '全文约 ' + minutes + ' 分钟 · ' + esWords + ' 词';
    if ($('pdReadFill')) { $('pdReadFill').style.width = '0%'; }
    if ($('pdReadPct')) $('pdReadPct').textContent = '0%';
    const done = !!progress.passagesDone[p.id];
    $('pdDone').textContent = done ? '已完成 · 再读一遍' : '完成精读';
    renderParas();
    renderPassageQuiz();
    renderPassageWordbank();
    window.scrollTo(0, 0);
  }

  // 对一段西语文本做“重点词 + 词典词”高亮，返回带 .pd-word 的 HTML
  function highlightText(raw, words) {
    const esHtml = esc(raw);
    const matches = [];
    const used = [];
    (words || []).forEach(w => {
      const cands = (w.form && w.form.length) ? w.form : [w.w];
      let found = null;
      for (let ci = 0; ci < cands.length && !found; ci++) {
        const needle = cands[ci];
        if (!needle) continue;
        const re = new RegExp(escapeRegExp(esc(needle)), 'gi');
        let m;
        while ((m = re.exec(esHtml)) !== null) {
          const s = m.index, e = s + m[0].length;
          const overlap = used.some(u => !(e <= u[0] || s >= u[1]));
          if (!overlap) { found = { s, e, w, shown: m[0] }; break; }
          if (m.index + m[0].length >= esHtml.length) break;
        }
      }
      if (found) { matches.push(found); used.push([found.s, found.e]); }
    });
    const dictRe = /[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g;
    let dm;
    while ((dm = dictRe.exec(esHtml)) !== null) {
      const s = dm.index, e = s + dm[0].length;
      if (used.some(u => !(e <= u[0] || s >= u[1]))) continue;
      const hit = lookupWord(dm[0]);
      if (!hit) continue;
      used.push([s, e]);
      matches.push({ s, e, w: { w: hit.w, m: hit.m }, shown: dm[0], lite: true });
    }
    matches.sort((a, b) => a.s - b.s);
    let out = esHtml;
    for (let i = matches.length - 1; i >= 0; i--) {
      const mt = matches[i];
      const k = keyOfWord(mt.w.w);
      const added = !!progress.learned[k];
      const srs = progress.srs[k];
      const mastered = !!(srs && srs.level >= 5);
      const safeShown = esc(mt.shown);
      const safeW = esc(mt.w.w), safeM = esc(mt.w.m);
      const cls = ['pd-word', mt.lite ? 'lite' : '', added ? 'learned' : '', mastered ? 'mastered' : ''].filter(Boolean).join(' ');
      const span = '<span class="' + cls + '" data-k="' + esc(k) + '">' +
        '<span class="w">' + safeShown + '</span>' +
        '<span class="pop">' +
        '<div class="pw-es">' + safeW + '</div>' +
        '<div class="pw-syll">' + syllabifyHTML(mt.shown) + '</div>' +
        '<div class="pw-zh">' + safeM + '</div>' +
        '<button class="pw-speak" data-say="' + safeW + '">读这个词</button>' +
        '<button class="pw-add' + (added ? ' added' : '') + '" data-k="' + esc(k) + '" data-w="' + safeW + '" data-m="' + safeM + '">' +
        (added ? '已在背诵库' : '加入背诵') + '</button></span></span>';
      out = out.slice(0, mt.s) + span + out.slice(mt.e);
    }
    return out;
  }
  function splitSentences(text) {
    return String(text || '').split(/(?<=[.!?。！？])\s+/).map(x => x.trim()).filter(Boolean);
  }
  function renderParas() {
    const wrap = $('pdBody');
    const p = curPassage;
    let html = '';
    (p.paras || []).forEach((pa, pi) => {
      const head = '<div class="pd-para-head"><span class="pd-para-num">段落 ' + (pi + 1) + ' / ' + (p.paras || []).length + '</span>' +
        '<button class="pd-para-speak" data-speak="' + esc(pa.es) + '">朗读本段</button></div>';
      let esPart, zhPart;
      if (sentenceMode) {
        const esSents = splitSentences(pa.es);
        const zhSents = splitSentences(pa.zh);
        esPart = esSents.map((sent, si) =>
          '<div class="pd-sentence">' +
          '<button class="sent-speak" data-speak="' + esc(sent) + '">读</button>' +
          '<span class="pd-es">' + highlightText(sent, pa.words) + '</span>' +
          (zhSents[si] ? '<div class="pd-zh">' + esc(zhSents[si]) + '</div>' : '') + '</div>'
        ).join('');
        zhPart = zhSents.length ? '' : '<div class="pd-zh">' + esc(pa.zh) + '</div>';
      } else {
        esPart = '<div class="pd-es">' + highlightText(pa.es, pa.words) + '</div>';
        zhPart = '<div class="pd-zh">' + esc(pa.zh) + '</div>';
      }
      html += '<div class="pd-para' + (zhVisible ? '' : ' hide-zh') + '" data-pi="' + pi + '">' + head + esPart + zhPart + '</div>';
    });
    wrap.innerHTML = html;
    wrap.classList.toggle('only-learned', onlyLearnedMode);
    // 点词/加入背诵/朗读/关闭弹层：统一在 bindEvents 用事件委托处理（避免监听器累积）
  }

  function renderPassageWordbank() {
    const p = curPassage, wrap = $('pdWordbank');
    const map = {};
    (p.paras || []).forEach(pa => (pa.words || []).forEach(w => { const k = keyOfWord(w.w); if (!map[k]) map[k] = w; }));
    const keys = Object.keys(map);
    let html = '<div class="group-label">本篇重点词 · ' + keys.length + ' 个</div><div class="chip-cloud">';
    keys.forEach(k => {
      const w = map[k], added = !!progress.learned[k];
      html += '<button class="word-chip' + (added ? ' learned' : '') + '" data-k="' + esc(k) + '" data-w="' + esc(w.w) + '" data-m="' + esc(w.m) + '">' +
        '<span class="es">' + esc(w.w) + '</span><span class="zh">' + esc(w.m) + '</span></button>';
    });
    html += '</div>';
    wrap.innerHTML = html;
    wrap.querySelectorAll('.word-chip').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      toggleWord(k, { zh: b.dataset.m, from: 'passage:' + p.id });
      b.classList.toggle('learned', !!progress.learned[k]);
      renderParas();
    }));
  }

  function renderPassageQuiz() {
    const wrap = $('pdQuiz'), p = curPassage;
    const quiz = p.quiz || [];
    if (!quiz.length) { wrap.innerHTML = ''; return; }
    let html = '<details class="quiz-fold"><summary>检验理解 · ' + quiz.length + ' 题（选做）</summary><div class="quiz-fold-body">';
    quiz.forEach((q, qi) => {
      html += '<div class="quiz-card" data-q="' + qi + '"><div class="quiz-q">' + esc(q.q) + '</div><div class="quiz-opts">';
      q.options.forEach((o, oi) => html += '<button class="quiz-opt" data-o="' + oi + '"><span class="qk">' + 'ABCD'[oi] + '</span>' + esc(o) + '</button>');
      html += '</div><div class="quiz-explain"><b>解析：</b>' + esc(q.explain) + '</div></div>';
    });
    html += '</div></details>';
    wrap.innerHTML = html;
    wrap.querySelectorAll('.quiz-card').forEach(card => {
      const qi = +card.dataset.q, q = quiz[qi];
      card.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
        if (card.dataset.done) return;
        card.dataset.done = '1';
        const pick = +b.dataset.o;
        card.querySelectorAll('.quiz-opt').forEach((o, i) => {
          o.classList.add('locked');
          if (i === q.answer) o.classList.add('right');
          else if (i === pick) o.classList.add('wrong');
        });
        card.querySelector('.quiz-explain').classList.add('show');
      }));
    });
  }

  // ---------- 练习引擎 ----------
  let session = null;
  function distractors(item, field, n) {
    const pool = REVIEW_ITEMS.filter(it => it._k !== item._k && it[field] && it[field] !== item[field]);
    const same = pool.filter(it => it.cat === item.cat);
    const src = same.length >= n ? same : pool;
    if (!src.length) return [];
    return shuffle(src).slice(0, n).map(i => i[field]);
  }
  function makeQuestion(item, forcedType) {
    const isSingle = item.type === 'word' || item.type === 'grammar' || !item.type;
    let type = forcedType;
    if (!type) {
      const types = isSingle
        ? ['choiceCnEs', 'choiceEsCn', 'listen', 'spell', 'match']
        : ['choiceCnEs', 'choiceEsCn', 'listen', 'unscramble', 'fillblank'];
      type = shuffle(types)[0];
    }
    const q = { type, item, ex: item.ex || '', exZh: item.exZh || '' };
    const zhOpts = () => { const d = distractors(item, 'zh', 3); return shuffle([item.zh].concat(d)); };
    const esOpts = () => { const d = distractors(item, 'es', 3); return shuffle([item.es].concat(d)); };
    if (type === 'choiceCnEs') { q.prompt = item.es; q.speakPrompt = item.es; q.hint = '选出正确的中文意思'; q.badge = '选择题 · 西译中'; q.options = zhOpts(); q.answer = item.zh; }
    else if (type === 'choiceEsCn') { q.prompt = item.zh; q.hint = '选出正确的西班牙语'; q.badge = '选择题 · 中译西'; q.options = esOpts(); q.answer = item.es; }
    else if (type === 'listen') { q.prompt = '听一听'; q.speakPrompt = item.es; q.hint = '点击播放，选出你听到的意思'; q.badge = '听力 · 听音辨义'; q.options = zhOpts(); q.answer = item.zh; }
    else if (type === 'match') { q.prompt = item.zh || '选中文字'; q.speakPrompt = item.es; q.hint = '根据中文提示选出对应的西语词'; q.badge = '词汇 · 中西对应'; q.options = esOpts(); q.answer = item.es; }
    else if (type === 'spell') { q.prompt = item.zh; q.speakPrompt = item.es; q.hint = '根据中文拼出西班牙语（不区分大小写、重音）'; q.badge = '拼写 · 写出单词'; q.answer = item.es; }
    else if (type === 'fillblank') {
      if (item.ex && norm(item.ex).indexOf(norm(item.es)) >= 0) {
        const re = new RegExp(escapeRegExp(item.es), 'i');
        q.blankSentence = item.ex.replace(re, '______'); q.prompt = q.blankSentence;
        q.hint = '填入缺少的西语（词义：' + item.zh + '）'; q.badge = '填空 · 补全句子'; q.answer = item.es;
      } else return makeQuestion(item, 'choiceCnEs');
    } else if (type === 'unscramble') { q.pieces = shuffle(item.es.split(' ')); q.prompt = item.zh; q.hint = '按顺序点击词块，组成正确的西语'; q.badge = '组句 · 连词成句'; q.answer = item.es; }
    else return makeQuestion(item, 'choiceCnEs');
    return q;
  }
  function buildLessonQuestions(lesson) {
    const qs = (lesson.items || []).map(it => {
      const k = keyOfWord(it.es);
      return makeQuestion(Object.assign({ _k: k }, it));
    });
    shuffle(lesson.items || []).slice(0, 2).forEach(it => { const k = keyOfWord(it.es); qs.push(makeQuestion(Object.assign({ _k: k }, it), 'listen')); });
    return shuffle(qs);
  }
  function buildReviewQuestions(items) { return shuffle(items).slice(0, 20).map(it => makeQuestion(it)); }

  // 背诵库：列出所有已加入背诵的词（课程词+语篇词），可查看、朗读、移除
  function openLibrary() {
    showView('viewLibrary');
    renderLibrary();
    window.scrollTo(0, 0);
  }
  function renderLibrary() {
    const keys = Object.keys(progress.learned || {});
    $('librarySub').textContent = keys.length
      ? '共 ' + keys.length + ' 个词，都在这里。点「移除」可从背诵库删除。'
      : '还没有词。读语篇或做关卡时点「加入背诵」就会出现在这里。';
    let html = '';
    if (!keys.length) {
      html = '<div class="empty-state"><h3>背诵库是空的</h3><p>去语篇里点词，或在关卡学习页把词加入背诵库。</p></div>';
    } else {
      html = '<div class="library-list">';
      keys.forEach(k => {
        const item = ITEM_BY_KEY[k] || {};
        const meta = progress.passageWords[k] || {};
        const es = item.es || meta.w || k;
        const zh = item.zh || meta.zh || '（暂无释义）';
        const ex = item.ex || '';
        const from = meta.from || '';
        const srs = progress.srs[k];
        const level = srs ? (srs.level || 0) : 0;
        const lvlTxt = ['新词', '学习中', '熟悉', '掌握'][Math.min(level, 3)];
        html += '<div class="library-item">' +
          '<div class="li-main"><div class="li-es">' + esc(es) + '</div>' +
          '<div class="li-zh">' + esc(zh) + '</div>' +
          (ex ? '<div class="li-ex">' + esc(ex) + '</div>' : '') +
          '<div class="li-meta"><span class="li-lv lv' + Math.min(level, 3) + '">' + lvlTxt + '</span>' +
          (from ? '<span class="li-from">' + esc(from.replace('passage:', '语篇 · ')) + '</span>' : '') + '</div></div>' +
          '<div class="li-actions"><button class="li-speak" data-speak="' + esc(es) + '">朗读</button>' +
          '<button class="li-remove" data-k="' + esc(k) + '">移除</button></div></div>';
      });
      html += '</div>';
    }
    $('libraryBody').innerHTML = html;
  }

  // 先学词卡：点关卡先进入这里，看完词条再点“开始测试”进入题目
  let curStudyLessonId = null;
  function openStudy(id) {
    const l = ALL_LESSONS.find(x => x.id === id);
    if (!l) { toast('关卡不存在'); return; }
    const items = l.items || [];
    if (!items.length) { toast('这个关卡还没有内容'); return; }
    curStudyLessonId = id;
    showView('viewStudy');
    $('studyTitle').textContent = l.title;
    $('studySub').textContent = (l.courseTitle || '核心词汇') + ' · 共 ' + items.length + ' 词';
    let html = '<div class="study-lead"><span>先过一遍这些词，看懂例句和用法，再去做题。已认识的可以直接跳过。</span>' +
      '<button class="study-test-top" id="studyTestTop">已学会，直接测试 →</button></div><div class="study-cards">';
    items.forEach((it) => {
      const k = keyOfWord(it.es);
      const learned = !!progress.learned[k];
      html += '<div class="study-card' + (learned ? ' learned' : '') + '">' +
        '<div class="sc-top"><span class="sc-es">' + esc(it.es) + '</span>' +
        '<button class="sc-speak" data-speak="' + esc(it.es) + '">朗读</button></div>' +
        '<div class="sc-zh">' + esc(it.zh) + '</div>' +
        ((it.ex || it.tip) ? '<details class="sc-more"><summary>看例句和用法</summary>' +
          (it.ex ? '<div class="sc-ex"><button class="sent-speak" data-speak="' + esc(it.ex) + '">读例句</button>' + esc(it.ex) + '</div>' : '') +
          (it.exZh ? '<div class="sc-ex-zh">' + esc(it.exZh) + '</div>' : '') +
          (it.tip ? '<div class="sc-tip">' + esc(it.tip) + '</div>' : '') + '</details>' : '') +
        '<div class="sc-quick"><button class="sc-know" data-k="' + esc(k) + '" data-w="' + esc(it.es) + '" data-zh="' + esc(it.zh) + '">认识</button>' +
        '<button class="sc-dontknow" data-k="' + esc(k) + '" data-w="' + esc(it.es) + '" data-zh="' + esc(it.zh) + '">不认识</button></div>' +
        '<button class="sc-add' + (learned ? ' added' : '') + '" data-k="' + esc(k) + '" data-w="' + esc(it.es) + '" data-zh="' + esc(it.zh) + '">' +
        (learned ? '已在背诵库' : '加入背诵库') + '</button></div>';
    });
    html += '</div>';
    $('studyBody').innerHTML = html;
    window.scrollTo(0, 0);
  }
  function startLesson(id) {
    const l = ALL_LESSONS.find(x => x.id === id);
    if (!l) { toast('关卡不存在'); return; }
    const qs = buildLessonQuestions(l);
    if (!qs.length) { toast('这个关卡还没有内容'); return; }
    session = { mode: 'lesson', title: l.title, questions: qs, index: 0, results: {}, correct: 0, lessonId: id };
    enterLesson();
  }
  // 欠账排序：错词最优先，其次越不熟（level 低）越优先，再按逾期越久越优先
  function priorityReviewItems() {
    const now = Date.now();
    const seen = {}, pool = [];
    wrongItems().concat(dueItems()).forEach(it => {
      if (seen[it._k]) return;
      seen[it._k] = 1;
      const s = progress.srs[it._k] || {};
      const inWrong = !!progress.wrongBook[it._k];
      const level = s.level || 0;
      const overdueDays = s.due ? (now - s.due) / DAY : 0;
      const score = (inWrong ? 1000 : 0) + (5 - Math.min(level, 5)) * 100 + Math.min(overdueDays, 30);
      pool.push({ it, score });
    });
    pool.sort((a, b) => b.score - a.score);
    return pool.map(x => x.it);
  }
  function startReview() {
    // 每天复习 = 错词 + 到期词，按"最该记的"排序，一次消化一批 20 个
    const items = priorityReviewItems();
    if (!items.length) { toast('今天没有要复习的词，先去学新内容吧'); return; }
    const batch = items.slice(0, 20);
    const total = items.length;
    const extra = total > 20 ? '（共 ' + total + ' 个欠账，这是最该记的 20 个）' : '';
    session = { mode: 'review', title: '每日复习' + extra, questions: batch.map(it => makeQuestion(it)), index: 0, results: {}, correct: 0 };
    enterLesson();
  }
  function enterLesson() { showView('viewLesson'); renderQuestion(); }

  function renderQuestion() {
    const q = session.questions[session.index];
    session.answered = false;
    const body = $('lessonBody'), check = $('checkBtn');
    check.className = 'check-btn disabled'; check.textContent = '检查';
    $('lessonProgressFill').style.width = (session.index / session.questions.length * 100) + '%';
    $('lessonTitle').textContent = session.title + ' · ' + (session.index + 1) + '/' + session.questions.length;
    let html = '';
    // 新词“先输入后输出”：课程模式且首次遇到时，先在题目上方给出发音 + 例句
    const qk = q.item && q.item._k;
    if (session.mode === 'lesson' && qk && !progress.seenIntro[qk] && (q.item.ex || q.speakPrompt)) {
      html += '<div class="q-prep"><div class="qp-eyebrow">先听一遍，看例句</div>' +
        '<div class="qp-row"><span class="qp-es">' + esc(q.item.es || q.speakPrompt || '') + '</span>' +
        '<button class="qp-speak" data-say="' + esc(q.item.es || q.speakPrompt || '') + '">发音</button></div>' +
        (q.item.ex ? '<div class="qp-ex">' + esc(q.item.ex) + '</div>' : '') +
        (q.item.exZh ? '<div class="qp-ex-zh">' + esc(q.item.exZh) + '</div>' : '') +
        '<div class="qp-tip">看懂例句后，再回答下面的问题</div></div>';
      progress.seenIntro[qk] = true;
    }
    html += '<span class="q-badge">' + esc(q.badge || '练习') + '</span><div class="q-prompt">' + esc(q.prompt) + '</div><div class="q-hint">' + esc(q.hint || '') + '</div>';
    if (q.options) {
      if (q.type === 'listen') html += '<div class="listen-box"><button class="listen-btn text" id="listenBtn">播放</button><div class="listen-tip">点击播放，可重复听</div></div>';
      if (q.type === 'match') html += '<div class="match-prompt">' + esc(q.prompt) + '</div>';
      html += '<div class="options" id="options">';
      q.options.forEach((o, i) => html += '<button class="option" data-val="' + esc(o) + '"><span class="opt-key">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>');
      html += '</div>';
    } else if (q.type === 'spell' || q.type === 'fillblank') {
      html += '<input type="text" class="spell-input" id="spellInput" placeholder="输入西班牙语…" autocomplete="off" spellcheck="false">';
    } else if (q.type === 'unscramble') {
      html += '<div class="unscramble-area"><div class="unscramble-slots" id="unscrambleSlots"></div><div class="unscramble-pieces" id="unscramblePieces"></div></div>';
    }
    html += '<div id="feedbackSlot"></div>';
    body.innerHTML = html;

    if (q.speakPrompt && ['listen', 'spell', 'fillblank'].indexOf(q.type) >= 0) {
      const pb = $('playBtn') || $('listenBtn');
      if (pb) pb.addEventListener('click', () => speak(q.speakPrompt, 0.86));
    }
    const qpSpeak = body.querySelector('.qp-speak');
    if (qpSpeak) qpSpeak.addEventListener('click', () => { if (qpSpeak.dataset.say) speak(qpSpeak.dataset.say, 0.82); });
    if (q.options) {
      let selected = null;
      body.querySelectorAll('.option').forEach(opt => opt.addEventListener('click', () => {
        if (session.answered) return;
        selected = opt.dataset.val;
        body.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected'); check.className = 'check-btn';
      }));
      check.onclick = () => {
        if (session.answered || selected === null) return;
        const ok = norm(selected) === norm(q.answer);
        finishAnswer(ok);
        body.querySelectorAll('.option').forEach(o => {
          o.classList.add('disabled');
          if (norm(o.dataset.val) === norm(q.answer)) o.classList.add('correct');
          else if (o.dataset.val === selected) o.classList.add('wrong');
        });
      };
    } else if (q.type === 'spell' || q.type === 'fillblank') {
      const input = $('spellInput');
      input.addEventListener('input', () => check.className = input.value.trim() ? 'check-btn' : 'check-btn disabled');
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && !session.answered && input.value.trim()) check.click(); });
      check.onclick = () => {
        if (session.answered || !input.value.trim()) return;
        const ok = norm(input.value) === norm(q.answer);
        finishAnswer(ok); input.classList.add(ok ? 'correct' : 'wrong'); input.disabled = true;
      };
      setTimeout(() => { try { input.focus(); } catch (e) {} }, 120);
    } else if (q.type === 'unscramble') {
      let chosen = [];
      const slots = $('unscrambleSlots'), pieces = $('unscramblePieces');
      function draw() {
        slots.innerHTML = chosen.length ? chosen.map((w, i) => '<button class="piece chosen" data-i="' + i + '">' + esc(q.pieces[w]) + '</button>').join('') : '<span class="slots-hint">点击下方词块组词</span>';
        pieces.innerHTML = q.pieces.map((w, i) => '<button class="piece" data-i="' + i + '"' + (chosen.indexOf(i) >= 0 ? ' hidden' : '') + '>' + esc(w) + '</button>').join('');
        slots.querySelectorAll('.piece').forEach(b => b.onclick = () => { chosen.splice(+b.dataset.i, 1); draw(); check.className = chosen.length ? 'check-btn' : 'check-btn disabled'; });
        pieces.querySelectorAll('.piece').forEach(b => b.onclick = () => {
          if (session.answered) return;
          chosen.push(+b.dataset.i); draw(); check.className = chosen.length ? 'check-btn' : 'check-btn disabled';
        });
      }
      draw();
      check.onclick = () => {
        if (session.answered || !chosen.length) return;
        const built = chosen.map(i => q.pieces[i]).join(' ');
        finishAnswer(norm(built) === norm(q.answer));
      };
    }
  }

  function finishAnswer(correct, customMsg) {
    if (session.answered) return;
    session.answered = true;
    const q = session.questions[session.index], k = q.item._k;
    if (session.results[k] === undefined) session.results[k] = correct;
    if (correct) { session.correct++; }
    const fb = document.createElement('div');
    fb.className = 'feedback ' + (correct ? 'correct' : 'wrong');
    let title = correct ? '答对了' : '答错了';
    if (customMsg) title = customMsg;
    const ex = q.item.ex ? '<div class="fb-ex"><b>例句：</b>' + esc(q.item.ex) + '　' + esc(q.item.exZh) + '</div>' : '';
    fb.innerHTML = '<div class="fb-title">' + title + '</div><div>正确答案：<b>' + esc(q.answer) + '</b>' + (q.item.zh && q.answer !== q.item.zh ? '（' + esc(q.item.zh) + '）' : '') + '</div>' + ex;
    const slot = $('feedbackSlot'); slot.innerHTML = ''; slot.appendChild(fb);
    const btn = $('checkBtn'); btn.textContent = '继续 →'; btn.className = 'check-btn'; btn.onclick = nextQuestion;
  }
  function nextQuestion() {
    session.index++;
    if (session.index >= session.questions.length) finishSession(); else renderQuestion();
  }
  function updateStreak() {
    const t = today();
    if (progress.lastStudy === t) return;
    const y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    progress.streak = (progress.lastStudy === y) ? (progress.streak || 0) + 1 : 1;
    progress.lastStudy = t;
  }
  function finishSession() {
    Object.keys(session.results).forEach(k => {
      const item = ITEM_BY_KEY[k]; if (!item) return;
      const correct = session.results[k];
      if (session.mode === 'lesson') initNewWord(k, correct, item.zh ? { zh: item.zh, from: 'lesson' } : null);
      else reviewWord(k, correct);
      if (session.mode === 'lesson' && session.lessonId) progress.lessonDone[session.lessonId] = true;
    });
    updateStreak(); saveProgress();
    const total = session.questions.length, acc = total ? Math.round(session.correct / total * 100) : 0;
    $('resultMedal').textContent = acc >= 80 ? '优秀' : (acc >= 60 ? '良好' : '继续加油');
    $('resultTitle').textContent = acc >= 80 ? '太棒了，通关！' : '关卡完成！';
    const rest = session.mode === 'review' ? priorityReviewItems().length : 0;
    $('resultSub').textContent = session.mode === 'review'
      ? (rest > 0 ? '这批清完了，还有 ' + rest + ' 个欠账，想继续就再点一次每日复习。' : '欠账全部清完，记忆又加固了一层。')
      : '你又向听懂比赛迈进了一步。';
    $('resultCorrect').textContent = session.correct + '/' + total;
    $('resultOverlay').classList.remove('hidden');
  }

  // ---------- 事件绑定 ----------
  function bindEvents() {
    $('brandHome').addEventListener('click', () => { hideResult(); renderHome(); });
    $('topLib').addEventListener('click', () => { hideResult(); openLibrary(); });
    $('heroStart').addEventListener('click', () => {
      const due = dueItems().length;
      if (due > 0) { startReview(); return; }
      if (learnedCount() === 0) { openScene(SCENES[0].id); return; }
      // 已有基础：直接进入第一场景的真实语篇
      openScene(SCENES[0].id);
      setTimeout(() => renderSceneTab('passages'), 0);
    });
    // 场景页 tabs / 返回
    document.querySelectorAll('.seg').forEach(b => b.addEventListener('click', () => renderSceneTab(b.dataset.tab)));
    $('sceneBack').addEventListener('click', renderHome);
    // 语篇页
    $('passageBack').addEventListener('click', () => { if (curScene) openScene(curScene.id); else renderHome(); });
    $('toolZh').addEventListener('click', () => {
      zhVisible = !zhVisible;
      document.querySelectorAll('.pd-para').forEach(p => p.classList.toggle('hide-zh', !zhVisible));
      const b = $('toolZh'); b.textContent = zhVisible ? '隐藏中文' : '显示中文'; b.classList.toggle('on', !zhVisible);
    });
    const toolOnly = $('toolOnlyLearned');
    if (toolOnly) toolOnly.addEventListener('click', () => {
      onlyLearnedMode = !onlyLearnedMode;
      toolOnly.textContent = onlyLearnedMode ? '显示全部词' : '只看已学词';
      toolOnly.classList.toggle('on', onlyLearnedMode);
      $('pdBody').classList.toggle('only-learned', onlyLearnedMode);
    });
    const toolSent = $('toolSentence');
    if (toolSent) toolSent.addEventListener('click', () => {
      sentenceMode = !sentenceMode;
      toolSent.textContent = sentenceMode ? '返回整段' : '逐句对照';
      toolSent.classList.toggle('on', sentenceMode);
      renderParas();
    });
    $('pdDone').addEventListener('click', () => {
      if (!curPassage) return;
      const wasDone = !!progress.passagesDone[curPassage.id];
      progress.passagesDone[curPassage.id] = true;
      if (!wasDone) logToday('passages', 1);
      saveProgress();
      $('pdDone').textContent = '已完成 · 再读一遍';
    });
    // 背诵库
    $('libraryBack').addEventListener('click', renderHome);
    $('libraryReview').addEventListener('click', () => {
      const items = dueItems().concat(wrongItems());
      const keys = Object.keys(progress.learned || {});
      if (!keys.length && !items.length) { toast('背诵库是空的'); return; }
      // 用背诵库里的词生成复习题
      const review = keys.map(k => ITEM_BY_KEY[k] || progress.passageWords[k] && { _k: k, es: progress.passageWords[k].w, zh: progress.passageWords[k].zh }).filter(Boolean);
      session = { mode: 'review', title: '背诵库复习', questions: buildReviewQuestions(review.slice(0, 20)), index: 0, results: {}, correct: 0 };
      if (session.questions.length) enterLesson(); else toast('这些词暂时无法生成题目');
    });
    $('libraryAdd').addEventListener('click', () => {
      const es = prompt('输入要加入背诵的西语单词或短语：');
      if (!es || !es.trim()) return;
      const k = keyOfWord(es.trim());
      const zh = prompt('输入中文释义（可留空）：') || '（自定义词）';
      initNewWord(k, true, { zh: zh, w: es.trim(), from: '手动添加' });
      renderLibrary();
    });
    $('libraryBody').addEventListener('click', (e) => {
      const sp = e.target.closest('.li-speak');
      if (sp) { speak(sp.dataset.speak, 0.85); return; }
      const rm = e.target.closest('.li-remove');
      if (rm) {
        const k = rm.dataset.k;
        if (confirm('把这个词从背诵库移除？')) { toggleWord(k); renderLibrary(); }
      }
    });
    // 学习页（先学词卡）
    $('studyBack').addEventListener('click', () => { if (curScene) openScene(curScene.id); else renderHome(); });
    $('studyStartTest').addEventListener('click', () => { if (curStudyLessonId) startLesson(curStudyLessonId); });
    $('studyBody').addEventListener('click', (e) => {
      if (e.target.closest('#studyTestTop')) { if (curStudyLessonId) startLesson(curStudyLessonId); return; }
      const sp = e.target.closest('.sc-speak');
      if (sp) { speak(sp.dataset.speak, 0.85); return; }
      // 认识/不认识快速自评：都加入背诵库；“不认识”额外进错词优先复习
      const know = e.target.closest('.sc-know, .sc-dontknow');
      if (know) {
        const k = know.dataset.k;
        const unsure = know.classList.contains('sc-dontknow');
        if (!progress.learned[k]) toggleWord(k, { zh: know.dataset.zh, from: 'study' });
        if (unsure) { addWrong(k); saveProgress(); }
        const card = know.closest('.study-card'); if (card) card.classList.add('learned');
        if (card) {
          const add = card.querySelector('.sc-add');
          if (add) { add.classList.add('added'); add.textContent = '已在背诵库'; }
        }
        speak(know.dataset.w, 0.85);
        know.classList.add('picked');
        const sibling = know.parentElement.querySelector(unsure ? '.sc-know' : '.sc-dontknow');
        if (sibling) sibling.classList.remove('picked');
        return;
      }
      const add = e.target.closest('.sc-add');
      if (add) {
        const k = add.dataset.k;
        const inLib = toggleWord(k, { zh: add.dataset.zh, from: 'study' });
        add.classList.toggle('added', inLib);
        add.textContent = inLib ? '已在背诵库' : '加入背诵库';
        const card = add.closest('.study-card'); if (card) card.classList.toggle('learned', inLib);
      }
    });
    // 练习页
    $('closeLesson').addEventListener('click', () => { if (session && (session.mode === 'lesson')) { if (curScene) openScene(curScene.id); else renderHome(); } else renderHome(); });
    $('resultBack').addEventListener('click', () => { hideResult(); if (session && session.mode === 'lesson' && curScene) openScene(curScene.id); else renderHome(); });
    $('resetBtn').addEventListener('click', () => {
      if (confirm('确定重置所有学习进度吗？此操作不可恢复。')) {
        progress = freshProgress(); saveProgress(); renderHome(); toast('进度已重置');
      }
    });
    // 数据转移
    $('transferBtn').addEventListener('click', () => {
      $('transferOut').value = encodeTransfer(progress);
      $('transferIn').value = '';
      $('transferOverlay').classList.remove('hidden');
    });
    $('transferClose').addEventListener('click', () => $('transferOverlay').classList.add('hidden'));
    $('transferOverlay').addEventListener('click', e => { if (e.target === $('transferOverlay')) $('transferOverlay').classList.add('hidden'); });
    $('transferCopy').addEventListener('click', () => {
      const ta = $('transferOut');
      let done = false;
      try {
        ta.select(); ta.setSelectionRange(0, ta.value.length);
        done = document.execCommand('copy');
      } catch (e) {}
      if (!done && navigator.clipboard) {
        navigator.clipboard.writeText(ta.value).then(() => toast('转移码已复制，发给自己吧')).catch(() => toast('复制失败，请手动长按选中复制'));
      } else {
        toast(done ? '转移码已复制，发给自己吧' : '请手动长按选中复制');
      }
    });
    $('transferImport').addEventListener('click', () => {
      const code = $('transferIn').value;
      if (!code.trim()) { toast('请先粘贴转移码'); return; }
      let imported;
      try { imported = decodeTransfer(code); }
      catch (e) { toast('转移码无效：' + (e.message || '无法识别')); return; }
      if (!confirm('导入会覆盖这台设备当前的全部学习进度，确定继续吗？')) return;
      progress = imported; saveProgress();
      $('transferOverlay').classList.add('hidden');
      renderHome();
      toast('导入成功，进度已恢复');
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!$('resultOverlay').classList.contains('hidden')) hideResult();
      if (!$('transferOverlay').classList.contains('hidden')) $('transferOverlay').classList.add('hidden');
    });

    // 语篇正文统一事件委托（只注册一次，避免累积监听器 bug）
    document.addEventListener('click', (e) => {
      const body = $('pdBody');
      if (!body || $('viewPassage').classList.contains('hidden')) return;
      const addBtn = e.target.closest('.pd-word .pw-add');
      if (addBtn) {
        e.stopPropagation();
        const k = addBtn.dataset.k;
        const inLib = toggleWord(k, { zh: addBtn.dataset.m, from: 'passage:' + (curPassage && curPassage.id) });
        addBtn.classList.toggle('added', inLib);
        addBtn.textContent = inLib ? '已在背诵库' : '加入背诵';
        // 同步词 span 的 learned class（只看已学词/变灰依赖它）
        const box = addBtn.closest('.pd-word');
        if (box) box.classList.toggle('learned', inLib);
        // 词表同步（加入或移除都同步）
        const chips = document.querySelectorAll('#pdWordbank .word-chip');
        for (let ci = 0; ci < chips.length; ci++) { if (chips[ci].dataset.k === k) { chips[ci].classList.toggle('learned', inLib); break; } }
        return;
      }
      // 读单词（弹层内小喇叭）
      const sayBtn = e.target.closest('.pd-word .pw-speak');
      if (sayBtn) {
        e.stopPropagation();
        if (sayBtn.dataset.say) speak(sayBtn.dataset.say, 0.8);
        return;
      }
      // 逐句朗读
      const sentBtn = e.target.closest('.sent-speak');
      if (sentBtn) {
        e.stopPropagation();
        if (sentBtn.dataset.speak) speak(sentBtn.dataset.speak, 0.82);
        return;
      }
      const wEl = e.target.closest('.pd-word .w');
      if (wEl) {
        e.stopPropagation();
        const box = wEl.closest('.pd-word');
        const wasOpen = box.classList.contains('open');
        document.querySelectorAll('#pdBody .pd-word.open').forEach(o => o.classList.remove('open'));
        if (!wasOpen) {
          box.classList.add('open');
          // 边界检测：弹层默认向左展开，若右侧溢出则改为右对齐
          const pop = box.querySelector('.pop');
          if (pop) {
            pop.classList.remove('align-right');
            const rect = pop.getBoundingClientRect();
            if (rect.right > window.innerWidth - 8) pop.classList.add('align-right');
          }
        }
        return;
      }
      // 点"朗读本段"按钮：朗读该段（唯一朗读入口，正文点击不再朗读）
      const speakBtn = e.target.closest('.pd-para-speak');
      if (speakBtn) {
        e.stopPropagation();
        if (speakBtn.dataset.speak) speak(speakBtn.dataset.speak, 0.82);
        return;
      }
      // 点在词条/释义弹层内部（原形、释义、空白处）：保持弹层，绝不朗读段落
      if (e.target.closest('.pd-word')) return;
      // 点击其它位置只关闭弹层，不朗读
      document.querySelectorAll('#pdBody .pd-word.open').forEach(o => o.classList.remove('open'));
    });
    // 语篇阅读进度：随整页滚动更新进度条
    window.addEventListener('scroll', () => {
      const view = $('viewPassage');
      if (!view || view.classList.contains('hidden')) return;
      const body = $('pdBody');
      if (!body) return;
      const rect = body.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.5;
      let pct = total > 0 ? (window.innerHeight * 0.5 - rect.top) / total : 1;
      pct = clamp(pct, 0, 1);
      const p = Math.round(pct * 100);
      if ($('pdReadFill')) $('pdReadFill').style.width = p + '%';
      if ($('pdReadPct')) $('pdReadPct').textContent = p + '%';
      // 吸顶状态：进度条顶部到达视口顶部时加分隔线
      const bar = document.querySelector('.pd-readbar');
      if (bar) bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0.5);
    }, { passive: true });
  }
  function hideResult() { $('resultOverlay').classList.add('hidden'); }

  if ('speechSynthesis' in window) { try { window.speechSynthesis.getVoices(); } catch (e) {} }
  bindEvents();
  renderHome();
})();
