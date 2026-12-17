/* 综合数据质量修复：1) 重复标题加区分（HF重复词与real字段在别处单独处理） */
const fs = require('fs');

/* ---------- 1. passages.js：重复标题 + real 字段 ---------- */
let ppath = '/workspace/绿茵西语/js/passages.js';
let psrc = fs.readFileSync(ppath, 'utf8');
const PM = require(ppath);
const PASSAGES = PM.PASSAGES;

// 重复标题修正：按 id 指定新标题（从 URL 提取赛季区分）
const titleFix = {
  'PG-REAL-N002': '球队新闻：皇马对马略卡大名单（2025/26赛季）',
  'PG-REAL-N011': '球队新闻：皇马对马略卡大名单（2023/24赛季）',
  'PG-REAL-N004': '球队新闻：皇马对巴列卡诺大名单（2025/26赛季）',
  'PG-REAL-N013': '球队新闻：皇马对巴列卡诺大名单（2025/26赛季·11月）',
  'PG-REAL-N006': '球队新闻：皇马对贝蒂斯大名单（2025/26赛季）',
  'PG-REAL-N012': '球队新闻：皇马对贝蒂斯大名单（2023/24赛季）',
  'PG-REAL-N008': '球队新闻：皇马对皇家社会大名单（2023/24赛季）',
  'PG-REAL-N010': '球队新闻：皇马对皇家社会大名单（2025/26赛季）',
  'PG-Y015': '我的球衣收藏：衣柜里的故事',
  'PG-W074': '我的巴萨球衣收藏',
  'PG-NS-AC002': '青训周末战报：各梯队赛程',
  'PG-NS-AC003': '青训周末战报：拉玛西亚赛果'
};
let titleChanged = 0, realFixed = 0;
PASSAGES.forEach(p => {
  if (titleFix[p.id] && titleFix[p.id] !== p.title) { p.title = titleFix[p.id]; titleChanged++; }
  // 自编语篇显式标注 real:false，消除 undefined（数据规范性）
  if (p.real === undefined) { p.real = false; realFixed++; }
});
console.log('标题修正:', titleChanged, '| real字段补齐:', realFixed);

// 重新序列化 PASSAGES 写回（保持 const PASSAGES = [...]; 及各导出）
function serializePassages(list) {
  return 'const PASSAGES = [\n' + list.map(p => '  ' + JSON.stringify(p)).join(',\n') + '\n];';
}
const startIdx = psrc.indexOf('const PASSAGES = [');
const endMarker = '\n];';
const endIdx = psrc.indexOf(endMarker, startIdx) + endMarker.length;
if (startIdx < 0 || endIdx < endMarker.length) { console.error('未定位 PASSAGES'); process.exit(1); }
psrc = psrc.slice(0, startIdx) + serializePassages(PASSAGES) + psrc.slice(endIdx);
fs.writeFileSync(ppath, psrc);

console.log('完成');
