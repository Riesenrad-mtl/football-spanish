#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 data/corpus_generated.json 的语篇合并进 js/passages.js 的 PASSAGES 数组（去重按 id）。"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, 'js', 'passages.js')
src = open(p, encoding='utf-8').read()
gen = json.load(open(os.path.join(ROOT, 'data', 'corpus_generated.json'), encoding='utf-8'))

# 已存在的 id
existing = set(re.findall(r"id:\s*'(PG-[^']+)'", src))
new = [g for g in gen if g['id'] not in existing]
if not new:
    print('无新增（id已存在）')
    raise SystemExit(0)

def js_str(s):
    return json.dumps(s, ensure_ascii=False)

chunks = []
for g in new:
    paras = []
    for pa in g['paras']:
        words = ',\n          '.join(
            '{ w: %s, form: %s, m: %s }' % (js_str(w['w']), json.dumps(w['form'], ensure_ascii=False), js_str(w['m']))
            for w in pa['words']
        )
        paras.append(
            '      {\n        es: %s,\n        zh: %s,\n        words: [\n          %s\n        ]\n      }' % (js_str(pa['es']), js_str(pa['zh']), words)
        )
    quiz = ',\n      '.join(
        '{ q: %s, options: %s, answer: %d, explain: %s }' % (
            js_str(q['q']), json.dumps(q['options'], ensure_ascii=False), q['answer'], js_str(q['explain']))
        for q in g['quiz']
    )
    chunks.append(
        '  {\n    id: %s, cat: %s, level: %s,\n    title: %s,\n    source: %s,\n    url: %s,\n    club: %s,\n    context: %s,\n    paras: [\n%s\n    ],\n    quiz: [\n      %s\n    ]\n  }' % (
            js_str(g['id']), js_str(g['cat']), js_str(g['level']), js_str(g['title']),
            js_str(g['source']), js_str(g['url']), js_str(g['club']), js_str(g['context']),
            ',\n'.join(paras), quiz)
    )

block = ',\n' + ',\n'.join(chunks) + '\n'

# 找到 PASSAGES 数组结束的 "];"——必须是最后一个顶格 ];（SCENES 数组也有 ]; ）
idx = src.rfind('\n];')
if idx < 0:
    raise SystemExit('未找到 PASSAGES 数组结束标记')
src = src[:idx] + block + src[idx:]

open(p, 'w', encoding='utf-8').write(src)
print('已合并语篇:', len(new), '| 当前id总数:', len(existing) + len(new))
