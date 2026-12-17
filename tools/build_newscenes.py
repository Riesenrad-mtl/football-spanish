#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把四个新场景真实语料(raw_*_newscenes.json 西语) + 翻译(newscenes_trans.json 中文)合并成语篇对象。"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from corpus_gen import match_words, make_quiz
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# cat -> id前缀 / 中文场景名
CAT = {
    'transfer': ('TR', '转会市场'),
    'injury':   ('IN', '伤病与康复'),
    'academy':  ('AC', '青训与小将'),
    'coach':    ('CO', '教练与换帅'),
}

def build():
    raw = []
    allraw = os.path.join(ROOT, 'data', 'all_newscenes_raw.json')
    if os.path.exists(allraw):
        raw = json.load(open(allraw, encoding='utf-8'))
    else:
        for club in ['皇马', '巴萨', '西甲']:
            fp = os.path.join(ROOT, 'data', f'raw_{club}_newscenes.json')
            if os.path.exists(fp):
                raw += json.load(open(fp, encoding='utf-8'))
    trans = json.load(open(os.path.join(ROOT, 'data', 'newscenes_trans.json'), encoding='utf-8'))
    out, counters, skipped = [], {}, []
    for item in raw:
        url = item['url']
        t = trans.get(url)
        if not t:
            skipped.append(url); continue
        es_paras = item.get('paras') or item.get('paras_raw') or []
        zh_paras = t.get('paras', [])
        n = min(len(es_paras), len(zh_paras))
        if n < 1:
            skipped.append(url); continue
        paras, words_all = [], []
        for i in range(n):
            es, zh = es_paras[i], zh_paras[i]
            ws = match_words(es, zh)
            paras.append({'es': es, 'zh': zh, 'words': ws})
            words_all.append({'words': ws})
        cat = item['cat']
        counters[cat] = counters.get(cat, 0) + 1
        pid = f"PG-NS-{CAT.get(cat, ('X',''))[0]}{counters[cat]:03d}"
        out.append({
            'id': pid, 'cat': cat, 'level': item.get('level', 'B1'),
            'club': item.get('club', '综合'),
            'title': t.get('title') or item.get('title', ''),
            'source': item.get('source', ''),
            'url': url,
            'context': t.get('context', ''),
            'paras': paras,
            'quiz': [q for q in make_quiz(t.get('title', ''), words_all) if '主要讲什么' not in q.get('q', '')],
            'real': True
        })
    json.dump(out, open(os.path.join(ROOT, 'data', 'newscenes_passages.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    print(f'生成新场景真实语篇 {len(out)} 篇')
    print('分类:', json.dumps({CAT.get(k,(k,k))[1]: v for k, v in counters.items()}, ensure_ascii=False))
    print('俱乐部:', json.dumps({c: sum(1 for p in out if p["club"] == c) for c in sorted(set(p["club"] for p in out))}, ensure_ascii=False))
    if skipped:
        print(f'跳过 {len(skipped)} 篇(无翻译)')

if __name__ == '__main__':
    build()
