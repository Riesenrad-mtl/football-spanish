#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""用语篇高频词重建 data.js 的 HF 专项课程(每关30词)，替换旧的69词HF块。"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 读取语篇词频用于排序
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import subprocess
freq_out = subprocess.check_output([
    'node', '-e', '''
const {PASSAGES}=require("./js/passages.js");
const f={};PASSAGES.filter(p=>p.real).forEach(p=>p.paras.forEach(pa=>{
  (pa.es||"").toLowerCase().match(/[a-záéíóúñü]+/g).forEach(w=>{if(w.length>2)f[w]=(f[w]||0)+1;});
}));
process.stdout.write(JSON.stringify(f));
'''
], cwd=ROOT).decode('utf-8')
freq = json.loads(freq_out)

# 汇总词库
words = {}
for i in range(1, 6):
    fn = os.path.join(ROOT, 'data', f'hf_words{"" if i==1 else i}.json')
    for it in json.load(open(fn, encoding='utf-8')):
        w = it['w'].strip().lower()
        if not w or not it.get('z') or not it.get('e'):
            continue
        words[w] = it  # 后写覆盖

# 按词频降序
ordered = sorted(words.values(), key=lambda x: -freq.get(x['w'], 0))
print(f'词库总数 {len(ordered)}')

# 生成关卡：每关30词
PER = 30
lessons = []
for i in range(0, len(ordered), PER):
    chunk = ordered[i:i+PER]
    n = i//PER + 1
    items = []
    for it in chunk:
        items.append({
            'es': it['w'], 'zh': it['z'], 'type': 'word', 'emoji': '',
            'ex': it['e'], 'exZh': it['t'], 'tip': '语篇高频词'
        })
    lessons.append({'id': f'HF-{n}', 'title': f'语篇高频词 {n}', 'items': items})

# 追加旧版核心词（用户要求保留），与新词去重后均匀分成3关，避免丢失
legacy_path = os.path.join(ROOT, 'data', 'hf_words_legacy.json')
if os.path.exists(legacy_path):
    new_word_set = set(words.keys())
    legacy_items, seen = [], set()
    for it in json.load(open(legacy_path, encoding='utf-8')):
        w = it['es'].strip().lower()
        if not w or w in seen or w in new_word_set:
            continue
        seen.add(w)
        legacy_items.append({
            'es': it['es'], 'zh': it['zh'], 'type': 'word', 'emoji': '',
            'ex': it['ex'], 'exZh': it['exZh'], 'tip': '语篇高频词'
        })
    LEG_PER = 23  # 69词 -> 3关，每关23词
    for i in range(0, len(legacy_items), LEG_PER):
        chunk = legacy_items[i:i+LEG_PER]
        n = len(lessons) + 1
        lessons.append({'id': f'HF-{n}', 'title': f'语篇高频词 {n}', 'items': chunk})
    print(f'追加旧版核心词 {len(legacy_items)} 个，作为 {len(lessons)-12} 关')

# 构造 HF 课程对象(JS字面量)
hf_lines = []
hf_lines.append('  /* ===== 语篇高频词专项（按171篇真实语篇词频编排，与语料打通） ===== */')
hf_lines.append('  {')
hf_lines.append("    id: 'HF', cat: 'football', title: '语篇高频词', subtitle: 'Palabras frecuentes',")
hf_lines.append("    desc: '按真实语篇词频编排的高频词，学完就能在文章里认出来', icon: '频', color: '#c0392b',")
hf_lines.append('    lessons: [')
for li, les in enumerate(lessons):
    hf_lines.append('      {')
    hf_lines.append(f'        id: {json.dumps(les["id"])},')
    hf_lines.append(f'        title: {json.dumps(les["title"])},')
    hf_lines.append('        items: [')
    for ii, it in enumerate(les['items']):
        comma = ',' if ii < len(les['items'])-1 else ''
        hf_lines.append('          ' + json.dumps(it, ensure_ascii=False) + comma)
    hf_lines.append('        ]')
    hf_lines.append('      }' + (',' if li < len(lessons)-1 else ''))
hf_lines.append('    ]')
hf_lines.append('  }')
hf_block = '\n'.join(hf_lines)

# 替换 data.js 中的旧 HF 块：从注释到课程对象的 } ( ] 之前)
p = os.path.join(ROOT, 'js', 'data.js')
s = open(p, encoding='utf-8').read()
start_marker = '  /* ===== 语篇高频词专项'
si = s.find(start_marker)
if si < 0:
    print('未找到旧HF块起始'); sys.exit(1)
# 找到 COURSES 数组的结束 '];'（HF是最后一个课程对象）
ei = s.find('\n];', si)
if ei < 0:
    print('未找到COURSES数组结束'); sys.exit(1)
# 旧块从 si 到 ei（不含换行的'];'）
old = s[si:ei]
new_s = s[:si] + hf_block + s[ei:]
open(p, 'w', encoding='utf-8').write(new_s)
print(f'替换完成：旧块 {len(old)} 字符 -> 新块 {len(hf_block)} 字符')
print(f'新HF: {len(lessons)}关 / {sum(len(l["items"]) for l in lessons)}词')
