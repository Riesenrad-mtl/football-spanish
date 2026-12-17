/* 生成“语篇高频词”专项课程：从语篇抽真实例句，把没进核心表的高频词编成关卡 */
const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..');
const { DICT } = require(path.join(BASE, 'js/dict.js'));
const { PASSAGES } = require(path.join(BASE, 'js/passages.js'));
const { ALL_ITEMS } = require(path.join(BASE, 'js/data.js'));

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const core = new Set(ALL_ITEMS.map(x => norm(x.es || x.w || '')));
const dictOf = k => DICT[Object.keys(DICT).find(d => norm(d) === k)];

// 收集词频 + 真实例句
const freq = {}, info = {};
PASSAGES.forEach(p => p.paras.forEach(pa => {
  const esS = pa.es.split(/(?<=[.!?。！？;：])\s+/).filter(Boolean);
  const zhS = pa.zh.split(/(?<=[.!?。！？；：])\s+/).filter(Boolean);
  (pa.words || []).forEach(w => {
    const k = norm(w.w);
    if (!k || k.includes(' ') || !dictOf(k)) return;
    freq[k] = (freq[k] || 0) + 1;
    if (!info[k]) info[k] = { es: '', zh: '' };
    const forms = (w.form && w.form.length) ? w.form : [w.w];
    for (let i = 0; i < esS.length; i++) {
      const line = esS[i];
      const nline = norm(line);
      if (forms.some(f => f && nline.includes(norm(f)))) {
        // 优先取较短、能容纳该词的句子
        if (!info[k].es || (line.length < info[k].es.length && line.length > 18)) {
          info[k].es = line.trim();
          info[k].zh = zhS[Math.min(i, zhS.length - 1)] || '';
        }
      }
    }
  });
}));

let need = Object.entries(freq)
  .filter(([k]) => !core.has(k))
  .sort((a, b) => b[1] - a[1])
  .map(([k, n]) => ({ k, n, zh: dictOf(k), es: info[k].es || '', zhEx: info[k].zh || '' }));

// 兜底例句：没抽到真实例句的，造一个含该词的简单句
const fallback = {
  'increible': ['Es increíble.', '这难以置信。'],
  'seguidor': ['Es un seguidor del Madrid.', '他是皇马球迷。'],
};
need.forEach(x => {
  if (!x.es) {
    const fb = fallback[x.k];
    if (fb) { x.es = fb[0]; x.zhEx = fb[1]; }
    else { x.es = x.k[0].toUpperCase() + x.k.slice(1) + '.'; x.zhEx = x.zh; }
  }
  // 清洗：例句别太长，去引号残留
  x.es = x.es.replace(/^[""«]|[""»]$/g, '').trim();
  if (x.es.length > 95) {
    const cut = x.es.lastIndexOf(' ', 92);
    x.es = (cut > 30 ? x.es.slice(0, cut) : x.es.slice(0, 92)).replace(/[,;：:]$/, '') + '…';
  }
  if (!x.zhEx || x.zhEx.length > 60) x.zhEx = x.zh;
});

// 按每关 12 词分组
const PER = 12;
const lessons = [];
for (let i = 0; i < need.length; i += PER) {
  const chunk = need.slice(i, i + PER);
  const no = Math.floor(i / PER) + 1;
  lessons.push({
    id: 'HF-' + no,
    title: '语篇高频词 ' + no,
    items: chunk.map(x => ({
      es: x.k, zh: x.zh, type: 'word', emoji: '',
      ex: x.es, exZh: x.zhEx,
      tip: '语篇出现 ' + x.n + ' 次'
    }))
  });
}

const block = `
  /* ===== 语篇高频词专项（自动生成：课程与真实语料打通） ===== */
  {
    id: 'HF', cat: 'football', title: '语篇高频词', subtitle: 'Palabras frecuentes',
    desc: '真实语料里反复出现、但基础关卡没系统教的高频词，例句直接取自语篇', icon: '频', color: '#0b7a52',
    lessons: ${JSON.stringify(lessons, null, 2).replace(/\n/g, '\n    ')}
  },
`;

const fp = path.join(BASE, 'js/data.js');
let src = fs.readFileSync(fp, 'utf8');
const marker = '// 过滤掉任何无效条目（防空数据）';
if (src.indexOf("id: 'HF'") < 0) {
  // 在 COURSES 数组结束前插入（marker 之前就是数组闭合处附近，需精确找数组结尾）
  const insertAt = src.indexOf('\n];', src.indexOf('const COURSES'));
  if (insertAt < 0) throw new Error('未找到 COURSES 数组结尾');
  src = src.slice(0, insertAt) + '\n' + block + src.slice(insertAt);
  fs.writeFileSync(fp, src, 'utf8');
  console.log('已插入语篇高频词课程：' + lessons.length + ' 关 / ' + need.length + ' 词');
} else {
  console.log('已存在，跳过');
}
